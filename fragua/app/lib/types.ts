export type ForgeResult = {
  prompt_principal: string;
  prompt_alternativo: string;
  mejoras: string[];
  preguntas_seguimiento: string[];
};

export type HistoryItem = {
  id: string;
  fecha: string;
  idea: string;
  plataforma: string;
  tono: string;
  formato: string;
  resultado: ForgeResult;
};

export const PLATAFORMAS = [
  "ChatGPT",
  "Claude",
  "Gemini",
  "Midjourney / DALL·E",
  "Otro modelo de texto",
] as const;

export const TONOS = [
  "Profesional",
  "Cercano y directo",
  "Técnico",
  "Creativo",
  "Persuasivo",
] as const;

export const FORMATOS = [
  "Texto o explicación",
  "Código",
  "Imagen",
  "Investigación / análisis",
  "Copy de marketing",
] as const;
