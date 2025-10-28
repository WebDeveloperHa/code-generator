// pages/index.js
import { useState } from 'react';
import Head from 'next/head';
import Image from 'next/image';
import axios from 'axios';
import { useRouter } from 'next/router';

export default function Home() {
  const [invitationCode, setInvitationCode] = useState('');
  const [isValid, setIsValid] = useState(null);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsValid(null); // Reset state
    try {
      // API call to the Laravel backend for validation
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/validate-code`, { code: invitationCode });
      if (response.data.isValid) {
        // Redirect to the booking page with the validated code
        router.push(`/book?code=${invitationCode}`);
      } else {
        setIsValid(false);
      }
    } catch (error) {
      setIsValid(false);
      console.error("Validation error:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800 flex flex-col items-center justify-center p-4">
      <Head>
        <title>Nextbase CES 2026</title>
      </Head>

      <div className="bg-white rounded-lg shadow-xl p-8 max-w-xl w-full text-center border-t-4 border-nextbase-blue">
        <Image src="/nextbase-logo.svg" alt="Nextbase Logo" width={200} height={50} className="mx-auto mb-6" />
        <h1 className="text-3xl font-bold text-nextbase-dark mb-2">CES 2026 Private Ride Booking</h1>
        <p className="text-gray-500 mb-8">Enter your exclusive invitation code to book your private car ride during the event.</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={invitationCode}
            onChange={(e) => setInvitationCode(e.target.value)}
            placeholder="Your invitation code"
            className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-nextbase-blue"
            required
          />
          <button
            type="submit"
            className="w-full bg-nextbase-blue text-white font-bold py-3 px-4 rounded-md hover:bg-nextbase-dark transition-colors duration-300"
          >
            Continue
          </button>
          {isValid === false && (
            <p className="text-red-500 mt-2">Invalid code. Please check your invitation and try again.</p>
          )}
        </form>
      </div>
    </div>
  );
}