import { useEffect, useState, type FormEvent } from 'react';
import { Check, X } from 'lucide-react';
import { BookmyQBrandMark } from './BrandMarks';
import type { ModalIntent } from './HeroSection';

interface ActionDrawerModalProps {
  intent: ModalIntent | null;
  onClose: () => void;
}

function slugifyWorkspace(name: string) {
  const slug = name
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'my-studio';
}

export function ActionDrawerModal({ intent, onClose }: ActionDrawerModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [branches, setBranches] = useState('1–3 branches');
  const [ssoProvider, setSsoProvider] = useState<'email' | 'google' | 'microsoft' | 'apple'>('email');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setError('');
    setSubmitted(false);
    setSsoProvider('email');
  }, [intent]);

  useEffect(() => {
    if (!intent) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [intent, onClose]);

  if (!intent) return null;

  const isSignIn = intent.mode === 'signin';
  const isBriefing = intent.mode === 'briefing';

  const heading = isSignIn
    ? 'Sign in to your BookmyQ workspace'
    : isBriefing
    ? 'Book an IntellQ BookmyQ Briefing'
    : intent.mode === 'signup'
    ? 'Create your BookmyQ account'
    : 'Start your 14-day free trial';

  const subtitle = isSignIn
    ? 'Access your branch schedules, live queue desk, and Q Pilot insights.'
    : isBriefing
    ? intent.topic ?? 'Walk through your branch workflows and WhatsApp setup with our team.'
    : intent.mode === 'trial' && intent.vertical
    ? `Pre-loaded with ${intent.vertical} templates · No credit card required.`
    : 'Full live platform access—no credit card required to launch.';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email.trim())) {
      setError('Please enter a valid work email address.');
      return;
    }

    if (!isSignIn && name.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }

    if (isBriefing && phone.trim().length < 7) {
      setError('Please enter a valid phone or WhatsApp number for scheduling.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#404040]/65 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-heading"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white border border-[#CAC0B0] p-6 sm:p-8 shadow-xl max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#CAC0B0]">
          <div>
            <BookmyQBrandMark size="sm" />
            <h2
              id="modal-heading"
              className="mt-3 font-[var(--font-display)] font-bold text-[22px] sm:text-[24px] leading-[1.2] text-[#404040]"
            >
              {heading}
            </h2>
            <p className="mt-1 text-sm text-[#404040]/75">{subtitle}</p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="p-2 rounded-lg text-[#404040]/70 hover:text-[#404040] hover:bg-[#F2EEE7] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {submitted ? (
          <div className="py-8 text-center">
            <div className="w-12 h-12 rounded-full bg-[#F2EEE7] text-[#385197] mx-auto flex items-center justify-center mb-4">
              <Check className="w-6 h-6" />
            </div>
            <h3 className="font-[var(--font-display)] font-bold text-xl text-[#404040]">
              {isSignIn
                ? 'Magic sign-in link sent'
                : isBriefing
                ? 'Briefing request received'
                : 'Workspace ready to activate'}
            </h3>
            <p className="mt-2 text-sm text-[#404040]/75 max-w-sm mx-auto leading-relaxed">
              {isSignIn
                ? `Check ${email} to continue directly into your control panel.`
                : isBriefing
                ? `Our solutions engineer will reach out to ${email} within 2 business hours with tailored walkthrough slots.`
                : `We sent your 14-day activation link to ${email} for https://${slugifyWorkspace(
                    businessName
                  )}.bookmyq.intellq.com.`}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 px-5 py-2.5 rounded-lg bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] transition-colors cursor-pointer"
            >
              Return to BookmyQ
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            {/* Federated Sign-In / Sign-Up Options */}
            {!isBriefing && (
              <div>
                <p className="text-xs font-medium text-[#404040]/75 mb-2">
                  Continue with federated identity or work email
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'google', label: 'Google' },
                      { id: 'microsoft', label: 'Microsoft' },
                      { id: 'apple', label: 'Apple ID' },
                    ] as const
                  ).map((prov) => (
                    <button
                      key={prov.id}
                      type="button"
                      onClick={() => setSsoProvider(prov.id)}
                      className={`py-2 px-3 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        ssoProvider === prov.id
                          ? 'bg-[#385197] border-[#385197] text-white'
                          : 'bg-[#F2EEE7] border-[#CAC0B0] text-[#404040] hover:border-[#385197]'
                      }`}
                    >
                      {prov.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {!isSignIn && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label htmlFor="modal-name" className="block text-xs font-medium text-[#404040] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. Meera Iyer"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CAC0B0] bg-white text-sm text-[#404040] focus:outline-none focus:border-[#385197]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-business"
                    className="block text-xs font-medium text-[#404040] mb-1.5"
                  >
                    Business / Brand Name
                  </label>
                  <input
                    id="modal-business"
                    type="text"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="Aura Aesthetics"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CAC0B0] bg-white text-sm text-[#404040] focus:outline-none focus:border-[#385197]"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="modal-email" className="block text-xs font-medium text-[#404040] mb-1.5">
                Work Email
              </label>
              <input
                id="modal-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="meera@auraclinic.in"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[#CAC0B0] bg-white text-sm text-[#404040] focus:outline-none focus:border-[#385197]"
              />
            </div>

            {isBriefing && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-xs font-medium text-[#404040] mb-1.5"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98450 12345"
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CAC0B0] bg-white text-sm text-[#404040] focus:outline-none focus:border-[#385197]"
                  />
                </div>
                <div>
                  <label
                    htmlFor="modal-branches"
                    className="block text-xs font-medium text-[#404040] mb-1.5"
                  >
                    Branch Footprint
                  </label>
                  <select
                    id="modal-branches"
                    value={branches}
                    onChange={(e) => setBranches(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-[#CAC0B0] bg-white text-sm text-[#404040] focus:outline-none focus:border-[#385197]"
                  >
                    <option value="1 branch">Single branch</option>
                    <option value="1–3 branches">2–3 branches</option>
                    <option value="4–15 branches">4–15 branches</option>
                    <option value="15+ branches">15+ multi-city chain</option>
                  </select>
                </div>
              </div>
            )}

            {!isSignIn && !isBriefing && (
              <div className="rounded-lg bg-[#F2EEE7] border border-[#CAC0B0] px-3.5 py-2.5 text-xs">
                <span className="text-[#404040]/75">Live workspace URL: </span>
                <span className="font-semibold text-[#385197] break-all">
                  https://{slugifyWorkspace(businessName)}.bookmyq.intellq.com
                </span>
              </div>
            )}

            {error && (
              <p className="text-xs font-semibold text-[#385197] bg-[#FFCC3F]/30 border border-[#FFCC3F] rounded-lg px-3 py-2" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3 px-4 rounded-xl bg-[#385197] text-white text-xs font-semibold hover:bg-[#404040] transition-colors cursor-pointer"
            >
              {isSignIn
                ? 'Send Sign-In Link'
                : isBriefing
                ? 'Confirm Briefing Request'
                : 'Launch 14-Day Free Trial'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
