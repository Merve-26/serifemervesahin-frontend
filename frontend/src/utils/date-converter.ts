export function apiDateToInputDate(date: string): string {
  const [day, month, year] = date.split("-");
  return `${year}-${month}-${day}`;
}

export function inputDateToApiDate(date: string): string {
  const [year, month, day] = date.split("-");
  return `${day}-${month}-${year}`;
}