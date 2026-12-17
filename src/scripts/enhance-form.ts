import { formMessages } from '../content/forms';
import { draftUi } from '../content/tools';
import { serviceCards } from '../content/services';

type FieldErrors = Record<string, string>;

type FormStatusOptions = {
  state: 'success' | 'error';
  message: string;
  errors?: string[];
  showFallback?: boolean;
};

function setFormStatus(form: HTMLFormElement, options: FormStatusOptions): void {
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  if (!status) return;

  status.replaceChildren();

  const paragraph = document.createElement('p');
  paragraph.textContent = options.message;
  status.append(paragraph);

  if (options.errors?.length) {
    const list = document.createElement('ul');
    for (const message of options.errors) {
      const item = document.createElement('li');
      item.textContent = message;
      list.append(item);
    }
    status.append(list);
  }

  status.dataset.state = options.state;
  status.hidden = false;

  const fallback = form.querySelector<HTMLElement>('[data-form-fallback]');
  if (fallback) fallback.hidden = !options.showFallback;

  status.focus();
}

function clearFieldState(form: HTMLFormElement): void {
  const removedIds = new Set<string>();
  for (const error of form.querySelectorAll<HTMLElement>('[data-field-error]')) {
    if (error.id) removedIds.add(error.id);
    error.remove();
  }
  for (const control of form.querySelectorAll<HTMLElement>('[aria-invalid], [aria-describedby]')) {
    control.removeAttribute('aria-invalid');
    const describedBy = control.getAttribute('aria-describedby');
    if (!describedBy) continue;
    const remaining = describedBy
      .split(/\s+/)
      .filter((id) => id && !removedIds.has(id));
    if (remaining.length > 0) control.setAttribute('aria-describedby', remaining.join(' '));
    else control.removeAttribute('aria-describedby');
  }
}

function markInvalidFields(form: HTMLFormElement, errors: FieldErrors): void {
  clearFieldState(form);
  for (const [name, message] of Object.entries(errors)) {
    const control = form.elements.namedItem(name);
    if (!(control instanceof HTMLElement)) continue;
    control.setAttribute('aria-invalid', 'true');
    const field = control.closest('.field');
    if (!field) continue;
    const error = document.createElement('p');
    error.className = 'field-error';
    error.dataset.fieldError = '';
    if (control.id) error.id = `${control.id}-error`;
    error.textContent = message;
    field.append(error);
    if (error.id) {
      const describedBy = control.getAttribute('aria-describedby');
      control.setAttribute(
        'aria-describedby',
        describedBy ? `${describedBy} ${error.id}` : error.id,
      );
    }
  }
}

function draftKey(form: HTMLFormElement): string {
  return `advegen:draft:${form.dataset.formKind ?? 'form'}`;
}

function draftControls(form: HTMLFormElement): (HTMLInputElement | HTMLTextAreaElement)[] {
  return Array.from(
    form.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input[name], textarea[name]'),
  ).filter((control) => {
    if (control.disabled) return false;
    if (control.name === 'consent' || control.name === 'companyFax' || control.name === 'startedAt') {
      return false;
    }
    if (control instanceof HTMLInputElement) {
      return ['text', 'email', 'url', 'search', 'tel'].includes(control.type);
    }
    return control instanceof HTMLTextAreaElement;
  });
}

function readDraft(form: HTMLFormElement): Record<string, string> {
  try {
    const raw = sessionStorage.getItem(draftKey(form));
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return {};
    const draft: Record<string, string> = {};
    for (const [key, value] of Object.entries(parsed as Record<string, unknown>)) {
      if (typeof value === 'string') draft[key] = value;
    }
    return draft;
  } catch {
    return {};
  }
}

function saveDraft(form: HTMLFormElement): void {
  try {
    const draft: Record<string, string> = {};
    for (const control of draftControls(form)) {
      if (control.value.trim() !== '') draft[control.name] = control.value;
    }
    if (Object.keys(draft).length === 0) {
      sessionStorage.removeItem(draftKey(form));
    } else {
      sessionStorage.setItem(draftKey(form), JSON.stringify(draft));
    }
  } catch {
    return;
  }
}

function restoreDraft(form: HTMLFormElement): boolean {
  const draft = readDraft(form);
  let restored = false;
  for (const control of draftControls(form)) {
    if (
      control.value === '' &&
      Object.prototype.hasOwnProperty.call(draft, control.name)
    ) {
      control.value = draft[control.name];
      restored = true;
    }
  }
  return restored;
}

function setDraftStatus(form: HTMLFormElement, message: string): void {
  const status = form.querySelector<HTMLElement>('[data-form-draft]');
  if (status) status.textContent = message;
}

function prefillServiceContext(form: HTMLFormElement): void {
  if (form.dataset.formKind !== 'contact') return;
  const requested = new URLSearchParams(window.location.search).get('service');
  if (!requested) return;
  const allowed = [...serviceCards.map((service) => service.name), 'On demand'];
  const match = allowed.find((name) => name.toLowerCase() === requested.trim().toLowerCase());
  if (!match) return;
  const context = form.querySelector<HTMLElement>('[data-form-context]');
  if (context) {
    const template = context.dataset.serviceLabel ?? 'Enquiry about {service}.';
    context.textContent = template.replace('{service}', match);
    context.hidden = false;
  }
  const deliverables = form.elements.namedItem('deliverables');
  if (deliverables instanceof HTMLTextAreaElement && deliverables.value.trim() === '') {
    deliverables.value = match;
    form.dispatchEvent(new Event('input', { bubbles: true }));
  }
}

function clearDraft(form: HTMLFormElement): void {
  try {
    sessionStorage.removeItem(draftKey(form));
  } catch {
    return;
  }
}

function initForm(form: HTMLFormElement): void {
  if (form.dataset.enhanced === 'true') return;
  form.dataset.enhanced = 'true';

  prefillServiceContext(form);
  if (restoreDraft(form)) setDraftStatus(form, draftUi.restored);
  let statusTimer = 0;
  form.addEventListener('input', () => {
    saveDraft(form);
    window.clearTimeout(statusTimer);
    statusTimer = window.setTimeout(() => setDraftStatus(form, draftUi.saved), 450);
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const submitButton = form.querySelector<HTMLButtonElement>('button[type="submit"]');
    const fallback = form.querySelector<HTMLElement>('[data-form-fallback]');
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.setAttribute('aria-busy', 'true');
    }
    if (fallback) fallback.hidden = true;
    clearFieldState(form);

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });

      let payload: unknown = null;
      try {
        payload = await response.json();
      } catch {
        payload = null;
      }

      const body = (payload ?? {}) as {
        ok?: boolean;
        message?: string;
        error?: string;
        errors?: FieldErrors;
        token?: string;
      };

      if (response.ok && body.ok === true) {
        const kind = form.dataset.formKind === 'waitlist' ? 'waitlist' : 'contact';
        clearDraft(form);
        setDraftStatus(form, draftUi.cleared);
        form.reset();
        const tokenInput = form.querySelector<HTMLInputElement>('input[name="startedAt"]');
        if (tokenInput && typeof body.token === 'string' && body.token.length > 0) {
          tokenInput.value = body.token;
        }
        setFormStatus(form, {
          state: 'success',
          message: body.message ?? formMessages.success[kind],
        });
        return;
      }

      const errors = body.errors ?? {};
      markInvalidFields(form, errors);
      const showFallback =
        response.status >= 500 ||
        body.error === 'spam' ||
        Object.keys(errors).length === 0;
      setFormStatus(form, {
        state: 'error',
        message: body.message ?? formMessages.errors.provider,
        errors: Object.values(errors),
        showFallback,
      });
    } catch {
      setFormStatus(form, {
        state: 'error',
        message: formMessages.errors.provider,
        showFallback: true,
      });
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
      }
    }
  });
}

export function enhanceForms(): void {
  for (const form of document.querySelectorAll<HTMLFormElement>('form[data-enhance]')) {
    initForm(form);
  }
}
