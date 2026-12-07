import React, { useState, useEffect } from 'react';
import { EduSphereLogo } from './EduSphereLogo';
import { PhoneCall, Calendar, Menu, X, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onOpenDemoModal: () => void;
  onOpenLeadsDashboard?: () => void;
  onNavigate?: (path: string) => void;
  currentPath?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenDemoModal,
  onOpenLeadsDashboard,
  onNavigate,
  currentPath = '/',
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLegalOrSubpage = currentPath !== '/' && currentPath !== '';

  const handleLogoClick = (e: React.MouseEvent) => {
    if (isLegalOrSubpage && onNavigate) {
      e.preventDefault();
      onNavigate('/');
    }
  };

  const handleNavLinkClick = (e: React.MouseEvent, href: string) => {
    if (href.startsWith('/')) {
      e.preventDefault();
      if (onNavigate) {
        onNavigate(href);
      }
    } else if (isLegalOrSubpage && onNavigate) {
      e.preventDefault();
      onNavigate('/' + href);
    }
  };

  const navLinks = [
    { name: 'Impact', href: '#impact' },
    { name: 'Roles', href: '#roles' },
    { name: 'AI Future', href: '#ai-future' },
    { name: 'Partner with Us', href: '/partner-with-us' },
    { name: 'Mission', href: '#mission' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3 glass-panel border-b border-emerald-500/20 bg-white/90 shadow-lg'
          : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <a href="/" onClick={handleLogoClick} className="flex items-center group cursor-pointer">
            <EduSphereLogo size="md" animated variant="dark" />
          </a>

          {/* Desktop Links */}
          <nav className="hidden lg:flex items-center gap-1 glass-panel px-5 py-2 rounded-full border border-slate-200 bg-white/90 shadow-sm">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavLinkClick(e, link.href)}
                className="px-3.5 py-1 text-[11px] font-bold uppercase tracking-widest text-slate-700 hover:text-[#00875A] rounded-full transition-colors hover:bg-slate-100"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center gap-2.5">
            <a
              href="https://wa.me/918742935355?text=Hello%20EduSphere%20Team,%20I%20want%20to%20know%20more%20about%20the%20Smart%20School%20ERP"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-700 hover:text-slate-950 glass-panel-light rounded-full border border-slate-300 hover:border-[#00875A]/40 transition-all bg-white"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#00875A]" />
              <span>Talk to Sales</span>
            </a>

            <button
              onClick={onOpenDemoModal}
              className="relative inline-flex items-center gap-2 px-5 py-2.5 text-xs font-extrabold uppercase tracking-widest text-white bg-[#00875A] hover:bg-[#006b47] rounded-full shadow-[0_4px_15px_rgba(0,135,90,0.3)] hover:shadow-[0_6px_20px_rgba(0,135,90,0.45)] transition-all duration-300 cursor-pointer group"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <Calendar className="w-4 h-4" />
                Live Demo
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-950 glass-panel rounded-xl bg-white shadow-sm"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="sm:hidden glass-panel border-b border-emerald-500/30 bg-white/95 px-6 py-6 mt-3 shadow-xl animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  handleNavLinkClick(e, link.href);
                }}
                className="text-sm font-semibold text-slate-800 hover:text-emerald-600 py-1"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-200 flex flex-col gap-3">
              <a
                href="https://wa.me/918742935355"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-2.5 text-xs font-semibold text-slate-800 glass-panel-light rounded-xl bg-slate-100"
              >
                <PhoneCall className="w-4 h-4 text-emerald-600" />
                Call Sales (+91 87429 35355)
              </a>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenDemoModal();
                }}
                className="w-full py-3 text-xs font-bold text-white bg-[#00875A] rounded-xl shadow-lg shadow-emerald-500/20"
              >
                Book Free Live Demo
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
