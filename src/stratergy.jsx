import './strategy.css';

export default function Strategy() {
  return (
    <div className="strategy-container" id="strategy">
      <div className="strategy-inner">
        <div className="strategy-grid">
          {/* Left card: Why Generic Lending Fails */}
          <article className="card why-card">
            <h3 className="card-title">Why Generic Lending Fails</h3>
            <p className="card-sub">Most home loans are approved using generic assumptions. They ignore how you actually earn, where your career is heading, and what you plan to do next.</p>

            <h4 className="compact-heading">That kind of advice often leads to:</h4>
            <ul className="compact-list problems-list">
              <li><span className="problem-icon">✕</span>Paying unnecessary LMI</li>
              <li><span className="problem-icon">✕</span>Being approved for less than you actually qualify for</li>
              <li><span className="problem-icon">✕</span>Loan structures that block future upgrades or investments</li>
              <li><span className="problem-icon">✕</span>Cross-collateralisation that traps your equity</li>
              <li><span className="problem-icon">✕</span>Costly mistakes that only appear years later</li>
            </ul>

            <div className="inline-banner key-message">
              <p className="emphasis">Approval is not success. Structure is.</p>
            </div>
          </article>

          {/* Right card: What Makes NextGen JC Different */}
          <article className="card different-card">
            <h3 className="card-title">What Makes NextGen JC Different</h3>

            <p className="card-sub">We don’t chase approvals — we design lending structures that are built to hold up over time, preserving flexibility, borrowing capacity, and long-term financial options.</p>

            <h4 className="compact-heading">How we do it:</h4>
            <ul className="compact-list features-list">
              <li><span className="checkmark">✓</span>CPA-qualified advisor</li>
              <li><span className="checkmark">✓</span>Background in risk management & internal audit</li>
              <li><span className="checkmark">✓</span>Structure-first, strategy-led lending built for long-term outcomes.</li>
              <li><span className="checkmark">✓</span>Policy-accurate lender selection</li>
              <li><span className="checkmark">✓</span>Long-term borrowing capacity preservation</li>
            </ul>

            <div className="inline-banner closing-message">
              <p className="closing-text">Lending decisions compound over time. We structure loans to remain flexible, scalable, and defensible—not just approved.</p>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
