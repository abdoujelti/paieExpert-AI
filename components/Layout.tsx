
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-indigo-700 text-white p-4 shadow-md no-print">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <h1 className="text-xl font-bold tracking-tight">PaieExpert AI</h1>
          </div>
          <nav className="hidden md:flex space-x-6">
            <span className="text-indigo-100 hover:text-white cursor-pointer transition">Tableau de bord</span>
            <span className="text-indigo-100 hover:text-white cursor-pointer transition">Historique</span>
            <span className="text-indigo-100 hover:text-white cursor-pointer transition">Aide</span>
          </nav>
        </div>
      </header>
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="bg-gray-800 text-gray-400 p-6 text-center no-print">
        <p>&copy; 2024 PaieExpert AI - Simulateur de Bulletin de Paie Professionnel</p>
      </footer>
    </div>
  );
};

export default Layout;
