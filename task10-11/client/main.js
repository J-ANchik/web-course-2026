// точка входа: связывает api.js и ui.js
import * as api from './api.js';
import { renderOptions, renderList, renderSummary } from './ui.js';

function main() {
  const form = document.querySelector('#op-form');
  const categoryForm = document.querySelector('#category-form');
  const filters = document.querySelector('#filters');
  const list = document.querySelector('#list');
  const message = document.querySelector('#message');
  const settings = JSON.parse(localStorage.getItem('zen-settings') || '{}');
  let categories = [];
  let editId = null;

  const saveSettings = () => localStorage.setItem('zen-settings', JSON.stringify(settings));
  const readFilter = () => Object.fromEntries([...new FormData(filters)].filter(([, value]) => value));

  // общий try/catch для всех действий с сервером
  async function run(action) {
    try {
      message.textContent = '';
      await action();
    } catch (error) {
      message.textContent = error.message;
    }
  }

  function fillFormCategories() {
    const { type, category_id: select } = form.elements;
    renderOptions(select, categories.filter((c) => c.type === type.value));
  }

  async function loadCategories() {
    categories = await api.getCategories();
    const selected = filters.elements.category_id.value;
    renderOptions(filters.elements.category_id, categories, 'Все');
    filters.elements.category_id.value = selected;
    fillFormCategories();
  }

  async function loadTransactions() {
    const items = await api.getTransactions(readFilter());
    renderList(list, items, { onEdit: startEdit, onDelete: remove });
    renderSummary(items);
  }

  function resetForm() {
    editId = null;
    form.reset();
    form.elements.date.value = new Date().toLocaleDateString('en-CA'); // ГГГГ-ММ-ДД
    fillFormCategories();
    document.querySelector('#form-title').textContent = 'Новая операция';
    document.querySelector('#save').textContent = 'Добавить';
    document.querySelector('#cancel').hidden = true;
  }

  function startEdit(item) {
    editId = item.id;
    form.elements.type.value = item.type;
    fillFormCategories();
    ['amount', 'category_id', 'date', 'comment'].forEach((name) => {
      form.elements[name].value = item[name];
    });
    document.querySelector('#form-title').textContent = 'Изменение операции';
    document.querySelector('#save').textContent = 'Сохранить';
    document.querySelector('#cancel').hidden = false;
  }

  function remove(id) {
    run(async () => {
      await api.deleteTransaction(id);
      if (id === editId) resetForm();
      await loadTransactions();
    });
  }

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const item = { ...data, amount: Number(data.amount), category_id: Number(data.category_id) };
    if (!(item.amount > 0) || !item.category_id || !item.date) {
      message.textContent = 'Заполните сумму (больше 0), категорию и дату';
      return;
    }
    run(async () => {
      if (editId) await api.updateTransaction(editId, item);
      else await api.createTransaction(item);
      resetForm();
      await loadTransactions();
    });
  });

  categoryForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const category = Object.fromEntries(new FormData(categoryForm));
    if (!category.name.trim()) {
      message.textContent = 'Введите название категории';
      return;
    }
    run(async () => {
      await api.createCategory(category);
      categoryForm.reset();
      await loadCategories();
    });
  });

  function applyFilter() {
    settings.filter = readFilter();
    saveSettings();
    run(loadTransactions);
  }

  filters.addEventListener('change', applyFilter);
  // reset очищает поля уже после события, поэтому ждём один тик
  filters.addEventListener('reset', () => setTimeout(applyFilter));
  form.elements.type.addEventListener('change', fillFormCategories);
  document.querySelector('#cancel').addEventListener('click', resetForm);
  document.querySelector('#theme').addEventListener('click', () => {
    settings.theme = settings.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = settings.theme;
    saveSettings();
  });

  document.documentElement.dataset.theme = settings.theme || 'light';
  resetForm();
  run(async () => {
    await loadCategories();
    Object.entries(settings.filter || {}).forEach(([name, value]) => {
      filters.elements[name].value = value;
    });
    await loadTransactions();
  });
}

main();
