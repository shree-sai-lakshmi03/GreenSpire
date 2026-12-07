import React, { useEffect, useRef, useState } from 'react';
import {
  Bell,
  ChevronDown,
  Globe,
  LayoutDashboard,
  Leaf,
  LogOut,
  Menu,
  X,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { FarmerProfile, PageRoute } from '../types';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute, sectionId?: string) => void;
  isAuthenticated: boolean;
  farmer: FarmerProfile;
  unreadCount: number;
  onLogout: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentRoute,
  onNavigate,
  isAuthenticated,
  farmer,
  unreadCount,
  onLogout,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langMenuRef = useRef<HTMLDivElement | null>(null);

  const { language, setLanguage, t, languages } = useLanguage();
  const activeLang = languages.find((l) => l.code === language) ?? languages[0];

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(e.target as Node)) {
        setLangOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleNav = (route: PageRoute, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(route, sectionId);
  };

  const pillLinkClass = (active: boolean) =>
    `px-2.5 xl:px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer whitespace-nowrap shrink-0 ${
      active
        ? 'bg-[#1B5E3B]/85 text-[#B7E4A8] shadow-inner border border-[#70C66B]/30'
        : 'text-white/75 hover:text-white hover:bg-white/10'
    }`;

  return (
    <header className="sticky top-0 z-50 bg-[#050E08]/85 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 gap-3">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleNav('landing', 'home')}
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none shrink-0"
          >
            <div className="w-8 h-8 rounded-full bg-[#70C66B] flex items-center justify-center shadow-[0_0_20px_rgba(112,198,107,0.45)] group-hover:scale-105 transition-transform">
              <Leaf className="w-4 h-4 text-[#050E08]" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white">
              Green<span className="text-[#70C66B]">spire</span>
            </span>
          </button>

          {/* Centered Frosted Pill Navigation */}
          <nav className="hidden lg:flex items-center gap-0.5 min-w-0 max-w-fit overflow-x-auto no-scrollbar rounded-full bg-white/[0.04] border border-white/10 px-2 py-1.5 backdrop-blur-md">
            <button
              type="button"
              onClick={() => handleNav('landing', 'home')}
              className={pillLinkClass(currentRoute === 'landing')}
            >
              {t.nav.home}
            </button>
            <button
              type="button"
              onClick={() => handleNav('dashboard')}
              className={pillLinkClass(currentRoute === 'dashboard')}
            >
              {t.nav.dashboard}
            </button>
            <button
              type="button"
              onClick={() => handleNav('detection')}
              className={pillLinkClass(currentRoute === 'detection')}
            >
              {t.nav.detection}
            </button>
            <button
              type="button"
              onClick={() => handleNav('predictions')}
              className={pillLinkClass(currentRoute === 'predictions')}
            >
              {t.nav.predictions}
            </button>
            <button
              type="button"
              onClick={() => handleNav('integrated-farming')}
              className={pillLinkClass(currentRoute === 'integrated-farming')}
            >
              {t.nav.integratedFarming}
            </button>
            <button
              type="button"
              onClick={() => handleNav('assistant')}
              className={pillLinkClass(currentRoute === 'assistant')}
            >
              {t.nav.assistant}
            </button>
            <button
              type="button"
              onClick={() => handleNav('surveillance')}
              className={`flex items-center gap-1.5 ${pillLinkClass(
                currentRoute === 'surveillance' || currentRoute === 'alerts'
              )}`}
            >
              <span>{t.nav.heatmap}</span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.2 text-[10px] font-bold rounded-full bg-[#70C66B] text-[#050E08]">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => handleNav('market-finance')}
              className={pillLinkClass(currentRoute === 'market-finance')}
            >
              {t.nav.markets}
            </button>
          </nav>

          {/* Desktop Right Actions + Language Selector */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            {/* Language Translation Dropdown */}
            <div className="relative" ref={langMenuRef}>
              <button
                type="button"
                onClick={() => setLangOpen((prev) => !prev)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-full glass-pill text-xs font-semibold text-[#B7E4A8] hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Select Language"
              >
                <Globe className="w-3.5 h-3.5 text-[#70C66B]" />
                <span>{activeLang.nativeLabel}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${
                    langOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-2xl bg-[#07140C]/95 backdrop-blur-xl border border-[#70C66B]/30 shadow-2xl p-1.5 z-50">
                  <p className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#9AB3A1]">
                    {t.nav.language}
                  </p>
                  {languages.map((lang) => {
                    const selected = lang.code === language;
                    return (
                      <button
                        key={lang.code}
                        type="button"
                        onClick={() => {
                          setLanguage(lang.code);
                          setLangOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'bg-[#70C66B] text-[#050E08] font-bold'
                            : 'text-white/85 hover:bg-white/10'
                        }`}
                      >
                        <span>{lang.nativeLabel}</span>
                        <span
                          className={`text-[10px] ${
                            selected ? 'text-[#050E08]/75' : 'text-[#9AB3A1]'
                          }`}
                        >
                          {lang.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {isAuthenticated ? (
              <>
                <button
                  type="button"
                  onClick={() => handleNav('dashboard')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold transition-all cursor-pointer ${
                    currentRoute === 'dashboard'
                      ? 'bg-[#70C66B] text-[#050E08] shadow-[0_0_20px_rgba(112,198,107,0.35)]'
                      : 'bg-[#123D2A] text-[#B7E4A8] border border-[#70C66B]/35 hover:bg-[#1B5E3B]'
                  }`}
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  {t.nav.dashboard}
                </button>
                <div className="flex items-center gap-2 pl-2 border-l border-white/10">
                  <div className="w-8 h-8 rounded-full bg-[#70C66B]/20 border border-[#70C66B]/50 text-[#B7E4A8] font-bold text-xs flex items-center justify-center">
                    {farmer.avatarInitials}
                  </div>
                  <button
                    type="button"
                    onClick={onLogout}
                    title="Sign Out"
                    className="p-2 rounded-full text-white/65 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleNav('auth')}
                  className="px-3.5 py-2 rounded-full text-xs font-semibold text-white/85 hover:text-white transition-colors cursor-pointer"
                >
                  {t.nav.login}
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('auth')}
                  className="px-5 py-2 rounded-full text-xs font-bold bg-[#70C66B] text-[#050E08] hover:bg-[#86d681] shadow-[0_0_24px_rgba(112,198,107,0.35)] transition-all cursor-pointer"
                >
                  {t.nav.getStarted}
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-full text-white/85 hover:bg-white/10 transition-colors cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#07140C]/95 backdrop-blur-xl border-t border-white/10 px-4 py-4 space-y-3">
          {/* Mobile Language Selector Pills */}
          <div className="space-y-1.5 pb-2 border-b border-white/10">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#9AB3A1] flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-[#70C66B]" />
              {t.nav.language}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  type="button"
                  onClick={() => setLanguage(lang.code)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                    language === lang.code
                      ? 'bg-[#70C66B] text-[#050E08]'
                      : 'bg-white/[0.06] text-white/80'
                  }`}
                >
                  {lang.nativeLabel}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleNav('landing', 'home')}
            className="block w-full text-left px-3.5 py-2.5 rounded-xl text-white/85 hover:bg-white/10 text-sm font-medium"
          >
            {t.nav.home}
          </button>
          <button
            type="button"
            onClick={() => handleNav('detection')}
            className="block w-full text-left px-3.5 py-2.5 rounded-xl text-white/85 hover:bg-white/10 text-sm font-medium"
          >
            {t.nav.detection}
          </button>
          <button
            type="button"
            onClick={() => handleNav('predictions')}
            className="block w-full text-left px-3.5 py-2.5 rounded-xl text-white/85 hover:bg-white/10 text-sm font-medium"
          >
            {t.nav.predictions}
          </button>
          <button
            type="button"
            onClick={() => handleNav('assistant')}
            className="block w-full text-left px-3.5 py-2.5 rounded-xl text-white/85 hover:bg-white/10 text-sm font-medium"
          >
            {t.nav.assistant}
          </button>
          <button
            type="button"
            onClick={() => handleNav('market-finance')}
            className="block w-full text-left px-3.5 py-2.5 rounded-xl text-white/85 hover:bg-white/10 text-sm font-medium"
          >
            {t.nav.markets}
          </button>
          <button
            type="button"
            onClick={() => handleNav('dashboard')}
            className="block w-full text-left px-3.5 py-2.5 rounded-xl text-white/85 hover:bg-white/10 text-sm font-medium"
          >
            {t.nav.dashboard}
          </button>
          <button
            type="button"
            onClick={() => handleNav('surveillance')}
            className="flex items-center justify-between w-full text-left px-3.5 py-2.5 rounded-xl text-white/85 hover:bg-white/10 text-sm font-medium"
          >
            <span className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-[#70C66B]" />
              {t.nav.alerts}
            </span>
            {unreadCount > 0 && (
              <span className="px-2 py-0.5 text-xs font-bold rounded-full bg-[#70C66B] text-[#050E08]">
                {unreadCount}
              </span>
            )}
          </button>
          <div className="pt-2 border-t border-white/10 flex flex-col gap-2">
            {isAuthenticated ? (
              <>
                <button
                  type="button"
                  onClick={() => handleNav('dashboard')}
                  className="w-full py-2.5 rounded-full bg-[#70C66B] text-[#050E08] font-bold text-sm"
                >
                  {t.nav.dashboard}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onLogout();
                  }}
                  className="w-full py-2.5 rounded-full bg-white/10 text-white font-medium text-sm"
                >
                  Sign Out ({farmer.name})
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => handleNav('auth')}
                  className="w-full py-2.5 rounded-full bg-white/10 text-white font-medium text-sm"
                >
                  {t.nav.login}
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('auth')}
                  className="w-full py-2.5 rounded-full bg-[#70C66B] text-[#050E08] font-bold text-sm"
                >
                  {t.nav.getStarted}
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
