import { useState } from "react";
import EnrollmentForm from "../components/EnrollmentForm";
import SuccessMessage from "../components/SuccessMessage";
import CurriculumCard from "../components/CurriculumCard";
import { curricula } from "../utils/curricula";

const stats = [
  { value: "2,400+", label: "Graduates", icon: "🎓" },
  { value: "97%", label: "Pass Rate", icon: "📊" },
  { value: "100%", label: "Online + In-Person", icon: "💻" },
  { value: "24/7", label: "Support", icon: "🤝" },
];

export default function HomePage() {
  const [submitted, setSubmitted] = useState(false);
  const [responseData, setResponseData] = useState(null);
  const [formValues, setFormValues] = useState(null);

  const handleSuccess = (data, values) => {
    setResponseData(data);
    setFormValues(values);
    setSubmitted(true);
    // Scroll to form
    setTimeout(() => {
      document
        .getElementById("enroll-section")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
  };

  const handleReset = () => {
    setSubmitted(false);
    setResponseData(null);
    setFormValues(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-950 via-navy-800 to-blue-900">
      {/* ── Navbar ── */}
      <nav className="sticky top-0 z-50 bg-navy-950/90 backdrop-blur-md border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center text-white font-black text-sm shadow-lg">
              BHI
            </div>
          </div>
          <a
            href="#enroll-section"
            className="bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold px-5 py-2 rounded-xl transition-colors shadow-lg"
          >
            Enroll Free →
          </a>
        </div>
      </nav>

      {/* ── Hero ── */}
      <header className="relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse-slow" />
          <div
            className="absolute top-40 right-10 w-96 h-96 bg-rose-500/10 rounded-full blur-3xl animate-pulse-slow"
            style={{ animationDelay: "1.5s" }}
          />
          <div
            className="absolute bottom-10 left-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl animate-pulse-slow"
            style={{ animationDelay: "3s" }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-20 text-center">
          <div className="inline-flex items-center gap-2 bg-blue-500/20 border border-blue-400/30 text-blue-300 text-xs font-bold uppercase tracking-widest rounded-full px-4 py-2 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            Enrollments Now Open
          </div>

          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 animate-slide-up">
            Advance Your
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-300 bg-clip-text text-transparent">
              Medical Career
            </span>
          </h1>

          <p
            className="text-navy-200 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-10 animate-slide-up"
            style={{ animationDelay: "150ms" }}
          >
            Professional certification programs in Electrocardiography and
            Phlebotomy. Industry-recognized training designed for working
            healthcare professionals.
          </p>

          {/* Stats strip */}
          <div
            className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto animate-fade-in"
            style={{ animationDelay: "300ms" }}
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-4 text-center"
              >
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-white font-bold text-lg font-display">
                  {s.value}
                </div>
                <div className="text-navy-300 text-xs font-medium">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ── Main Content ── */}
      <main className="bg-navy-50 rounded-t-3xl">
        <div className="max-w-6xl mx-auto px-6 py-16">
          {/* Section header */}
          <div className="text-center mb-14">
            <p className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-3">
              Our Programs
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-4">
              What You'll Learn
            </h2>
            <p className="text-navy-500 max-w-xl mx-auto text-base leading-relaxed">
              Both programs include structured modules, hands-on practice, and
              preparation for national certification exams.
            </p>
          </div>

          {/* Curriculum Cards */}
          <div className="grid md:grid-cols-2 gap-6 mb-20">
            {curricula.map((course, i) => (
              <CurriculumCard key={course.id} course={course} index={i} />
            ))}
          </div>

          {/* ── Enrollment Section ── */}
          <div
            id="enroll-section"
            className="grid lg:grid-cols-2 gap-10 items-start"
          >
            {/* Left: pitch */}
            <div className="lg:sticky lg:top-24">
              <p className="text-blue-600 font-bold text-sm uppercase tracking-widest mb-4">
                Secure Your Spot
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-navy-900 mb-5 leading-tight">
                Ready to Start Your Journey?
              </h2>
              <p className="text-navy-500 leading-relaxed mb-8 text-base">
                Fill out the form to enroll in both programs. Our admissions
                team will follow up with everything you need to get started —
                including your class schedule, study materials, and onboarding
                guide.
              </p>

              {/* Benefits */}
              <div className="space-y-4">
                {[
                  {
                    icon: "🏅",
                    title: "Nationally Recognized Credentials",
                    desc: "Certifications accepted by employers across the country.",
                  },
                  {
                    icon: "👨‍⚕️",
                    title: "Expert Instructors",
                    desc: "Learn from licensed clinicians with years of field experience.",
                  },
                  {
                    icon: "📅",
                    title: "Flexible Scheduling",
                    desc: "Evening and weekend sessions available for working professionals.",
                  },
                  {
                    icon: "💳",
                    title: "No Upfront Costs",
                    desc: "Enrollment is free — pay only when your class begins.",
                  },
                ].map(({ icon, title, desc }) => (
                  <div
                    key={title}
                    className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-navy-100 shadow-sm hover:shadow-md transition-shadow"
                  >
                    <span className="text-2xl flex-shrink-0">{icon}</span>
                    <div>
                      <p className="font-semibold text-navy-800 text-sm">
                        {title}
                      </p>
                      <p className="text-navy-400 text-xs mt-0.5 leading-relaxed">
                        {desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: form card */}
            <div className="bg-white rounded-3xl shadow-2xl shadow-navy-200/50 border border-navy-100 overflow-hidden">
              <div className="bg-gradient-to-r from-navy-800 to-blue-700 px-8 py-6">
                <h3 className="font-display text-xl font-bold text-white">
                  {submitted ? "Enrollment Confirmed" : "Enrollment Form"}
                </h3>
                <p className="text-blue-200 text-sm mt-1">
                  {submitted
                    ? "You are now registered for both programs."
                    : "Complete the form below to register for both programs."}
                </p>
              </div>
              <div className="p-8">
                {submitted ? (
                  <SuccessMessage
                    data={responseData}
                    values={formValues}
                    onReset={handleReset}
                  />
                ) : (
                  <EnrollmentForm onSuccess={handleSuccess} />
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="bg-navy-950 text-navy-400 py-10 text-center">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-center gap-2 mb-3">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center text-white font-black text-xs">
              M
            </div>
            <span className="font-display text-white font-semibold">
              Bright Horizon Institute
            </span>
          </div>
          <p className="text-xs text-navy-500">
            © {new Date().getFullYear()} Bright Horizon Institute. All rights
            reserved.
          </p>
          <p className="text-xs text-navy-600 mt-2">
            Professional Medical Training Programs · Electrocardiogram ·
            Phlebotomy
          </p>
        </div>
      </footer>
    </div>
  );
}
