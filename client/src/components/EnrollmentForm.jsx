import { useState } from 'react';
import { validateForm, hasErrors } from '../utils/validation';
import { submitEnrollment } from '../utils/api';

const InputField = ({ label, id, type = 'text', value, onChange, onBlur, error, placeholder, icon }) => (
  <div className="flex flex-col gap-1.5">
    <label htmlFor={id} className="text-sm font-semibold text-navy-800 tracking-wide">
      {label} <span className="text-rose-500">*</span>
    </label>
    <div className="relative">
      {icon && (
        <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-navy-400 text-lg pointer-events-none">
          {icon}
        </span>
      )}
      <input
        id={id}
        name={id}
        type={type}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        autoComplete={type === 'email' ? 'email' : type === 'tel' ? 'tel' : 'name'}
        className={`w-full ${icon ? 'pl-11' : 'pl-4'} pr-4 py-3 rounded-xl border-2 bg-white text-navy-900 text-sm font-medium placeholder-navy-300 transition-all duration-200
          ${error
            ? 'border-rose-400 focus:border-rose-500 focus:ring-4 focus:ring-rose-100'
            : 'border-navy-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 hover:border-navy-300'
          }`}
      />
      {error && (
        <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-rose-500 text-base">✕</span>
      )}
    </div>
    {error && (
      <p className="text-xs text-rose-600 font-medium flex items-center gap-1 mt-0.5">
        <span>⚠</span> {error}
      </p>
    )}
  </div>
);

const initialValues = { name: '', contactNumber: '', email: '' };
const initialTouched = { name: false, contactNumber: false, email: false };

export default function EnrollmentForm({ onSuccess }) {
  const [values, setValues] = useState(initialValues);
  const [touched, setTouched] = useState(initialTouched);
  const [loading, setLoading] = useState(false);
  const [serverError, setServerError] = useState('');

  const errors = validateForm(values);
  const touchedErrors = Object.fromEntries(
    Object.entries(errors).filter(([key]) => touched[key])
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (serverError) setServerError('');
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setTouched({ name: true, contactNumber: true, email: true });

    if (hasErrors(errors)) return;

    setLoading(true);
    setServerError('');

    try {
      const result = await submitEnrollment({
        name: values.name.trim(),
        contactNumber: values.contactNumber.trim(),
        email: values.email.trim(),
      });
      onSuccess(result, values);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        err.response?.data?.errors?.[0]?.message ||
        'Something went wrong. Please try again.';
      setServerError(msg);
    } finally {
      setLoading(false);
    }
  };

  const isFormDirty = values.name || values.contactNumber || values.email;
  const isFormValid = !hasErrors(errors);

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <InputField
        label="Full Name"
        id="name"
        type="text"
        value={values.name}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touchedErrors.name}
        placeholder="e.g. Sarah Johnson"
        icon="👤"
      />

      <InputField
        label="Contact Number"
        id="contactNumber"
        type="tel"
        value={values.contactNumber}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touchedErrors.contactNumber}
        placeholder="e.g. +1 (555) 000-0000"
        icon="📞"
      />

      <InputField
        label="Email Address"
        id="email"
        type="email"
        value={values.email}
        onChange={handleChange}
        onBlur={handleBlur}
        error={touchedErrors.email}
        placeholder="e.g. sarah@example.com"
        icon="✉️"
      />

      {serverError && (
        <div className="flex items-start gap-3 bg-rose-50 border-2 border-rose-200 rounded-xl p-4 animate-fade-in">
          <span className="text-rose-500 text-xl flex-shrink-0 mt-0.5">⚠️</span>
          <div>
            <p className="text-sm font-semibold text-rose-700">Enrollment Failed</p>
            <p className="text-sm text-rose-600 mt-0.5">{serverError}</p>
          </div>
        </div>
      )}

      <button
        type="submit"
        disabled={loading || (isFormDirty && !isFormValid)}
        className={`relative w-full py-4 px-6 rounded-xl font-bold text-base tracking-wide transition-all duration-300 mt-1
          ${loading
            ? 'bg-navy-400 cursor-not-allowed text-white'
            : isFormDirty && !isFormValid
            ? 'bg-navy-200 cursor-not-allowed text-navy-400'
            : 'bg-gradient-to-r from-navy-700 to-blue-600 hover:from-navy-800 hover:to-blue-700 text-white shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 hover:-translate-y-0.5 active:translate-y-0'
          }`}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-3">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Submitting Enrollment…
          </span>
        ) : (
          <span className="flex items-center justify-center gap-2">
            Enroll Now
            <span className="text-lg">→</span>
          </span>
        )}
      </button>

      <p className="text-center text-xs text-navy-400 font-medium">
        🔒 Your information is secure and will never be shared.
      </p>
    </form>
  );
}
