// все запросы к серверу
const BASE_URL = '/api';

async function request(path, method = 'GET', body) {
  let response;
  try {
    response = await fetch(BASE_URL + path, {
      method,
      headers: body && { 'Content-Type': 'application/json' },
      body: body && JSON.stringify(body),
    });
  } catch {
    throw new Error('Сервер не отвечает');
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || `Ошибка ${response.status}`);
  return data;
}

export const getCategories = () => request('/categories');
export const createCategory = (category) => request('/categories', 'POST', category);
export const getTransactions = (filter) => request(`/transactions?${new URLSearchParams(filter)}`);
export const createTransaction = (item) => request('/transactions', 'POST', item);
export const updateTransaction = (id, item) => request(`/transactions/${id}`, 'PUT', item);
export const deleteTransaction = (id) => request(`/transactions/${id}`, 'DELETE');
export const getTransaction = (id) => request(`/transactions/${id}`);
