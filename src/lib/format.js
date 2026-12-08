export function formatDate(iso) {
  if (!iso) return "";
  const d = new Date(iso);
  return d.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

export function slugify(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 80) || `story-${Date.now()}`;
}

export function wordCount(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

export function readingTimeMinutes(text) {
  return Math.max(1, Math.round(wordCount(text) / 220));
}

export function formatContentWarning(cw) {
  if (!cw || cw === "none") return null;
  return cw.replace(/_/g, " & ");
}