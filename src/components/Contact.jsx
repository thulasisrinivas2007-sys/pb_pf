import React, { useState } from 'react';
import { Mail, Github, Linkedin, Copy, Check, Send, MapPin, MessageSquare, Sparkles } from 'lucide-react';
import { personalData } from '../data/portfolioData.js';

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [submittedMessage, setSubmittedMessage] = useState(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalData.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (err) {
      console.error('Failed to copy text', err);
    }
  };

  const validateForm = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Please provide your name.';
    if (!formData.email.trim()) {
      errs.email = 'Please provide your email address.';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errs.email = 'Please provide a valid email format.';
    }
    if (!formData.message.trim()) errs.message = 'Please enter your message.';
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    // Prepare mailto link with encoded parameters
    const subject = encodeURIComponent(formData.subject || `Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Hi Rakshitha,\n\nName: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );
    const mailtoUrl = `mailto:${personalData.contact.email}?subject=${subject}&body=${body}`;

    setSubmittedMessage({
      name: formData.name,
      mailtoUrl: mailtoUrl
    });
  };

  return (
    <section id="contact" className="relative py-24 lg:py-32 bg-[#080D1C] overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#8B5CF6]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="inline-flex items-center gap-2 font-mono text-xs tracking-wider text-[#38BDF8] uppercase">
            <span>07 / GET IN TOUCH</span>
            <span className="w-8 h-[1px] bg-[#38BDF8]/40" />
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
            Have an Idea? Let's Build Something Meaningful.
          </h2>
          <p className="text-base sm:text-lg text-[#94A3B8] max-w-2xl leading-relaxed">
            I'm always interested in connecting with fellow developers, students, mentors, and people who enjoy exploring technology and creative ideas.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Contact Information */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Primary Email Card */}
            <div className="cyber-glass rounded-2xl p-6 border border-[#8B5CF6]/30 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-[#8B5CF6]/20 border border-[#8B5CF6]/40 flex items-center justify-center text-[#d0bcff]">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs text-[#38BDF8]">DIRECT INBOX</span>
              </div>

              <div>
                <span className="font-mono text-xs text-[#94A3B8] uppercase tracking-wider">
                  Email Address
                </span>
                <p className="font-mono text-sm sm:text-base text-white mt-1 break-all">
                  {personalData.contact.email}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${personalData.contact.email}`}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-display font-medium text-white bg-gradient-to-r from-[#8B5CF6] to-[#6d3bd7] hover:opacity-95 shadow-md shadow-[#8B5CF6]/20 transition-opacity"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send Direct Email</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-mono text-[#dee1f7] bg-[#151C2E] hover:bg-white/10 border border-white/10 transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#10B981]" />
                      <span className="text-[#10B981]">Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-[#94A3B8]" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Channels Bento Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              
              {/* GitHub */}
              <a
                href={personalData.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-glass rounded-xl p-5 border border-white/10 hover:border-[#8B5CF6]/50 transition-all flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#151C2E] border border-white/10 flex items-center justify-center text-white group-hover:text-[#38BDF8] transition-colors shrink-0">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-semibold text-sm text-white group-hover:text-[#d0bcff] transition-colors">
                    GitHub
                  </div>
                  <div className="font-mono text-[11px] text-[#94A3B8]">
                    @thulasisrinivas2007-sys
                  </div>
                </div>
              </a>

              {/* LinkedIn */}
              <a
                href={personalData.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="cyber-glass rounded-xl p-5 border border-white/10 hover:border-[#38BDF8]/50 transition-all flex items-center gap-3 group"
              >
                <div className="w-10 h-10 rounded-lg bg-[#151C2E] border border-white/10 flex items-center justify-center text-white group-hover:text-[#38BDF8] transition-colors shrink-0">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-display font-semibold text-sm text-white group-hover:text-[#38BDF8] transition-colors">
                    LinkedIn
                  </div>
                  <div className="font-mono text-[11px] text-[#94A3B8]">
                    Professional Profile
                  </div>
                </div>
              </a>

            </div>

            {/* Location & Status Card */}
            <div className="cyber-glass rounded-xl p-5 border border-white/10 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono text-[#38BDF8]">
                <MapPin className="w-4 h-4" />
                <span>LOCATION & AVAILABILITY</span>
              </div>
              <p className="font-display text-sm text-white">
                {personalData.contact.location}
              </p>
              <div className="flex items-center gap-2 pt-1 font-mono text-xs text-[#10B981]">
                <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                <span>{personalData.contact.availability}</span>
              </div>
            </div>

          </div>

          {/* Right Column: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <div className="cyber-glass rounded-2xl p-6 sm:p-8 border border-[#8B5CF6]/30 shadow-xl relative">
              
              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div className="flex items-center gap-2 font-mono text-xs text-white">
                  <MessageSquare className="w-4 h-4 text-[#8B5CF6]" />
                  <span>TRANSMIT A MESSAGE</span>
                </div>
                <span className="font-mono text-[11px] text-[#94A3B8]">
                  Verified Dispatch
                </span>
              </div>

              {submittedMessage ? (
                <div className="p-6 rounded-xl bg-[#080D1C] border border-[#10B981]/40 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-12 h-12 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 text-[#10B981] flex items-center justify-center mx-auto">
                    <Check className="w-6 h-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-white">
                    Thank you, {submittedMessage.name}!
                  </h3>
                  <p className="text-sm text-[#94A3B8] max-w-md mx-auto">
                    Your inquiry draft is ready. You can trigger your mail client directly with your message pre-filled to guarantee immediate dispatch.
                  </p>
                  <div className="pt-2 flex flex-wrap justify-center gap-3">
                    <a
                      href={submittedMessage.mailtoUrl}
                      className="px-5 py-2.5 rounded-lg text-xs sm:text-sm font-display font-medium text-white bg-gradient-to-r from-[#8B5CF6] to-[#38BDF8]"
                    >
                      Open in Email App
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedMessage(null);
                        setFormData({ name: '', email: '', subject: '', message: '' });
                      }}
                      className="px-4 py-2.5 rounded-lg text-xs font-mono text-[#94A3B8] hover:text-white bg-[#151C2E] border border-white/10 cursor-pointer"
                    >
                      Write Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono text-[#94A3B8] mb-1.5 uppercase tracking-wider">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Alex Johnson"
                        className={`w-full px-4 py-2.5 rounded-xl bg-[#080D1C] border text-white text-sm focus:outline-none transition-all font-mono ${
                          errors.name ? 'border-red-500/80' : 'border-white/10 focus:border-[#8B5CF6]'
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-400 font-mono mt-1">{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono text-[#94A3B8] mb-1.5 uppercase tracking-wider">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@domain.com"
                        className={`w-full px-4 py-2.5 rounded-xl bg-[#080D1C] border text-white text-sm focus:outline-none transition-all font-mono ${
                          errors.email ? 'border-red-500/80' : 'border-white/10 focus:border-[#8B5CF6]'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-400 font-mono mt-1">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label className="block text-xs font-mono text-[#94A3B8] mb-1.5 uppercase tracking-wider">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="Internship / Collaboration / Hackathon / Inquiry"
                      className="w-full px-4 py-2.5 rounded-xl bg-[#080D1C] border border-white/10 text-white text-sm focus:outline-none focus:border-[#8B5CF6] transition-all font-mono"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono text-[#94A3B8] mb-1.5 uppercase tracking-wider">
                      Message *
                    </label>
                    <textarea
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell me about your project, idea, or questions..."
                      className={`w-full px-4 py-2.5 rounded-xl bg-[#080D1C] border text-white text-sm focus:outline-none transition-all ${
                        errors.message ? 'border-red-500/80' : 'border-white/10 focus:border-[#8B5CF6]'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-xs text-red-400 font-mono mt-1">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-sm font-semibold font-display text-white bg-gradient-to-r from-[#8B5CF6] via-[#7c3aed] to-[#6d28d9] hover:from-[#9d71ff] hover:to-[#7c3aed] border border-violet-400/30 transition-all duration-200 shadow-md shadow-[#8B5CF6]/25 hover:shadow-lg hover:shadow-[#8B5CF6]/40 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>Send Message</span>
                      <Send className="w-4 h-4 text-violet-200" />
                    </button>
                    <p className="font-mono text-[11px] text-[#94A3B8] mt-2">
                      Validation enforced. Direct mail client launcher ready.
                    </p>
                  </div>
                </form>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
