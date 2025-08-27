// Format date as "Month DD, YYYY"
export function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// Truncate text to a given length
export function truncate(text: string, maxLength: number): string {
  if (!text) return "";
  return text.length > maxLength
    ? text.slice(0, maxLength).trimEnd() + "..."
    : text;
}