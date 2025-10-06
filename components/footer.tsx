"use client";

import { Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
     const year = new Date().getFullYear();
  return (
    <footer className="w-full backdrop-blur text-sm text-muted py-3 px-6 flex items-center justify-center gap-4 fixed bottom-0 left-0 z-50">
      <span className="select-none">© {year}</span>

      {/* Mail */}
      <a
        href="mailto:epetruzzi@gmail.com"
        aria-label="Enviar correo"
        className="hover:text-accent transition-colors"
      >
        <Mail size={18} />
      </a>

      {/* GitHub */}
      <a
        href="https://github.com/epetruzzi"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ver GitHub"
        className="hover:text-accent transition-colors"
      >
        <FaGithub size={18} />
      </a>

      {/* LinkedIn */}
      <a
        href="https://linkedin.com/in/ezequielpetruzzi"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Ver LinkedIn"
        className="hover:text-accent transition-colors"
      >
        <FaLinkedin size={18} />
      </a>
    </footer>
  );
}
