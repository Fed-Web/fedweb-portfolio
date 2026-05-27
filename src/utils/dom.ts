export const $ = <T extends Element = HTMLElement>(
  selector: string,
  scope: ParentNode = document
): T | null => scope.querySelector<T>(selector);

export const $$ = <T extends Element = HTMLElement>(
  selector: string,
  scope: ParentNode = document
): T[] => Array.from(scope.querySelectorAll<T>(selector));

export const html = (parts: TemplateStringsArray, ...values: unknown[]): string => {
  let out = '';
  parts.forEach((part, i) => {
    out += part;
    if (i < values.length) {
      const v = values[i];
      if (Array.isArray(v)) out += v.join('');
      else if (v == null) out += '';
      else out += String(v);
    }
  });
  return out;
};

export const escape = (str: string): string =>
  str.replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c] ?? c)
  );

export const lerp = (a: number, b: number, n: number): number => a + (b - a) * n;

export const clamp = (n: number, min: number, max: number): number =>
  Math.min(Math.max(n, min), max);

export const prefersReducedMotion = (): boolean =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;
