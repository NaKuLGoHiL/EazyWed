type Field = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;

function messageFor(el: Field): string {
  const v = el.validity;
  if (v.valueMissing) {
    if (el instanceof HTMLInputElement && (el.type === "radio" || el.type === "checkbox")) {
      return el.type === "checkbox" ? "Please tick this box to continue" : "Please choose one";
    }
    return "This field is required";
  }
  if (v.patternMismatch) return el.dataset.patternMessage ?? "Please check this value";
  if (v.typeMismatch) return "Please enter a valid value";
  if (v.rangeOverflow || v.rangeUnderflow) return el.dataset.rangeMessage ?? "Please check this value";
  if (v.tooLong) return "This is a little too long";
  return el.validationMessage;
}

/** Validates every field inside `scope`. Returns a map of name → message. */
export function validateScope(scope: ParentNode): Record<string, string> {
  const errors: Record<string, string> = {};
  scope.querySelectorAll<Field>("input, select, textarea").forEach((el) => {
    if (!el.name || errors[el.name]) return;
    if (!el.checkValidity()) errors[el.name] = messageFor(el);
  });
  return errors;
}

export function focusFirstError(scope: ParentNode, errors: Record<string, string>) {
  const first = Object.keys(errors)[0];
  if (!first) return;
  scope.querySelector<HTMLElement>(`[name="${CSS.escape(first)}"]`)?.focus();
}

export const PHONE_PATTERN = "^[+0-9][0-9 \\-]{6,19}$";
