import React from "react";
import "./Os.css"; // We'll create a shared CSS for subjects

function OperatingSystem() { 

   const openPDF = () => {
    window.open("https://drive.google.com/file/d/1P4gOfRiicUUheoY-O365D4qlfpxVWWMx/view?usp=sharing", "_blank");
  };

  return (
    <div className="subject-container os-theme">
      {/* Animated Floating Icon */}
      <div className="floating-subject-icon">💻</div>

      <div className="subject-card">
        <h1 className="subject-title">OPERATING SYSTEM</h1>
        
        <div className="badge neon-blue">EASY TO LEARN</div>
        
        <p className="subject-description">
          This syllabus is very easy to learn and understand. It is highly 
          helpful for students preparing for **exams** and **interviews**. 
          We also provide important Q&A to boost your preparation!
        </p>

        <button className="glow-button" onClick={openPDF}>
          <span>OPEN SYLLABUS PDF</span>
        </button>
      </div>
    </div>
  );
}

export default OperatingSystem;
