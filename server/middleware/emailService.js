const nodemailer = require("nodemailer");

const createTransporter = () => {
  return nodemailer.createTransport({
    host: process.env.EMAIL_HOST || "smtp.gmail.com",
    port: parseInt(process.env.EMAIL_PORT) || 587,
    secure: process.env.EMAIL_SECURE === "true",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });
};

const sendEnrollmentConfirmation = async ({ name, email, contactNumber }) => {
  const transporter = createTransporter();

  // ─────────────────────────────────────────────
  // 1. Confirmation email → sent to the user
  // ─────────────────────────────────────────────
  const userHtmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Enrollment Confirmation</title>

<style>
body { font-family: 'Segoe UI', Arial, sans-serif; background: #f4f7fb; margin: 0; padding: 0; }
.container { max-width: 600px; margin: 40px auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
.header { background: linear-gradient(135deg, #1a3a5c 0%, #0d6efd 100%); padding: 40px 32px; text-align: center; }
.header h1 { color: #ffffff; margin: 0; font-size: 26px; }
.header p { color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 14px; }
.body { padding: 36px 32px; }
.greeting { font-size: 18px; color: #1a3a5c; font-weight: 600; margin-bottom: 16px; }
.intro { color: #555; line-height: 1.7; margin-bottom: 28px; }
.details-box { background: #f0f5ff; border-left: 4px solid #0d6efd; border-radius: 8px; padding: 20px; margin-bottom: 28px; }
.details-box p { margin: 6px 0; }
.courses h3 { color: #1a3a5c; }
.course-card { background: #fff; border: 1px solid #e2eaf4; border-radius: 10px; padding: 16px; margin-bottom: 12px; }
.course-card h4 { color: #0d6efd; margin-bottom: 6px; }
.course-card p { font-size: 14px; color: #555; line-height: 1.6; margin: 4px 0; }
.footer { background: #f8fafc; padding: 20px; text-align: center; font-size: 12px; color: #999; }
.badge { display: inline-block; background: #e6f0ff; color: #0d6efd; padding: 4px 12px; border-radius: 20px; margin-bottom: 16px; }
.program-title { background: #1a3a5c; color: #fff; border-radius: 10px; padding: 16px 20px; margin-bottom: 12px; }
.program-title h4 { color: #fff; margin: 0 0 4px; font-size: 16px; }
.program-title p { color: rgba(255,255,255,0.85); margin: 0; font-size: 13px; }
.program-desc { background: #f8fafc; border: 1px solid #e2eaf4; border-radius: 10px; padding: 16px 20px; margin-bottom: 20px; font-size: 14px; color: #555; line-height: 1.7; }
.curriculum-label { background: #0d6efd; color: #fff; text-align: center; border-radius: 8px; padding: 10px; margin-bottom: 14px; font-weight: 600; letter-spacing: 1px; font-size: 14px; }
</style>

</head>
<body>

<div class="container">

<div class="header">
  <h1>🏥 Bright Horizon Institute</h1>
  <p>Professional Medical Training Programs</p>
</div>

<div class="body">

<span class="badge">✅ Enrollment Confirmed</span>

<p class="greeting">Dear ${name},</p>

<p class="intro">
Thank you for enrolling in our medical training programs! We're thrilled to have you join our community of healthcare professionals.
</p>

<div class="details-box">
  <p><strong>Name:</strong> ${name}</p>
  <p><strong>Email:</strong> ${email}</p>
  <p><strong>Contact:</strong> ${contactNumber}</p>
  <p><strong>Date:</strong> ${new Date().toLocaleDateString()}</p>
</div>

<div class="courses">
<h3>📚 Courses You're Enrolled In</h3>

<div class="program-title">
  <h4>⚡ EKG &amp; Phlebotomy Technician</h4>
  <p><strong>C E T &nbsp;+&nbsp; C P T</strong></p>
</div>

<div class="program-desc">
  EKG Technicians (Electrocardiograph technicians) perform EKGs on patients under the supervision of a physician. Phlebotomy Technicians obtain blood and other specimens as ordered by a licensed health care provider, label the specimen collection tubes with patient's name and DOB, time of collection, collection source, etc.
</div>

<div class="curriculum-label">📘 CURRICULUM</div>

<div class="course-card">
  <h4>🩸 Introduction to Phlebotomy</h4>
  <p>A complete overview of specialization in blood drawing techniques along with understanding the responsibilities of becoming a phlebotomist. Understanding safety precautions and special needs of patients and learning to use effective measures of communication. Discussing why legal issues are important to a phlebotomist. Understanding OSHA, duties and performances of a phlebotomist, failure to perform an action and maintain high integrity and confidentiality by following standard of care.</p>
</div>

<div class="course-card">
  <h4>💉 Phlebotomy Skills</h4>
  <p>The competency checklist involves the choice of equipment, proper techniques, care of specimens, hazards and complications involved, patient care and following the policies and procedures. Understanding the venipuncture procedures and specimen handling. Appropriately identifying patient, understanding the specimen type, timing the collection, quantity and integrity and finally transporting the specimen.</p>
</div>

<div class="course-card">
  <h4>🧪 Phlebotomy Basics</h4>
  <p>To understand and learn the applications of phlebotomy in the modern world. Knowledge of basic human structure and understanding infectious diseases. Procedures and Equipment for Specimen and Blood Collection. Understanding the equipment needed to complete your blood collection procedure including supplies, trays, tubes, collection devices and other training materials. Following safety procedures and understanding the order of draw.</p>
</div>

<div class="course-card">
  <h4>⚡ Basic Electrophysiology</h4>
  <p>Introducing the students to the core principles of cardiac electrophysiology, understanding the terminology and concepts of mechanisms. Recording and interpreting electrocardiograms. Understanding the pacemaker rhythm, pacemaker spike, signals that represent electrical activity of the pacemaker and the interpretation of the pacemaker.</p>
</div>

<div class="course-card">
  <h4>📈 Electrocardiography</h4>
  <p>Reading and understanding a standard 12 lead electrocardiogram, different types of ECGs depending on the symptoms and heart problems, operating the ECG recording machine following standards and precautions. Ventricular Rhythm, and AV Blocks. Learning about the partial or complete interruptions of impulse transmission from atria to ventricles, heartblock rhythms and diagnosis of a heart block.</p>
</div>

<div class="course-card">
  <h4>❤️ Cardiovascular System</h4>
  <p>Understanding the primary function of the heart and blood vessels, the normal structure of blood vessels along with the knowledge of arteries and veins. Sinus Rhythm, Atrial and Junctional Rhythm. Detailed understanding of rhythm anatomy, tachycardias, junctional rhythms and sinus rhythms, arrhythmia, and the prognosis. To be able to easily define any problem in the rate of rhythm of a person's heartbeat.</p>
</div>

</div>

<p class="intro">
A member of our academic team will contact you within 2–3 business days.
</p>

</div>

<div class="footer">
© ${new Date().getFullYear()} Bright Horizon Institute
</div>

</div>

</body>
</html>
`;

  await transporter.sendMail({
    from: `"Bright Horizon Institute" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
    to: email,
    subject: "✅ Enrollment Confirmed – Bright Horizon Institute",
    html: userHtmlContent,
    text: `Dear ${name},

Your enrollment has been confirmed!

Program: EKG & Phlebotomy Technician (CET + CPT)

EKG Technicians (Electrocardiograph technicians) perform EKGs on patients under the supervision of a physician. Phlebotomy Technicians obtain blood and other specimens as ordered by a licensed health care provider, label the specimen collection tubes with patient's name and DOB, time of collection, collection source, etc.

CURRICULUM
----------

Introduction to Phlebotomy
A complete overview of specialization in blood drawing techniques along with understanding the responsibilities of becoming a phlebotomist. Understanding safety precautions and special needs of patients and learning to use effective measures of communication. Discussing why legal issues are important to a phlebotomist. Understanding OSHA, duties and performances of a phlebotomist, failure to perform an action and maintain high integrity and confidentiality by following standard of care.

Phlebotomy Skills
The competency checklist involves the choice of equipment, proper techniques, care of specimens, hazards and complications involved, patient care and following the policies and procedures. Understanding the venipuncture procedures and specimen handling. Appropriately identifying patient, understanding the specimen type, timing the collection, quantity and integrity and finally transporting the specimen.

Phlebotomy Basics
To understand and learn the applications of phlebotomy in the modern world. Knowledge of basic human structure and understanding infectious diseases. Procedures and Equipment for Specimen and Blood Collection. Understanding the equipment needed to complete your blood collection procedure including supplies, trays, tubes, collection devices and other training materials. Following safety procedures and understanding the order of draw.

Basic Electrophysiology
Introducing the students to the core principles of cardiac electrophysiology, understanding the terminology and concepts of mechanisms. Recording and interpreting electrocardiograms. Understanding the pacemaker rhythm, pacemaker spike, signals that represent electrical activity of the pacemaker and the interpretation of the pacemaker.

Electrocardiography
Reading and understanding a standard 12 lead electrocardiogram, different types of ECGs depending on the symptoms and heart problems, operating the ECG recording machine following standards and precautions. Ventricular Rhythm, and AV Blocks. Learning about the partial or complete interruptions of impulse transmission from atria to ventricles, heartblock rhythms and diagnosis of a heart block.

Cardiovascular System
Understanding the primary function of the heart and blood vessels, the normal structure of blood vessels along with the knowledge of arteries and veins. Sinus Rhythm, Atrial and Junctional Rhythm. Detailed understanding of rhythm anatomy, tachycardias, junctional rhythms and sinus rhythms, arrhythmia, and the prognosis. To be able to easily define any problem in the rate of rhythm of a person's heartbeat.

Details:
Name: ${name}
Email: ${email}
Contact: ${contactNumber}

Bright Horizon Institute`,
  });

  // ─────────────────────────────────────────────
  // 2. Admin notification → sent to your team
  // ─────────────────────────────────────────────
  const adminHtmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>New Enrollment Notification</title>
<style>
body { font-family: 'Segoe UI', Arial, sans-serif; background: #f4f7fb; margin: 0; padding: 0; }
.container { max-width: 520px; margin: 40px auto; background: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); }
.header { background: linear-gradient(135deg, #1a3a5c 0%, #0d6efd 100%); padding: 32px; text-align: center; }
.header h1 { color: #ffffff; margin: 0; font-size: 22px; }
.header p { color: rgba(255,255,255,0.85); margin: 8px 0 0; font-size: 13px; }
.body { padding: 32px; }
.label { font-size: 13px; font-weight: 600; color: #888; text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 4px; }
.value { font-size: 16px; color: #1a3a5c; font-weight: 500; margin-bottom: 20px; word-break: break-all; }
.divider { border: none; border-top: 1px solid #e2eaf4; margin: 4px 0 20px; }
.badge { display: inline-block; background: #e6ffed; color: #1a7f3c; padding: 6px 16px; border-radius: 20px; font-size: 13px; font-weight: 600; margin-bottom: 24px; }
.footer { background: #f8fafc; padding: 16px; text-align: center; font-size: 11px; color: #aaa; }
</style>
</head>
<body>

<div class="container">

  <div class="header">
    <h1>🏥 Bright Horizon Institute</h1>
    <p>Internal Admin Notification</p>
  </div>

  <div class="body">
    <span class="badge">🎉 New Enrollment Received</span>

    <div class="label">Full Name</div>
    <div class="value">${name}</div>
    <hr class="divider"/>

    <div class="label">Email Address</div>
    <div class="value">${email}</div>
    <hr class="divider"/>

    <div class="label">Contact Number</div>
    <div class="value">${contactNumber}</div>
    <hr class="divider"/>

    <div class="label">Enrolled On</div>
    <div class="value">${new Date().toLocaleString("en-US", {
      dateStyle: "full",
      timeStyle: "short",
    })}</div>
    <hr class="divider"/>

    <div class="label">Program</div>
    <div class="value">⚡ EKG &amp; Phlebotomy Technician (CET + CPT)</div>
  </div>

  <div class="footer">
    © ${new Date().getFullYear()} Bright Horizon Institute — This is an automated internal notification.
  </div>

</div>

</body>
</html>
`;

  await transporter.sendMail({
    from: `"Bright Horizon Institute" <${process.env.EMAIL_FROM || process.env.EMAIL_USER}>`,
    to: process.env.ADMIN_EMAIL,
    subject: `📋 New Enrollment: ${name} — ${new Date().toLocaleDateString()}`,
    html: adminHtmlContent,
    text: `New Enrollment Received
=======================
Name:     ${name}
Email:    ${email}
Contact:  ${contactNumber}
Date:     ${new Date().toLocaleString()}
Program:  EKG & Phlebotomy Technician (CET + CPT)

This is an automated internal notification from Bright Horizon Institute.`,
  });
};

module.exports = { sendEnrollmentConfirmation };