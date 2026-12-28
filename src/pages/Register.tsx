import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDemoAuth } from '../context/DemoAuthContext';

export function Register() {
  const { demoLogin } = useDemoAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    demoLogin(email, name);
    navigate('/account');
  };

  return (
    <div className="pt-[110px] pb-24 px-5 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-md mx-auto bg-white border border-[#E8E5DE] p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <p className="eyebrow">Demo Client Portal</p>
          <h1 className="font-display text-4xl">Create Account</h1>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full Name" className="w-full border border-[#E8E5DE] bg-[#F8F7F3]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]" />
          <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address" className="w-full border border-[#E8E5DE] bg-[#F8F7F3]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]" />
          <input type="password" required placeholder="Password" className="w-full border border-[#E8E5DE] bg-[#F8F7F3]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]" />
          <button type="submit" className="btn-luxury-primary w-full">Register (Demo)</button>
        </form>
        <p className="text-center text-xs pt-3 border-t border-[#F2EEE6]">
          Already registered? <Link to="/login" className="underline underline-offset-4">Sign in</Link>
        </p>
      </div>
    </div>
  );
}
