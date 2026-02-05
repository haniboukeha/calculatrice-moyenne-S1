import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-12 border-t border-white/10 pt-6 text-center text-sm text-purple-200">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-centerjustify-between gap-4">
        <div>
          <p className="font-semibold text-white">Boukeha Hani Abderraouf</p>
          <p>Haniboukeha4@gmail.com</p>
        </div>

        <div className="flex items-center gap-4">
          <a href="https://www.linkedin.com/in/hani-abderraouf-boukeha-1b7665358/" target="_blank" rel="noopener noreferrer" className="text-purple-200 hover:text-white">
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
}
