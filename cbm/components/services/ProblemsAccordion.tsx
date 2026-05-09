"use client";

import { useState } from "react";

const problems = [
  {
    title: '"I have no Facilities Management Team"',
    content: (
      <>
        <p>Not having an FM team can result in an unreliable system or processes, less focus on customers and not reaching your goals. CBM can deliver Integrated Facilities Management to streamline your systems and processes to improve communication between all stakeholders.</p>
        <p>You'll access qualified and responsive trade services for reliable facilities management by a trusted local team.</p>
        <p><strong>By engaging CBM, you will:</strong></p>
        <ul>
          {["Increase scalability","Improve communication and collaboration","QSR implementation and assurance","Ease of engagement","Responsive services","Increased efficiencies","Peace of mind/confidence","Supporting local communities","Reduced redundancy/downtime","Reduce operational costs"].map(i => <li key={i}>✓ {i}</li>)}
        </ul>
      </>
    ),
  },
  {
    title: '"My FM team is understaffed"',
    content: (
      <>
        <p>If your FM team is struggling to meet demand, it could be limiting your capacity to reach your goals, be causing downtime and resulting in communication breakdowns that damage your reputation. Through CBM you'll benefit from a qualified support crew with pre-qualified trade service partners.</p>
        <p><strong>CBM will empower your business through:</strong></p>
        <ul>
          {["Increasing scalability and flexibility","Better communication and collaboration","QSR implementation and assurance","Ease of engagement","Responsive services","Increased efficiencies","Peace of mind/confidence","Supporting local communities","Reduced operational costs","Reduced redundancy/downtime"].map(i => <li key={i}>✓ {i}</li>)}
        </ul>
      </>
    ),
  },
  {
    title: '"Slow delivery is hurting my business"',
    content: (
      <>
        <p>If your facility or site is suffering unnecessary downtime with frustrated staff and monetary loss because of slow delivery, CBM can help. Our Integrated Facilities Management will streamline processes and increase communication between stakeholders.</p>
        <p><strong>Our pre-qualified trade service partners will enable you to benefit from:</strong></p>
        <ul>
          {["Local trade partners","Responsive services","Reduced redundancy/downtime","Increased sales","More time to focus on core business strategies"].map(i => <li key={i}>✓ {i}</li>)}
        </ul>
      </>
    ),
  },
  {
    title: '"I\'m having trouble sourcing new contractors"',
    content: (
      <>
        <p>If you're finding it difficult to get trade services because they are too busy, too costly, otherwise engaged on long projects, not available locally or won't take on smaller jobs, CBM can change that.</p>
        <p><strong>You'll support local communities and benefit from:</strong></p>
        <ul>
          {["Flexibility and scalability","Reduced procurements costs","Supported trade service partners","Responsive services","Reduced redundancy/downtime","Increased sales"].map(i => <li key={i}>✓ {i}</li>)}
        </ul>
      </>
    ),
  },
  {
    title: '"Contractor administration is too time-consuming"',
    content: (
      <>
        <p>This is a pain point we hear often. The required paperwork and follow-ups for sourcing qualified and insured contractors can pile up, but CBM can cut through the work for you.</p>
        <p><strong>Your business will benefit from:</strong></p>
        <ul>
          {["Enable growth and fulfill potential","Responsive services","QSR Assurance","Reduced redundancy / downtime","Reduced contractor administration and finance costs"].map(i => <li key={i}>✓ {i}</li>)}
        </ul>
      </>
    ),
  },
  {
    title: '"I\'m sick of unreliable contractors"',
    content: (
      <>
        <p>If you've been let down too many times by inconsistent contractors, CBM's trusted trade partners can assure synergy in delivery. Our strict pre-qualification process ensures accountability and quality.</p>
        <p><strong>CBM's trade service partners will:</strong></p>
        <ul>
          {["Provide reliable, responsive service","Offer QSR Assurance","Ease of engagement","Reduce your redundancy / downtime","Increased sales"].map(i => <li key={i}>✓ {i}</li>)}
        </ul>
      </>
    ),
  },
  {
    title: '"I\'ve experienced bad communication issues"',
    content: (
      <>
        <p>If your business has been hindered by slow or outdated information, upgrade to CBM. Our Integrated Facilities Management will streamline systems, processes and the communication funnel between all stakeholders.</p>
        <p><strong>CBM will ensure your business benefits from:</strong></p>
        <ul>
          {["Better communication and collaboration through digital live system","Easily access to information anytime, anywhere","QSR Assurance","Correct scope of works and site service history","Responsive services","Increased efficiencies through communication funnel","Reduced redundancy / downtime","Increased sales"].map(i => <li key={i}>✓ {i}</li>)}
        </ul>
      </>
    ),
  },
  {
    title: '"I need to balance my budget"',
    content: (
      <>
        <p>CBM will help you balance the budget by reducing your operational expenses such as procurement, HR, job management and finance costs. Benefit from improved quality, safety and service delivery, less downtime and increased sales.</p>
      </>
    ),
  },
  {
    title: '"Contractors charge excessive rates"',
    content: (
      <>
        <p>Our scale and network allow us to negotiate competitive rates with trusted contractors, passing the savings directly to you while maintaining the highest standards of quality and reliability.</p>
      </>
    ),
  },
  {
    title: '"We are constantly putting fires out"',
    content: (
      <>
        <p>If you are scrambling to react to maintenance issues as they happen, trust CBM to implement a proactive approach for planned and routine maintenance.</p>
        <p><strong>Scheduled maintenance and proactive asset management will help your business:</strong></p>
        <ul>
          {["Reduce quality issues","Reduce safety incidents","Reduce downtime","Limit premature wear or failure","Reduce operational costs","Reduce call out fees","Increase sales"].map(i => <li key={i}>✓ {i}</li>)}
        </ul>
      </>
    ),
  },
  {
    title: '"I need better quality assurance"',
    content: (
      <>
        <p>CBM utilises a Quality Management and rating system to ensure our trade service partners get it right the first time, every time.</p>
        <p><strong>Rely on the assurance of quality with:</strong></p>
        <ul>
          {["Pre-qualified contractors including license and qualification verified","Best contractor chosen from rating system and track record","Improved communication including clear scope of works","Before and after photos","Phone and site audits","Quality recall assurance","Reduced operational costs","Reduced downtime","Increased sales"].map(i => <li key={i}>✓ {i}</li>)}
        </ul>
      </>
    ),
  },
  {
    title: '"We need to create a safer work environment"',
    content: (
      <>
        <p>If you're concerned that your facility or assets could cause injury, CBM can implement a safety management solution specific to your requirements.</p>
        <p><strong>Trust CBM to ensure due diligence and WHS compliance through:</strong></p>
        <ul>
          {["Pre-qualified contractors including safety evaluation","Control risks through verified safety checks and inductions","Phone and site audits","Avoiding penalties and reputational damage","Reduced operational costs","Reduced downtime","Safe work movement","Protecting the community","Target ZERO safety incidents"].map(i => <li key={i}>✓ {i}</li>)}
        </ul>
      </>
    ),
  },
  {
    title: '"We can\'t keep up with safety risks, laws and regulations"',
    content: (
      <>
        <p>CBM delivers a risk management solution ensuring you real peace of mind that your staff, customers and the public are safe. We access the latest up to date resources from WHS authorities to provide absolute compliance, reduced safety incidents and help you avoid penalties.</p>
      </>
    ),
  },
  {
    title: '"Our reporting systems need improving"',
    content: (
      <>
        <p>Let CBM tailor a customised Account Management and Reporting solution that measures outcomes based on your needs. We can improve your communications and set regular meetings to discuss KPI's and outcomes.</p>
      </>
    ),
  },
];

export default function ProblemsAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section style={{
      background: "#ffffff",
      padding: "60px 80px",
    }}>
      <div style={{
        maxWidth: "1100px",
        margin: "0 auto",
      }}>

        {/* Title */}
        <h2 style={{
          fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
          fontWeight: 800,
          color: "#0d1117",
          marginBottom: "40px",
          fontFamily: "Arial Black, Arial, sans-serif",
        }}>
          Problems our clients frequently experience
        </h2>

        {/* Accordion */}
        {problems.map((problem, index) => (
          <div
            key={index}
            style={{
              borderTop: "1px solid #e5e7eb",
              borderBottom: index === problems.length - 1 ? "1px solid #e5e7eb" : "none",
            }}
          >
            {/* Header */}
            <button
              onClick={() => toggle(index)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "24px 0",
                background: "none",
                border: "none",
                cursor: "pointer",
                textAlign: "left",
                gap: "16px",
              }}
            >
              <span style={{
                fontSize: "clamp(1rem, 1.8vw, 1.2rem)",
                fontWeight: 700,
                color: "#0d1117",
                fontFamily: "Arial, sans-serif",
                lineHeight: 1.4,
              }}>
                {problem.title}
              </span>
              <span style={{
                fontSize: "1.8rem",
                fontWeight: 300,
                color: "#2563eb",
                flexShrink: 0,
                lineHeight: 1,
                transform: openIndex === index ? "rotate(45deg)" : "rotate(0deg)",
                transition: "transform 0.3s ease",
                display: "inline-block",
              }}>
                +
              </span>
            </button>

            {/* Content */}
            <div style={{
              maxHeight: openIndex === index ? "1000px" : "0",
              overflow: "hidden",
              transition: "max-height 0.4s ease",
            }}>
              <div style={{
                fontSize: "1rem",
                lineHeight: 1.8,
                color: "#4b5563",
                fontFamily: "Arial, sans-serif",
                padding: "0 0 28px 0",
              }}
                className="accordion-content"
              >
                {problem.content}
              </div>
            </div>
          </div>
        ))}
      </div>

      <style>{`
        .accordion-content p {
          margin-bottom: 16px;
          color: #4b5563;
          font-size: 1rem;
          line-height: 1.8;
        }
        .accordion-content ul {
          list-style: none;
          padding: 0;
          margin: 0 0 16px 0;
        }
        .accordion-content ul li {
          padding: 4px 0;
          color: #374151;
          font-size: 1rem;
          line-height: 1.7;
        }
        .accordion-content strong {
          color: #111827;
          font-weight: 700;
        }
      `}</style>
    </section>
  );
}