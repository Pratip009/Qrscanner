import { useState } from "react";

const courseData = {
  tag: "Allied Health Program",
  title: "EKG & Phlebotomy Technician",
  subtitle: "CET + CPT · Dual Certification",
  duration: "120 Hours",
  level: "Entry Level",
  description:
    "EKG Technicians perform electrocardiograms under physician supervision. Phlebotomy Technicians obtain blood and biological specimens as ordered by licensed providers — ensuring proper labeling, handling, and chain of custody for every collection.",
  sections: [
    {
      id: "phlebotomy",
      label: "Phlebotomy",
      emoji: "🩸",
      color: "#C0392B",
      colorLight: "#FDECEA",
      modules: [
        {
          num: "01",
          icon: "📋",
          title: "Introduction to Phlebotomy",
          desc: "Overview of blood drawing specialization, phlebotomist responsibilities, patient communication, OSHA compliance, legal considerations, confidentiality, and standard of care.",
        },
        {
          num: "02",
          icon: "🩸",
          title: "Phlebotomy Skills",
          desc: "Competency in equipment selection, venipuncture technique, specimen handling, complication management, patient identification, collection timing, quantity integrity, and transport protocols.",
        },
        {
          num: "03",
          icon: "🔬",
          title: "Phlebotomy Basics",
          desc: "Human anatomy fundamentals, infectious disease knowledge, equipment for blood collection (tubes, trays, devices), safety procedures, and order of draw standards.",
        },
      ],
    },
    {
      id: "ekg",
      label: "EKG / Cardiac",
      emoji: "💓",
      color: "#1A6B73",
      colorLight: "#E6F4F5",
      modules: [
        {
          num: "04",
          icon: "⚡",
          title: "Basic Electrophysiology",
          desc: "Core principles of cardiac electrophysiology, ECG terminology, pacemaker rhythms, pacemaker spike interpretation, and electrical activity signals.",
        },
        {
          num: "05",
          icon: "📈",
          title: "Electrocardiography",
          desc: "Reading 12-lead ECGs, ECG types by symptom, operating the ECG machine, ventricular rhythms, AV blocks, heartblock rhythms, and arrhythmia diagnosis.",
        },
        {
          num: "06",
          icon: "🫀",
          title: "Cardiovascular System",
          desc: "Heart and vessel anatomy, arterial and venous structure, sinus/atrial/junctional rhythms, tachycardias, arrhythmia prognosis, and rate/rhythm problem identification.",
        },
      ],
    },
  ],
};

function ModuleCard({ mod, color, colorLight }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: 12,
        padding: "14px 16px",
        border: `1px solid ${hovered ? color : "#E8E4F0"}`,
        borderRadius: 12,
        background: hovered ? colorLight : "#fff",
        boxShadow: hovered ? `0 4px 14px ${color}18` : "none",
        transform: hovered ? "translateY(-1px)" : "translateY(0)",
        transition: "all .22s ease",
        cursor: "default",
      }}
    >
      <span
        style={{
          fontSize: 11,
          fontWeight: 700,
          color: color,
          background: `${color}18`,
          borderRadius: 6,
          padding: "2px 6px",
          flexShrink: 0,
          marginTop: 2,
          letterSpacing: ".04em",
        }}
      >
        {mod.num}
      </span>
      <div style={{ flex: 1 }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: "#1C1C2E", marginBottom: hovered ? 5 : 0 }}>
          {mod.title}
        </div>
        {hovered && (
          <div style={{ fontSize: 12, lineHeight: 1.65, color: "#6B6B8A" }}>
            {mod.desc}
          </div>
        )}
      </div>
      <span style={{ fontSize: 15, flexShrink: 0, marginTop: 2, opacity: 0.75 }}>{mod.icon}</span>
    </div>
  );
}

function SectionColumn({ section }) {
  return (
    <div style={{ flex: 1, minWidth: 0 }}>
      {/* Column header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "14px 18px",
          background: section.color,
          borderRadius: 14,
          marginBottom: 12,
        }}
      >
        <span style={{ fontSize: 20 }}>{section.emoji}</span>
        <span style={{ fontSize: 13, fontWeight: 700, color: "#fff", letterSpacing: ".04em", textTransform: "uppercase" }}>
          {section.label}
        </span>
        <span
          style={{
            marginLeft: "auto",
            fontSize: 10,
            fontWeight: 600,
            background: "rgba(255,255,255,.2)",
            border: "1px solid rgba(255,255,255,.25)",
            borderRadius: 100,
            padding: "2px 8px",
            color: "rgba(255,255,255,.9)",
            letterSpacing: ".06em",
          }}
        >
          {section.modules.length} modules
        </span>
      </div>

      {/* Modules */}
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {section.modules.map((mod) => (
          <ModuleCard key={mod.num} mod={mod} color={section.color} colorLight={section.colorLight} />
        ))}
      </div>
    </div>
  );
}

export default function CurriculumCard() {
  return (
    <div
      style={{
        fontFamily: "'DM Sans', sans-serif",
        width: "100%",
        maxWidth: 860,
        margin: "0 auto",
        background: "#fff",
        borderRadius: 24,
        overflow: "hidden",
        boxShadow: "0 4px 6px rgba(28,28,46,.06), 0 24px 48px rgba(28,28,46,.10)",
        border: "1px solid #E8E4F0",
      }}
    >
      {/* ── HERO ── */}
      <div
        style={{
          background: "linear-gradient(135deg, #96281B 0%, #C0392B 60%, #E74C3C 100%)",
          padding: "36px 36px 28px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute", inset: 0,
            background:
              "radial-gradient(circle at 90% 10%, rgba(255,255,255,.12) 0%, transparent 55%), radial-gradient(circle at 10% 90%, rgba(0,0,0,.15) 0%, transparent 50%)",
            pointerEvents: "none",
          }}
        />
        <svg
          style={{ position: "absolute", bottom: 14, left: 0, width: "100%", height: 32, pointerEvents: "none" }}
          viewBox="0 0 860 32" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg"
        >
          <polyline
            points="0,16 80,16 110,16 120,4 130,28 138,8 146,22 156,16 360,16 390,16 400,4 410,28 418,8 426,22 436,16 640,16 670,16 680,4 690,28 698,8 706,22 716,16 860,16"
            fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5"
          />
        </svg>

        <div
          style={{
            display: "inline-flex", alignItems: "center", gap: 6,
            background: "rgba(255,255,255,.18)", border: "1px solid rgba(255,255,255,.25)",
            borderRadius: 100, padding: "4px 12px",
            fontSize: 10, fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase",
            color: "rgba(255,255,255,.9)", marginBottom: 16, position: "relative", zIndex: 1,
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "rgba(255,255,255,.7)", display: "inline-block", animation: "pulse 2s ease-in-out infinite" }} />
          {courseData.tag}
        </div>

        <h1 style={{ fontFamily: "'DM Serif Display', serif", fontSize: 32, lineHeight: 1.1, color: "#fff", position: "relative", zIndex: 1, marginBottom: 6, fontWeight: 400 }}>
          {courseData.title}
        </h1>
        <p style={{ fontSize: 13, color: "rgba(255,255,255,.65)", letterSpacing: ".08em", textTransform: "uppercase", fontWeight: 500, position: "relative", zIndex: 1, marginBottom: 20 }}>
          {courseData.subtitle}
        </p>

        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", position: "relative", zIndex: 1 }}>
          {[{ icon: "🕐", label: courseData.duration }, { icon: "📈", label: courseData.level }, { icon: "🛡️", label: "2 Certifications" }].map((b) => (
            <span key={b.label} style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,.15)", border: "1px solid rgba(255,255,255,.2)", borderRadius: 10, padding: "6px 12px", fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,.92)" }}>
              {b.icon} {b.label}
            </span>
          ))}
        </div>
      </div>

      {/* ── CERT STRIP ── */}
      <div style={{ display: "flex", borderBottom: "1px solid #E8E4F0" }}>
        {[{ code: "CET", name: "Certified EKG\nTechnician" }, { code: "CPT", name: "Certified Phlebotomy\nTechnician" }, { code: "6", name: "Core\nModules" }].map((c, i, arr) => (
          <div key={c.code} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "14px 12px", gap: 3, borderRight: i < arr.length - 1 ? "1px solid #E8E4F0" : "none" }}>
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: ".08em", color: "#C0392B" }}>{c.code}</span>
            <span style={{ fontSize: 10, color: "#6B6B8A", fontWeight: 500, textAlign: "center", lineHeight: 1.4, letterSpacing: ".02em", whiteSpace: "pre-line" }}>{c.name}</span>
          </div>
        ))}
      </div>

      {/* ── BODY ── */}
      <div style={{ padding: "28px 32px" }}>
        <p style={{ fontSize: 14, lineHeight: 1.75, color: "#6B6B8A", marginBottom: 28 }}>
          {courseData.description}
        </p>

        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: ".14em", textTransform: "uppercase", color: "#B0B0C8" }}>Curriculum</span>
          <div style={{ flex: 1, height: 1, background: "#E8E4F0" }} />
        </div>

        {/* ── TWO COLUMNS ── */}
        <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
          {courseData.sections.map((section) => (
            <SectionColumn key={section.id} section={section} />
          ))}
        </div>
      </div>

      {/* ── FOOTER ── */}
      <div style={{ margin: "0 32px", padding: "18px 0 28px", borderTop: "1px solid #E8E4F0", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 12 }}>
        {[{ val: "120h", label: "Duration" }, { val: "6", label: "Modules" }, { val: "2", label: "Certs" }].map((s, i, arr) => (
          <div key={s.label} style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 2 }}>
              <span style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: "#C0392B", fontWeight: 400 }}>{s.val}</span>
              <span style={{ fontSize: 10, color: "#B0B0C8", fontWeight: 600, letterSpacing: ".08em", textTransform: "uppercase" }}>{s.label}</span>
            </div>
            {i < arr.length - 1 && <div style={{ width: 1, height: 36, background: "#E8E4F0" }} />}
          </div>
        ))}

        <button
          style={{ background: "#C0392B", color: "white", border: "none", borderRadius: 12, padding: "11px 24px", fontSize: 13, fontWeight: 600, cursor: "pointer", letterSpacing: ".02em", boxShadow: "0 4px 12px rgba(192,57,43,.3)", transition: "all .2s ease" }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "#96281B"; e.currentTarget.style.transform = "translateY(-1px)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "#C0392B"; e.currentTarget.style.transform = "translateY(0)"; }}
        >
          Enroll Now →
        </button>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: .4; transform: scale(0.7); }
        }
      `}</style>
    </div>
  );
}