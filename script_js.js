// script.js

// Mailchimp Newsletter Form
const newsletterForm = document.getElementById('newsletter-form');
newsletterForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const email = document.getElementById('mc-email').value;
    const messageEl = document.getElementById('newsletter-message');

    try {
        const res = await fetch('https://<DC>.api.mailchimp.com/3.0/lists/YOUR_AUDIENCE_ID/members', {
            method: 'POST',
            headers: {
                'Authorization': 'apikey YOUR_API_KEY',
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                email_address: email,
                status: 'subscribed'
            })
        });
        if (res.ok) {
            messageEl.innerText = '✅ Thanks for subscribing!';
            newsletterForm.reset();
        } else {
            messageEl.innerText = '⚠️ Subscription failed. Try again.';
        }
    } catch (err) {
        messageEl.innerText = '⚠️ Network error. Try again.';
    }
});

// Booking Form
const bookingForm = document.getElementById('booking-form');
bookingForm.addEventListener('submit', async function(e) {
    e.preventDefault();
    const name = document.getElementById('booking-name').value;
    const email = document.getElementById('booking-email').value;
    const message = document.getElementById('booking-message').value;
    const messageEl = document.getElementById('booking-msg');

    try {
        const res = await fetch('YOUR_GOOGLE_SCRIPT_WEBAPP_URL', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ name, email, message })
        });
        const data = await res.json();
        if (data.result === 'success') {
            messageEl.innerText = '✅ Inquiry sent! We’ll get back to you soon.';
            bookingForm.reset();
        } else {
            messageEl.innerText = '⚠️ Failed to send. Try again.';
        }
    } catch (err) {
        messageEl.innerText = '⚠️ Network error. Try again.';
    }
});
