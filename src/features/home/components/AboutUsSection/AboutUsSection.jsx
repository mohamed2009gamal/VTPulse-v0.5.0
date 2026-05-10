import React, { useEffect, useRef, useState } from "react";
import "./Style.css";

const services = [
  { icon: "💻", title: "Programming", desc: "Modern, clean code across platforms and stacks." },
  { icon: "📊", title: "Project Management", desc: "Agile workflow and client-focused delivery." },
  { icon: "🎨", title: "Design", desc: "Clean UI/UX that looks premium and usable." },
  { icon: "🌍", title: "Remote Work", desc: "Timezone-friendly and fully remote workflow." },
  { icon: "🤖", title: "AI Research", desc: "Smart systems powered by AI & ML, tailored to your needs." },
  { icon: "💡", title: "Consulting", desc: "Expert advice to elevate your tech projects." },
  { icon: "⚙️", title: "DevOps", desc: "Streamlined deployment and infrastructure." },
  { icon: "🧪", title: "Testing", desc: "Robust testing for reliable software, ensuring quality." },
  { icon: "🔧", title: "Maintenance", desc: "Ongoing support and updates, keeping systems optimal." },
];

const projectStats = [
  ["9", "Completed Projects"],
  ["5", "Happy Clients"],
  ["1", "Ongoing Projects"],
  ["1", "Awards Won"],
  ["7", "Certifications"],
  ["7", "Technologies Used"],
  ["6", "GitHub Repositories"],
  ["531+", "Cups of Coffee"],
];

const techStack = ["React", "Node.js", "Python", "TypeScript", "Three.js", "MongoDB", "Docker", "AWS"];

export default function AboutUsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState(null);
  const [counted, setCounted] = useState(false);
  const sectionRef = useRef(null);
  const statsRef = useRef(null);
  const canvasRef = useRef(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  // Particle canvas background
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let w, h, particles = [], animId;

    const resize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() {
        this.x = Math.random() * w;
        this.y = Math.random() * h;
        this.vx = (Math.random() - 0.5) * 0.5;
        this.vy = (Math.random() - 0.5) * 0.5;
        this.size = Math.random() * 2 + 0.5;
        this.alpha = Math.random() * 0.5 + 0.2;
      }
      update() {
        this.x += this.vx;
        this.y += this.vy;
        if (this.x < 0 || this.x > w) this.vx *= -1;
        if (this.y < 0 || this.y > h) this.vy *= -1;
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--vt-skills-accent').trim();
        ctx.globalAlpha = this.alpha;
        ctx.fill();
      }
    }

    for (let i = 0; i < 60; i++) particles.push(new Particle());

    const animate = () => {
      ctx.clearRect(0, 0, w, h);
      particles.forEach(p => { p.update(); p.draw(); });

      // Draw connections
      particles.forEach((p1, i) => {
        particles.slice(i + 1).forEach(p2 => {
          const dx = p1.x - p2.x, dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            const accentColor = getComputedStyle(document.documentElement).getPropertyValue('--vt-skills-accent').trim();
            ctx.strokeStyle = accentColor.replace(')', `, ${0.1 * (1 - dist / 150)})`).replace('rgb', 'rgba');
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      ctx.globalAlpha = 1;
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  // Intersection observers
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setIsVisible(true);
    }, { threshold: 0.05 });
    if (sectionRef.current) obs.observe(sectionRef.current);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !counted) {
        setCounted(true);
        animateCounters();
      }
    }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, [counted]);

  const animateCounters = () => {
    document.querySelectorAll('.vt-stat-value').forEach(el => {
      const target = parseInt(el.dataset.value) || 0;
      let current = 0;
      const inc = target / 40;
      const timer = setInterval(() => {
        current += inc;
        if (current >= target) { current = target; clearInterval(timer); }
        el.textContent = Math.floor(current) + (el.dataset.suffix || '');
      }, 40);
    });
  };

  // Mouse parallax for hero
  useEffect(() => {
    const onMove = (e) => {
      mouseRef.current = { x: e.clientX / window.innerWidth - 0.5, y: e.clientY / window.innerHeight - 0.5 };
      const hero = document.querySelector('.vt-hero-display');
      if (hero) {
        hero.style.transform = `translate(${mouseRef.current.x * 20}px, ${mouseRef.current.y * 20}px)`;
      }
    };
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <section id="about" className={`vt-about-section ${isVisible ? 'vt-visible' : ''}`} ref={sectionRef}>
      <canvas ref={canvasRef} className="vt-particle-canvas" />

      {/* ========== HERO ========== */}
      <div className="vt-about-hero">
        <div className="vt-hero-badge">
          <span className="vt-badge-star">✦</span> ABOUT ME
        </div>
        <h1 className="vt-hero-display">
          <span className="vt-word-design">DESIGN</span>
          <span className="vt-word-build">BUILD</span>
          <span className="vt-word-scale">SCALE</span>
        </h1>
        <p className="vt-hero-sub">
          I'm <strong className="vt-name-highlight">Mohamed Gamal</strong> — a full-stack developer 
          and digital architect who transforms ideas into elegant, production-ready applications.
        </p>
        <div className="vt-hero-actions">
          <button className="vt-btn-primary">
            <span className="vt-btn-glow" />
            <span className="vt-btn-text">Start a Project →</span>
          </button>
          <button className="vt-btn-ghost">View My Work</button>
        </div>

        {/* Floating tech pills */}
        <div className="vt-tech-pills">
          {techStack.map((tech, i) => (
            <span key={tech} className="vt-tech-pill" style={{ animationDelay: `${i * 0.1}s` }}>
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* ========== SERVICES ========== */}
      <div className="vt-services-section">
        <div className="vt-section-header">
          <span className="vt-section-tag">// WHAT I DO</span>
          <h2 className="vt-section-title">Core <span className="vt-accent-secondary">Expertise</span></h2>
        </div>

        <div className="vt-services-grid">
          {services.map((s, i) => (
            <div
              key={s.title}
              className={`vt-service-card ${activeService === i ? 'vt-active' : ''}`}
              style={{ animationDelay: `${i * 0.06}s` }}
              onMouseEnter={() => setActiveService(i)}
              onMouseLeave={() => setActiveService(null)}
            >
              <div className="vt-card-glow" />
              <div className="vt-card-border" />
              <div className="vt-card-content">
                <span className="vt-service-icon">{s.icon}</span>
                <h3 className="vt-service-title">{s.title}</h3>
                <p className="vt-service-desc">{s.desc}</p>
                <div className="vt-card-arrow">→</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========== STATS ========== */}
      <div className="vt-stats-section" ref={statsRef}>
        <div className="vt-section-header">
          <span className="vt-section-tag">// TRACK RECORD</span>
          <h2 className="vt-section-title">By The <span className="vt-accent-primary">Numbers</span></h2>
        </div>

        <div className="vt-stats-grid">
          {projectStats.map(([num, label], i) => (
            <div className="vt-stat-card" key={label} style={{ animationDelay: `${i * 0.06}s` }}>
              <div className="vt-stat-glow" />
              <h3 
                className="vt-stat-value" 
                data-value={parseInt(num)} 
                data-suffix={num.includes('+') ? '+' : ''}
              >
                0
              </h3>
              <p className="vt-stat-label">{label}</p>
              <div className="vt-stat-bar">
                <div className="vt-stat-bar-fill" style={{ width: `${Math.min(parseInt(num) / 10 * 100, 100)}%`, animationDelay: `${i * 0.1}s` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ========== ABOUT CONTENT ========== */}
      <div className="vt-about-content">
        <div className="vt-section-header">
          <span className="vt-section-tag">// MY STORY</span>
          <h2 className="vt-section-title">Who I <span className="vt-accent-secondary">Am</span></h2>
        </div>

        <div className="vt-content-blocks">
          <div className="vt-content-block vt-block-left">
            <div className="vt-block-number">01</div>
            <div className="vt-block-visual">
              <div className="vt-visual-ring" />
              <div className="vt-visual-dot" />
            </div>
            <div className="vt-block-text">
              <h3>The Developer</h3>
              <p>I'm Mohamed, a motivated and detail-oriented web developer with a strong passion for building clean, modern, and functional digital experiences. My work spans across full-stack development, UI/UX design, and digital architecture.</p>
            </div>
          </div>

          <div className="vt-content-block vt-block-right">
            <div className="vt-block-number">02</div>
            <div className="vt-block-visual">
              <div className="vt-visual-ring vt-blue" />
              <div className="vt-visual-dot vt-blue" />
            </div>
            <div className="vt-block-text">
              <h3>The Designer</h3>
              <p>With a keen eye for design and clean code, I create seamless user experiences using modern front-end technologies, especially React. I'm dedicated to crafting interfaces that are not just beautiful, but intuitive and performant.</p>
            </div>
          </div>

          <div className="vt-content-block vt-block-left">
            <div className="vt-block-number">03</div>
            <div className="vt-block-visual">
              <div className="vt-visual-ring" />
              <div className="vt-visual-dot" />
            </div>
            <div className="vt-block-text">
              <h3>The Vision</h3>
              <p>Whether solo or in a team, I'm committed to delivering quality work and exceeding expectations. Always eager to learn and grow in the ever-evolving tech landscape, I stay at the forefront of modern development practices.</p>
            </div>
          </div>
        </div>
      </div>

      {/* ========== CLOSING CTA ========== */}
      <div className="vt-closing-section">
        <div className="vt-closing-glow" />
        <h2 className="vt-closing-title">
          Ready to <span className="vt-accent-primary vt-glow-text">START</span> your project?
        </h2>
        <p className="vt-closing-sub">Let's build something amazing together.</p>
        <button className="vt-btn-primary vt-large">
          <span className="vt-btn-glow" />
          <span className="vt-btn-text">Let's Work Together →</span>
        </button>
      </div>
    </section>
  );
}