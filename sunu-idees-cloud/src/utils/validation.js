export function validateIdea(
  title,
  category,
  description
) {
  return (
    title.trim() &&
    category.trim() &&
    description.trim()
  );
}