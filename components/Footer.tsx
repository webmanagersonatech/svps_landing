

import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import {
  FaFacebookF,
  FaInstagram,
  FaYoutube,
  FaXTwitter,
  FaPhone,
  FaEnvelope,
  FaLocationDot,
  FaArrowRight,
  FaChevronDown,
} from "react-icons/fa6";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // Dropdown state
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const aboutLinks = [
    { name: "About Us", href: "/about-us" },
    { name: "Academics", href: "/academics" },
    { name: "Admission", href: "/admission/admission-procedure" },
    { name: "Contact Us", href: "/contact-us" },
  ];

  const resourceLinks = [
    { name: "Infrastructure", href: "/infrastructure-facilities" },
    { name: "Mandatory Disclosure", href: "/mandatory-disclosure" },
    { name: "News & Events", href: "/news-and-events" },
    { name: "Admission Contact", href: "/admission/admission-contact" },
  ];

  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "School Facilities", href: "/infrastructure-facilities/classrooms" },
    { name: "Transport", href: "/infrastructure-facilities/transport-facilities" },
    { name: "Library", href: "/infrastructure-facilities/library" },
  ];

  const groupInstitutions = [
    { name: "Thiagarajar Polytechnic College (TPT)", href: "https://www.tpt.edu.in" },
    { name: "Sona College of Technology", href: "https://www.sonatech.ac.in" },
    { name: "Sona College of Arts and Science", href: "https://www.sonacas.edu.in" },
    { name: "Sona Medical College of Naturopathy & Yoga", href: "https://www.sonamedicalcollege.ac.in/" },
    { name: "Sona Valliappa College of Nursing ", href: "https://sonavalliappanursingcollege.com/" },
  ];

  const socialLinks = [
    { label: "Facebook", icon: <FaFacebookF />, href: "https://www.facebook.com/sonavalliappapublicschool/" },
    { label: "X (Twitter)", icon: <FaXTwitter />, href: "https://x.com/sona_vp_school" },
    { label: "Instagram", icon: <FaInstagram />, href: "https://www.instagram.com/sonavalliappapublicschool/" },
    { label: "YouTube", icon: <FaYoutube />, href: "https://www.youtube.com/channel/UC0RLdObcqt3cR3F7IUwd6Hw/videos" },
  ];

  // Link + heading styles (smaller on mobile so columns fit side by side)
  const linkClass =
    "group text-white/70 hover:text-primary transition duration-200 flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm leading-5";
  const arrowClass =
    "text-[10px] sm:text-xs shrink-0 transform translate-x-0 group-hover:translate-x-1 transition-all duration-200";
  const headingClass =
    "text-sm sm:text-base font-bold text-primary mb-3 sm:mb-4 uppercase tracking-wide leading-5";

  // Same icon box + same line-height for every contact row => perfect alignment
  const contactRow = "flex items-start gap-3";
  const contactIcon =
    "w-4 h-5 flex items-center justify-center shrink-0 text-primary";
  const contactText = "text-white/80 text-sm leading-5";

  const renderInternalLinks = (links) => (
    <ul className="space-y-3">
      {links.map((link) => (
        <li key={link.name}>
          <Link href={link.href} className={linkClass}>
            <span>{link.name}</span>
            <FaArrowRight className={arrowClass} />
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <footer className="bg-secondary text-white relative">
      {/* Top Border */}
      <div className="h-1 w-full bg-primary" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 lg:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
          {/* LEFT SIDE */}
          <div className="lg:col-span-4 flex flex-col border-b lg:border-b-0 lg:border-r border-white/20 pb-6 lg:pb-0 lg:pr-8">
            {/* Logo */}
            <Link href="/" className="inline-block self-start mb-3">
              <Image
                src="/homeimages/sona-valliappa-public-school-vertical-white.png"
                alt="SVP School"
                width={160}
                height={200}
                sizes="160px"
                className="w-[80px] h-auto object-contain"
              />
            </Link>

            <h3 className="text-lg font-semibold text-white leading-6">
              Sona Valliappa Public School
            </h3>

            {/* Contact rows */}
            <div className="space-y-3 mt-4">
              <div className={contactRow}>
                <span className={contactIcon}>
                  <FaLocationDot />
                </span>
                <p className={contactText}>
                  Junction Main Road, Salem - 636005, Tamil Nadu, India
                </p>
              </div>

              <div className={contactRow}>
                <span className={contactIcon}>
                  <FaPhone />
                </span>
                <div className={`${contactText} flex flex-wrap items-center gap-x-3`}>
                  <a href="tel:+919442592158" className="hover:text-primary transition-colors">
                    +91 9442592158
                  </a>
                  <span>/</span>
                  <a href="tel:+914272912160" className="hover:text-primary transition-colors">
                    +91 427 2912160
                  </a>
                </div>
              </div>

              <div className={contactRow}>
                <span className={contactIcon}>
                  <FaEnvelope />
                </span>
                <a
                  href="mailto:info@sonavalliappapublicschool.com"
                  className={`${contactText} hover:text-primary transition break-all`}
                >
                  info@sonavalliappapublicschool.com
                </a>
              </div>
            </div>

            {/* Dropdown + social row (pinned to bottom on desktop) */}
            <div className="mt-6 lg:mt-auto pt-4 border-t border-transparent flex flex-wrap items-center justify-between gap-3 box-content">
              <div ref={dropdownRef} className="relative w-[190px] shrink-0">
                <button
                  type="button"
                  onClick={() => setOpen((prev) => !prev)}
                  aria-haspopup="true"
                  aria-expanded={open}
                  className="w-full h-8 flex items-center justify-between gap-2 rounded-md border border-white/30 bg-white/5 px-3 text-xs text-white/90 hover:border-primary transition-colors"
                >
                  <span className="truncate">Sona Group of Institutions</span>
                  <FaChevronDown
                    className={`text-[10px] shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""
                      }`}
                  />
                </button>

                {open && (
                  <ul className="absolute left-0 bottom-full mb-2 z-50 w-full overflow-hidden rounded-md border border-white/20 bg-secondary shadow-xl">
                    {groupInstitutions.map((inst) => (
                      <li key={inst.name}>
                        <a
                          href={inst.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setOpen(false)}
                          className="block px-3 py-2 text-xs text-white/80 hover:bg-primary hover:text-white border-b border-white/10 last:border-0"
                        >
                          {inst.name}
                        </a>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="flex items-center gap-1.5">
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    aria-label={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-8 h-8 rounded-full border border-white/30 flex items-center justify-center text-white/80 hover:bg-primary hover:text-white hover:border-primary transition-all duration-300"
                  >
                    <span className="text-xs">{item.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className="lg:col-span-8 flex flex-col">
            {/* Link columns: 2 per row on mobile, 3 per row from sm up */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-6 sm:gap-8">
              <div>
                <h3 className={headingClass}>About</h3>
                {renderInternalLinks(aboutLinks)}
              </div>

              <div>
                <h3 className={headingClass}>Resources</h3>
                {renderInternalLinks(resourceLinks)}
              </div>

              <div>
                <h3 className={headingClass}>Quick Links</h3>
                {renderInternalLinks(quickLinks)}
              </div>
            </div>

            {/* Bottom bar */}
            <div className="mt-8 lg:mt-auto pt-4 border-t border-white/20 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left box-content">
              <p className="text-xs text-white/60">
                © {currentYear} Sona Valliappa Public School. All Rights Reserved.
              </p>
              <div className="flex items-center gap-5 text-xs">
                <Link href="/" className="text-white/60 hover:text-primary transition">
                  Privacy Policy
                </Link>
                <Link href="/" className="text-white/60 hover:text-primary transition">
                  Terms &amp; Conditions
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;