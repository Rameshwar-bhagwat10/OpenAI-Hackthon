export function formatDate(date: Date) {
  return date.toLocaleDateString();
}

export function formatDateTime(date: Date) {
  return date.toLocaleString();
}

export function timeAgo(date: Date) {
  const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
  // Implementation
  return '';
}
