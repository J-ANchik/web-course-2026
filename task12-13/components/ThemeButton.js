'use client';
import { useEffect } from 'react';
import { readSettings, saveSettings } from '@/lib/settings';

export default function ThemeButton() {
  useEffect(() => {
    document.documentElement.dataset.theme = readSettings().theme || 'light';
  }, []);

  function toggle() {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    saveSettings({ theme });
  }

  return <button type="button" onClick={toggle}>Сменить тему</button>;
}
