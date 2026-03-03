'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { DayPicker } from 'react-day-picker';
import { format } from 'date-fns';
import { Calendar, Clock, User, Mail, MessageSquare, CheckCircle2 } from 'lucide-react';
import 'react-day-picker/dist/style.css';

const services = [
  { id: 'portrait', name: 'Portrait Session', duration: '2 Hours', price: '$400' },
  { id: 'editorial', name: 'Editorial Shoot', duration: 'Half Day', price: '$800' },
  { id: 'wedding', name: 'Wedding Package', duration: 'Full Day', price: '$3500' },
  { id: 'commercial', name: 'Commercial Campaign', duration: 'Custom', price: 'Custom' },
];

export default function BookingForm() {
  const [step, setStep] = useState(1);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(undefined);
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section id="booking" className="py-32 px-6 bg-[#0a0a0a] border-t border-white/5">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-serif text-5xl md:text-7xl font-light tracking-tighter mb-4">
            Book a <span className="italic text-white/70">Session</span>
          </h2>
          <p className="text-white/50 max-w-md mx-auto text-sm leading-relaxed">
            Let&apos;s create something beautiful together. Select a service, choose a date, and we&apos;ll get in touch to finalize the details.
          </p>
        </div>

        {isSuccess ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#111] border border-white/10 rounded-2xl p-12 text-center"
          >
            <CheckCircle2 className="w-16 h-16 text-white/80 mx-auto mb-6" />
            <h3 className="font-serif text-3xl mb-4">Request Received</h3>
            <p className="text-white/60 mb-8">
              Thank you for your interest. We&apos;ll be in touch shortly to confirm your booking details.
            </p>
            <button
              onClick={() => {
                setIsSuccess(false);
                setStep(1);
                setSelectedDate(undefined);
                setSelectedService(null);
              }}
              className="px-8 py-4 bg-white text-black rounded-full text-sm uppercase tracking-widest hover:bg-white/90 transition-colors"
            >
              Book Another Session
            </button>
          </motion.div>
        ) : (
          <div className="bg-[#111] border border-white/10 rounded-2xl p-8 md:p-12">
            {/* Progress Bar */}
            <div className="flex items-center justify-between mb-12 relative">
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-[1px] bg-white/10 z-0" />
              <div
                className="absolute left-0 top-1/2 -translate-y-1/2 h-[1px] bg-white z-0 transition-all duration-500"
                style={{ width: `${((step - 1) / 2) * 100}%` }}
              />
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center text-xs transition-colors duration-300 ${
                    step >= i ? 'bg-white text-black' : 'bg-[#111] border border-white/20 text-white/50'
                  }`}
                >
                  {i}
                </div>
              ))}
            </div>

            {/* Step 1: Services */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="font-serif text-2xl mb-8">Select a Service</h3>
                <div className="grid sm:grid-cols-2 gap-4">
                  {services.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setSelectedService(service.id)}
                      className={`text-left p-6 rounded-xl border transition-all duration-300 ${
                        selectedService === service.id
                          ? 'border-white bg-white/5'
                          : 'border-white/10 hover:border-white/30 hover:bg-white/5'
                      }`}
                    >
                      <h4 className="font-serif text-xl mb-2">{service.name}</h4>
                      <div className="flex items-center gap-4 text-xs text-white/50 uppercase tracking-wider">
                        <span className="flex items-center gap-1"><Clock size={14} /> {service.duration}</span>
                        <span>{service.price}</span>
                      </div>
                    </button>
                  ))}
                </div>
                <div className="mt-12 flex justify-end">
                  <button
                    onClick={handleNext}
                    disabled={!selectedService}
                    className="px-8 py-4 bg-white text-black rounded-full text-sm uppercase tracking-widest disabled:opacity-50 transition-opacity"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 2: Date Selection */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="font-serif text-2xl mb-8">Choose a Date</h3>
                <div className="flex flex-col md:flex-row gap-12">
                  <div className="flex-1 bg-[#0a0a0a] p-6 rounded-xl border border-white/5 flex justify-center">
                    <style>{`
                      .rdp { --rdp-cell-size: 40px; --rdp-accent-color: #fff; --rdp-background-color: #222; margin: 0; }
                      .rdp-day_selected, .rdp-day_selected:focus-visible, .rdp-day_selected:hover { color: #000; background-color: #fff; }
                      .rdp-button:hover:not([disabled]):not(.rdp-day_selected) { background-color: #222; }
                      .rdp-day_today { font-weight: bold; color: #fff; }
                    `}</style>
                    <DayPicker
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      disabled={{ before: new Date() }}
                      className="text-white"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <div className="bg-white/5 p-6 rounded-xl border border-white/10">
                      <h4 className="text-sm uppercase tracking-widest text-white/50 mb-4">Selected Date</h4>
                      {selectedDate ? (
                        <div className="flex items-center gap-3">
                          <Calendar className="text-white/70" />
                          <span className="font-serif text-2xl">{format(selectedDate, 'MMMM do, yyyy')}</span>
                        </div>
                      ) : (
                        <p className="text-white/30 italic">No date selected</p>
                      )}
                    </div>
                  </div>
                </div>
                <div className="mt-12 flex justify-between">
                  <button
                    onClick={handleBack}
                    className="px-8 py-4 border border-white/20 rounded-full text-sm uppercase tracking-widest hover:bg-white/10 transition-colors"
                  >
                    Back
                  </button>
                  <button
                    onClick={handleNext}
                    disabled={!selectedDate}
                    className="px-8 py-4 bg-white text-black rounded-full text-sm uppercase tracking-widest disabled:opacity-50 transition-opacity"
                  >
                    Continue
                  </button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Details */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
              >
                <h3 className="font-serif text-2xl mb-8">Your Details</h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-white/50 flex items-center gap-2">
                        <User size={14} /> Full Name
                      </label>
                      <input
                        required
                        type="text"
                        className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-white transition-colors"
                        placeholder="Jane Doe"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs uppercase tracking-widest text-white/50 flex items-center gap-2">
                        <Mail size={14} /> Email Address
                      </label>
                      <input
                        required
                        type="email"
                        className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-white transition-colors"
                        placeholder="jane@example.com"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs uppercase tracking-widest text-white/50 flex items-center gap-2">
                      <MessageSquare size={14} /> Project Details
                    </label>
                    <textarea
                      required
                      rows={4}
                      className="w-full bg-transparent border-b border-white/20 py-3 text-white focus:outline-none focus:border-white transition-colors resize-none"
                      placeholder="Tell me about your vision..."
                    />
                  </div>

                  <div className="mt-12 flex justify-between pt-8 border-t border-white/10">
                    <button
                      type="button"
                      onClick={handleBack}
                      className="px-8 py-4 border border-white/20 rounded-full text-sm uppercase tracking-widest hover:bg-white/10 transition-colors"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-4 bg-white text-black rounded-full text-sm uppercase tracking-widest hover:bg-white/90 transition-colors flex items-center gap-2"
                    >
                      {isSubmitting ? 'Submitting...' : 'Request Booking'}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
