import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Typewriter } from 'react-simple-typewriter';
import {
  FiMenu, FiX, FiGithub, FiLinkedin, FiInstagram,
  FiMail, FiPhone, FiMapPin, FiExternalLink, FiArrowUp, FiDownload,
  FiGitBranch, FiFileText, FiMessageSquare, FiPhoneCall, FiSearch
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
import { IoInfinite } from 'react-icons/io5';
import {
  SiReact, SiHtml5, SiCss, SiJavascript, SiNodedotjs,
  SiExpress, SiMongodb, SiGit, SiPostman, SiTailwindcss,
  SiFirebase, SiCloudinary, SiFigma,
  SiZoho, SiWordpress, SiShopify
} from 'react-icons/si';
// --- Navbar Component ---
const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const navLinks = ['Home', 'About', 'Skills', 'Projects', 'Contact'];

  return (
    <>
      <nav aria-label="Main Navigation" className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'py-3.5 bg-black/80 backdrop-blur-xl border-b border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]' : 'py-6 bg-transparent'}`}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <a href="#home" className="text-2xl font-bold tracking-tighter text-white">
            Udaya
          </a>

          <div className="hidden md:flex items-center gap-8">
            <ul className="flex gap-7 font-medium text-xs uppercase tracking-[0.15em]">
              {navLinks.map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="text-gray-400 hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-white hover:after:w-full after:transition-all after:duration-300">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              className="w-10 h-10 rounded-full border border-white/15 bg-white/[0.04] flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
            >
              <FiMenu size={20} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Full-Height Side Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div className="md:hidden fixed inset-0 z-[100]">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Slide-in Panel */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 h-[100dvh] w-[82%] max-w-xs bg-neutral-950 border-l border-white/10 shadow-[0_0_60px_rgba(0,0,0,0.9)] flex flex-col z-[110]"
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between px-6 py-6 border-b border-white/10">
                <span className="text-xl font-bold tracking-tighter text-white">Udaya</span>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-full border border-white/15 bg-white/5 flex items-center justify-center text-white hover:bg-white hover:text-black transition-all"
                >
                  <FiX size={18} />
                </button>
              </div>

              {/* Drawer Links */}
              <nav className="flex-1 flex flex-col justify-center px-6 py-8">
                {navLinks.map((link, idx) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center justify-between py-4 border-b border-white/5 text-gray-300 hover:text-white transition-colors group"
                  >
                    <span className="text-2xl font-bold tracking-tight">{link}</span>
                    <span className="text-xs font-medium text-gray-600 group-hover:text-white transition-colors">0{idx + 1}</span>
                  </a>
                ))}
              </nav>

              {/* Drawer Footer */}
              <div className="px-6 py-6 border-t border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-4 text-gray-400">
                  <a href="https://github.com/Udaya1011" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white transition-colors"><FiGithub size={18} /></a>
                  <a href="https://www.linkedin.com/in/udayakumar-d-8471b430b" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors"><FiLinkedin size={18} /></a>
                  <a href="https://www.instagram.com/k_i_n_g__m_a_k_er/?igsh=cHFnYW5pMG5wdGNy" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-white transition-colors"><FiInstagram size={18} /></a>
                  <a href="mailto:udaya.fullstack@gmail.com" aria-label="Email" className="hover:text-white transition-colors"><FiMail size={18} /></a>
                </div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-600">Menu</span>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

// --- Hero Component ---
const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative pt-20 pb-40 overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 flex flex-col-reverse md:flex-row items-center min-h-[calc(100vh-80px)] py-12 md:py-0">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex-1 text-center md:text-left mt-12 md:mt-0"
        >
          <h2 className="text-xl md:text-2xl font-medium text-gray-400 mb-2">Hello, I'm</h2>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 tracking-tight text-white">
            Udayakumar D
          </h1>
          <h3 className="text-2xl md:text-3xl font-semibold mb-6 h-10 text-gray-300">
            <Typewriter
              words={['Full Stack Developer', 'MERN Stack Developer', 'UI/UX Engineer']}
              loop={true}
              cursor
              cursorStyle='|'
              typeSpeed={70}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </h3>
          <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-2xl leading-relaxed">
            Full Stack Developer at Launch Web Dreams, working on WordPress sites, Zoho CRM &amp; automation, Shopify store &amp; product catalog management, and modern MERN web applications.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="#projects" className="px-8 py-3.5 bg-white text-black rounded-full font-bold transition-all hover:bg-gray-200 w-full sm:w-auto text-center border border-white">
              View Projects
            </a>
            <a
              href="/UDAYAKUMAR D (3) (1).pdf"
              target="_blank"
              aria-label="View Udayakumar D Resume PDF"
              className="px-8 py-3.5 glass-card rounded-full font-bold text-white border border-gray-700 hover:border-white transition-all flex items-center justify-center gap-2 group"
            >
              <FiDownload className="group-hover:translate-y-1 transition-transform" /> View Resume
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 flex justify-center mb-8 md:mb-0"
        >
          <div className="relative w-48 h-48 md:w-[350px] md:h-[350px]">
              <div className="relative w-full h-full rounded-full border-2 border-white/10 overflow-hidden bg-dark-800 group">
                <SafeImage
                  src="/images/home-profile.webp"
                  alt="Udayakumar D - Full Stack Developer Profile"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-contain object-top origin-top filter grayscale hover:grayscale-0 transition-all duration-700 scale-[1.15] group-hover:scale-[1.20]"
                  onError={(e: any) => { e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop" }}
                />
              </div>
            </div>
        </motion.div>
      </div>

      {/* Integrated Double-Row Marquee pinned to absolute bottom */}
      <div className="absolute bottom-8 left-0 w-full py-5 border-t border-white/10 overflow-hidden space-y-2.5">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 md:w-40 bg-gradient-to-r from-dark-900 to-transparent z-10"></div>
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 md:w-40 bg-gradient-to-l from-dark-900 to-transparent z-10"></div>

        {/* Row 1: Left Scroll */}
        <div className="flex whitespace-nowrap animate-marquee">
          {[
            "Developer Portfolio", "Lyrics Studio", "Travellian",
            "Air Ambulance Service", "HMS - Hospital Management",
            "RVSCAS Academic Portal", "AI Lyricist Portfolio",
            "TexTrack QC", "Yolo Messenger"
          ].concat([
            "Developer Portfolio", "Lyrics Studio", "Travellian",
            "Air Ambulance Service", "HMS - Hospital Management",
            "RVSCAS Academic Portal", "AI Lyricist Portfolio",
            "TexTrack QC", "Yolo Messenger"
          ]).map((name, i) => (
            <div key={i} className="flex items-center gap-6 px-4 group">
              <a
                href={`#${name.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-sm md:text-base font-semibold tracking-[0.22em] text-neutral-400 group-hover:text-white transition-colors duration-300 uppercase"
              >
                {name}
              </a>
              <span className="text-neutral-700 text-xs select-none">/</span>
            </div>
          ))}
        </div>

        {/* Row 2: Right Scroll (Reverse) */}
        <div className="flex whitespace-nowrap animate-marquee-reverse">
          {[
            "Yolo Messenger", "TexTrack QC", "AI Lyricist Portfolio",
            "RVSCAS Academic Portal", "HMS - Hospital Management",
            "Air Ambulance Service", "Travellian", "Lyrics Studio",
            "Developer Portfolio"
          ].concat([
            "Yolo Messenger", "TexTrack QC", "AI Lyricist Portfolio",
            "RVSCAS Academic Portal", "HMS - Hospital Management",
            "Air Ambulance Service", "Travellian", "Lyrics Studio",
            "Developer Portfolio"
          ]).map((name, i) => (
            <div key={i} className="flex items-center gap-6 px-4 group">
              <a
                href={`#${name.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-xs md:text-sm font-medium italic tracking-[0.25em] text-neutral-600 group-hover:text-white transition-colors duration-300 uppercase"
              >
                {name}
              </a>
              <span className="w-1 h-1 rounded-full bg-neutral-700"></span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- About Component ---
const About = () => {
  return (
    <section id="about" className="py-24 bg-dark-900 border-y border-gray-800">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[11px] font-bold tracking-[0.35em] text-gray-500 uppercase mb-3">01 / Background</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">About Me</h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12 mt-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-sm italic">Edu</span> Education
            </h3>
            <div className="space-y-6">
              {[
                { deg: 'Master of Computer Applications', inst: 'RVS College Of Arts & Science, Coimbatore', year: '2024 - 2026', score: 'CGPA: 8.4' },
                { deg: 'Bachelor of Computer Applications', inst: 'RVS College Of Arts & Science, Coimbatore', year: '2021 - 2024', score: 'CGPA: 7.7' },
                { deg: 'HSC (Business Mathematics)', inst: 'Migross Kids Matriculation Hr Sec School, Tiruppur', year: '2019 - 2021', score: '77.2%' },
              ].map((item, i) => (
                <div key={i} className="relative pl-6 border-l-2 border-gray-800 hover:border-white transition-colors group">
                  <div className="absolute w-2 h-2 bg-gray-800 rounded-full -left-[5px] top-2 group-hover:bg-white transition-colors"></div>
                  <h4 className="text-lg font-bold text-white">{item.deg}</h4>
                  <p className="text-sm text-gray-400">{item.inst} | {item.year}</p>
                  <p className="text-sm font-bold mt-1 text-gray-300">{item.score}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <h3 className="text-2xl font-bold mb-6 text-white flex items-center gap-3">
              <span className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-sm italic">Exp</span> Experience
            </h3>
            <div className="space-y-8">
              <div className="relative pl-6 border-l-2 border-gray-800 hover:border-white transition-colors group">
                <div className="absolute w-2 h-2 bg-white rounded-full -left-[5px] top-2"></div>
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-xl font-bold text-white leading-tight">Web & Zoho CRM Developer</h4>
                  <span className="text-xs font-bold px-3 py-1 bg-white/10 rounded-full text-white border border-white/20 italic shrink-0">Current</span>
                </div>
                <p className="text-sm text-gray-400 mb-4 font-medium tracking-wide">Launch Web Dreams | Present</p>
                <ul className="text-sm text-gray-500 space-y-2 list-none">
                  <li className="flex gap-2">
                    <span className="text-white opacity-20 mt-1">•</span>
                    <span><strong>Zoho Ecosystem:</strong> Working with Zoho CRM, Zoho Flow, Zoho Forms, and Zoho SalesIQ for lead capture, workflow automation, and live customer chat integration.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-white opacity-20 mt-1">•</span>
                    <span><strong>Call Monitoring:</strong> Managed call recording and tracking workflows using Salestrail to monitor and log sales conversations.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-white opacity-20 mt-1">•</span>
                    <span><strong>WordPress & Shopify:</strong> Built and maintained WordPress websites and managed Shopify store and product catalog operations.</span>
                  </li>
                </ul>
              </div>

              <div className="relative pl-6 border-l-2 border-gray-800 hover:border-white transition-colors group">
                <div className="absolute w-2 h-2 bg-gray-800 rounded-full -left-[5px] top-2 group-hover:bg-white transition-colors"></div>
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-xl font-bold text-white leading-tight">Full Stack Developer Intern <br /> & Frontend Team Lead</h4>
                  <span className="text-xs font-bold px-3 py-1 bg-white/5 rounded-full text-gray-400 border border-white/10 italic">Internship</span>
                </div>
                <p className="text-sm text-gray-400 mb-4 font-medium tracking-wide">Movi Cloud Labs | Dec 2025 - Mar 2026</p>
                <div className="mb-4">
                  <a href="/resume/UDAYA (1).pdf" target="_blank" aria-label="View Internship Certificate PDF" className="text-xs font-bold text-white px-3 py-1.5 bg-white/10 rounded-lg border border-white/20 hover:bg-white hover:text-black transition-all inline-flex items-center gap-2">
                    View Certificate
                  </a>
                </div>
                <ul className="text-sm text-gray-500 space-y-2 list-none">
                  <li className="flex gap-2">
                    <span className="text-white opacity-20 mt-1">•</span>
                    <span><strong>Frontend Leadership:</strong> Led a development team to design and implement enterprise-level UI systems for Air Ambulance & HMS.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-white opacity-20 mt-1">•</span>
                    <span><strong>Full Stack Integration:</strong> Developed end-to-end features including real-time flight tracking, dynamic billing engines, and secure database schemas.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-white opacity-20 mt-1">•</span>
                    <span><strong>System Architecture:</strong> Optimized role-based access controls and complex workflow automation for specialized medical environments.</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Skills Component ---
const Skills = () => {
  const categories = [
    {
      title: "Frontend Development",
      skills: [
        { name: "React.js", icon: <SiReact /> },
        { name: "React Native", icon: <SiReact /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss /> },
        { name: "HTML5", icon: <SiHtml5 /> },
        { name: "CSS3", icon: <SiCss /> },
        { name: "JavaScript", icon: <SiJavascript /> },
      ]
    },
    {
      title: "Backend & Database",
      skills: [
        { name: "Node.js", icon: <SiNodedotjs /> },
        { name: "Express.js", icon: <SiExpress /> },
        { name: "MongoDB", icon: <SiMongodb /> },
        { name: "MongoDB Atlas", icon: <SiMongodb /> },
        { name: "Firebase", icon: <SiFirebase /> },
        { name: "Cloudinary", icon: <SiCloudinary /> },
      ]
    },
    {
      title: "CRM, Automation & CMS",
      skills: [
        { name: "Zoho CRM", icon: <SiZoho /> },
        { name: "Zoho Flow", icon: <FiGitBranch /> },
        { name: "Zoho Forms", icon: <FiFileText /> },
        { name: "Zoho SalesIQ", icon: <FiMessageSquare /> },
        { name: "Salestrail", icon: <FiPhoneCall /> },
        { name: "WordPress", icon: <SiWordpress /> },
        { name: "Shopify", icon: <SiShopify /> },
      ]
    },
    {
      title: "Tools, SEO & Version Control",
      skills: [
        { name: "Git", icon: <SiGit /> },
        { name: "Postman", icon: <SiPostman /> },
        { name: "Figma", icon: <SiFigma /> },
        { name: "SEO", icon: <FiSearch /> },
      ]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-dark-900 border-y border-gray-800">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[11px] font-bold tracking-[0.35em] text-gray-500 uppercase mb-3">02 / Capabilities</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">My Skills</h2>
        </motion.div>

        <div className="flex flex-col">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col md:flex-row items-start md:items-center py-12 border-b border-gray-800 last:border-b-0 gap-8 md:gap-16 group"
            >
              <div className="md:w-1/3 shrink-0">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-500 group-hover:text-white transition-colors">{cat.title}</h3>
              </div>

              <div className="md:w-2/3 flex flex-wrap gap-6">
                {cat.skills.map((skill, j) => (
                  <div key={j} className="flex flex-col items-center gap-3 w-20 md:w-24">
                    <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-dark-800 border border-gray-700 flex items-center justify-center text-3xl md:text-4xl text-gray-400 hover:text-white hover:bg-dark-700 hover:border-white transition-all duration-300 shadow-md hover:-translate-y-2 hover:shadow-[0_10px_20px_rgba(255,255,255,0.05)] cursor-default">
                      {skill.icon}
                    </div>
                    <span className="font-bold text-xs tracking-wider text-gray-500 text-center uppercase">{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Projects Component ---
const Projects = () => {
  const projects = [
    { title: "Developer Portfolio", desc: "A highly optimized, professional portfolio built with a strict monochrome design. Features glassmorphism UI, smooth scroll animations, and interactive components designed for maximum performance.", tech: ["React.js", "Tailwind CSS", "Framer Motion"], img: "/images/portfolio-preview.png", altText: "Developer Portfolio - Monochrome React and Tailwind CSS website preview", live: "https://udaya-portfolio.onrender.com", repo: "https://github.com/Udaya1011/react-portfolio" },
    { title: "Lyrics Studio", desc: "A personal lyrics management app built for a songwriter who wanted a dedicated space to write, save, and revisit their songs anytime, anywhere. Features a clean reader mode to showcase lyrics beautifully on any device.", tech: ["React.js", "Node.js"], img: "/images/lyrics-studio.png", altText: "Lyrics Studio - Personal lyrics management web application preview", live: "https://lyric-client.onrender.com/", repo: "#" },
    { title: "Travellian", desc: "A travel portfolio single page application built during internship training using Figma designs. A clean and visually rich travel experience showcase with modern UI components.", tech: ["React.js", "Figma"], img: "/images/travellian.jpg", altText: "Travellian - React travel showcase single page application preview", live: "https://travellian.onrender.com", repo: "#", company: "IT Boomi", companyLink: "https://itboomi.com/", companyIcon: "/images/it-boomi-icon.png" },
    { title: "Air Ambulance Service", desc: "Developed the frontend admin module during an internship for an Air Ambulance management platform. Responsible for building dashboards to manage hospitals, users, and billing operations. Implemented real-time flight tracking between locations with an automated billing system that calculates charges dynamically.", tech: ["React.js"], img: "/images/air-ambulance.png", altText: "Air Ambulance Service - Real-time medical logistics and flight tracking admin dashboard preview", live: "https://air-ambulance-frontend-7i8i.onrender.com/#/login", repo: "#", company: "Movi Cloud", companyLink: "https://www.movicloudlabs.com/", companyIcon: "/images/movi-cloud-icon.png" },
    { title: "HMS - Hospital Management System", desc: "A comprehensive internship project involving a full frontend redesign and bug optimization of a hospital management system. Developed specialized role-based modules for Doctors, Pharmacists, and Pathologists to streamline clinical workflows and data management.", tech: ["React.js"], img: "/images/movi-hospital.png", altText: "HMS Hospital Management System - Specialized role-based clinical workflow platform preview", live: "https://hms-dev-2.onrender.com/", repo: "#", company: "Movi Cloud", companyLink: "https://www.movicloudlabs.com/", companyIcon: "/images/movi-cloud-icon.png" },
    { title: "RVSCAS ACADEMIC PORTAL", desc: "My final year semester project: A robust Student-Teacher portal with administrative control. Features advanced biometric Face ID login, integrated real-time messenger (Call/Video/Chat), and an automated slot booking system for academic appointments. Includes modules for study material management, attendance tracking, and secure file sharing.", tech: ["React.js", "Node.js"], img: "/images/rvscas-portal.png", altText: "RVSCAS Academic Portal - Student-Teacher portal with face biometric login preview", live: "https://rvscas-portal.onrender.com", repo: "#", doc: "/UDAYA[1P24MC056].pdf" },
    { title: "AI Lyricist Portfolio", desc: "A personal showcase for my work as a lyricist. Built with Cloudinary and Next.js, this platform integrates AI music to transform my original lyrics into fully produced songs with professional vocals and compositions, bridging the gap between songwriting and studio production.", tech: ["Cloudinary", "Next.js"], img: "/images/lyricist-portfolio.png", altText: "AI Lyricist Portfolio - Next.js and Cloudinary music showcase platform preview", live: "https://udaya-lyricist.onrender.com/", repo: "#", isAI: true, aiLink: "https://suno.com/" },
    { title: "TexTrack QC", desc: "A specialized automation platform designed for the textile hub of Tirupur. It digitizes the manual inspection process for T-shirt manufacturing, automatically generating detailed quality control reports, final inspection summaries, and digital billing, replacing inefficient handwritten documentation.", tech: ["React.js"], img: "/images/textrack-qc.png", altText: "TexTrack QC - Tirupur textile inspection quality control platform preview", live: "https://report-ed7x.onrender.com/", repo: "#" },
    { title: "Yolo Messenger", desc: "A premier full-stack real-time communication platform with fully functional Web and Mobile applications. Features integrated Biometric Authentication (Face ID & Fingerprint), WebRTC-powered audio/video calls, and cross-platform push notifications via FCM. Engineered for high performance with a scalable real-time architecture, ensuring instant messaging and call alerts across all devices.", tech: ["React.js", "Tailwind CSS", "Node.js", "MongoDB", "WebRTC", "Socket.io", "Firebase (FCM)", "Cloudinary"], img: "/images/yolo-messenger.png", altText: "Yolo Messenger - Real-time WebRTC and Socket.io full-stack communication platform preview", live: "https://tharkurizsss.onrender.com/", repo: "#" },
  ];

  return (
    <section id="projects" className="py-24 bg-dark-900 border-y border-gray-800">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[11px] font-bold tracking-[0.35em] text-gray-500 uppercase mb-3">03 / Portfolio</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Selected Projects</h2>
        </motion.div>

        <div className="space-y-32">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              id={project.title.toLowerCase().replace(/\s+/g, '-')}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className={`flex flex-col ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-20 items-center`}
            >
              {/* Image Block */}
              <div className="w-full lg:w-1/2 group">
                <div className="relative h-64 sm:h-80 lg:h-[420px] rounded-3xl overflow-hidden border border-gray-800 bg-dark-900 shadow-2xl">
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-500 z-10 pointer-events-none"></div>
                  <SafeImage
                    src={project.img}
                    alt={project.altText || project.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain p-4 filter grayscale transition-all duration-700 group-hover:grayscale-0"
                    onError={(e: any) => { e.currentTarget.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=800&auto=format&fit=crop" }}
                  />
                </div>
              </div>

              {/* Content Block */}
              <div className="w-full lg:w-1/2 flex flex-col justify-center">
                <div className="space-y-3 mb-8">
                  <p className="text-gray-500 font-bold tracking-[0.2em] text-xs uppercase">Featured Project 0{i + 1}</p>
                  <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight">{project.title}</h3>
                </div>

                <p className="text-gray-400 text-base md:text-lg leading-relaxed border-l-2 border-gray-700 pl-6 mb-8">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-3 mb-10">
                  {project.tech.map((tag: string) => (
                    <span key={tag} className="text-xs font-bold px-4 py-2 bg-dark-800 text-gray-300 rounded-lg border border-gray-700 uppercase tracking-widest">{tag}</span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-8 pt-6 border-t border-gray-800">
                  <a href={project.live} target="_blank" rel="noreferrer" aria-label={`Live preview of ${project.title}`} className="flex items-center gap-3 text-white hover:text-gray-300 transition-colors group">
                    <div className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center group-hover:border-white transition-colors bg-dark-800">
                      <FiExternalLink className="text-xl" />
                    </div>
                    <span className="font-bold text-xs uppercase tracking-widest">Live Preview</span>
                  </a>

                  {project.repo && project.repo !== '#' && (
                    <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`Source code of ${project.title}`} className="flex items-center gap-3 text-white hover:text-gray-300 transition-colors group">
                      <div className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center group-hover:border-white transition-colors bg-dark-800">
                        <FiGithub className="text-xl" />
                      </div>
                      <span className="font-bold text-xs uppercase tracking-widest">Source Code</span>
                    </a>
                  )}

                  {project.doc && (
                    <a href={project.doc} target="_blank" rel="noreferrer" aria-label={`View documentation for ${project.title}`} className="flex items-center gap-3 text-white hover:text-gray-300 transition-colors group">
                      <div className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center group-hover:border-white transition-colors bg-dark-800">
                        <FiDownload className="text-xl" />
                      </div>
                      <span className="font-bold text-xs uppercase tracking-widest">View Documentation</span>
                    </a>
                  )}

                  {project.isAI && (
                    <a href={project.aiLink} target="_blank" rel="noreferrer" aria-label={`AI music page for ${project.title}`} className="flex items-center gap-3 text-white hover:text-gray-300 transition-colors group/ai">
                      <div className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center bg-dark-800 group-hover/ai:border-white transition-colors">
                        <HiSparkles className="text-xl transition-colors" />
                      </div>
                      <span className="font-bold text-xs uppercase tracking-widest">AI Music</span>
                    </a>
                  )}

                  {project.company && (
                    <a href={project.companyLink} target="_blank" rel="noreferrer" aria-label={`Internship details at ${project.company}`} className="flex items-center gap-3 text-white hover:text-gray-300 transition-colors group/intern">
                      <div className="w-12 h-12 rounded-full border border-gray-600 flex items-center justify-center bg-dark-800 group-hover/intern:border-white transition-colors">
                        {project.company === 'IT Boomi' ? (
                          <IoInfinite className="text-xl" />
                        ) : project.company === 'Movi Cloud' ? (
                          <SiCloudinary className="text-xl" />
                        ) : (
                          <span className="text-xs font-black uppercase tracking-tighter">{project.company.charAt(0)}</span>
                        )}
                      </div>
                      <span className="font-bold text-xs uppercase tracking-widest">Intern: {project.company}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- Contact Component ---
const Contact = () => {
  const [status, setStatus] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    const name = formData.get('NAME');
    const email = formData.get('E-MAIL');
    const message = formData.get('MESSAGE');

    // Format the WhatsApp message
    const waText = `Hello Udayakumar,\n\n*Name:* ${name}\n*Email:* ${email}\n*Message:* ${message}`;
    const encodedText = encodeURIComponent(waText);

    // Redirect to WhatsApp
    window.open(`https://wa.me/916382666150?text=${encodedText}`, '_blank');

    setStatus('Redirecting to WhatsApp...');
    setTimeout(() => {
      setStatus('');
      form.reset();
    }, 3000);
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-[11px] font-bold tracking-[0.35em] text-gray-500 uppercase mb-3">04 / Connect</p>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight">Get in Touch</h2>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 space-y-8"
          >
            <h3 className="text-2xl font-bold text-white">Let's build something great together</h3>
            <p className="text-gray-400">Open to freelance projects, Zoho CRM automation consulting, and web development collaborations. Feel free to reach out anytime!</p>

            <div className="flex flex-col gap-6">
              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1 glass-card p-4 rounded-xl border border-gray-700 bg-dark-800/30 flex items-center gap-4 hover:border-gray-500 transition-colors">
                  <div className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-white shrink-0"><FiMail size={16} /></div>
                  <div className="overflow-hidden text-left">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-0.5">Email</p>
                    <p className="font-bold text-white text-sm truncate">udaya.fullstack@gmail.com</p>
                  </div>
                </div>
                <div className="flex-1 glass-card p-4 rounded-xl border border-gray-700 bg-dark-800/30 flex items-center gap-4 hover:border-gray-500 transition-colors">
                  <div className="w-10 h-10 rounded-full border border-gray-600 flex items-center justify-center text-white shrink-0"><FiPhone size={16} /></div>
                  <div className="text-left">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest mb-0.5">Phone</p>
                    <p className="font-bold text-white text-sm">+91 6382666150</p>
                  </div>
                </div>
              </div>

              {/* Map Container */}
              <div className="glass-card rounded-2xl border border-gray-700 overflow-hidden relative h-64 w-full">
                <iframe
                  src="https://maps.google.com/maps?q=11.107000,77.327015&hl=en&z=15&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(0.8)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Tirupur Location"
                ></iframe>
                <div className="absolute top-4 left-4 glass-card px-4 py-2 rounded-full border border-gray-600 flex items-center gap-2 pointer-events-none shadow-lg">
                  <FiMapPin className="text-white" />
                  <span className="text-xs font-bold text-white">219, Kallampalayam, Tirupur</span>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <form onSubmit={handleSubmit} className="glass-card p-8 rounded-2xl space-y-6 border border-gray-700 bg-dark-900">
              <div>
                <label htmlFor="contact-name" className="block text-sm font-bold mb-2 text-white uppercase tracking-wider">Name</label>
                <input id="contact-name" type="text" name="NAME" required className="w-full px-4 py-3 bg-dark-800 border border-gray-700 rounded-lg focus:outline-none focus:border-white transition-colors text-white" placeholder="John Doe" />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm font-bold mb-2 text-white uppercase tracking-wider">Email</label>
                <input id="contact-email" type="email" name="E-MAIL" required className="w-full px-4 py-3 bg-dark-800 border border-gray-700 rounded-lg focus:outline-none focus:border-white transition-colors text-white" placeholder="john@example.com" />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm font-bold mb-2 text-white uppercase tracking-wider">Message</label>
                <textarea id="contact-message" name="MESSAGE" required rows={4} className="w-full px-4 py-3 bg-dark-800 border border-gray-700 rounded-lg focus:outline-none focus:border-white transition-colors text-white" placeholder="Your message here..."></textarea>
              </div>
              <button type="submit" aria-label="Send message via WhatsApp" className="w-full py-3 bg-white text-black font-bold rounded-lg transition-colors hover:bg-gray-300 border border-white uppercase tracking-widest">
                Send via WhatsApp
              </button>
              {status && <p className="text-center font-bold text-green-400">{status}</p>}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// --- Footer Component ---
const Footer = () => {
  return (
    <footer className="border-t border-white/10 py-14 bg-dark-900">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 pb-10 border-b border-white/5">
          <div className="text-center md:text-left">
            <a href="#home" className="inline-block text-2xl font-bold tracking-tighter text-white mb-2">
              Udaya
            </a>
            <p className="text-xs text-gray-500 max-w-xs">Full Stack Developer based in Tiruppur, Tamil Nadu, India.</p>
          </div>

          <ul className="flex flex-wrap justify-center gap-6 text-xs font-medium uppercase tracking-[0.15em] text-gray-400">
            {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((link) => (
              <li key={link}>
                <a href={`#${link.toLowerCase()}`} className="hover:text-white transition-colors">{link}</a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <a href="https://github.com/Udaya1011" target="_blank" rel="noreferrer" aria-label="GitHub Profile" className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/40 transition-all"><FiGithub size={16} /></a>
            <a href="https://www.linkedin.com/in/udayakumar-d-8471b430b" target="_blank" rel="noreferrer" aria-label="LinkedIn Profile" className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/40 transition-all"><FiLinkedin size={16} /></a>
            <a href="https://www.instagram.com/k_i_n_g__m_a_k_er/?igsh=cHFnYW5pMG5wdGNy" target="_blank" rel="noreferrer" aria-label="Instagram Profile" className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/40 transition-all"><FiInstagram size={16} /></a>
            <a href="mailto:udaya.fullstack@gmail.com" aria-label="Email Udayakumar" className="w-9 h-9 rounded-full border border-white/10 bg-white/[0.03] flex items-center justify-center text-gray-400 hover:text-white hover:border-white/40 transition-all"><FiMail size={16} /></a>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Udayakumar D. All rights reserved.</p>
          <p>Crafted with React, Tailwind CSS & Framer Motion</p>
        </div>
      </div>
    </footer>
  );
};

// --- Identity Reveal Component ---
const IdentityReveal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 cursor-pointer overflow-hidden"
        >
          <div className="scanline"></div>


          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 24 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 24 }}
            transition={{ type: "spring", stiffness: 220, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="reveal-glass w-full max-w-4xl max-h-[88dvh] overflow-y-auto rounded-2xl sm:rounded-[2rem] border border-white/15 bg-gradient-to-br from-neutral-950 via-black to-neutral-900 relative shadow-[0_0_80px_rgba(255,255,255,0.06)] cursor-default"
          >
            {/* Subtle Monochrome Ambient Glows */}
            <div className="absolute -top-24 -right-24 w-56 h-56 sm:w-72 sm:h-72 bg-white/10 blur-[100px] rounded-full pointer-events-none"></div>
            <div className="absolute -bottom-24 -left-24 w-56 h-56 sm:w-72 sm:h-72 bg-white/5 blur-[100px] rounded-full pointer-events-none"></div>

            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close identity card"
              className="sticky md:absolute top-3.5 right-3.5 md:top-5 md:right-5 float-right md:float-none z-20 m-3 md:m-0 w-8 h-8 md:w-9 md:h-9 rounded-full border border-white/15 bg-black/60 backdrop-blur-sm hover:bg-white hover:text-black text-gray-300 flex items-center justify-center transition-all"
            >
              <FiX size={16} />
            </button>

              <div className="relative z-10 flex flex-col md:flex-row clear-both">
                {/* Left Panel - Portrait & Identity */}
                      <div className="w-full md:w-[38%] px-6 pt-2 pb-6 sm:p-8 md:p-10 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-white/10 bg-white/[0.02]">
                        <div className="relative mb-5 md:mb-7">
                          <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 rounded-full border-2 border-white/20 p-1 md:p-1.5 relative bg-dark-900">
                            <div className="w-full h-full rounded-full overflow-hidden bg-dark-800 group">
                              <SafeImage
                                src="/images/home-profile.webp"
                                alt="Udayakumar D"
                                className="w-full h-full object-contain object-top origin-top filter grayscale hover:grayscale-0 transition-all duration-700 scale-[1.15] group-hover:scale-[1.20]"
                                onError={(e: any) => { e.currentTarget.src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&auto=format&fit=crop" }}
                              />
                            </div>
                          </div>
                        </div>

                            <div className="text-center space-y-1.5 sm:space-y-2">
                              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] sm:text-[10px] font-semibold tracking-[0.2em] text-gray-300 uppercase">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                                Launch Web Dreams
                              </div>
                                <h2 className="text-xl sm:text-2xl font-black tracking-tight text-white">UDAYAKUMAR D</h2>
                                <p className="text-[10px] font-medium tracking-[0.22em] text-gray-400 uppercase">Full Stack Developer</p>
                                <p className="text-[10px] tracking-widest text-gray-500 uppercase pt-0.5 flex items-center justify-center gap-1.5">
                                  <FiMapPin size={10} /> Tiruppur, Tamil Nadu
                                </p>
                            </div>
                          </div>

                          {/* Right Panel - Details */}
                              <div className="flex-1 p-5 sm:p-8 md:p-10 flex flex-col">
                                <div className="flex items-center justify-between gap-2 mb-4 sm:mb-6 md:pr-8">
                                  <p className="text-[9px] sm:text-[10px] font-bold tracking-[0.25em] sm:tracking-[0.3em] text-white/60 uppercase">Digital ID · Verified</p>
                                  <span className="text-[9px] font-bold tracking-[0.2em] text-gray-500 uppercase border border-white/10 px-2 py-0.5 rounded-md">v4.0</span>
                                </div>

                                    <div className="mb-5 sm:mb-7">
                                      <h1 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter leading-none mb-2.5 sm:mb-3">UDAYA</h1>
                                      <p className="text-[11px] sm:text-xs text-gray-400 leading-relaxed border-l-2 border-white/25 pl-3 sm:pl-4">
                                        Full Stack Developer currently working at <span className="text-white font-semibold">Launch Web Dreams</span>.
                                        Focused on scalable MERN web apps, WordPress sites, Zoho automation, Salestrail, and Shopify store &amp; product catalog management.
                                      </p>
                                    </div>

                                    {/* Stats Row */}
                                      <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-5 sm:mb-7">
                                        {[
                                          { label: 'Projects', value: '09+' },
                                          { label: 'Internships', value: '02' },
                                          { label: 'Current', value: 'LWD' },
                                        ].map((stat, idx) => (
                                            <div key={idx} className="rounded-xl border border-white/10 bg-white/[0.03] px-2 py-2.5 sm:px-3 sm:py-3 text-center">
                                              <p className="text-base sm:text-lg font-black text-white leading-none">{stat.value}</p>
                                              <p className="text-[8px] sm:text-[9px] text-gray-500 uppercase tracking-widest mt-1">{stat.label}</p>
                                            </div>
                  ))}
                                          </div>

                {/* Stack Tags */ }
                <div className="mb-5 sm:mb-7">
                  <p className="text-[9px] sm:text-[10px] font-bold text-white/80 uppercase tracking-[0.25em] mb-2.5">Core Stack &amp; Tools</p>
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      'Zoho CRM', 'Zoho Flow', 'Zoho Forms', 'SalesIQ',
                      'Salestrail', 'WordPress', 'Shopify', 'SEO',
                      'MongoDB Atlas', 'Firebase', 'Cloudinary', 'Postman'
                    ].map((tag, idx) => (
                      <span
                        key={idx}
                        className="text-[9px] sm:text-[10px] font-medium px-2 sm:px-2.5 py-1 rounded-md border border-white/10 bg-white/[0.04] text-gray-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Footer Bar */ }
                                          <div className="mt-auto pt-4 sm:pt-5 border-t border-white/10 flex flex-wrap gap-3 justify-between items-center">
                                            <div className="flex items-center gap-4 text-gray-400">
                                              <a href="https://github.com/Udaya1011" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white transition-colors"><FiGithub size={16} /></a>
                                              <a href="https://www.linkedin.com/in/udayakumar-d-8471b430b" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white transition-colors"><FiLinkedin size={16} /></a>
                                              <a href="https://www.instagram.com/k_i_n_g__m_a_k_er/?igsh=cHFnYW5pMG5wdGNy" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-white transition-colors"><FiInstagram size={16} /></a>
                                            </div>
                                              <p className="text-[9px] sm:text-[10px] font-bold tracking-widest text-gray-500 uppercase">
                                                Built by <span className="text-white font-black">UDAYAKUMAR D</span>
                                              </p>
                                          </div>
              </div>
                                    </div>
                                  </motion.div>

                                  <motion.p
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 0.45 }}
                                    className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold tracking-[0.4em] text-white uppercase pointer-events-none whitespace-nowrap"
                                  >
                                    Click anywhere to close
                                  </motion.p>
                                </motion.div>
      )}
                              </AnimatePresence>
                              );
};

                              // --- Safe Image Component ---
                              const SafeImage = ({src, alt, className, onError, ...props }: any) => {
  const [blobUrl, setBlobUrl] = useState<string | null>(null);

  useEffect(() => {
                                let isMounted = true;

                              // Fetch image as blob to hide actual URL in Sources
                              fetch(src)
      .then(response => response.blob())
      .then(blob => {
        if (isMounted) {
          const url = URL.createObjectURL(blob);
                              setBlobUrl(url);
        }
      })
      .catch(() => {
        if (isMounted) setBlobUrl(src); // Fallback to original if fetch fails
      });

    return () => {
                                isMounted = false;
                              if (blobUrl && blobUrl.startsWith('blob:')) {
                                URL.revokeObjectURL(blobUrl);
      }
    };
  }, [src]);

                              return (
                              <img
                                src={blobUrl || ''}
                                alt={alt}
                                className={`${className} ${!blobUrl ? 'opacity-0' : 'opacity-100 transition-opacity duration-500'}`}
                                onError={onError}
                                {...props}
                              />
                              );
};

// --- Loading Screen Component ---
const LoadingScreen = () => (
                              <div className="fixed inset-0 z-[100] flex items-center justify-center bg-dark-900">
                                <div className="w-16 h-16 border-4 border-dark-700 border-t-white rounded-full animate-spin"></div>
                              </div>
                              );


                              // --- Main App Component ---
                              function App() {
  const [loading, setLoading] = useState(true);
                              const [showTopBtn, setShowTopBtn] = useState(false);
                              const [showIdentity, setShowIdentity] = useState(false);

  useEffect(() => {
    // Simulate Loading
    const timer = setTimeout(() => setLoading(false), 1500);

    // Global Listeners
    const handleScroll = () => {
      if (window.scrollY > 400) setShowTopBtn(true);
                              else setShowTopBtn(false);
    };

    const handleDragStart = (e: DragEvent) => {
      if ((e.target as HTMLElement).tagName === 'IMG') {
                                e.preventDefault();
                              return false;
      }
    };

                              window.addEventListener('scroll', handleScroll);
                              window.addEventListener('dragstart', handleDragStart);

    return () => {
                                clearTimeout(timer);
                              window.removeEventListener('scroll', handleScroll);
                              window.removeEventListener('dragstart', handleDragStart);
    };
  }, []);

  const scrollToTop = () => window.scrollTo({top: 0, behavior: 'smooth' });

                              if (loading) return <LoadingScreen />;

                              return (
                              <div
                                onContextMenu={(e) => {
                                  e.preventDefault();
                                  setShowIdentity(true);
                                }}
                                className="min-h-screen bg-dark-900 text-white selection:bg-white selection:text-black"
                              >
                                <Helmet>
                                  <title>Udayakumar D (Udaya) | Full Stack MERN Developer Portfolio</title>
                                  <meta name="title" content="Udayakumar D (Udaya) | Full Stack MERN Developer Portfolio" />
                                  <meta name="description" content="Official Developer Portfolio of Udayakumar D (Udaya Kumar) - Full Stack MERN Developer & UI/UX Engineer based in Tirupur, India. Explore Udaya's web applications, lyrics studio, Yolo Messenger, React.js projects, and resume." />
                                  <link rel="canonical" href="https://udaya-portfolio.onrender.com/" />
                                  <meta property="og:title" content="Udayakumar D (Udaya) | Full Stack MERN Developer Portfolio" />
                                  <meta property="og:description" content="Official Developer Portfolio of Udayakumar D (Udaya Kumar) - Full Stack MERN Developer & UI/UX Engineer based in Tirupur, India. Explore Udaya's web applications, lyrics studio, Yolo Messenger, React.js projects, and resume." />
                                  <meta property="og:url" content="https://udaya-portfolio.onrender.com/" />
                                  <meta property="og:image" content="https://udaya-portfolio.onrender.com/og-image.png" />
                                  <meta name="twitter:card" content="summary_large_image" />
                                  <meta name="twitter:title" content="Udayakumar D (Udaya) | Full Stack MERN Developer Portfolio" />
                                  <meta name="twitter:description" content="Official Developer Portfolio of Udayakumar D (Udaya Kumar) - Full Stack MERN Developer & UI/UX Engineer based in Tirupur, India." />
                                  <meta name="twitter:image" content="https://udaya-portfolio.onrender.com/og-image.png" />
                                </Helmet>

                                <Navbar />
                                <main id="main-content">
                                  <Hero />
                                  <About />
                                  <Skills />
                                  <Projects />
                                  <Contact />
                                </main>
                                <Footer />

                                <IdentityReveal isOpen={showIdentity} onClose={() => setShowIdentity(false)} />

                                {/* Back to Top Button */}
                                <AnimatePresence>
                                  {showTopBtn && (
                                    <motion.button
                                      initial={{ opacity: 0, y: 20 }}
                                      animate={{ opacity: 1, y: 0 }}
                                      exit={{ opacity: 0, y: 20 }}
                                      onClick={scrollToTop}
                                      aria-label="Scroll to top of page"
                                      className="fixed bottom-8 right-8 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center shadow-lg hover:bg-gray-300 border border-white transition-colors z-50"
                                    >
                                      <FiArrowUp size={24} />
                                    </motion.button>
                                  )}
                                </AnimatePresence>
                              </div>
                              );
}

                              export default App;
