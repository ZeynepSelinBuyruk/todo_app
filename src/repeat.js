// Repeating tasks: when one is completed, the next one gets the following date.

export const repeatOptions = ['Never', 'Daily', 'Weekly', 'Monthly'];

const toText = (date) => date.toISOString().slice(0, 10);

// The date after the given number of days, weeks or months
const moveDate = (text, repeat, count) => {
  const [year, month, day] = text.split('-').map(Number);
  if (repeat === 'Daily') return toText(new Date(Date.UTC(year, month - 1, day + count)));
  if (repeat === 'Weekly') return toText(new Date(Date.UTC(year, month - 1, day + 7 * count)));
  // A short month gets its last day: 31 January is followed by 28 February
  const lastDay = new Date(Date.UTC(year, month + count, 0)).getUTCDate();
  return toText(new Date(Date.UTC(year, month - 1 + count, Math.min(day, lastDay))));
};

// The next date that is not already in the past
export const nextDueDate = (dueDate, repeat, today) => {
  let count = 1;
  while (moveDate(dueDate, repeat, count) < today) count++;
  return moveDate(dueDate, repeat, count);
};
