import { useState } from 'react';
import { Link } from 'react-router-dom';

export function ForgotPassword() {
  const [sent, setSent] = useState(false);

  return (
    <div className="pt-[110px] pb-24 px-5 bg-[#F8F7F3] min-h-screen">
      <div className="max-w-md mx-auto bg-white border border-[#E8E5DE] p-8 sm:p-10 space-y-6">
        <div className="text-center space-y-2">
          <p className="eyebrow">Demo Client Portal</p>
          <h1 className="font-display text-4xl">Reset Password</h1>
        </div>
        {sent ? (
          <p className="text-sm text-center text-[#555555] bg-[#F8F7F3] border border-[#E8E5DE] p-4">
            Demonstration message: if connected to an auth backend, a reset link would be emailed.
          </p>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-4">
            <input type="email" required placeholder="Enter your email" className="w-full border border-[#E8E5DE] bg-[#F8F7F3]/60 px-3.5 py-2.5 text-sm focus:outline-none focus:border-[#C2A16A]" />
            <button type="submit" className="btn-luxury-primary w-full">Send Reset Link</button>
          </form>
        )}
        <p className="text-center text-xs pt-3 border-t border-[#F2EEE6]">
          <Link to="/login" className="underline underline-offset-4">Back to Sign In</Link>
        </p>
      </div>
    </div>
  );
}
