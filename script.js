/* ============================================================
   TASYDGE LUX HAIR HUB — script.js
   ============================================================

   APPOINTMENTS → WHERE DO THEY GO?
   Right now the booking form collects info and shows a success message.
   When the user clicks "Request Appointment", the function
   submitBooking() below runs. You have TWO real options:

   OPTION A — WhatsApp (easiest, no setup needed):
     Uncomment the whatsappBooking() line inside submitBooking()
     and fill in your WhatsApp number in the SETTINGS section below.
     When someone books, it opens WhatsApp with all their details pre-filled.

   OPTION B — Email (via a free service like Formspree):
     1. Go to https://formspree.io and create a free account
     2. Create a form and copy your form ID
     3. Paste it into FORMSPREE_ID below
     4. Uncomment the emailBooking() lines inside submitBooking()

   For now the site just shows a "received" message on screen.
============================================================ */

/* ============================================================
   ★ SETTINGS — edit these values for your business ★
============================================================ */
const SETTINGS = {
  /* Your WhatsApp number with country code, no spaces or + */
  /* Zambia code is 260, so for 0977 123 456 → write 260977123456 */
  whatsappNumber: '260965134472',

  /* Your Instagram handle (without @) */
  instagramHandle: 'tasydgeluxhairhub',

  /* Your business email (used if you set up Formspree) */
  businessEmail: 'your@email.com',

  /* Formspree form ID — connected */
  formspreeId: 'meepgoke',

  /* Opening hours shown in booking confirmation message */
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
  const emailEl = document.getElementById('email');
  const email   = emailEl ? emailEl.value.trim() : '';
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

  emailBooking({
    formType: 'Booking Request',
    firstName: fname,
    lastName: lname,
    phone,
    email,
    service,
    preferredDate: date,
    preferredTime: time || 'Flexible',
    notes,
  });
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
    return false;
  }
  try {
    await postToFormspree(data);
    document.getElementById('booking-form').style.display = 'none';
    document.getElementById('booking-success').style.display = 'block';
    return true;
  } catch (err) {
    showModal('Oops', 'Something went wrong sending your booking. Please contact us directly on WhatsApp.');
    return false;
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

  emailContact({
    formType: 'Contact Message',
    name,
    phone,
    message: msg,
  });
}

/* ── Formspree email contact helper ── */
async function emailContact(data) {
  if (!SETTINGS.formspreeId) {
    showModal('Setup Needed', 'Formspree is not configured yet. Please add your form ID in script.js.');
    return;
  }

  try {
    await postToFormspree(data);

    document.getElementById('c-name').value  = '';
    document.getElementById('c-phone').value = '';
    document.getElementById('c-msg').value   = '';
    showModal('Message Sent ✦', 'Thank you! Your message has been sent successfully.');
  } catch (err) {
    showModal('Oops', 'Message failed to send. Please try again or contact us on WhatsApp.');
  }
}

/* ── Shared Formspree POST helper ──
   Using FormData + no-cors is more reliable for static/file-hosted websites. */
async function postToFormspree(data) {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    formData.append(key, value || '');
  });

  await fetch(`https://formspree.io/f/${SETTINGS.formspreeId}`, {
    method: 'POST',
    body: formData,
    mode: 'no-cors',
  });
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
  showModal('Redirecting to WhatsApp ✦', 'Your message is ready — just hit send in WhatsApp!');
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
