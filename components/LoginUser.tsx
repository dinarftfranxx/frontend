'use client';

import React, { useState } from 'react'; // Tambah useState
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { auth } from '@/lib/firebase'; // Impor auth dari file util Firebase
import { signInWithEmailAndPassword } from 'firebase/auth'; // Impor fungsi login

const LoginUsers = ({ onClose, onLogin, onSwitchToSignUp }: { onClose: () => void; onLogin: () => void; onSwitchToSignUp: () => void }) => {
  const router = useRouter();
  const [email, setEmail] = useState(''); // Tambah state untuk email
  const [password, setPassword] = useState(''); // Tambah state untuk password
  const [error, setError] = useState<string | null>(null); // Tambah state untuk error

  const handleGoogleLogin = () => {
    // Placeholder untuk Google Login (bisa diperluas dengan signInWithPopup)
    onLogin(); // tandai udah login
    onClose(); // tutup modal setelah login
    // Untuk Google Login beneran, tambahkan:
    // import { GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
    // const provider = new GoogleAuthProvider();
    // signInWithPopup(auth, provider).then((result) => {
    //   const user = result.user;
    //   onLogin();
    //   onClose();
    // }).catch((err) => setError(err.message));
  };

  const handleLogin = async (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    event.preventDefault();
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password); // Login dengan Firebase
      const user = userCredential.user;
      // Dapatkan ID token untuk dikirim ke backend
      const idToken = await user.getIdToken();
      // Kirim token ke backend untuk verifikasi (opsional tapi direkomendasikan)
      await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
      });
      onLogin(); // Mark as logged in
      onClose(); // Tutup modal
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message); // Tampilkan error jika login gagal
      } else {
        setError('Login failed'); // Fallback error message
      }
    }
  };

  return (
    <div
      className="absolute w-[400px] h-[500px] flex flex-col items-center justify-center bg-white p-6 top-[55px] left-1/2 transform -translate-x-1/2 rounded-[25px] shadow-lg z-20"
      style={{ backgroundColor: 'rgba(255, 255, 255, 1)' }}
    >
      {/* Tombol close (tidak diubah) */}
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
            type="email"
            placeholder="Email"
            value={email} // Tambah value dari state
            onChange={(e) => setEmail(e.target.value)} // Tambah onChange
            className="border border-gray-300 rounded-md p-2 mb-4 w-70 absolute top-[120px]"
          />
          <input
            type="password"
            placeholder="Password"
            value={password} // Tambah value dari state
            onChange={(e) => setPassword(e.target.value)} // Tambah onChange
            className="mt-45 border border-gray-300 rounded-md p-2 mb-4 w-70 absolute"
          />
        </div>
        {error && <p className="text-red-500 text-xs">{error}</p>} {/* Tampilkan error */}
        <div className='flex flex-col items-center ml-[-120px] mt-30'>
          <h1 className='text-gray-600 text-xs'>Don&#39;t have an account?</h1>
          <button 
            onClick={onSwitchToSignUp}
            className='absolute text-blue-500 text-xs mt-0 right-[-2px]'
          >
            Sign Up
          </button>
        </div>
      </div>
      <div className="flex flex-col items-center gap-4 mt-[-130px]">
        <button
          onClick={handleLogin}
          className="relative w-56 flex items-center justify-center gap-3 bg-[#E0A6FE] text-white px-6 py-3 rounded-full font-semibold shadow-md hover:bg-[#AB4CDC] transition"
        >
          Login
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

export default LoginUsers;