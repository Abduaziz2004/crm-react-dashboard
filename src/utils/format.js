// Formatlash va o'zbekcha yorliqlar — bitta joyda, butun ilova uchun

export const money = (n) => new Intl.NumberFormat('uz-UZ').format(n) + " so'm";

/** 45 000 000 -> "45 mln" (kartalar va grafiklar uchun qisqa ko'rinish) */
export const short = (n) =>
  n >= 1e9 ? `${+(n / 1e9).toFixed(1)} mlrd` : n >= 1e6 ? `${+(n / 1e6).toFixed(1)} mln` : new Intl.NumberFormat('uz-UZ').format(n);

export const STATUS_LABEL = { lead: 'Lid', prospect: 'Potentsial', customer: 'Mijoz', lost: "Yo'qotilgan" };

export const STAGE_LABEL = {
  new: 'Yangi', qualified: 'Malakali', proposal: 'Taklif', negotiation: 'Muzokara', won: 'Yutildi', lost: "Yo'qotildi",
};

export const SOURCE_LABEL = {
  instagram: 'Instagram', telegram: 'Telegram', website: 'Veb-sayt', referral: 'Tavsiya', cold_call: "Qo'ng'iroq",
};

export const PRIORITY_LABEL = { high: 'Yuqori', medium: "O'rta", low: 'Past' };

/** Telefon raqami O'zbekiston formatidami: +998XXXXXXXXX */
export const isUzPhone = (s) => /^\+998\d{9}$/.test(String(s).replace(/[\s-]/g, ''));

/** Vazifa muddati o'tganmi (bugungi sanaga nisbatan) */
export const isOverdue = (task, today = new Date().toISOString().slice(0, 10)) => !task.done && task.due < today;

// Ko'p brauzerlarda 'uz-UZ' lokali to'liq emas ("M12 21, Mon" chiqadi),
// shuning uchun sanani o'zbekcha qo'lda formatlaymiz.
const WEEKDAYS = ['Yakshanba', 'Dushanba', 'Seshanba', 'Chorshanba', 'Payshanba', 'Juma', 'Shanba'];
const MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr'];

/** 2026-12-21 -> "Dushanba, 21-dekabr" */
export const uzDate = (d = new Date()) => `${WEEKDAYS[d.getDay()]}, ${d.getDate()}-${MONTHS[d.getMonth()]}`;
