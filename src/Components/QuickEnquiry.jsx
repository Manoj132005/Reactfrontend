
import React, { useState } from 'react';
import './QuickEnquiry.css';

function QuickEnquiry() {
  const [open, setOpen] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you! Your enquiry has been submitted.');
    setOpen(false);
  };

  return (
    <>
      <button
        className="quick-enquiry-btn"
        onClick={() => setOpen(!open)}
      >
        {open ? '✕ Close' : '💬 Quick Enquiry'}
      </button>

      {open && (
        <div className="enquiry-popup">
          <h2>Quick Enquiry</h2>
          <p>Interested in our gadgets? Contact us!</p>

          <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Email Address" required />
            <input type="tel" placeholder="Phone Number" required />
            <select required defaultValue="">
              <option value="" disabled>Select Product</option>
              <option>Laptop</option>
              <option>Mobile</option>
              <option>Headphones</option>
              <option>Smartwatch</option>
              <option>Keyboard</option>
              <option>Other</option>
            </select>
            <textarea placeholder="Your Message" required />

            <button type="submit">Submit Enquiry</button>
          </form>
        </div>
      )}
    </>
  );
}

export default QuickEnquiry;
