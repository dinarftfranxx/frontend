'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

const SignUpUsers = ({
  onClose,
  onLogin,
  onSwitchToLogin
}: { onClose: () => void; onLogin: () => void; onSwitchToLogin: () => void }) => {
  const handleGoogleLogin = () => {
    onLogin();
    onClose();
  };  
  const router = useRouter();

  function handleLogin(event: React.MouseEvent<HTMLButtonElement, MouseEvent>): void {
    event.preventDefault();
    onLogin(); // mark as logged in
    onClose(); // close modal after login
  }

  return (
    <div
      className="absolute w-[400px] h-[500px] flex flex-col items-center justify-center bg-white p-6 top-[55px] left-1/2 transform -translate-x-1/2 rounded-[25px] shadow-lg z-20"
      style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}
    >
      {/* Tombol close */}
      <button
        onClick={onClose}
        className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
      >
        ✕
      </button>

      <div className="flex flex-col items-center mb-40 relative">
        <Image src="/logo2.svg" alt="Logo" width={75} height={75} />
        <h1 className="mt-4 text-base font-bold text-[#333] font-['Poppins'] tracking-tight">
          &lt;indokoding/&gt;
        </h1>
        <div className="absolute top-[-13px] left-0 right-0 flex justify-center">
          <input
            type="email or username"
            placeholder="Email or Username"
            className="border border-gray-300 rounded-md p-2 mb-4 w-70 absolute top-[120px]" // Geser ke atas
          />
          <input
            type="password"
            placeholder="Password"
            className="mt-45 border border-gray-300 rounded-md p-2 mb-4 w-70 absolute" // Geser ke atas
          />
        </div>
        <div className='flex flex-col items-center ml-[-120px] mt-30'>
          <h1 className='text-gray-600 text-xs'>Already have an account?</h1>
          <button 
            onClick={onSwitchToLogin}
            className='absolute text-blue-500 text-xs mt-0 right-[-2px]'
          >
            Login
          </button>
        </div>
      </div>
      <div className="flex flex-col items-center gap-4 mt-[-130px]">
        <button
          onClick={(onSwitchToLogin)}
          className="relative w-56 flex items-center justify-center gap-3 bg-[#E0A6FE] text-white px-6 py-3 rounded-full font-semibold shadow-md hover:bg-[#AB4CDC] transition"
        >
          Sign Up
        </button>
        <button
          onClick={handleGoogleLogin}
          className="flex items-center justify-center gap-3 bg-[#E0A6FE] text-white px-6 py-3 rounded-full font-semibold shadow-md hover:bg-[#AB4CDC] transition"
        >
          <Image src="/google.svg" alt="Google" width={20} height={20} />
          Login with Google
        </button>
      </div>
      <p className="absolute bottom-4 text-gray-400 text-xs">©2018 by indokoding</p>
    </div>
  );
};

export default SignUpUsers;