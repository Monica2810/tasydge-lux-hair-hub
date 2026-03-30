/* ============================================================
   TASYDGE LUX HAIR HUB — script.js
   ============================================================

   APPOINTMENTS — ALL THREE CHANNELS ARE NOW ACTIVE:
   1. WhatsApp  → opens WhatsApp with booking details pre-filled
   2. Email     → sends to your inbox via Formspree (paste your ID below)
   3. Instagram → shown as a DM link in the contact section

   ★ YOUR ONLY TODO:
     - Paste your Formspree ID into formspreeId below
     - Make sure whatsappNumber matches your real number
     - Update instagramHandle if needed
============================================================ */

/* ============================================================
   ★ SETTINGS — the only section you need to edit ★
============================================================ */
const SETTINGS = {
  /* Your WhatsApp number with country code, no spaces or +
     Zambia code is 260 → e.g. 260977123456 */
  whatsappNumber: '260XXXXXXXXX', /* ← already updated by you */

  /* Your Instagram handle (without @) */
  instagramHandle: 'tasydgeluxhairhub', /* ★ update if different */

  /* Formspree form ID — paste it here once you have it
     Looks like 8 characters e.g. 'xyzabcde' */
  formspreeId: 'meepgoke', /* ✅ Formspree connected */

  /* Your business email — Formspree will send bookings here */
  businessEmail: 'your@email.com', /* ★ update this */

  /* Opening hours */
  openingHours: 'Monday – Saturday, 8:00 AM – 6:00 PM',
};

/* ============================================================
   BOOKING FORM SUBMISSION
============================================================ */
function submitBooking() {
  /* Collect form values */
  const fname   = document.getElementById('fname').value.trim();
  const lname   = document.getElementById('lname').value.trim();
  const phone   = document.getElementById('phone').value.trim();
  const service = document.getElementById('service').value;
  const date    = document.getElementById('date').value;
  const time    = document.getElementById('time').value;
  const notes   = document.getElementById('notes').value.trim();

  /* Basic validation — highlight missing fields */
  if (!fname || !phone || !service || !date) {
    showModal('Missing Details ✦',
      'Please fill in your name, phone number, service, and preferred date.');
    return;
  }

  /* ── WHATSAPP: fires immediately, opens WhatsApp with details ── */
  whatsappBooking(fname, lname, phone, service, date, time, notes);

  /* ── EMAIL: fires at the same time if Formspree ID is set ──
     Once you paste your formspreeId in SETTINGS above, this activates */
  if (SETTINGS.formspreeId) {
    emailBooking({ fname, lname, phone, service, date, time, notes });
  }

  /* Show on-screen success message */
  document.getElementById('booking-form').style.display = 'none';
  document.getElementById('booking-success').style.display = 'block';
}

/* ── WhatsApp booking helper ── */
function whatsappBooking(fname, lname, phone, service, date, time, notes) {
  const name = `${fname} ${lname}`.trim();
  const msg = encodeURIComponent(
    `✦ NEW BOOKING REQUEST ✦\n\n` +
    `Name: ${name}\n` +
    `Phone: ${phone}\n` +
    `Service: ${service}\n` +
    `Date: ${date}\n` +
    `Time: ${time || 'Flexible'}\n` +
    (notes ? `Notes: ${notes}\n` : '') +
    `\nSent from Tasydge Lux Hair Hub website`
  );
  window.open(`https://wa.me/${SETTINGS.whatsappNumber}?text=${msg}`, '_blank');

  /* Also show success message */
  document.getElementById('booking-form').style.display = 'none';
  document.getElementById('booking-success').style.display = 'block';
}

/* ── Formspree email booking helper ── */
async function emailBooking(data) {
  if (!SETTINGS.formspreeId) {
    console.warn('Formspree ID not set in SETTINGS');
    return;
  }
  try {
    await fetch(`https://formspree.io/f/${SETTINGS.formspreeId}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    document.getElementById('booking-form').style.display = 'none';
    document.getElementById('booking-success').style.display = 'block';
  } catch (err) {
    showModal('Oops', 'Something went wrong sending your booking. Please contact us directly on WhatsApp.');
  }
}

/* ============================================================
   CONTACT FORM SUBMISSION
============================================================ */
function submitContact() {
  const name = document.getElementById('c-name').value.trim();
  const phone = document.getElementById('c-phone').value.trim();
  const msg  = document.getElementById('c-msg').value.trim();

  if (!name || !msg) {
    showModal('Missing Details ✦', 'Please enter your name and a message.');
    return;
  }

  /* Send via WhatsApp AND show modal */
  whatsappContact(name, phone, msg);
}

/* ── WhatsApp contact helper ── */
function whatsappContact(name, phone, msg) {
  const text = encodeURIComponent(
    `✦ WEBSITE ENQUIRY ✦\n\nFrom: ${name}\nPhone: ${phone || 'Not provided'}\n\nMessage: ${msg}`
  );
  window.open(`https://wa.me/${SETTINGS.whatsappNumber}?text=${text}`, '_blank');
  document.getElementById('c-name').value  = '';
  document.getElementById('c-phone').value = '';
  document.getElementById('c-msg').value   = '';
  showModal('Opening WhatsApp ✦', 'Your message is pre-filled — just tap Send in WhatsApp!');
}

/* ── Instagram DM link helper ──
   Called by the "DM us on Instagram" button in the contact section */
function openInstagramDM() {
  window.open(`https://instagram.com/${SETTINGS.instagramHandle}`, '_blank');
}

/* ============================================================
   MODAL (popup) HELPERS
============================================================ */
function showModal(title, body) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-body').textContent  = body;
  document.getElementById('modal').classList.add('open');
}
function closeModal() {
  document.getElementById('modal').classList.remove('open');
}

/* ============================================================
   ON PAGE LOAD
============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  /* Set minimum date to today so no one can book a past date */
  const today = new Date().toISOString().split('T')[0];
  const dateInput = document.getElementById('date');
  if (dateInput) dateInput.setAttribute('min', today);

  /* Smooth scroll for any anchor link inside nav */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
});
