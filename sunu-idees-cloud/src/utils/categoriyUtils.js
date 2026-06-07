export function cleanCategory(text) {

  const value = text.toLowerCase();

  if (value.includes("pédagog"))
    return "Pédagogie";

  if (value.includes("événement"))
    return "Événement";

  if (value.includes("evenement"))
    return "Événement";

  if (value.includes("campus"))
    return "Vie de campus";

  if (value.includes("tech"))
    return "Amélioration technique";

  return "Amélioration technique";
}