/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  motion, 
  AnimatePresence, 
  useScroll, 
  useTransform, 
  useSpring,
  motionValue
} from 'motion/react';
import { 
  Mail, 
  Phone, 
  MapPin, 
  ExternalLink, 
  Github, 
  Linkedin, 
  Twitter, 
  Award, 
  ChevronRight, 
  Terminal, 
  Layout, 
  Palette, 
  Globe, 
  Layers,
  Moon,
  Sun,
  Send,
  Download,
  Code
} from 'lucide-react';

// --- Types ---

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

interface Skill {
  name: string;
  icon: React.ReactNode;
  level: number;
  category: 'frontend' | 'design' | 'tools';
}

interface Client {
  name: string;
  industry: string;
  location: string;
}

// --- Data ---

const EXPERIENCES: Experience[] = [
  {
    role: "Senior Campaign Developer",
    company: "Zeta Interactive Systems India Private Limited",
    period: "Aug '21 - Present",
    description: [
      "Proficient in email platforms for delivery and experienced in creating dynamic email templates.",
      "Collaborate with cross-functional teams to design and implement technical solutions for dynamic email projects.",
      "Conduct training sessions for internal teams on platform procedures and best practices.",
      "Develop and maintain documentation for internal and client-facing roles.",
      "Create and implement content for automated campaigns, including advanced dynamic content and integration of third-party solutions.",
      "Specialize in converting UI/UX designs from Figma, Adobe XD, and Photoshop into clean, efficient HTML."
    ]
  },
  {
    role: "Web Designer / HTML Integrator",
    company: "vSplash Tech Labs Pvt. Ltd.",
    period: "May '17 - Aug '21",
    description: [
      "Managed full-cycle design tasks, handling phases from conception to completion while maintaining guidelines.",
      "Produced websites compatible with multiple browsers.",
      "Designed, implemented and monitored web pages, plugins and functionality for continuous improvement."
    ]
  },
  {
    role: "Web Designer",
    company: "Lora IT Innovations Pvt. Ltd.",
    period: "2015 - 2017",
    description: [
      "Built and styled new mobile-friendly websites, transitioning legacy presentations to simultaneous easy-to-use versions.",
      "Coded websites using HTML, CSS, JavaScript and jQuery languages.",
      "Established presentation consistency across Chrome, Safari, Firefox and other common browser interfaces."
    ]
  }
];

const SKILLS: Skill[] = [
  { name: "React Js", icon: <Code size={18} />, level: 90, category: 'frontend' },
  { name: "JavaScript", icon: <Terminal size={18} />, level: 95, category: 'frontend' },
  { name: "HTML/CSS", icon: <Layout size={18} />, level: 100, category: 'frontend' },
  { name: "Bootstrap", icon: <Layers size={18} />, level: 90, category: 'frontend' },
  { name: "QUERY", icon: <Terminal size={18} />, level: 85, category: 'frontend' },
  { name: "WordPress", icon: <Globe size={18} />, level: 80, category: 'tools' },
  { name: "Figma", icon: <Palette size={18} />, level: 85, category: 'design' },
  { name: "Photoshop", icon: <Palette size={18} />, level: 80, category: 'design' },
  { name: "Liquid Script", icon: <Code size={18} />, level: 75, category: 'frontend' },
  { name: "Web Hosting", icon: <Globe size={18} />, level: 70, category: 'tools' }
];

const CLIENTS: Client[] = [
  { name: "GoDaddy", industry: "Internet Domain Registry", location: "US" },
  { name: "Sallie Mae", industry: "Consumer banking corporation", location: "US" },
  { name: "AMCN", industry: "Medical Response Solution", location: "US" },
  { name: "EBG", industry: "E-commerce solutions provider", location: "FL" },
  { name: "Batteries Plus", industry: "Consumer electronics company", location: "US" },
  { name: "CTFS", industry: "Financial services company", location: "CN" },
  { name: "Hibbett", industry: "Hibbett Sporting Goods", location: "AL" },
  { name: "Simon", industry: "Shopping Service", location: "NY" }
];

const ACHIEVEMENTS = [
  "Won Sparkle Award for 3 times during tenure in vSplash for excellence in performance.",
  "Honoured with the Virtue Award at Zeta Global in recognition of outstanding contributions.",
  "Received 5 appreciation emails from clients for promptly addressing Ad-hoc queries."
];

// --- Components ---

const Nav = ({ isDark, toggleTheme }: { isDark: boolean; toggleTheme: () => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'py-4 bg-white/80 dark:bg-[#050505]/80 backdrop-blur-lg border-b border-white/10 shadow-lg' : 'py-6 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <motion.div 
          whileHover={{ scale: 1.05 }}
          className="font-display font-bold text-2xl tracking-tighter text-primary"
        >
          PRAVEEN<span className="text-slate-400 dark:text-slate-600">.</span>
        </motion.div>

        <div className="hidden md:flex items-center gap-8 font-medium text-sm">
          {['About', 'Skills', 'Experience', 'Portfolio', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase()}`}
              className="hover:text-primary transition-colors hover:scale-105 transition-transform"
            >
              {item}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full glass-card hover:bg-primary/10 transition-colors"
            title="Toggle Theme"
          >
            {isDark ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a 
            href="#contact"
            className="hidden sm:flex px-5 py-2 bg-primary text-white font-semibold rounded-full rounded-tr-none hover:bg-accent transition-all hover:shadow-lg hover:shadow-primary/20 items-center gap-2 text-sm"
          >
            Hire Me <ChevronRight size={16} />
          </a>
        </div>
      </div>
    </motion.nav>
  );
};

const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-16">
    <motion.h2 
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="font-display text-4xl md:text-5xl font-bold tracking-tight mb-4"
    >
      {title}
    </motion.h2>
    {subtitle && (
      <motion.p 
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-slate-500 dark:text-slate-400 max-w-2xl text-lg"
      >
        {subtitle}
      </motion.p>
    )}
    <motion.div 
      initial={{ width: 0 }}
      whileInView={{ width: 60 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className="h-1.5 bg-primary mt-6 rounded-full"
    />
  </div>
);

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.25], [1, 0]);

  useEffect(() => {
    // Initial theme set
    document.body.classList.add('dark');
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.body.classList.toggle('dark');
  };

  return (
    <div className={`min-h-screen font-sans selection:bg-primary selection:text-white`}>
      <Nav isDark={isDark} toggleTheme={toggleTheme} />

      {/* Hero Section */}
      <section 
        id="home" 
        className="relative h-screen flex items-center justify-center overflow-hidden pt-20"
        ref={heroRef}
      >
        <div className="absolute inset-0 pointer-events-none opacity-30 dark:opacity-20 translate-y-[-10%]">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px]" />
          <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-500/10 rounded-full blur-[100px]" />
        </div>

        <motion.div 
          style={{ scale, opacity }}
          className="section-container relative z-10 text-center"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-block px-4 py-1.5 rounded-full glass-card text-xs font-bold tracking-widest text-primary uppercase mb-6"
          >
            Available for New Projects
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-display text-6xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-600 dark:from-white dark:to-slate-400"
          >
            MOCHI<br />
            PRAVEEN KUMAR
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col items-center gap-8"
          >
            <p className="text-xl md:text-2xl font-medium text-slate-500 dark:text-slate-400 max-w-2xl leading-relaxed">
              A <span className="text-slate-900 dark:text-white border-b-2 border-primary/40">UI/UX Developer</span> and 
              Front-End Expert with 7+ years of experience crafting high-performance user experiences.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <a 
                href="#portfolio"
                className="px-8 py-4 bg-primary text-white font-bold rounded-2xl hover:bg-accent transition-all hover:shadow-2xl hover:shadow-primary/30 flex items-center gap-2 group"
              >
                View My Work
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <button className="px-8 py-4 glass-card font-bold rounded-2xl hover:bg-primary/10 transition-all flex items-center gap-2">
                <Download size={18} /> Download CV
              </button>
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 opacity-30"
        >
          <div className="w-6 h-10 border-2 border-slate-400 rounded-full p-1 flex justify-center">
            <div className="w-1 h-2 bg-slate-400 rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="section-container relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-square glass-card overflow-hidden rounded-[2rem] p-1 shadow-2xl">
              <div className="w-full h-full bg-slate-200 dark:bg-slate-800 rounded-[1.8rem] flex items-center justify-center text-primary/20">
                <Layout size={120} />
              </div>
            </div>
            {/* Experience Badge */}
            <div className="absolute -bottom-10 -right-10 glass-card p-8 rounded-3xl shadow-2xl border-primary/20 max-w-[200px]">
              <div className="text-4xl font-bold text-primary mb-1">7+</div>
              <div className="text-sm font-semibold opacity-60 uppercase tracking-wider leading-tight">Years of Experience in Development</div>
            </div>
          </motion.div>

          <div>
            <SectionHeading 
              title="About Me" 
              subtitle="Highly skilled in software development across the complete lifecycle, from requirement gathering to deployment."
            />
            <div className="space-y-6 text-slate-500 dark:text-slate-400 text-lg leading-relaxed">
              <p>
                Highly skilled in Front End Development, I bring a holistic view to every project. My expertise covers end-to-end software design, documentation, infrastructure setup, coding, and integration.
              </p>
              <p>
                Adept at translating complex UI/UX designs from Figma and Adobe XD into clean, efficient, and semantic HTML/CSS code. My focus is always on delivering high-performance, accessible, and mobile-friendly applications.
              </p>
              
              <div className="grid grid-cols-2 gap-8 pt-8">
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white mb-2">Location</h4>
                  <p className="text-sm">Meerpet, Hyderabad</p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white mb-2">Email</h4>
                  <p className="text-sm text-primary underline truncate">mpraveen2406@gmail.com</p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white mb-2">Strengths</h4>
                  <p className="text-sm">Team Player, Quick Learner</p>
                </div>
                <div>
                  <h4 className="font-display font-bold text-slate-900 dark:text-white mb-2">Education</h4>
                  <p className="text-sm">E&C Engineering (JNTUH)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-slate-100/50 dark:bg-white/5 py-24 mt-24">
        <div className="section-container">
          <SectionHeading 
            title="Technical Arsenal" 
            subtitle="My core competencies and tools that I use to bring ideas to life."
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILLS.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="glass-card p-6 flex flex-col gap-4 hover:border-primary/40 group"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-primary/10 text-primary group-hover:scale-110 transition-transform">
                      {skill.icon}
                    </div>
                    <span className="font-bold text-lg">{skill.name}</span>
                  </div>
                  <span className="text-sm font-mono opacity-50">{skill.level}%</span>
                </div>
                <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    className="h-full bg-primary"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section-container">
        <SectionHeading 
          title="Career Journey" 
          subtitle="A look through my professional timeline and organizational impact."
        />

        <div className="relative border-l border-slate-200 dark:border-white/10 ml-4 md:ml-12 pl-8 md:pl-20 py-8 space-y-24">
          {EXPERIENCES.map((exp, index) => (
            <motion.div 
              key={exp.company + exp.period}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              {/* Dot */}
              <div className="absolute -left-[calc(2rem+1px)] md:-left-[calc(5rem+1px)] top-2 w-10 h-10 md:w-16 md:h-16 rounded-full glass-card border-slate-300 dark:border-white/20 flex items-center justify-center p-2 shadow-xl z-10 transition-all group hover:border-primary">
                <div className="w-full h-full bg-primary/20 rounded-full flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                  <Award size={20} className="md:w-8 md:h-8" />
                </div>
              </div>

              <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-2">
                <h3 className="font-display text-2xl md:text-3xl font-bold">{exp.role}</h3>
                <span className="px-4 py-1 glass-card text-xs font-bold tracking-widest text-primary uppercase inline-block self-start">
                  {exp.period}
                </span>
              </div>
              <p className="text-lg font-bold text-slate-700 dark:text-slate-200 mb-6 flex items-center gap-2">
                <Globe size={18} className="text-primary" />
                {exp.company}
              </p>
              
              <ul className="space-y-4 max-w-4xl">
                {exp.description.map((item, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-4 text-slate-500 dark:text-slate-400 leading-relaxed"
                  >
                    <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2.5 flex-shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Portfolio/Clients Section */}
      <section id="portfolio" className="bg-slate-900 text-white py-32 overflow-hidden">
        <div className="section-container">
          <SectionHeading 
            title="Global Client Presence" 
            subtitle="I have collaborated with major international organizations, delivering scalable solutions and consistent digital experiences."
          />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16">
            {CLIENTS.map((client, i) => (
              <motion.div
                key={client.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ rotate: 1, scale: 1.05 }}
                transition={{ delay: i * 0.05 }}
                className="p-8 border border-white/10 rounded-3xl bg-white/5 backdrop-blur-sm flex flex-col justify-between min-h-[180px] group transition-all hover:bg-white/10 hover:border-primary/40"
              >
                <div>
                  <h4 className="text-2xl font-bold mb-1 group-hover:text-primary transition-colors">{client.name}</h4>
                  <p className="text-xs text-white/40 font-mono tracking-widest uppercase mb-4">{client.location}</p>
                </div>
                <p className="text-sm text-white/60">{client.industry}</p>
              </motion.div>
            ))}
          </div>
        </div>
        
        {/* Decorative marquee background */}
        <div className="absolute top-0 right-0 h-full w-full pointer-events-none overflow-hidden opacity-5 flex flex-col">
          {[1,2,3,4].map(row => (
            <div key={row} className="flex whitespace-nowrap text-9xl font-bold tracking-tighter mb-4 animate-marquee">
              {Array(10).fill('EXPERIENCE CREATIVITY PRECISION IMPACT ').map((t, idx) => (
                <span key={idx} className={idx % 2 === 0 ? 'text-outline' : ''}>{t}</span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Achievements Section */}
      <section className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <SectionHeading 
              title="Recognition" 
              subtitle="Awards and professional commendations received over the years."
            />
            <div className="space-y-6">
              {ACHIEVEMENTS.map((ach, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-6 p-8 glass-card group hover:translate-x-2 transition-transform"
                >
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-colors">
                    <Award size={32} />
                  </div>
                  <p className="text-lg font-medium text-slate-700 dark:text-slate-300 leading-snug">{ach}</p>
                </motion.div>
              ))}
            </div>
          </div>
          
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass-card p-12 bg-primary text-white flex flex-col justify-center gap-6"
          >
            <h3 className="text-3xl font-display font-bold">Personal Strengths</h3>
            <ul className="space-y-4">
              {['Quick Learner', 'Self-Motivated', 'Team Player', 'Flexible'].map(s => (
                <li key={s} className="flex items-center gap-3 font-semibold text-lg">
                  <div className="w-2 h-2 bg-white rounded-full" /> {s}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      {/* Education & Languages */}
      <section className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="glass-card p-10">
            <h3 className="font-display text-3xl font-bold mb-10 flex items-center gap-3">
              <Award className="text-primary" /> Education
            </h3>
            <div className="space-y-8">
              {[
                { school: "JNTUH", degree: "Electronics & Communication Engineering", year: "2012" },
                { school: "Board Of Intermediate", degree: "MPC", year: "2008" },
                { school: "Board Of Secondary Education", degree: "SSC", year: "2006" }
              ].map((edu, i) => (
                <div key={i} className="relative pl-8 border-l-2 border-slate-200 dark:border-white/10 group">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-slate-200 dark:bg-slate-800 group-hover:bg-primary transition-colors" />
                  <div className="text-primary font-bold text-xs tracking-widest uppercase mb-1">{edu.year}</div>
                  <h4 className="text-xl font-bold mb-1">{edu.school}</h4>
                  <p className="text-slate-500 dark:text-slate-400">{edu.degree}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-card p-10 flex flex-col justify-between">
            <div>
              <h3 className="font-display text-3xl font-bold mb-10 flex items-center gap-3">
                <Globe className="text-primary" /> Languages
              </h3>
              <div className="space-y-8">
                {[
                  { lang: "English", level: 90 },
                  { lang: "Hindi", level: 85 },
                  { lang: "Telugu", level: 95 }
                ].map((l, i) => (
                  <div key={i} className="space-y-3">
                    <div className="flex justify-between font-bold">
                      <span>{l.lang}</span>
                      <span className="text-primary">{l.level >= 90 ? 'Fluent' : 'Native'}</span>
                    </div>
                    <div className="h-1.5 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${l.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1, delay: i * 0.1 }}
                        className="h-full bg-primary"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-12 p-6 rounded-2xl bg-primary/5 border border-primary/20 italic text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              "Effective communication and technical documentation are the pillars of my collaborative approach to software engineering."
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section-container mb-24">
        <div className="glass-card p-8 md:p-20 overflow-hidden relative border-primary/20">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 relative z-10">
            <div>
              <h2 className="font-display text-5xl md:text-6xl font-bold mb-8">Let's build <br /><span className="text-primary italic">something great.</span></h2>
              <p className="text-slate-500 dark:text-slate-400 text-xl max-w-md mb-12">
                Currently open to new opportunities and interesting projects. Feel free to reach out!
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 glass-card flex items-center justify-center text-primary"><Mail size={24} /></div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">Email</p>
                    <p className="text-lg font-bold">mpraveen2406@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 glass-card flex items-center justify-center text-primary"><Phone size={24} /></div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">Phone</p>
                    <p className="text-lg font-bold">+91 9030358623</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="w-12 h-12 glass-card flex items-center justify-center text-primary"><MapPin size={24} /></div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-40 mb-1">Location</p>
                    <p className="text-lg font-bold">Meerpet, Hyderabad</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 mt-16">
                {[Linkedin, Github, Twitter].map((Icon, i) => (
                  <motion.a 
                    key={i}
                    whileHover={{ scale: 1.1, translateY: -4 }}
                    className="w-12 h-12 glass-card flex items-center justify-center hover:bg-primary hover:text-white transition-colors"
                    href="#"
                  >
                    <Icon size={20} />
                  </motion.a>
                ))}
              </div>
            </div>

            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-60 ml-2">Name</label>
                  <input type="text" className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-4 focus:border-primary outline-none transition-all" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-60 ml-2">Email</label>
                  <input type="email" className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-4 focus:border-primary outline-none transition-all" placeholder="john@example.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-60 ml-2">Subject</label>
                <input type="text" className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-4 focus:border-primary outline-none transition-all" placeholder="Project Inquiry" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest opacity-60 ml-2">Message</label>
                <textarea rows={5} className="w-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl p-4 focus:border-primary outline-none transition-all resize-none" placeholder="Hey! I have an idea..." />
              </div>
              <button 
                type="button"
                className="w-full py-5 bg-primary text-white font-bold rounded-2xl hover:bg-accent transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-3 uppercase tracking-widest text-sm"
              >
                Send Message <Send size={18} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-slate-200 dark:border-white/10 text-center">
        <p className="text-slate-500 dark:text-slate-400 font-medium">
          &copy; 2026 Mochi Praveen Kumar. Crafted with <span className="text-primary">&hearts;</span> and React.
        </p>
      </footer>
    </div>
  );
}
