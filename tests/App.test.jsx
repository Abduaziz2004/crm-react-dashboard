// Foydalanuvchi ssenariylari — haqiqiy komponentlar jsdom'da render qilinadi
import { describe, expect, test, vi } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from '../src/App.jsx';

describe('SmartCRM ilovasi', () => {
  test('dashboard KPI kartalari bilan ochiladi', () => {
    render(<App />);
    expect(screen.getByText(/Xush kelibsiz/)).toBeInTheDocument();
    expect(screen.getByText('Konversiya (win rate)')).toBeInTheDocument();
  });

  test('"Yangi lid": noto\'g\'ri telefon rad etiladi, to\'g\'risi saqlanadi', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: '+ Yangi lid' }));

    const dialog = await screen.findByRole('dialog', { name: 'Yangi lid' });
    const [name, phone] = within(dialog).getAllByRole('textbox');
    await user.type(name, 'Test Mijozov');
    await user.clear(phone);
    await user.type(phone, '12345');
    await user.click(within(dialog).getByRole('button', { name: 'Saqlash' }));
    expect(within(dialog).getByText('Format: +998901234567')).toBeInTheDocument();

    await user.clear(phone);
    await user.type(phone, '+998901234567');
    await user.click(within(dialog).getByRole('button', { name: 'Saqlash' }));

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText('Test Mijozov')).toBeInTheDocument();
  });

  test('mijozlarni qidirish jadvalni filtrlaydi', async () => {
    const user = userEvent.setup();
    window.location.hash = '#/contacts';
    render(<App />);
    await user.type(screen.getByLabelText('Qidiruv'), 'Malika');
    const rows = screen.getAllByRole('row').slice(1); // sarlavhasiz
    expect(rows).toHaveLength(1);
    expect(rows[0]).toHaveTextContent('Malika Yusupova');
  });

  test('vazifani bajarildi deb belgilash ochiq vazifalar sonini kamaytiradi', async () => {
    const user = userEvent.setup();
    window.location.hash = '#/tasks';
    render(<App />);
    const pill = () => screen.getByRole('link', { name: /Vazifalar/ }).querySelector('.pill').textContent;
    const before = Number(pill());
    await user.click(screen.getAllByRole('checkbox', { name: 'Bajarildi' })[0]);
    expect(Number(pill())).toBe(before - 1);
  });

  test('tungi rejim sozlamasi <html> ga "dark" klassini qo\'yadi', async () => {
    const user = userEvent.setup();
    window.location.hash = '#/settings';
    render(<App />);
    await user.click(screen.getByLabelText('Tungi rejim'));
    expect(document.documentElement).toHaveClass('dark');
  });

  test('bitim bosqichini tanlov orqali o\'zgartirish', async () => {
    const user = userEvent.setup();
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    window.location.hash = '#/deals';
    render(<App />);
    const select = screen.getAllByLabelText('Bosqich')[0];
    await user.selectOptions(select, 'won');
    expect(screen.getAllByLabelText('Bosqich')[0].closest('.column')).toHaveTextContent('Yutildi');
  });
});
