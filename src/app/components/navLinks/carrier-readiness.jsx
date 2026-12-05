
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import TopNav from "../topnav";
import Footer from "../footer";
const readinessAreas = [
  {
    id: "resume",
    number: "01",
    title: "Resume Foundation",
    subtitle: "Make your experience count",
    description:
      "Build a resume that communicates your skills, projects and experience with clarity.",
    tasks: [
      "Create a role-focused resume",
      "Highlight measurable project outcomes",
      "Organize skills and experience",
      "Prepare to explain every resume entry",
    ],
    link: "/platform/resume-intelligence",
    linkText: "Explore Resume Intelligence",
    color: "#60A5FA",
  },
  {
    id: "skills",
    number: "02",
    title: "Technical Foundation",
    subtitle: "Know what your role demands",
    description:
      "Understand the technical concepts, tools and problem-solving abilities expected in your target role.",
    tasks: [
      "Identify core role-specific skills",
      "Revise important technical concepts",
      "Practice technical assessments",
      "Work on practical problem-solving",
    ],
    link: "/platform/assessments",
    linkText: "Explore Assessments",
    color: "#818CF8",
  },
  {
    id: "interview",
    number: "03",
    title: "Interview Confidence",
    subtitle: "Turn knowledge into communication",
    description:
      "Practice explaining your thinking, responding to questions and presenting your experience confidently.",
    tasks: [
      "Practice introducing yourself",
      "Prepare project explanations",
      "Practice role-specific questions",
      "Improve answer structure",
    ],
    link: "/platform/ai-interview",
    linkText: "Explore AI Interview Engine",
    color: "#38BDF8",
  },
  {
    id: "professional",
    number: "04",
    title: "Professional Readiness",
    subtitle: "Prepare for the bigger picture",
    description:
      "Develop the habits and communication skills that help you transition into a professional environment.",
    tasks: [
      "Prepare behavioral examples",
      "Practice professional communication",
      "Research your target companies",
      "Build a consistent preparation routine",
    ],
    link: "/solutions/interview-practice",
    linkText: "Explore Interview Practice",
    color: "#A5B4FC",
  },
];

const milestones = [
  {
    number: "01",
    label: "Discover",
    title: "Know your starting point",
    text: "Understand your current strengths, interests and the roles you want to pursue.",
    tag: "CLARITY",
  },
  {
    number: "02",
    label: "Prepare",
    title: "Build the foundation",
    text: "Work on your resume, technical knowledge and role-specific preparation.",
    tag: "FOUNDATION",
  },
  {
    number: "03",
    label: "Practice",
    title: "Get comfortable being evaluated",
    text: "Practice assessments and interview conversations to improve your response quality.",
    tag: "APPLICATION",
  },
  {
    number: "04",
    label: "Launch",
    title: "Move forward with confidence",
    text: "Organize your preparation, review your progress and approach opportunities with clarity.",
    tag: "EXECUTION",
  },
];

const sprintWeeks = [
  {
    week: "WEEK 01",
    title: "Build your foundation",
    focus: "Resume + Role Clarity",
    tasks: [
      "Select your target role",
      "Review and update your resume",
      "Identify important role skills",
      "Create a preparation schedule",
    ],
  },
  {
    week: "WEEK 02",
    title: "Strengthen your skills",
    focus: "Technical Preparation",
    tasks: [
      "Revise core technical concepts",
      "Practice role-specific questions",
      "Attempt technical assessments",
      "Review your difficult topics",
    ],
  },
  {
    week: "WEEK 03",
    title: "Practice your delivery",
    focus: "Interview Preparation",
    tasks: [
      "Practice your introduction",
      "Prepare project explanations",
      "Practice interview questions",
      "Work on structured answers",
    ],
  },
  {
    week: "WEEK 04",
    title: "Get launch ready",
    focus: "Review + Consistency",
    tasks: [
      "Review your preparation progress",
      "Revisit weak areas",
      "Prepare behavioral examples",
      "Organize your application strategy",
    ],
  },
];

function Arrow({ size = 16 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12h14M13 5l7 7-7 7"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
      <path
        d="m5 12 4 4L19 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(element);
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`cr-reveal ${visible ? "cr-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function SectionLabel({ number, children, light = false }) {
  return (
    <div className={`cr-section-label ${light ? "light" : ""}`}>
      <span>{number}</span>
      <i />
      {children}
    </div>
  );
}

function LaunchVisual() {
  return (
    <div className="cr-launch-visual">
      <div className="cr-visual-top">
        <div>
          <span className="cr-live-dot" />
          YOUR CAREER JOURNEY
        </div>
        <span className="cr-visual-index">IC / 001</span>
      </div>

      <div className="cr-orbit-stage">
        <div className="cr-orbit orbit-one" />
        <div className="cr-orbit orbit-two" />
        <div className="cr-orbit orbit-three" />

        <div className="cr-orbit-center">
          <div className="cr-center-glow" />
          <div className="cr-center-content">
            <span>YOUR NEXT</span>
            <strong>CHAPTER</strong>
            <div className="cr-center-line" />
            <small>STARTS HERE</small>
          </div>
        </div>

        <div className="cr-orbit-node node-one">
          <span className="node-icon">01</span>
          <span className="node-label">Discover</span>
        </div>

        <div className="cr-orbit-node node-two">
          <span className="node-icon">02</span>
          <span className="node-label">Prepare</span>
        </div>

        <div className="cr-orbit-node node-three">
          <span className="node-icon">03</span>
          <span className="node-label">Practice</span>
        </div>

        <div className="cr-orbit-node node-four">
          <span className="node-icon">04</span>
          <span className="node-label">Launch</span>
        </div>

        <div className="cr-orbit-star star-one">✳</div>
        <div className="cr-orbit-star star-two">✦</div>
        <div className="cr-orbit-star star-three">✧</div>
      </div>

      <div className="cr-visual-bottom">
        <div>
          <span className="cr-bottom-indicator" />
          <span>FOUR STAGES. ONE DIRECTION.</span>
        </div>
        <span>INTERCRACK / CAREER SYSTEM</span>
      </div>
    </div>
  );
}

function CareerJourney() {
  return (
    <div className="cr-journey">
      <div className="cr-journey-line" />

      {milestones.map((item, index) => (
        <Reveal key={item.number} delay={index * 100}>
          <div className={`cr-milestone ${index % 2 ? "reverse" : ""}`}>
            <div className="cr-milestone-number">
              <span>{item.number}</span>
            </div>

            <div className="cr-milestone-content">
              <div className="cr-milestone-meta">
                <span>{item.tag}</span>
                <span>{item.label}</span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>

            <div className="cr-milestone-side">
              <span>CAREER PHASE</span>
              <strong>{item.number}<small> / 04</small></strong>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

function ReadinessExplorer() {
  const [active, setActive] = useState("resume");
  const [completed, setCompleted] = useState({});

  const selected = readinessAreas.find((area) => area.id === active);
  const totalTasks = readinessAreas.reduce(
    (total, area) => total + area.tasks.length,
    0
  );
  const completedCount = Object.values(completed).filter(Boolean).length;
  const percentage = Math.round((completedCount / totalTasks) * 100);

  const toggleTask = (key) => {
    setCompleted((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };

  return (
    <div className="cr-explorer">
      <div className="cr-explorer-sidebar">
        <div className="cr-explorer-sidebar-heading">
          <span>READINESS AREAS</span>
          <span>04</span>
        </div>

        {readinessAreas.map((area) => {
          const count = area.tasks.filter(
            (_, index) => completed[`${area.id}-${index}`]
          ).length;

          return (
            <button
              key={area.id}
              onClick={() => setActive(area.id)}
              className={`cr-area-tab ${active === area.id ? "active" : ""}`}
            >
              <span className="cr-area-tab-number">{area.number}</span>
              <span className="cr-area-tab-text">
                <strong>{area.title}</strong>
                <small>
                  {count}/{area.tasks.length} completed
                </small>
              </span>
              <span className="cr-area-tab-arrow">
                <Arrow size={14} />
              </span>
            </button>
          );
        })}

        <div className="cr-overall-progress">
          <div className="cr-progress-heading">
            <span>YOUR CHECKLIST</span>
            <strong>{percentage}%</strong>
          </div>
          <div className="cr-progress-track">
            <span style={{ width: `${percentage}%` }} />
          </div>
          <p>
            {completedCount} of {totalTasks} preparation activities completed
          </p>
          <small>
            Personal checklist only — this is not an evaluated career score.
          </small>
        </div>
      </div>

      <div className="cr-explorer-main" key={selected.id}>
        <div className="cr-explorer-topline">
          <span style={{ color: selected.color }}>
            AREA {selected.number}
          </span>
          <span>SELF-ASSESSMENT CHECKLIST</span>
        </div>

        <div className="cr-explorer-heading">
          <div>
            <span>{selected.subtitle}</span>
            <h3>{selected.title}</h3>
          </div>
          <div
            className="cr-area-symbol"
            style={{ color: selected.color, borderColor: `${selected.color}55` }}
          >
            {selected.number}
          </div>
        </div>

        <p className="cr-explorer-description">{selected.description}</p>

        <div className="cr-task-list">
          {selected.tasks.map((task, index) => {
            const key = `${selected.id}-${index}`;
            const checked = Boolean(completed[key]);

            return (
              <button
                key={key}
                onClick={() => toggleTask(key)}
                className={`cr-task ${checked ? "checked" : ""}`}
              >
                <span className="cr-task-checkbox">
                  {checked && <CheckIcon />}
                </span>
                <span>{task}</span>
                <small>{String(index + 1).padStart(2, "0")}</small>
              </button>
            );
          })}
        </div>

        <div className="cr-explorer-footer">
          <div>
            <span className="cr-footer-dot" />
            YOUR PROGRESS IS SAVED IN THIS SESSION
          </div>
          <Link href={selected.link}>
            {selected.linkText}
            <Arrow size={15} />
          </Link>
        </div>
      </div>
    </div>
  );
}

function SprintPlanner() {
  const [activeWeek, setActiveWeek] = useState(0);
  const [done, setDone] = useState({});

  const week = sprintWeeks[activeWeek];
  const completed = week.tasks.filter(
    (_, index) => done[`${activeWeek}-${index}`]
  ).length;

  return (
    <div className="cr-sprint">
      <div className="cr-sprint-left">
        <span className="cr-sprint-kicker">YOUR 30-DAY ROADMAP</span>
        <h3>
          Small steps.
          <br />
          <span>Real momentum.</span>
        </h3>
        <p>
          A sample four-week preparation structure to help you turn a broad
          career goal into manageable weekly actions.
        </p>

        <div className="cr-sprint-weeks">
          {sprintWeeks.map((item, index) => (
            <button
              key={item.week}
              onClick={() => setActiveWeek(index)}
              className={`cr-sprint-week ${activeWeek === index ? "active" : ""}`}
            >
              <span className="cr-week-dot" />
              <span>{item.week}</span>
              <strong>{item.title}</strong>
              <Arrow size={14} />
            </button>
          ))}
        </div>

        <div className="cr-sprint-footnote">
          <span>↗</span>
          Adapt the roadmap to your own schedule and target role.
        </div>
      </div>

      <div className="cr-sprint-right" key={activeWeek}>
        <div className="cr-sprint-card-top">
          <span>{week.week}</span>
          <span>PREPARATION PLAN / 2026</span>
        </div>

        <div className="cr-sprint-card-heading">
          <div>
            <small>THIS WEEK'S FOCUS</small>
            <h4>{week.focus}</h4>
          </div>
          <div className="cr-sprint-count">
            <strong>{completed}</strong>
            <span>/ {week.tasks.length}</span>
          </div>
        </div>

        <div className="cr-sprint-progress">
          <span
            style={{ width: `${(completed / week.tasks.length) * 100}%` }}
          />
        </div>

        <div className="cr-sprint-task-list">
          {week.tasks.map((task, index) => {
            const key = `${activeWeek}-${index}`;
            const checked = Boolean(done[key]);

            return (
              <button
                key={key}
                onClick={() =>
                  setDone((previous) => ({
                    ...previous,
                    [key]: !previous[key],
                  }))
                }
                className={`cr-sprint-task ${checked ? "completed" : ""}`}
              >
                <span className="cr-sprint-check">
                  {checked && <CheckIcon />}
                </span>
                <span>{task}</span>
                <small>{String(index + 1).padStart(2, "0")}</small>
              </button>
            );
          })}
        </div>

        <div className="cr-sprint-card-bottom">
          <span>WEEKLY MOMENTUM</span>
          <strong>{Math.round((completed / week.tasks.length) * 100)}%</strong>
        </div>
      </div>
    </div>
  );
}

function FocusSection() {
  return (
    <div className="cr-focus-grid">
      <div className="cr-focus-main">
        <span className="cr-focus-overline">THE INTERCRACK APPROACH</span>
        <h3>
          Don't just prepare
          <br />
          for an interview.
          <br />
          <span>Prepare for your career.</span>
        </h3>
        <p>
          Career readiness is more than knowing answers. It is about
          understanding your abilities, communicating your experience and
          approaching opportunities with a clear direction.
        </p>
        <Link href="/platform">
          Explore the platform <Arrow />
        </Link>
      </div>

      <div className="cr-focus-quote">
        <div className="cr-quote-mark">“</div>
        <p>
          Confidence is not built in a single moment. It grows through
          preparation, practice and consistent progress.
        </p>
        <div className="cr-quote-line" />
        <span>YOUR CAREER, YOUR JOURNEY.</span>
        <div className="cr-quote-decoration">IC.</div>
      </div>
    </div>
  );
}

function FinalCTA() {
  return (
    <section className="cr-final">
      <div className="cr-final-grid" />
      <div className="cr-final-orb" />

      <div className="cr-final-content">
        <span>THE NEXT STEP STARTS WITH YOU</span>
        <h2>
          Make your next
          <br />
          move <i>count.</i>
        </h2>
        <p>
          Build your foundation, practice your skills and move towards your
          career goals with InterCrack.
        </p>
        <div className="cr-final-actions">
          <Link href="/signup" className="cr-final-button">
            Start your journey <Arrow />
          </Link>
          <Link href="/platform" className="cr-final-link">
            Explore InterCrack
          </Link>
        </div>
      </div>

      <div className="cr-final-bottom">
        <span>INTERCRACK / CAREER READINESS</span>
        <span>BUILD. PRACTICE. PROGRESS.</span>
      </div>
    </section>
  );
}

export default function CareerReadinessClient() {
  return (
    <main className="career-readiness-page">
      <TopNav/>
      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&family=Manrope:wght@400;500;600;700;800&display=swap");

        :root {
          --cr-navy: #0b1733;
          --cr-blue: #2563eb;
          --cr-indigo: #6366f1;
          --cr-text: #152342;
          --cr-muted: #687793;
          --cr-line: #e3eaf5;
          --cr-white: #ffffff;
          --cr-bg: #f7f9fe;
        }

        .career-readiness-page {
          color: var(--cr-text);
          background: #fff;
          font-family: "DM Sans", sans-serif;
          overflow: hidden;
        }

        .career-readiness-page * {
          box-sizing: border-box;
        }

        .career-readiness-page a {
          text-decoration: none;
        }

        .cr-reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.75s ease, transform 0.75s
            cubic-bezier(0.2, 0.7, 0.2, 1);
        }

        .cr-reveal.cr-visible {
          opacity: 1;
          transform: translateY(0);
        }

        /* HERO */

        .cr-hero {
          position: relative;
          padding: 105px 6.5% 95px;
          background: #f5f8ff;
          min-height: 730px;
          overflow: hidden;
        }

        .cr-hero-grid {
          position: absolute;
          inset: 0;
          pointer-events: none;
          opacity: 0.45;
          background-image: linear-gradient(#dce6f6 1px, transparent 1px),
            linear-gradient(90deg, #dce6f6 1px, transparent 1px);
          background-size: 54px 54px;
          mask-image: linear-gradient(to bottom, black, transparent 90%);
        }

        .cr-hero-glow {
          position: absolute;
          width: 620px;
          height: 620px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(96, 165, 250, 0.16),
            rgba(99, 102, 241, 0.06) 50%,
            transparent 72%
          );
          right: 4%;
          top: 5%;
          pointer-events: none;
        }

        .cr-hero-inner {
          position: relative;
          z-index: 1;
          max-width: 1320px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 0.94fr;
          gap: 45px;
          align-items: center;
        }

        .cr-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 11px;
          padding: 8px 13px;
          border: 1px solid #dce6f5;
          background: rgba(255, 255, 255, 0.75);
          border-radius: 4px;
          color: #4a638d;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
        }

        .cr-eyebrow-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #2563eb;
          box-shadow: 0 0 0 4px #2563eb18;
        }

        .cr-hero-copy h1 {
          font-family: "Manrope", sans-serif;
          font-size: clamp(47px, 5.6vw, 76px);
          line-height: 1.08;
          letter-spacing: -4.5px;
          font-weight: 800;
          margin: 28px 0 23px;
          color: #101e3c;
        }

        .cr-hero-copy h1 span {
          display: block;
          color: #3269df;
          background: linear-gradient(95deg, #2563eb, #7474ee);
          -webkit-background-clip: text;
          background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .cr-hero-copy > p {
          color: #64728c;
          font-size: 16px;
          line-height: 1.85;
          max-width: 530px;
          margin: 0;
        }

        .cr-hero-buttons {
          display: flex;
          gap: 13px;
          align-items: center;
          flex-wrap: wrap;
          margin-top: 34px;
        }

        .cr-primary-button {
          display: inline-flex;
          align-items: center;
          gap: 16px;
          padding: 15px 20px;
          border-radius: 5px;
          color: white;
          background: #215ee5;
          font-size: 13px;
          font-weight: 700;
          transition: 0.25s;
          box-shadow: 0 9px 22px #215ee52b;
        }

        .cr-primary-button:hover {
          transform: translateY(-3px);
          background: #174dc7;
          box-shadow: 0 13px 28px #215ee53d;
        }

        .cr-secondary-button {
          display: inline-flex;
          align-items: center;
          gap: 9px;
          padding: 14px 17px;
          color: #344766;
          font-size: 13px;
          font-weight: 700;
        }

        .cr-secondary-button:hover {
          color: #2563eb;
        }

        .cr-hero-note {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 42px;
          color: #7c89a0;
          font-size: 11px;
          letter-spacing: 0.2px;
        }

        .cr-hero-note i {
          width: 28px;
          height: 1px;
          background: #9aabc6;
        }

        /* ORBIT VISUAL */

        .cr-launch-visual {
          position: relative;
          height: 510px;
          border: 1px solid #dce5f4;
          background: linear-gradient(145deg, #ffffff, #edf3ff);
          border-radius: 7px;
          box-shadow: 0 35px 90px #243e7414;
          overflow: hidden;
        }

        .cr-visual-top,
        .cr-visual-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          z-index: 5;
          padding: 20px 23px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.3px;
          color: #70819d;
        }

        .cr-visual-top > div,
        .cr-visual-bottom > div {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .cr-live-dot,
        .cr-bottom-indicator {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #3275ec;
          box-shadow: 0 0 0 4px #3275ec17;
        }

        .cr-visual-index {
          color: #9caac0;
        }

        .cr-orbit-stage {
          position: absolute;
          width: 440px;
          height: 390px;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -47%);
        }

        .cr-orbit {
          position: absolute;
          border: 1px solid #b9c9e6;
          border-radius: 50%;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
        }

        .orbit-one {
          width: 215px;
          height: 215px;
          border-style: dashed;
          animation: cr-spin 28s linear infinite;
        }

        .orbit-two {
          width: 325px;
          height: 325px;
          border-color: #cbd8ed;
          animation: cr-spin 42s linear infinite reverse;
        }

        .orbit-three {
          width: 410px;
          height: 410px;
          border-style: dashed;
          border-color: #d8e2f2;
          animation: cr-spin 65s linear infinite;
        }

        .cr-orbit-center {
          position: absolute;
          width: 155px;
          height: 155px;
          border-radius: 50%;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          display: grid;
          place-items: center;
          background: linear-gradient(140deg, #1a4dc3, #6479ec);
          box-shadow: 0 20px 50px #345fce55, inset 0 1px 0 #ffffff55;
          animation: cr-center-float 5s ease-in-out infinite;
        }

        .cr-center-glow {
          position: absolute;
          inset: -12px;
          border: 1px solid #5485ec70;
          border-radius: 50%;
          animation: cr-pulse 3s ease-in-out infinite;
        }

        .cr-center-content {
          position: relative;
          display: flex;
          align-items: center;
          flex-direction: column;
          color: white;
        }

        .cr-center-content > span {
          font-size: 9px;
          letter-spacing: 2px;
          opacity: 0.8;
        }

        .cr-center-content strong {
          font-family: "Manrope", sans-serif;
          font-size: 18px;
          letter-spacing: 0.4px;
          margin: 3px 0 8px;
        }

        .cr-center-line {
          width: 32px;
          height: 1px;
          background: #ffffff8a;
        }

        .cr-center-content small {
          margin-top: 7px;
          font-size: 7px;
          letter-spacing: 2px;
          opacity: 0.8;
        }

        .cr-orbit-node {
          position: absolute;
          display: flex;
          align-items: center;
          gap: 7px;
          z-index: 3;
          animation: cr-node-float 4s ease-in-out infinite;
        }

        .node-one {
          top: 32px;
          left: 50%;
          transform: translateX(-50%);
        }

        .node-two {
          right: -2px;
          top: 50%;
          transform: translateY(-50%);
          animation-delay: -1s;
        }

        .node-three {
          bottom: 23px;
          left: 50%;
          transform: translateX(-50%);
          animation-delay: -2s;
        }

        .node-four {
          left: -5px;
          top: 50%;
          transform: translateY(-50%);
          animation-delay: -3s;
        }

        .cr-orbit-node .node-icon {
          display: grid;
          place-items: center;
          width: 31px;
          height: 31px;
          border: 1px solid #c7d6ef;
          border-radius: 50%;
          color: #2864d5;
          background: white;
          box-shadow: 0 5px 15px #1c376617;
          font-size: 9px;
          font-weight: 800;
        }

        .cr-orbit-node .node-label {
          color: #4e6285;
          font-size: 10px;
          font-weight: 800;
        }

        .cr-orbit-star {
          position: absolute;
          color: #6185da;
          animation: cr-twinkle 3s ease-in-out infinite;
        }

        .star-one {
          top: 100px;
          left: 83px;
        }

        .star-two {
          right: 90px;
          top: 110px;
          animation-delay: -1s;
        }

        .star-three {
          bottom: 102px;
          right: 90px;
          animation-delay: -2s;
        }

        .cr-visual-bottom {
          position: absolute;
          width: 100%;
          bottom: 0;
          border-top: 1px solid #e2e9f4;
          color: #8291aa;
          font-size: 8px;
        }

        /* COMMON */

        .cr-section-label {
          display: flex;
          align-items: center;
          gap: 11px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 1.5px;
          color: #5c7091;
        }

        .cr-section-label > span {
          color: #2563eb;
        }

        .cr-section-label > i {
          width: 26px;
          height: 1px;
          background: #9cacc5;
        }

        .cr-section-label.light {
          color: #aebed8;
        }

        .cr-section-label.light > span {
          color: #78aaff;
        }

        /* JOURNEY */

        .cr-journey-section {
          padding: 115px 7% 125px;
          background: #fff;
        }

        .cr-section-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          gap: 40px;
          max-width: 1320px;
          margin: 0 auto 65px;
        }

        .cr-section-heading h2 {
          margin: 19px 0 0;
          font-family: "Manrope", sans-serif;
          font-size: clamp(34px, 4vw, 53px);
          line-height: 1.15;
          letter-spacing: -2.5px;
          color: #12213f;
        }

        .cr-section-heading > p {
          max-width: 370px;
          color: #73809a;
          font-size: 14px;
          line-height: 1.85;
          margin: 0 0 4px;
        }

        .cr-journey {
          max-width: 1100px;
          margin: auto;
          position: relative;
        }

        .cr-journey-line {
          position: absolute;
          width: 1px;
          background: linear-gradient(#7ca5ee, #dbe5f6);
          left: 50%;
          top: 25px;
          bottom: 25px;
          transform: translateX(-50%);
        }

        .cr-milestone {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 90px 1fr;
          gap: 20px;
          align-items: center;
          min-height: 155px;
          padding: 20px 0;
        }

        .cr-milestone-number {
          grid-column: 2;
          grid-row: 1;
          position: relative;
          z-index: 2;
          display: grid;
          place-items: center;
          width: 52px;
          height: 52px;
          border: 1px solid #c9d9f1;
          border-radius: 50%;
          background: #fff;
          color: #2563eb;
          font-size: 12px;
          font-weight: 800;
          box-shadow: 0 0 0 8px #f1f5fc;
          margin: auto;
        }

        .cr-milestone-content {
          grid-column: 1;
          grid-row: 1;
          text-align: right;
          padding: 0 25px;
        }

        .cr-milestone.reverse .cr-milestone-content {
          grid-column: 3;
          text-align: left;
        }

        .cr-milestone-meta {
          display: flex;
          justify-content: flex-end;
          gap: 12px;
          align-items: center;
          margin-bottom: 9px;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #8190a9;
        }

        .cr-milestone.reverse .cr-milestone-meta {
          justify-content: flex-start;
        }

        .cr-milestone-meta span:first-child {
          color: #3671df;
        }

        .cr-milestone-content h3 {
          font-family: "Manrope", sans-serif;
          font-size: 22px;
          letter-spacing: -0.7px;
          margin: 0 0 8px;
          color: #172746;
        }

        .cr-milestone-content p {
          color: #78869e;
          font-size: 13px;
          line-height: 1.75;
          max-width: 410px;
          margin: 0 0 0 auto;
        }

        .cr-milestone.reverse .cr-milestone-content p {
          margin-left: 0;
        }

        .cr-milestone-side {
          grid-column: 3;
          grid-row: 1;
          padding-left: 25px;
        }

        .cr-milestone.reverse .cr-milestone-side {
          grid-column: 1;
          text-align: right;
          padding: 0 25px 0 0;
        }

        .cr-milestone-side span {
          display: block;
          color: #9aa7bb;
          font-size: 9px;
          letter-spacing: 1.3px;
          font-weight: 800;
          margin-bottom: 6px;
        }

        .cr-milestone-side strong {
          font-family: "Manrope", sans-serif;
          color: #d3deef;
          font-size: 36px;
          font-weight: 800;
        }

        .cr-milestone-side small {
          font-size: 13px;
          color: #a7b6ce;
        }

        /* READINESS EXPLORER */

        .cr-explorer-section {
          padding: 115px 6.5% 125px;
          background: #f4f7fd;
          position: relative;
        }

        .cr-explorer-intro {
          max-width: 1320px;
          margin: 0 auto 52px;
        }

        .cr-explorer-intro h2 {
          font-family: "Manrope", sans-serif;
          font-size: clamp(35px, 4vw, 52px);
          line-height: 1.14;
          letter-spacing: -2.5px;
          margin: 18px 0 12px;
          color: #12213f;
        }

        .cr-explorer-intro p {
          max-width: 590px;
          color: #71809a;
          line-height: 1.8;
          font-size: 14px;
        }

        .cr-explorer {
          display: grid;
          grid-template-columns: 0.8fr 1.3fr;
          max-width: 1320px;
          min-height: 520px;
          margin: auto;
          background: white;
          border: 1px solid #e1e8f3;
          border-radius: 8px;
          box-shadow: 0 25px 65px #1b37630a;
        }

        .cr-explorer-sidebar {
          padding: 28px 22px;
          border-right: 1px solid #e8edf5;
          display: flex;
          flex-direction: column;
        }

        .cr-explorer-sidebar-heading {
          display: flex;
          justify-content: space-between;
          padding: 0 9px 19px;
          color: #8998ae;
          font-size: 9px;
          letter-spacing: 1.4px;
          font-weight: 800;
        }

        .cr-area-tab {
          display: flex;
          width: 100%;
          text-align: left;
          align-items: center;
          gap: 12px;
          border: 1px solid transparent;
          background: transparent;
          padding: 15px 10px;
          border-radius: 5px;
          cursor: pointer;
          color: #53647f;
          transition: 0.25s;
          margin-bottom: 5px;
        }

        .cr-area-tab:hover {
          background: #f5f8fe;
        }

        .cr-area-tab.active {
          border-color: #dce7f9;
          background: #f2f6ff;
          color: #1f4fba;
        }

        .cr-area-tab-number {
          width: 31px;
          height: 31px;
          border: 1px solid #e0e8f5;
          background: white;
          display: grid;
          place-items: center;
          border-radius: 4px;
          font-size: 10px;
          font-weight: 800;
          color: #5b79b1;
        }

        .cr-area-tab.active .cr-area-tab-number {
          color: #2563eb;
          border-color: #bdd1f6;
        }

        .cr-area-tab-text {
          flex: 1;
          min-width: 0;
        }

        .cr-area-tab-text strong {
          display: block;
          font-size: 12px;
          font-weight: 700;
          margin-bottom: 5px;
        }

        .cr-area-tab-text small {
          display: block;
          font-size: 10px;
          color: #95a1b5;
        }

        .cr-area-tab-arrow {
          opacity: 0;
          transition: 0.2s;
        }

        .cr-area-tab.active .cr-area-tab-arrow {
          opacity: 1;
        }

        .cr-overall-progress {
          margin-top: auto;
          padding: 23px 9px 0;
          border-top: 1px solid #e9eef6;
        }

        .cr-progress-heading {
          display: flex;
          justify-content: space-between;
          font-size: 9px;
          letter-spacing: 1px;
          color: #7e8da7;
          font-weight: 800;
        }

        .cr-progress-heading strong {
          font-size: 13px;
          color: #2563eb;
        }

        .cr-progress-track,
        .cr-sprint-progress {
          height: 5px;
          background: #edf1f8;
          border-radius: 10px;
          margin: 12px 0;
          overflow: hidden;
        }

        .cr-progress-track span,
        .cr-sprint-progress span {
          display: block;
          height: 100%;
          border-radius: inherit;
          background: linear-gradient(90deg, #2563eb, #818cf8);
          transition: width 0.4s ease;
        }

        .cr-overall-progress p {
          color: #8794a9;
          font-size: 10px;
          line-height: 1.6;
          margin: 0;
        }

        .cr-overall-progress > small {
          display: block;
          margin-top: 8px;
          color: #a1adbf;
          font-size: 9px;
          line-height: 1.5;
        }

        .cr-explorer-main {
          padding: 38px 42px;
          animation: cr-content-in 0.35s ease both;
        }

        .cr-explorer-topline {
          display: flex;
          justify-content: space-between;
          color: #a0abc0;
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 1.3px;
        }

        .cr-explorer-heading {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 30px;
        }

        .cr-explorer-heading > div:first-child > span {
          color: #8997ae;
          font-size: 11px;
        }

        .cr-explorer-heading h3 {
          font-family: "Manrope", sans-serif;
          font-size: 30px;
          letter-spacing: -1.2px;
          color: #162544;
          margin: 7px 0 0;
        }

        .cr-area-symbol {
          width: 57px;
          height: 57px;
          display: grid;
          place-items: center;
          border: 1px solid;
          border-radius: 50%;
          font-family: "Manrope", sans-serif;
          font-size: 16px;
          font-weight: 800;
        }

        .cr-explorer-description {
          max-width: 580px;
          color: #7b89a0;
          font-size: 13px;
          line-height: 1.8;
          margin: 17px 0 28px;
        }

        .cr-task-list {
          border-top: 1px solid #e8edf5;
        }

        .cr-task {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 13px;
          text-align: left;
          padding: 16px 3px;
          border: 0;
          border-bottom: 1px solid #edf0f6;
          background: transparent;
          cursor: pointer;
          color: #42536e;
          font-size: 12px;
          transition: 0.2s;
        }

        .cr-task:hover {
          padding-left: 9px;
          color: #2563eb;
        }

        .cr-task-checkbox,
        .cr-sprint-check {
          width: 19px;
          height: 19px;
          border: 1px solid #cbd6e6;
          border-radius: 4px;
          flex-shrink: 0;
          display: grid;
          place-items: center;
          color: white;
          transition: 0.2s;
        }

        .cr-task.checked .cr-task-checkbox,
        .cr-sprint-task.completed .cr-sprint-check {
          background: #2563eb;
          border-color: #2563eb;
        }

        .cr-task.checked > span:nth-child(2),
        .cr-sprint-task.completed > span:nth-child(2) {
          color: #9aa6ba;
          text-decoration: line-through;
        }

        .cr-task > span:nth-child(2) {
          flex: 1;
        }

        .cr-task small {
          font-size: 9px;
          color: #a7b2c3;
        }

        .cr-explorer-footer {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          margin-top: 25px;
        }

        .cr-explorer-footer > div {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 8px;
          font-weight: 800;
          letter-spacing: 0.7px;
          color: #9aa7bb;
        }

        .cr-footer-dot {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: #45b68b;
        }

        .cr-explorer-footer a {
          display: inline-flex;
          gap: 7px;
          align-items: center;
          color: #2563eb;
          font-size: 11px;
          font-weight: 700;
        }

        .cr-explorer-footer a:hover {
          gap: 12px;
        }

        /* FOCUS */

        .cr-focus-section {
          padding: 115px 7%;
          background: white;
        }

        .cr-focus-grid {
          max-width: 1320px;
          margin: auto;
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          min-height: 410px;
          gap: 50px;
          align-items: stretch;
        }

        .cr-focus-main {
          padding: 20px 0;
        }

        .cr-focus-overline {
          color: #4776c9;
          font-size: 10px;
          letter-spacing: 1.5px;
          font-weight: 800;
        }

        .cr-focus-main h3 {
          margin: 22px 0;
          font-family: "Manrope", sans-serif;
          font-size: clamp(37px, 4vw, 57px);
          line-height: 1.15;
          letter-spacing: -2.8px;
          color: #132342;
        }

        .cr-focus-main h3 span {
          color: #356de0;
        }

        .cr-focus-main p {
          max-width: 510px;
          font-size: 14px;
          line-height: 1.9;
          color: #73819a;
        }

        .cr-focus-main > a {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          color: #2563eb;
          font-size: 13px;
          font-weight: 800;
          margin-top: 20px;
          transition: 0.2s;
        }

        .cr-focus-main > a:hover {
          gap: 18px;
        }

        .cr-focus-quote {
          position: relative;
          padding: 45px 39px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          overflow: hidden;
          border-radius: 5px;
          background: linear-gradient(145deg, #101f40, #172e59);
          color: white;
        }

        .cr-quote-mark {
          position: relative;
          z-index: 1;
          font-family: Georgia, serif;
          font-size: 72px;
          line-height: 0.8;
          color: #77a4fa;
        }

        .cr-focus-quote p {
          position: relative;
          z-index: 1;
          max-width: 390px;
          font-family: "Manrope", sans-serif;
          font-size: 23px;
          font-weight: 600;
          line-height: 1.6;
          letter-spacing: -0.5px;
          color: #eef3ff;
        }

        .cr-quote-line {
          width: 45px;
          height: 2px;
          background: #6c98f1;
          margin: 15px 0;
        }

        .cr-focus-quote > span {
          position: relative;
          z-index: 1;
          font-size: 9px;
          letter-spacing: 1.5px;
          color: #9eafd0;
          font-weight: 800;
        }

        .cr-quote-decoration {
          position: absolute;
          bottom: -80px;
          right: -15px;
          font-family: "Manrope", sans-serif;
          font-size: 220px;
          font-weight: 800;
          color: #ffffff08;
          letter-spacing: -18px;
        }

        /* SPRINT */

        .cr-sprint-section {
          padding: 115px 6.5% 125px;
          background: #0c1936;
          color: white;
          position: relative;
          overflow: hidden;
        }

        .cr-sprint-section::before {
          content: "";
          position: absolute;
          width: 700px;
          height: 700px;
          border-radius: 50%;
          background: radial-gradient(circle, #244d9c32, transparent 68%);
          top: -300px;
          right: -100px;
        }

        .cr-sprint-section .cr-section-heading {
          position: relative;
        }

        .cr-sprint-section .cr-section-heading h2 {
          color: white;
        }

        .cr-sprint-section .cr-section-heading > p {
          color: #a1b0cd;
        }

        .cr-sprint {
          position: relative;
          max-width: 1320px;
          margin: auto;
          display: grid;
          grid-template-columns: 0.9fr 1.1fr;
          gap: 75px;
          align-items: center;
        }

        .cr-sprint-kicker {
          color: #81a9fa;
          font-size: 9px;
          letter-spacing: 1.6px;
          font-weight: 800;
        }

        .cr-sprint-left h3 {
          font-family: "Manrope", sans-serif;
          font-size: clamp(38px, 4.5vw, 59px);
          line-height: 1.14;
          letter-spacing: -2.7px;
          margin: 20px 0;
        }

        .cr-sprint-left h3 span {
          color: #82a8fa;
        }

        .cr-sprint-left > p {
          max-width: 390px;
          font-size: 13px;
          line-height: 1.85;
          color: #9baac6;
          margin-bottom: 33px;
        }

        .cr-sprint-weeks {
          border-top: 1px solid #ffffff20;
        }

        .cr-sprint-week {
          width: 100%;
          display: grid;
          grid-template-columns: 12px 66px 1fr 15px;
          align-items: center;
          gap: 10px;
          text-align: left;
          border: 0;
          border-bottom: 1px solid #ffffff18;
          background: transparent;
          color: #a4b2cc;
          padding: 17px 4px;
          cursor: pointer;
          transition: 0.25s;
        }

        .cr-sprint-week:hover,
        .cr-sprint-week.active {
          color: white;
        }

        .cr-week-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #506487;
          transition: 0.25s;
        }

        .cr-sprint-week.active .cr-week-dot {
          background: #75a2ff;
          box-shadow: 0 0 0 5px #75a2ff20;
        }

        .cr-sprint-week > span:nth-child(2) {
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 0.8px;
          color: #8ca1c5;
        }

        .cr-sprint-week strong {
          font-size: 12px;
          font-weight: 600;
        }

        .cr-sprint-week > svg {
          opacity: 0;
          color: #7eabff;
          transition: 0.2s;
        }

        .cr-sprint-week.active > svg {
          opacity: 1;
        }

        .cr-sprint-footnote {
          display: flex;
          align-items: center;
          gap: 10px;
          color: #8193b3;
          font-size: 10px;
          margin-top: 22px;
        }

        .cr-sprint-footnote span {
          color: #80aaff;
          font-size: 16px;
        }

        .cr-sprint-right {
          padding: 31px;
          background: #ffffff;
          border-radius: 7px;
          color: #192947;
          box-shadow: 0 30px 80px #00000026;
          animation: cr-content-in 0.4s ease both;
        }

        .cr-sprint-card-top {
          display: flex;
          justify-content: space-between;
          color: #8191ab;
          font-size: 9px;
          letter-spacing: 1.2px;
          font-weight: 800;
        }

        .cr-sprint-card-top span:first-child {
          color: #2864dc;
        }

        .cr-sprint-card-heading {
          display: flex;
          justify-content: space-between;
          align-items: end;
          margin-top: 37px;
        }

        .cr-sprint-card-heading small {
          color: #8b9ab0;
          font-size: 9px;
          letter-spacing: 1.2px;
          font-weight: 800;
        }

        .cr-sprint-card-heading h4 {
          font-family: "Manrope", sans-serif;
          font-size: 25px;
          letter-spacing: -0.8px;
          margin: 8px 0 0;
          color: #172746;
        }

        .cr-sprint-count {
          display: flex;
          align-items: baseline;
          gap: 3px;
        }

        .cr-sprint-count strong {
          font-size: 25px;
          color: #2864dc;
          font-family: "Manrope", sans-serif;
        }

        .cr-sprint-count span {
          font-size: 12px;
          color: #9ba8bb;
        }

        .cr-sprint-progress {
          height: 5px;
          margin: 23px 0 20px;
        }

        .cr-sprint-task-list {
          border-top: 1px solid #e9edf4;
        }

        .cr-sprint-task {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 13px;
          padding: 17px 0;
          border: 0;
          border-bottom: 1px solid #edf0f5;
          background: transparent;
          cursor: pointer;
          text-align: left;
          color: #53637c;
          font-size: 12px;
          transition: 0.2s;
        }

        .cr-sprint-task:hover {
          color: #2563eb;
        }

        .cr-sprint-task > span:nth-child(2) {
          flex: 1;
        }

        .cr-sprint-task small {
          color: #a4afc0;
          font-size: 9px;
        }

        .cr-sprint-card-bottom {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 23px;
          color: #8492a9;
          font-size: 9px;
          letter-spacing: 1px;
          font-weight: 800;
        }

        .cr-sprint-card-bottom strong {
          color: #2864dc;
          font-size: 14px;
        }

        /* FINAL CTA */

        .cr-final {
          position: relative;
          overflow: hidden;
          padding: 110px 7% 30px;
          background: linear-gradient(115deg, #10234a, #142e62 60%, #1b3c7a);
          color: white;
        }

        .cr-final-grid {
          position: absolute;
          inset: 0;
          opacity: 0.13;
          background-image: linear-gradient(#9ab8f2 1px, transparent 1px),
            linear-gradient(90deg, #9ab8f2 1px, transparent 1px);
          background-size: 45px 45px;
          mask-image: linear-gradient(to right, black, transparent 85%);
        }

        .cr-final-orb {
          position: absolute;
          width: 580px;
          height: 580px;
          right: 4%;
          top: -180px;
          border-radius: 50%;
          border: 1px solid #9ebcff20;
          box-shadow: 0 0 0 45px #9ebcff08, 0 0 0 90px #9ebcff05;
          animation: cr-spin 60s linear infinite;
        }

        .cr-final-content {
          position: relative;
          z-index: 1;
          max-width: 1320px;
          margin: auto;
        }

        .cr-final-content > span {
          font-size: 10px;
          letter-spacing: 1.7px;
          color: #a5bce8;
          font-weight: 800;
        }

        .cr-final-content h2 {
          font-family: "Manrope", sans-serif;
          font-size: clamp(48px, 6vw, 79px);
          letter-spacing: -4px;
          line-height: 1.05;
          margin: 24px 0;
        }

        .cr-final-content h2 i {
          font-style: normal;
          color: #8eb4ff;
        }

        .cr-final-content p {
          color: #b4c4e1;
          font-size: 14px;
          line-height: 1.8;
          max-width: 480px;
        }

        .cr-final-actions {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: 25px;
          margin-top: 32px;
        }

        .cr-final-button {
          display: inline-flex;
          align-items: center;
          gap: 20px;
          padding: 16px 20px;
          color: #142b56;
          background: white;
          border-radius: 4px;
          font-size: 12px;
          font-weight: 800;
          transition: 0.25s;
        }

        .cr-final-button:hover {
          transform: translateY(-3px);
          background: #dce9ff;
        }

        .cr-final-link {
          color: #c1d0ea;
          font-size: 12px;
          font-weight: 700;
        }

        .cr-final-link:hover {
          color: white;
        }

        .cr-final-bottom {
          position: relative;
          max-width: 1320px;
          margin: 100px auto 0;
          padding: 22px 0 0;
          border-top: 1px solid #ffffff25;
          display: flex;
          justify-content: space-between;
          color: #91a7ce;
          font-size: 9px;
          letter-spacing: 1.2px;
          font-weight: 800;
        }

        /* ANIMATIONS */

        @keyframes cr-spin {
          to {
            transform: translate(-50%, -50%) rotate(360deg);
          }
        }

        @keyframes cr-center-float {
          0%,
          100% {
            transform: translate(-50%, -50%);
          }
          50% {
            transform: translate(-50%, calc(-50% - 8px));
          }
        }

        @keyframes cr-pulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.6;
          }
          50% {
            transform: scale(1.12);
            opacity: 0;
          }
        }

        @keyframes cr-node-float {
          0%,
          100% {
            filter: drop-shadow(0 0 0 transparent);
          }
          50% {
            filter: drop-shadow(0 5px 9px #3868b52a);
          }
        }

        @keyframes cr-twinkle {
          0%,
          100% {
            opacity: 0.35;
            transform: scale(0.8);
          }
          50% {
            opacity: 1;
            transform: scale(1.2);
          }
        }

        @keyframes cr-content-in {
          from {
            opacity: 0;
            transform: translateY(9px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* RESPONSIVE */

        @media (max-width: 1050px) {
          .cr-hero-inner {
            grid-template-columns: 1fr;
            gap: 50px;
          }

          .cr-hero {
            padding-top: 80px;
          }

          .cr-launch-visual {
            max-width: 650px;
            width: 100%;
            margin: auto;
          }

          .cr-explorer {
            grid-template-columns: 1fr;
          }

          .cr-explorer-sidebar {
            border-right: 0;
            border-bottom: 1px solid #e8edf5;
          }

          .cr-overall-progress {
            margin-top: 20px;
          }

          .cr-sprint {
            gap: 40px;
          }
        }

        @media (max-width: 700px) {
          .cr-hero {
            padding: 65px 22px 65px;
          }

          .cr-hero-copy h1 {
            font-size: 48px;
            letter-spacing: -2.8px;
          }

          .cr-hero-copy > p {
            font-size: 14px;
          }

          .cr-launch-visual {
            height: 410px;
          }

          .cr-orbit-stage {
            transform: translate(-50%, -45%) scale(0.78);
          }

          .cr-visual-top,
          .cr-visual-bottom {
            padding: 15px;
            font-size: 8px;
          }

          .cr-visual-bottom > span {
            font-size: 7px;
          }

          .cr-journey-section,
          .cr-explorer-section,
          .cr-focus-section,
          .cr-sprint-section {
            padding: 75px 22px;
          }

          .cr-section-heading {
            display: block;
            margin-bottom: 45px;
          }

          .cr-section-heading h2,
          .cr-explorer-intro h2 {
            font-size: 37px;
            letter-spacing: -1.8px;
          }

          .cr-section-heading > p {
            margin-top: 18px;
            font-size: 13px;
          }

          .cr-journey-line {
            left: 25px;
          }

          .cr-milestone {
            display: grid;
            grid-template-columns: 52px 1fr;
            gap: 16px;
            min-height: 150px;
            padding: 20px 0;
          }

          .cr-milestone-number {
            grid-column: 1;
            grid-row: 1;
            width: 45px;
            height: 45px;
          }

          .cr-milestone-content,
          .cr-milestone.reverse .cr-milestone-content {
            grid-column: 2;
            grid-row: 1;
            text-align: left;
            padding: 0;
          }

          .cr-milestone-meta,
          .cr-milestone.reverse .cr-milestone-meta {
            justify-content: flex-start;
          }

          .cr-milestone-content h3 {
            font-size: 19px;
          }

          .cr-milestone-content p,
          .cr-milestone.reverse .cr-milestone-content p {
            margin: 0;
            font-size: 12px;
          }

          .cr-milestone-side {
            display: none;
          }

          .cr-explorer {
            display: block;
          }

          .cr-explorer-sidebar {
            padding: 20px 14px;
          }

          .cr-area-tab {
            padding: 12px 7px;
          }

          .cr-area-tab-text strong {
            font-size: 11px;
          }

          .cr-explorer-main {
            padding: 27px 18px;
          }

          .cr-explorer-topline {
            font-size: 8px;
          }

          .cr-explorer-heading h3 {
            font-size: 24px;
          }

          .cr-area-symbol {
            width: 45px;
            height: 45px;
          }

          .cr-explorer-footer {
            align-items: flex-start;
            flex-direction: column;
          }

          .cr-focus-grid {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .cr-focus-main h3 {
            font-size: 41px;
            letter-spacing: -2px;
          }

          .cr-focus-quote {
            padding: 32px 26px;
            min-height: 300px;
          }

          .cr-focus-quote p {
            font-size: 20px;
          }

          .cr-sprint {
            grid-template-columns: 1fr;
            gap: 35px;
          }

          .cr-sprint-left h3 {
            font-size: 45px;
          }

          .cr-sprint-right {
            padding: 22px 17px;
          }

          .cr-sprint-card-heading h4 {
            font-size: 20px;
          }

          .cr-sprint-week {
            grid-template-columns: 10px 58px 1fr 14px;
            gap: 7px;
          }

          .cr-sprint-week strong {
            font-size: 11px;
          }

          .cr-final {
            padding: 75px 23px 25px;
          }

          .cr-final-content h2 {
            font-size: 53px;
            letter-spacing: -2.8px;
          }

          .cr-final-bottom {
            margin-top: 70px;
            gap: 15px;
            flex-direction: column;
          }
        }

        @media (max-width: 380px) {
          .cr-hero-copy h1 {
            font-size: 41px;
          }

          .cr-orbit-stage {
            transform: translate(-50%, -45%) scale(0.68);
          }

          .cr-sprint-card-top {
            font-size: 7px;
          }

          .cr-final-content h2 {
            font-size: 45px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .career-readiness-page *,
          .career-readiness-page *::before,
          .career-readiness-page *::after {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
          }

          .cr-reveal {
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      {/* HERO */}
      <section className="cr-hero">
        <div className="cr-hero-grid" />
        <div className="cr-hero-glow" />

        <div className="cr-hero-inner">
          <div className="cr-hero-copy">
            <div className="cr-eyebrow">
              <span className="cr-eyebrow-dot" />
              CAREER READINESS / YOUR NEXT CHAPTER
            </div>

            <h1>
              Your career.
              <span>Your next move.</span>
              Starts here.
            </h1>

            <p>
              A strong career begins long before the interview. Build your
              foundation, understand your strengths and prepare yourself for
              the opportunities ahead.
            </p>

            <div className="cr-hero-buttons">
              <Link href="#readiness-explorer" className="cr-primary-button">
                Explore your readiness <Arrow />
              </Link>
              <Link href="#career-journey" className="cr-secondary-button">
                Discover the journey <Arrow size={14} />
              </Link>
            </div>

            <div className="cr-hero-note">
              <i />
              A structured approach to becoming career ready.
            </div>
          </div>

          <Reveal>
            <LaunchVisual />
          </Reveal>
        </div>
      </section>

      {/* JOURNEY */}
      <section className="cr-journey-section" id="career-journey">
        <div className="cr-section-heading">
          <div>
            <SectionLabel number="01">THE CAREER JOURNEY</SectionLabel>
            <h2>
              Four stages.
              <br />
              One bigger direction.
            </h2>
          </div>
          <p>
            Career preparation is a journey, not a one-time activity. Break it
            down into clear stages and make progress one step at a time.
          </p>
        </div>

        <CareerJourney />
      </section>

      {/* INTERACTIVE READINESS EXPLORER */}
      <section className="cr-explorer-section" id="readiness-explorer">
        <div className="cr-explorer-intro">
          <SectionLabel number="02">YOUR READINESS CHECKPOINT</SectionLabel>
          <h2>
            Take a look at
            <br />
            where you stand.
          </h2>
          <p>
            Explore four important areas of career preparation. Use this
            interactive checklist to review your own progress and identify
            what you want to work on next.
          </p>
        </div>

        <Reveal>
          <ReadinessExplorer />
        </Reveal>
      </section>

      {/* CAREER PHILOSOPHY */}
      <section className="cr-focus-section">
        <Reveal>
          <FocusSection />
        </Reveal>
      </section>

      {/* 30 DAY SPRINT */}
      <section className="cr-sprint-section">
        <div className="cr-section-heading">
          <div>
            <SectionLabel number="03" light>
              YOUR PREPARATION BLUEPRINT
            </SectionLabel>
            <h2>
              Turn intention
              <br />
              into action.
            </h2>
          </div>
          <p>
            A sample 30-day roadmap to organize your preparation. Select a
            week, explore its focus areas and track your own activities.
          </p>
        </div>

        <Reveal>
          <SprintPlanner />
        </Reveal>
      </section>

      {/* CTA */}
      <FinalCTA />
      <Footer/>
    </main>
  );
}
