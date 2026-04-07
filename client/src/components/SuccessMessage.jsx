export default function SuccessMessage({ data, values, onReset }) {
  return (
    <div className="flex flex-col items-center text-center gap-6 py-4 animate-fade-in">
      {/* Animated checkmark */}
      <div className="relative">
        <div
          className="w-24 h-24 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center shadow-xl shadow-emerald-200 animate-bounce"
          style={{ animationDuration: "1s", animationIterationCount: 1 }}
        >
          <svg
            className="w-12 h-12 text-white"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M5 13l4 4L19 7"
            />
          </svg>
        </div>
        <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-yellow-400 flex items-center justify-center text-sm shadow-md">
          🎉
        </div>
      </div>

      <div>
        <h3 className="font-display text-2xl font-bold text-navy-900 mb-2">
          You're Enrolled!
        </h3>
        <p className="text-navy-500 text-sm leading-relaxed">
          Welcome to Bright Horizon Institute,{" "}
          <span className="font-semibold text-navy-700">{values?.name}</span>.
          Your enrollment has been confirmed.
        </p>
      </div>

      {/* Details card */}
      <div className="w-full bg-navy-50 border border-navy-100 rounded-2xl p-5 text-left space-y-3">
        <p className="text-xs font-bold text-navy-400 uppercase tracking-widest mb-3">
          Your Details
        </p>
        {[
          { label: "Name", value: values?.name, icon: "👤" },
          { label: "Email", value: values?.email, icon: "✉️" },
          { label: "Contact", value: values?.contactNumber, icon: "📞" },
        ].map(({ label, value, icon }) => (
          <div key={label} className="flex items-center gap-3">
            <span className="text-base">{icon}</span>
            <div className="flex-1 min-w-0">
              <span className="text-xs text-navy-400 font-medium">{label}</span>
              <p className="text-sm font-semibold text-navy-800 truncate">
                {value}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Email notice */}
      {data?.emailSent && (
        <div className="flex items-center gap-2 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3 w-full">
          <span className="text-blue-500 text-lg">📧</span>
          <p className="text-sm text-blue-700 font-medium">
            Confirmation email sent to{" "}
            <span className="font-bold">{values?.email}</span>
          </p>
        </div>
      )}

      {/* Enrolled courses */}
      <div className="w-full space-y-2">
        <p className="text-xs font-bold text-navy-400 uppercase tracking-widest text-left">
          Enrolled Courses
        </p>
        <div className="flex items-center gap-3 bg-blue-50 border border-blue-200 rounded-xl px-4 py-3">
          <span className="text-xl">⚡</span>
          <span className="text-sm font-semibold text-blue-800">
            Electrocardiogram (ECG/EKG)
          </span>
        </div>
        <div className="flex items-center gap-3 bg-rose-50 border border-rose-200 rounded-xl px-4 py-3">
          <span className="text-xl">🩸</span>
          <span className="text-sm font-semibold text-rose-800">
            Phlebotomy Curriculum
          </span>
        </div>
      </div>

      <p className="text-xs text-navy-400 leading-relaxed">
        Our team will contact you within{" "}
        <span className="font-semibold text-navy-600">2–3 business days</span>{" "}
        with your schedule and onboarding details.
      </p>

      <button
        onClick={onReset}
        className="text-sm font-semibold text-navy-500 hover:text-navy-700 underline underline-offset-4 transition-colors"
      >
        Enroll another student
      </button>
    </div>
  );
}
