
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 md:py-12">
      <header className="text-center mb-12">
        <h1 className="text-5xl md:text-6xl font-serif font-black mb-4 tracking-tight text-slate-800 italic">
          Pujangga AI
        </h1>
        <p className="text-lg text-slate-600 font-light max-w-2xl mx-auto">
          "Merangkai kata, meniupkan jiwa ke dalam aksara."
        </p>
        <div className="w-24 h-1 bg-amber-400 mx-auto mt-6 rounded-full"></div>
      </header>
      <main>
        {children}
      </main>
      <footer className="mt-20 text-center text-slate-400 text-sm border-t border-slate-200 pt-8">
        &copy; {new Date().getFullYear()} Pujangga AI - Ditenagai oleh Gemini 3 Pro
      </footer>
    </div>
  );
};

export default Layout;
