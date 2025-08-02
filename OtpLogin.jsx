import React, { useState } from 'react';
import axios from 'axios';

const OtpLogin = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [step, setStep] = useState(1);
  const [message, setMessage] = useState('');

  const sendOtp = async () => {
    try {
      await axios.post('http://localhost:5000/send-otp', { email });
      setStep(2);
      setMessage('OTP sent to your email.');
    } catch (err) {
      setMessage('Failed to send OTP.');
    }
  };

  const verifyOtp = async () => {
    try {
      const res = await axios.post('http://localhost:5000/verify-otp', { email, otp });
      setMessage(res.data.message);
    } catch (err) {
      setMessage(err.response.data.message || 'OTP verification failed.');
    }
  };

  return (
    <div className="p-6 max-w-sm mx-auto bg-white rounded-xl shadow-md space-y-4">
      <h1 className="text-xl font-bold">Login with OTP</h1>
      {step === 1 && (
        <>
          <input
            type="email"
            placeholder="Enter your email"
            className="border p-2 w-full"
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="bg-blue-500 text-white px-4 py-2 rounded" onClick={sendOtp}>
            Send OTP
          </button>
        </>
      )}
      {step === 2 && (
        <>
          <input
            type="text"
            placeholder="Enter OTP"
            className="border p-2 w-full"
            onChange={(e) => setOtp(e.target.value)}
          />
          <button className="bg-green-500 text-white px-4 py-2 rounded" onClick={verifyOtp}>
            Verify OTP
          </button>
        </>
      )}
      <p className="text-sm text-gray-700">{message}</p>
    </div>
  );
};

export default OtpLogin;
