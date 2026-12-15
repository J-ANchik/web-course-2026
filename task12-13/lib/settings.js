// в localStorage только настройки интерфейса: тема и последний фильтр
export const readSettings = () => JSON.parse(localStorage.getItem('zen-settings') || '{}');
export const saveSettings = (patch) =>
  localStorage.setItem('zen-settings', JSON.stringify({ ...readSettings(), ...patch }));
