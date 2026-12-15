import { formMessages } from '../content/forms';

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
  for (const control of form.querySelectorAll<HTMLElement>('[aria-invalid]')) {
    control.removeAttribute('aria-invalid');
  }
}

function markInvalidFields(form: HTMLFormElement, errors: FieldErrors): void {
  clearFieldState(form);
  for (const name of Object.keys(errors)) {
    const control = form.elements.namedItem(name);
    if (control instanceof HTMLElement) control.setAttribute('aria-invalid', 'true');
  }
}

function initForm(form: HTMLFormElement): void {
  if (form.dataset.enhanced === 'true') return;
  form.dataset.enhanced = 'true';

  const startedField = form.querySelector<HTMLInputElement>('[data-form-started]');
  if (startedField) startedField.value = String(Date.now());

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
      };

      if (response.ok && body.ok === true) {
        const kind = form.dataset.formKind === 'waitlist' ? 'waitlist' : 'contact';
        form.reset();
        if (startedField) startedField.value = String(Date.now());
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
