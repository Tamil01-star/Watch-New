import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';

export function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="pt-[64px] sm:pt-[72px] bg-white min-h-screen">
      <div className="bg-[#F8F7F3] border-b border-[#E8E5DE] py-14">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <p className="eyebrow">Private Concierge</p>
          <h1 className="font-display text-4xl sm:text-5xl mt-1">Contact Us</h1>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-14 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-7">
          {submitted ? (
            <div className="border border-[#E8E5DE] bg-[#F8F7F3] p-10 space-y-4 text-center">
              <CheckCircle2 className="w-8 h-8 text-[#C2A16A] mx-auto" />
              <h2 className="font-display text-3xl">Message Recorded (Demo)</h2>
              <p className="text-sm text-[#666666]">
                Thank you for reaching out. This frontend demo does not send real emails.
              </p>
              <button type="button" onClick={() => setSubmitted(false)} className="btn-luxury-secondary">
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Your Name *" className="border border-[#E8E5DE] bg-[#F8F7F3]/50 px-4 py-3 text-sm focus:outline-none focus:border-[#C2A16A]" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email Address *" className="border border-[#E8E5DE] bg-[#F8F7F3]/50 px-4 py-3 text-sm focus:outline-none focus:border-[#C2A16A]" />
              </div>
              <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" className="w-full border border-[#E8E5DE] bg-[#F8F7F3]/50 px-4 py-3 text-sm focus:outline-none focus:border-[#C2A16A]" />
              <textarea rows={5} required value={message} onChange={(e) => setMessage(e.target.value)} placeholder="How can our concierge assist you? *" className="w-full border border-[#E8E5DE] bg-[#F8F7F3]/50 px-4 py-3 text-sm focus:outline-none focus:border-[#C2A16A]" />
              <button type="submit" className="btn-luxury-primary">Send Message</button>
            </form>
          )}
        </div>

        <div className="lg:col-span-5 bg-[#F8F7F3] border border-[#E8E5DE] p-8 space-y-6 h-fit">
          <h2 className="font-display text-3xl">Kala Ghoda Atelier</h2>
          <div className="space-y-4 text-sm text-[#555555]">
            <p className="flex items-start gap-3"><MapPin className="w-4 h-4 text-[#C2A16A] mt-0.5 shrink-0" /> Kala Ghoda Design District, Fort, Mumbai 400001</p>
            <p className="flex items-center gap-3"><Mail className="w-4 h-4 text-[#C2A16A] shrink-0" /> concierge@watchnew.in</p>
            <p className="flex items-center gap-3"><Phone className="w-4 h-4 text-[#C2A16A] shrink-0" /> +91 (22) 4000 1890 · Mon–Sat, 10 AM–7 PM</p>
          </div>
        </div>
      </div>
    </div>
  );
}
