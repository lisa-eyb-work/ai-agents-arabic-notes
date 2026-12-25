/**
 * أنواع محلّل الماركداون. الملف نفسه JS عادي عشان الاختبارات (node:test)
 * تقدر تستورده من غير خطوة بناء، والأنواع هنا عشان TypeScript يتحقق.
 */
export type Inline =
  | { type: 'text'; text: string }
  | { type: 'strong'; text: string }
  | { type: 'code'; text: string }
  | { type: 'link'; text: string; href: string };

export type Block =
  | { type: 'h'; level: number; inlines: Inline[] }
  | { type: 'p'; inlines: Inline[] }
  | { type: 'ul'; items: Inline[][] }
  | { type: 'ol'; items: Inline[][] };

export function parseInlines(line: string): Inline[];
export function parseBlocks(text: string): Block[];
