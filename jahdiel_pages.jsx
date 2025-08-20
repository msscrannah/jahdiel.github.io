import { Link } from 'react-router-dom';
import { useEffect } from 'react';

export function Booking() {
  useEffect(() => {
    const bookingForm = document.getElementById('booking-form');
    const messageEl = document.getElementById('booking-msg');

    bookingForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      const name = document.getElementById('booking-name').value;
      const email = document.getElementById('booking-email').value;
      const message = document.getElementById('booking-message').value;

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
  }, []);

  return (
    <div className="bg-black text-white min-h-screen p-12">
      <h1 className="text-4xl font-bold mb-6">Book a Session</h1>
      <p className="text-gray-300 mb-6">Fill out the form below to request a modeling session, music collaboration, or style consultation with Jahdi’el.</p>
      <form id="booking-form" className="max-w-lg mx-auto flex flex-col gap-4 bg-neutral-900 p-6 rounded-2xl shadow-lg">
        <input id="booking-name" type="text" placeholder="Your Name" required className="p-3 rounded-lg bg-gray-800 text-white border border-gray-700" />
        <input id="booking-email" type="email" placeholder="Your Email" required className="p-3 rounded-lg bg-gray-800 text-white border border-gray-700" />
        <textarea id="booking-message" placeholder="Your Message" required className="p-3 rounded-lg bg-gray-800 text-white border border-gray-700 resize-none h-32"></textarea>
        <button type="submit" className="bg-white text-black rounded-2xl px-6 py-3 font-semibold hover:bg-gray-200">Submit</button>
        <p id="booking-msg" className="text-green-400 mt-2"></p>
      </form>
      <Link to="/" className="text-blue-500 underline mt-6 block text-center">Back to Home</Link>
    </div>
  );
}
