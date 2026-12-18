/*
 * Wanderlust: booking form behaviour (contact.html only)
 * -------------------------------------------------------
 * The ONLY custom JavaScript on the site. It does four small jobs:
 *   1. Pre-fills destination and package from the link that brought the
 *      visitor here (e.g. contact.html?trip=bali&package=standard).
 *   2. Stops people choosing a start date in the past.
 *   3. Shows a live "characters left" count under the message box.
 *   4. On submit: lets the browser check the HTML5 rules, shows Bootstrap's
 *      error styles if something is wrong, otherwise opens a confirmation
 *      modal with a summary.
 *
 * DECISION: plain function declarations (no arrow functions), as agreed for
 * the whole project. Everything lives inside initBookingForm() so none of
 * these helpers leak into the global scope (window).
 *
 * DECISION: no backend. This is a static site, so nothing is actually
 * sent; the modal makes that flow visible. A real version would POST to an
 * Express endpoint (see INTERVIEW_GUIDE.md, section 9).
 */

'use strict';

function initBookingForm() {
  const form = document.getElementById('booking-form');
  if (!form) {
    return; // not on the booking page: do nothing
  }

  const tripSelect = document.getElementById('trip');
  const dateInput = document.getElementById('date');
  const message = document.getElementById('message');
  const messageCount = document.getElementById('message-count');
  const modalElement = document.getElementById('confirm-modal');

  /* ---------- 1. Pre-fill from the address bar ---------- */
  function prefillFromUrl() {
    // URLSearchParams reads the "?trip=bali&package=standard" part for us.
    const params = new URLSearchParams(window.location.search);
    const trip = params.get('trip');
    const pkg = params.get('package');

    // Only accept values that really exist in the form. Anything else in
    // the URL (typos, or someone tampering with the link) is ignored.
    if (trip && tripSelect.querySelector('option[value="' + CSS.escape(trip) + '"]')) {
      tripSelect.value = trip;
    }
    if (pkg) {
      const radio = form.querySelector('input[name="package"][value="' + CSS.escape(pkg) + '"]');
      if (radio) {
        radio.checked = true;
      }
    }
  }

  /* ---------- 2. No dates in the past ---------- */
  function todayAsInputValue() {
    // <input type="date"> wants "YYYY-MM-DD" in the visitor's LOCAL time.
    // (toISOString() would use UTC, which is "yesterday" for part of the
    // day in India, so we build the string ourselves.)
    const now = new Date();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return now.getFullYear() + '-' + month + '-' + day;
  }

  function setMinimumDate() {
    dateInput.min = todayAsInputValue();
  }

  /* ---------- 3. Characters-left counter ---------- */
  function updateMessageCount() {
    const left = message.maxLength - message.value.length;
    messageCount.textContent = left + (left === 1 ? ' character left' : ' characters left');
  }

  /* ---------- 4. Validation and confirmation ---------- */
  function labelFor(select) {
    // The visible text of the chosen <option>, e.g. "Bali" rather than "bali".
    return select.options[select.selectedIndex].text;
  }

  function formatDate(value) {
    // "2027-03-14" -> "14 March 2027", in the visitor's own date style.
    const parts = value.split('-');
    const date = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return date.toLocaleDateString(undefined, { day: 'numeric', month: 'long', year: 'numeric' });
  }

  function fillSummary() {
    const data = new FormData(form);
    const pkg = data.get('package');
    const values = {
      name: data.get('name').trim(),
      email: data.get('email').trim(),
      trip: labelFor(tripSelect),
      package: pkg.charAt(0).toUpperCase() + pkg.slice(1),
      date: formatDate(data.get('date')),
      travellers: data.get('travellers')
    };

    // SECURITY: textContent, never innerHTML. Whatever the visitor typed is
    // shown as plain text, so typing "<script>..." can't run code (XSS).
    const slots = modalElement.querySelectorAll('[data-summary]');
    for (let i = 0; i < slots.length; i++) {
      slots[i].textContent = values[slots[i].getAttribute('data-summary')];
    }
  }

  function markFieldValidity() {
    // aria-invalid tells screen readers which fields have a problem.
    const fields = form.querySelectorAll('input, select, textarea');
    for (let i = 0; i < fields.length; i++) {
      fields[i].setAttribute('aria-invalid', fields[i].checkValidity() ? 'false' : 'true');
    }
  }

  function handleSubmit(event) {
    // We always stop the normal submit: there is no server to send to.
    event.preventDefault();

    // checkValidity() runs every HTML5 rule (required, type="email",
    // pattern, min/max...) and returns true only if all of them pass.
    const isValid = form.checkValidity();

    // Bootstrap shows red/green styles and the .invalid-feedback messages
    // only once the form has the "was-validated" class.
    form.classList.add('was-validated');
    markFieldValidity();

    if (!isValid) {
      // Move the keyboard focus to the first problem, so keyboard and
      // screen-reader users land right where they need to fix something.
      const firstInvalid = form.querySelector(':invalid');
      if (firstInvalid) {
        firstInvalid.focus();
      }
      return;
    }

    fillSummary();
    // getOrCreateInstance: reuse the same modal object on every submit
    // instead of creating a new one each time.
    bootstrap.Modal.getOrCreateInstance(modalElement).show();
  }

  function resetAfterConfirmation() {
    // Once the visitor closes the modal, clear the form for a fresh start.
    form.reset();
    form.classList.remove('was-validated');
    const fields = form.querySelectorAll('[aria-invalid]');
    for (let i = 0; i < fields.length; i++) {
      fields[i].removeAttribute('aria-invalid');
    }
    updateMessageCount();
    // Bootstrap only returns focus automatically when a modal was opened by
    // a data-bs-toggle button. We opened it from code, so we put keyboard
    // focus back on the submit button ourselves.
    form.querySelector('[type="submit"]').focus();
  }

  /* ---------- Wire everything up ---------- */
  prefillFromUrl();
  setMinimumDate();
  updateMessageCount();

  message.addEventListener('input', updateMessageCount);
  form.addEventListener('submit', handleSubmit);
  // Bootstrap fires "hidden.bs.modal" after the closing animation ends.
  modalElement.addEventListener('hidden.bs.modal', resetAfterConfirmation);
}

initBookingForm();
