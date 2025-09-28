import React, { useState } from 'react';
import { database, ref, push } from '../config/firebase'; // Import Firebase database
import emailjs from "@emailjs/browser";
import ReCAPTCHA from "react-google-recaptcha";
import bgImage from '../assets/bg2.jpg'; // relative to your file location


function Reservation() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 1,
    specialRequests: '',
    status: 'Pending',
  });

  const [captchaValue, setCaptchaValue] = useState(null);
  const [captchaError, setCaptchaError] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const handleTermsChange = (e) => {
  setAcceptedTerms(e.target.checked);
};

const toggleTermsVisibility = () => {
  setShowTerms(prev => !prev);
};

const termsContent = `
By proceeding with this reservation, you agree to the following:

1. You will arrive on time for your reserved table.
2. If you are more than 15 minutes late without notice, the reservation may be released.
3. You will notify the restaurant of any changes or cancellations as early as possible.
4. Your contact information may be used to confirm your reservation or inform you of changes.
5. We respect your privacy and will not share your personal data with third parties.

Please ensure that all details are accurate before confirming your reservation.
`;



const handleCaptchaChange = () => {
  setCaptchaValue(true);
};


  const emailJSServiceID = "service_lmf3sjm";
  const emailJSTemplateID = "template_pv6vfx4";
  const emailJSPublicKey = "HM34DDHerWhMzkIF4";


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!captchaValue) {
      setCaptchaError("Please verify that you're not a robot.");
      return;
    } else {
      setCaptchaError(""); // Clear if previously set
    }
    

    try {
      await push(ref(database, "reservations"), formData);
          // Send confirmation email
      await emailjs.send(
        emailJSServiceID,
        emailJSTemplateID,
        formData,
        emailJSPublicKey
      );

      alert("Reservation submitted successfully!");

      // Reset form after submission
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        guests: 1,
        specialRequests: '',
        
      });

    } catch (error) {
      console.error("Error submitting reservation:", error);
      alert("Failed to submit reservation. Please try again.");
    }
  };

  return (
    <div className="bg-[url('/src/assets/bg2.jpg')] bg-cover bg-center bg-no-repeat flex flex-col sm:flex-row items-center justify-evenly py-10" id="reserve">
      <div className="max-w-xl text-white">
        <h1 className="sm:text-4xl text-lg font-semibold">
          Reserve Your Seats to Confirm if You Come with Your Family
        </h1>
        <p className="flex-wrap text-lg font-thin py-4">
          Secure your seats in advance to ensure a comfortable dining experience with your loved ones. 
          Whether it's a family gathering, a special celebration, or a casual meal together, 
          reserving ahead guarantees you a hassle-free and enjoyable time. 
          Book now and make lasting memories with those who matter most!
        </p>
      </div>
      <div className="max-w-xl py-9 px-8 bg-white/70 w-1/4 shadow-md">
        <h2 className="text-2xl font-bold text-black mb-6">Table Reservation</h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-2">
            <label className="block text-black mb-1">Full Name</label>
            <input type="text" name="name" value={formData.name} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 focus:ring-2 focus:ring-orange-500" required />
          </div>

          <div className="mb-2">
            <label className="block text-black mb-1">Email</label>
            <input type="email" name="email" value={formData.email} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 focus:ring-2 focus:ring-orange-500" required />
          </div>

          <div className="mb-2">
            <label className="block text-black mb-1">Phone Number</label>
            <input type="tel" name="phone" value={formData.phone} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 focus:ring-2 focus:ring-orange-500" required />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-2">
            <div>
              <label className="block text-black mb-1">Date</label>
              <input type="date" name="date" value={formData.date} onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 focus:ring-2 focus:ring-orange-500" required />
            </div>
            <div>
              <label className="block text-black mb-1">Time</label>
              <input type="time" name="time" value={formData.time} onChange={handleChange}
                className="w-full px-3 py-2 border border-gray-300 focus:ring-2 focus:ring-orange-500" required />
            </div>
          </div>

          <div className="mb-2">
            <label className="block text-black mb-1">Number of Guests</label>
            <select name="guests" value={formData.guests} onChange={handleChange}
              className="w-full px-3 py-2 border border-gray-300 focus:ring-2 focus:ring-orange-500">
              {[1, 2, 3, 4, 5, 6, 7, 8].map(num => (
                <option key={num} value={num}>{num} {num === 1 ? 'person' : 'people'}</option>
              ))}
            </select>
          </div>

          <div className="mb-3">
            <label className="block text-black mb-1">Special Requests</label>
            <textarea name="specialRequests" value={formData.specialRequests} onChange={handleChange} rows="3"
              className="w-full px-3 py-2 border border-gray-300 focus:ring-2 focus:ring-orange-500"></textarea>
          </div>

          <div className="mb-4 flex items-start space-x-2">
            <input
              type="checkbox"
              id="terms"
              checked={acceptedTerms}
              onChange={handleTermsChange}
              className="mt-1"
            />
            <label htmlFor="terms" className="text-black text-sm">
              I accept the <button type="button" onClick={toggleTermsVisibility} className="text-orange-500 underline">Terms and Agreement</button>
            </label>
          </div>

          {showTerms && (
            <div className="mb-4 p-4 bg-gray-100 border border-gray-300 rounded text-sm text-black max-h-60 overflow-y-auto whitespace-pre-wrap">
              {termsContent}
            </div>
          )}
  
          
          <button
            type="submit"
            disabled={!acceptedTerms}
            className={`w-full py-2 px-4 rounded-md transition duration-300 
              ${acceptedTerms ? "bg-orange-500 hover:bg-orange-600 text-white" : "bg-gray-400 text-gray-700 cursor-not-allowed"}`}
          >
            Confirm Reservation
          </button>


          {captchaError && (
  <p className="text-red-600 text-sm mt-2 font-medium">{captchaError}</p>
)}

      <div className='mt-3 flex justify-center items-center'>
          <ReCAPTCHA
            sitekey="6Leb0AsrAAAAADZ2QEoVhqUMMqhMPh5Mh2aTbeeX"
            onChange={handleCaptchaChange}
          />
      </div>

        </form>
      </div>
    </div>
  );
}

export default Reservation;
