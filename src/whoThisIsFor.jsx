import React from 'react';
import './whoThisIsFor.css';

const WhoThisIsFor = () => {
  const professions = [
    {
      id: 1,
      title: "Doctors & Healthcare Professionals",
      icon: "🏥",
      description: "Specialized lending solutions for medical professionals with variable income patterns"
    },
    {
      id: 2,
      title: "Lawyers & Legal Professionals",
      icon: "⚖️",
      description: "Tailored financing for attorneys and legal practitioners with complex client-based income"
    },
    {
      id: 3,
      title: "IT & Tech Professionals",
      icon: "💻",
      description: "Fast-track lending for tech experts and software professionals with high earning potential"
    },
    {
      id: 4,
      title: "Accountants & Finance Professionals",
      icon: "📊",
      description: "Expert-to-expert financing solutions for financial and accounting specialists"
    },
    {
      id: 5,
      title: "Investors & Business Owners",
      icon: "📈",
      description: "Comprehensive lending for entrepreneurs and investment professionals with long-term wealth goals"
    }
  ];

  return (
    <>
    <div id="who-this-is-for" className="who-this-is-for">
      <div className="wtif-container">
        {/* Header Section */}
        <div className="wtif-header">
          <h2 className="wtif-title">Who This Is For</h2>
          <p className="wtif-subtitle">Goal: Qualification + Relevance</p>
          <p className="wtif-description">
            We specialise in lending for professionals with complex income, high earning potential, 
            or long-term wealth goals.
          </p>
        </div>

        {/* Profession Tiles */}
        <div className="professions-grid">
          {professions.map((profession) => (
            <div key={profession.id} className="profession-tile">
              <div className="tile-icon">{profession.icon}</div>
              <h3 className="tile-title">{profession.title}</h3>
              <p className="tile-description">{profession.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
    </>
  );
};

export default WhoThisIsFor;
