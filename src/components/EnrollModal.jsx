import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  X,
} from 'lucide-react';

// Paste your deployed Google Apps Script Web App URL (/exec) directly below:
// Connected Sheet: https://docs.google.com/spreadsheets/d/1kOeB1go_1NftyCuv9pyT3QPzItdZ79OqXGTZYIlu03E/edit?gid=0#gid=0
const GOOGLE_SCRIPT_PLACEHOLDER = 'PASTE_YOUR_GOOGLE_WEB_APP_URL_HERE';
const GOOGLE_SCRIPT_URL =
  import.meta.env.VITE_GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_PLACEHOLDER;

const INITIAL_FORM = {
  docName: '',
  docEmail: '',
  docPhone: '',
  pcpndtNumber: '',
  yearsExperience: '',
  docCity: '',
  pcpndtConfirm: false,
};

const EXPERIENCE_OPTIONS = [
  '2–5 Years',
  '5–10 Years',
  '10+ Years',
  'Less than 2 Years',
];

export default function EnrollModal({ isOpen, onClose }) {
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [submittedData, setSubmittedData] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = 'hidden';
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleClose = () => {
    if (isSubmitting) return;
    setSubmittedData(null);
    setSubmitError('');
    setFormData(INITIAL_FORM);
    onClose();
  };

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');

    const trimmedUrl = GOOGLE_SCRIPT_URL.trim();
    if (!trimmedUrl || trimmedUrl === GOOGLE_SCRIPT_PLACEHOLDER) {
      setSubmitError(
        'Google Web App URL add nahi hai. EnrollModal.jsx me GOOGLE_SCRIPT_URL par apna deployed /exec URL paste karein.'
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = new URLSearchParams({
        docName: formData.docName.trim(),
        docEmail: formData.docEmail.trim(),
        docPhone: formData.docPhone.trim(),
        pcpndtNumber: formData.pcpndtNumber.trim(),
        yearsExperience: formData.yearsExperience,
        docCity: formData.docCity.trim(),
        pcpndtConfirm: formData.pcpndtConfirm ? 'Yes' : 'No',
        programName: 'Advanced Mentorship in Maternal and Fetal Medicine',
        sourceUrl: typeof window !== 'undefined' ? window.location.href : '',
      });

      await fetch(trimmedUrl, {
        method: 'POST',
        mode: 'no-cors',
        body: payload,
      });

      setSubmittedData({
        docName: formData.docName.trim(),
        pcpndtNumber: formData.pcpndtNumber.trim(),
        docCity: formData.docCity.trim(),
      });
    } catch {
      setSubmitError(
        'Network error ke karan data save nahi ho paya. Kripya internet connection check karke dobara try karein.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4 overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="enroll-modal-title"
    >
      <div className="s-bg-card border s-border rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-auto animate-modal-pop">
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          disabled={isSubmitting}
          className="absolute top-5 right-5 w-9 h-9 rounded-xl s-bg-subtle hover:opacity-80 s-text-heading flex items-center justify-center cursor-pointer transition-opacity disabled:opacity-50"
          aria-label="Close Modal"
        >
          <X className="w-4 h-4" />
        </button>

        {!submittedData ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5 pr-8">
              <span className="s-badge inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-display font-bold uppercase tracking-wider">
                <ShieldCheck className="w-3.5 h-3.5" />
                Doctor Eligibility Verification
              </span>
              <h3 id="enroll-modal-title" className="font-serif font-bold text-2xl s-text-heading leading-snug">
                Enroll in Advanced Mentorship in Maternal and Fetal Medicine
              </h3>
              <p className="text-xs sm:text-sm s-text-muted">
                To enroll in this program, you must be PCPNDT registered. Please verify your medical credentials below.
              </p>
            </div>

            {submitError && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs leading-relaxed"
              >
                <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            <div className="space-y-3 pt-1">
              <div>
                <label
                  htmlFor="docName"
                  className="block text-xs font-display font-bold s-text-heading mb-1"
                >
                  Doctor Full Name *
                </label>
                <input
                  id="docName"
                  name="docName"
                  type="text"
                  required
                  value={formData.docName}
                  onChange={(e) => setFormData({ ...formData, docName: e.target.value })}
                  placeholder="Dr. Full Name"
                  className="w-full px-4 py-2.5 rounded-xl border s-border s-bg-page s-text-heading text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="docEmail"
                    className="block text-xs font-display font-bold s-text-heading mb-1"
                  >
                    Email Address *
                  </label>
                  <input
                    id="docEmail"
                    name="docEmail"
                    type="email"
                    required
                    value={formData.docEmail}
                    onChange={(e) => setFormData({ ...formData, docEmail: e.target.value })}
                    placeholder="doctor@clinic.com"
                    className="w-full px-4 py-2.5 rounded-xl border s-border s-bg-page s-text-heading text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="docPhone"
                    className="block text-xs font-display font-bold s-text-heading mb-1"
                  >
                    WhatsApp / Contact Number *
                  </label>
                  <input
                    id="docPhone"
                    name="docPhone"
                    type="tel"
                    required
                    value={formData.docPhone}
                    onChange={(e) => setFormData({ ...formData, docPhone: e.target.value })}
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full px-4 py-2.5 rounded-xl border s-border s-bg-page s-text-heading text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="pcpndtNumber"
                    className="block text-xs font-display font-bold s-text-heading mb-1"
                  >
                    PCPNDT Registration Number *
                  </label>
                  <input
                    id="pcpndtNumber"
                    name="pcpndtNumber"
                    type="text"
                    required
                    value={formData.pcpndtNumber}
                    onChange={(e) => setFormData({ ...formData, pcpndtNumber: e.target.value })}
                    placeholder="e.g., PCPNDT/STATE/XXXX"
                    className="w-full px-4 py-2.5 rounded-xl border s-border s-bg-page s-text-heading text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  />
                </div>
                <div>
                  <label
                    htmlFor="yearsExperience"
                    className="block text-xs font-display font-bold s-text-heading mb-1"
                  >
                    Obstetric Scan Experience *
                  </label>
                  <select
                    id="yearsExperience"
                    name="yearsExperience"
                    required
                    value={formData.yearsExperience}
                    onChange={(e) => setFormData({ ...formData, yearsExperience: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl border s-border s-bg-page s-text-heading text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                  >
                    <option value="" disabled>
                      Select experience
                    </option>
                    {EXPERIENCE_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="docCity"
                  className="block text-xs font-display font-bold s-text-heading mb-1"
                >
                  City &amp; Practice / Center *
                </label>
                <input
                  id="docCity"
                  name="docCity"
                  type="text"
                  required
                  value={formData.docCity}
                  onChange={(e) => setFormData({ ...formData, docCity: e.target.value })}
                  placeholder="City / Diagnostic Center"
                  className="w-full px-4 py-2.5 rounded-xl border s-border s-bg-page s-text-heading text-sm focus:outline-none focus:ring-2 focus:ring-blue-600"
                />
              </div>

              {/* Mandatory PCPNDT Confirmation Checkbox */}
              <label className="flex items-start gap-3 p-3.5 rounded-2xl s-bg-subtle border s-border cursor-pointer">
                <input
                  type="checkbox"
                  name="pcpndtConfirm"
                  required
                  checked={formData.pcpndtConfirm}
                  onChange={(e) => setFormData({ ...formData, pcpndtConfirm: e.target.checked })}
                  className="mt-1 w-4 h-4 accent-blue-700 rounded cursor-pointer"
                />
                <span className="text-xs s-text-body leading-relaxed">
                  I confirm that I am a practicing Radiologist / Sonologist doctor and hold a valid{' '}
                  <strong>PCPNDT Registration</strong>.
                </span>
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="s-btn-primary w-full font-display font-bold text-sm sm:text-base py-3.5 px-6 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Saving Details...</span>
                </>
              ) : (
                <>
                  <span>Verify &amp; Get Instant Access</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-blue-600/12 s-text-primary flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-9 h-9" />
            </div>
            <h4 className="font-serif font-bold text-2xl s-text-heading">
              PCPNDT Credentials Verified!
            </h4>
            <p className="text-sm s-text-body leading-relaxed">
              Thank you, <strong>{submittedData.docName}</strong> ({submittedData.docCity}). Your PCPNDT registration (
              <strong>{submittedData.pcpndtNumber}</strong>) has been saved for priority mentorship enrollment.
            </p>
            <div className="p-4 rounded-2xl s-bg-subtle border s-border text-xs s-text-muted">
              Protected by our <strong>30-Day 100% Money-Back Guarantee</strong>.
            </div>
            <button
              type="button"
              onClick={handleClose}
              className="s-btn-primary px-6 py-2.5 rounded-xl font-display font-bold text-sm cursor-pointer"
            >
              Return to Page
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
