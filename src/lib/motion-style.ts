/**
 * Transient motion values written through a dedicated stylesheet.
 *
 * React owns the rendered DOM, so imperative classes or inline styles can
 * survive into a hydration pass and trigger attribute mismatches. A stylesheet
 * rule lives outside the React tree, and updating it only invalidates the
 * elements it matches - unlike a custom property on <html>, which every
 * element inherits and re-resolves on each change.
 */

let styleElement: HTMLStyleElement | null = null;
let sheet: CSSStyleSheet | null = null;
const rules = new Map<string, CSSStyleRule>();

function getRule(selector: string): CSSStyleRule | null {
  if (typeof document === "undefined") {
    return null;
  }

  if (!styleElement) {
    styleElement = document.createElement("style");
    styleElement.dataset.motionStyle = "";
    document.head.appendChild(styleElement);
    sheet = styleElement.sheet;
  }

  if (!sheet) {
    return null;
  }

  let rule = rules.get(selector);

  if (!rule) {
    const index = sheet.insertRule(`${selector} {}`, sheet.cssRules.length);
    rule = sheet.cssRules[index] as CSSStyleRule;
    rules.set(selector, rule);
  }

  return rule;
}

/** Set custom properties on the stylesheet rule for `selector`. */
export function setMotionStyles(selector: string, values: Record<string, string>): void {
  const rule = getRule(selector);

  if (!rule) {
    return;
  }

  for (const [property, value] of Object.entries(values)) {
    rule.style.setProperty(property, value);
  }
}

/** Remove custom properties from the stylesheet rule for `selector`. */
export function clearMotionStyles(selector: string, properties: readonly string[]): void {
  const rule = rules.get(selector);

  if (!rule) {
    return;
  }

  for (const property of properties) {
    rule.style.removeProperty(property);
  }
}
