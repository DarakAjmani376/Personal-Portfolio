import React, { useState, useEffect } from "react";
import { navLinks } from "../constants/index";

const Navbar = () => {
  const [scrolled, Setscrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      Setscrolled(isScrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : "not-scrolled"}`}>
      <div className="inner">
        {/* Logo */}
        <a className="logo" href="#hero">
          Darak Ajmani
        </a>

        {/* Nav Links */}
        <nav className="desktop">
          <ul>
            {navLinks.map(({ link, name }) => (
              <li key={name} className="group">
                <a href={link}>
                  <span>{name}</span>
                  <span className="underline" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact & Resume Buttons */}
        <div className="flex gap-4">
          {/* Contact Me Button */}
          <a href="#contact" className="contact-btn group">
            <div className="inner padding-right-2">
              <span>Contact Me</span>
            </div>
          </a>

          {/* Resume Button (external link) */}
          <a
            href="https://your-resume-link.com" // Replace with your actual resume link
            target="_blank"
            rel="noopener noreferrer"
            className="contact-btn group"
          >
            <div className="inner">
              <span>Resume</span>
            </div>
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
