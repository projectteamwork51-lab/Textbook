import React from "react";
import "./Se.css"; 

function Softwareengineering() {

  const openPDF = () => {
    window.open("https://drive.google.com/file/d/1rJaGgk5sZKfetX-6cKVNXdQAqSr8x8ix/view?usp=sharing", "_blank");
  };

  return (
    <div className="subject-container se-theme">
      {/* Floating SE Icon */}
      <div className="floating-subject-icon">🏗️</div>

      <div className="subject-card">
        <h1 className="subject-title">SOFTWARE ENGINEERING</h1>
        
        <div className="badge neon-blue">SDLC & DESIGN</div>
        
        <p className="subject-description">
          This syllabus is **easy to understand and learn**. It is 
          essential for students aiming for **System Design** roles 
          and technical interviews. We provide curated Q&A to help you 
          master the Software Development Life Cycle!
        </p>

        <button className="glow-button-se" onClick={openPDF}>
          <span>BUILD YOUR SYLLABUS</span>
        </button>
      </div>
    </div>
  );
}

export default Softwareengineering;
