💄 TASYDGE LUX HAIR HUB — Website

> Official website for **Tasydge Lux Hair Hub** — a luxury beauty & wellness hair salon offering premium Vietnamese hair, braids, weaves, steam podding, and more.

---

🌐 Live Site

🔗 [Visit the site](https://tasydgeluxhairhub.netlify.app) ← *update this link once live*

---

📁 File Structure

```
tasydge-lux-hair-hub/
│
├── index.html      → All the content (text, sections, structure)
├── style.css       → All colours, fonts, and design
├── script.js       → Booking logic, WhatsApp, Formspree email
└── README.md       → This file
```

---

 ✏️ How to Make Changes

 Viewing changes locally
1. Open the folder on your computer
2. Double-click `index.html` — it opens in your browser
3. Edit any file, save it
4. Press **F5** in the browser to see your changes instantly

 Pushing changes to the live site
1. Go to your GitHub repo
2. Click the file you want to edit
3. Click the ✏️ **pencil icon** to edit
4. Make your changes → click **Commit changes**
5. Netlify automatically republishes the site within seconds ✅



🛠️ Common Edits

 Change a price
Open `index.html` → find the service card → edit the `K` amount:
```html
<div class="service-price">From K150</div>
```

Change colours
Open `style.css` → edit the values at the very top inside `:root { }`:
```css
--gold: #c9a84c;   /* change this to any colour */
--black: #0a0a0a;  /* main background */
```

 Add a photo to the gallery
1. Upload your photo to the GitHub repo (same folder)
2. In `index.html` find a gallery placeholder block and replace it:
```html
<!-- BEFORE -->
<div class="gallery-placeholder">💇‍♀️<span>Add Photo Here</span></div>

<!-- AFTER -->
<img src="your-photo-name.jpg" alt="Vietnamese Hair Bundle">
```

Add a new service
Copy any `service-card` block in `index.html` and fill in your details:
```html
<div class="service-card">
  <span class="service-icon">🌸</span>
  <h3 class="service-name">Service Name</h3>
  <p class="service-desc">Description of the service.</p>
  <div class="service-price">From KXXX</div>
</div>
```

---

📬 How Bookings Work

When a client submits the booking form, two things happen simultaneously:

| Channel | What happens |
|---|---|
| **WhatsApp** | Opens WhatsApp with all their details pre-filled — just tap Send |
| **Email** | Booking lands in your inbox via Formspree |

Formspree (email)
- Form ID: `meepgoke`
- Dashboard: [formspree.io](https://formspree.io)
- Log in to see all bookings, change the receiving email, or set up notifications

WhatsApp
- Number is set in `script.js` inside `SETTINGS.whatsappNumber`
- Format: country code + number, no spaces e.g. `260977123456`


📞 Contact & Social

Update these in `index.html` (search for ★ EDIT comments):

| Detail | Where to update |
|---|---|
| WhatsApp number | Contact section + booking note + footer |
| Instagram handle | Contact section + footer |
| Address | Contact section |
| Opening hours | Contact section |

---

 🚀 Deployment

- **Hosting:** [Netlify](https://netlify.com) — free plan
- **Repo:** GitHub (this repo)
- **Auto-deploy:** Every push to `main` branch goes live automatically

 To deploy manually (first time)
1. Push all files to this GitHub repo
2. Log into Netlify with GitHub
3. New Site → Import from GitHub → select this repo → Deploy

---

🧰 Built With

- Pure HTML, CSS & JavaScript — no frameworks, no dependencies
- [Google Fonts](https://fonts.google.com) — Cinzel, Cormorant Garamond, Lato
- [Formspree](https://formspree.io) — email form handling
- [Netlify](https://netlify.com) — hosting & deployment.
