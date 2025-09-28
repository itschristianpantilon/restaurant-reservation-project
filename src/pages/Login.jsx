     
import React, { useState } from "react";
import { auth } from "../config/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import ReCAPTCHA from "react-google-recaptcha";
import emailjs from "@emailjs/browser";
import { bg1, bg2 } from "../assets";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [userOtp, setUserOtp] = useState("");
  const [step, setStep] = useState("login"); // login | verify
  const [error, setError] = useState("");
  const [recaptchaVerified, setRecaptchaVerified] = useState(false);

  const sitekey = "6Leb0AsrAAAAADZ2QEoVhqUMMqhMPh5Mh2aTbeeX";

  // ✅ Hardcoded EmailJS credentials
  const emailJSServiceID = "service_lmf3sjm";
  const emailJSTemplateID = "template_dvy3smm";
  const emailJSPublicKey = "HM34DDHerWhMzkIF4";

  const navigate = useNavigate();

  const handleRecaptchaChange = () => {
    setRecaptchaVerified(true);
  };

  const sendOtpToEmail = async (generatedOtp) => {
    const templateParams = {
      to_email: email,
      otp_code: generatedOtp,
    };

    try {
      const response = await emailjs.send(
        emailJSServiceID,
        emailJSTemplateID,
        templateParams,
        emailJSPublicKey
      );
      console.log("Email sent successfully:", response);
    } catch (err) {
      console.error("EmailJS Error:", err);
      setError(`Failed to send OTP email. Error: ${err.text || err.message}`);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    if (!recaptchaVerified) {
      return setError("Please complete the reCAPTCHA.");
    }

    try {
      await signInWithEmailAndPassword(auth, email, password);
      const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
      setOtp(generatedOtp);
      await sendOtpToEmail(generatedOtp);
      setStep("verify");
    } catch (error) {
      console.error("Login Error:", error);
      setError("Invalid email or password");
    }
  };

  const handleOtpVerification = (e) => {
    e.preventDefault();
    if (userOtp === otp) {
      navigate("/admin");
    } else {
      setError("Invalid OTP. Please try again.");
    }
  };

  return (
    <div 
    className="flex justify-center items-center min-h-screen bg-cover bg-center bg-no-repeat"
    style={{ backgroundImage: `url(${bg1})` }}>
      <div className="px-10 py-20 bg-white rounded-lg shadow-md w-full max-w-lg">
        {step === "login" && (
          <>
            <h2 className="text-2xl font-bold mb-4 text-center">BONS Admin Login</h2>
            {error && <p className="text-red-500">{error}</p>}
            <form onSubmit={handleLogin}>
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full p-4 mb-2 border my-2"
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-4 mb-2 border my-2"
                required
              />

              <div className="flex justify-center items-center my-2">
                <ReCAPTCHA sitekey={sitekey} onChange={handleRecaptchaChange} />
              </div>
              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-2 mt-2 font-medium text-lg"
              >
                Login
              </button>
            </form>
          </>
        )}

        {step === "verify" && (
          <>
            <h2 className="text-xl font-bold mb-4">Enter OTP</h2>
            <p className="text-sm mb-2">An OTP has been sent to your email.</p>
            {error && <p className="text-red-500 text-sm font-medium">{error}</p>}
            <form onSubmit={handleOtpVerification}>
              <input
                type="text"
                placeholder="Enter OTP"
                value={userOtp}
                onChange={(e) => setUserOtp(e.target.value)}
                className="w-full p-4 mb-2 border bg-slate-100 my-4"
                required
              />
              <button
                type="submit"
                className="w-full bg-orange-500 text-white py-2 mt-4 font-medium text-base"
              >
                Verify OTP
              </button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

export default Login;
