// Months of the due date picker. A month is { year, month }, where January is 0.

export const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const monthNames = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const monthTitle = ({ year, month }) => `${monthNames[month]} ${year}`;

// The month of a date text such as 2026-03-15
export const monthOf = (text) => {
  const [year, month] = text.split('-').map(Number);
  return { year, month: month - 1 };
};

export const moveMonth = ({ year, month }, step) => {
  const date = new Date(year, month + step, 1);
  return { year: date.getFullYear(), month: date.getMonth() };
};

// The weeks of a month as rows of 7 date texts, null where the week is in another month
export const weeksOf = ({ year, month }) => {
  const emptyDays = (new Date(year, month, 1).getDay() + 6) % 7; // getDay starts on Sunday
  const dayCount = new Date(year, month + 1, 0).getDate();
  const days = Array(emptyDays).fill(null);
  for (let day = 1; day <= dayCount; day++) {
    days.push(
      `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    );
  }
  while (days.length % 7 !== 0) days.push(null);

  const weeks = [];
  for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
  return weeks;
};
