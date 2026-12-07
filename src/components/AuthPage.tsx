import React, { useState } from 'react';
import { ArrowRight, Leaf, Lock, MapPin, Sprout, User } from 'lucide-react';
import { DEFAULT_FARMER } from '../data/mockData';
import { useLanguage } from '../i18n/LanguageContext';
import { FarmerProfile } from '../types';

interface AuthPageProps {
  onLogin: (profile: FarmerProfile) => void;
}

export const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
  const { t } = useLanguage();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('elena@valleycrest.ag');
  const [password, setPassword] = useState('••••••••••••');

  const [fullName, setFullName] = useState('');
  const [farmName, setFarmName] = useState('');
  const [location, setLocation] = useState('');
  const [acreage, setAcreage] = useState(85);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      onLogin(DEFAULT_FARMER);
      return;
    }

    const cleanName = fullName.trim() || 'Alex Rivera';
    const initials = cleanName
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');

    onLogin({
      ...DEFAULT_FARMER,
      name: cleanName,
      farmName: farmName.trim() || 'Greenhaven Family Farm',
      location: location.trim() || 'Salinas Valley, Maharashtra',
      acreage: acreage || 85,
      avatarInitials: initials || 'AR',
    });
  };

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-[#050E08] py-12 px-4 sm:px-6 lg:px-8 flex items-center justify-center relative overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-20 pointer-events-none"
        style={{ backgroundImage: "url('/images/hero-seedling-orb.jpg')" }}
        aria-hidden="true"
      />
      <div className="relative max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden glass-card">
        {/* Left Brand Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-[#123D2A]/95 to-[#07160D]/95 text-white p-8 flex flex-col justify-between space-y-8 border-b lg:border-b-0 lg:border-r border-white/10">
          <div className="space-y-4">
            <div className="w-11 h-11 rounded-full bg-[#70C66B] text-[#050E08] flex items-center justify-center shadow-[0_0_24px_rgba(112,198,107,0.4)]">
              <Leaf className="w-5 h-5" />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              {t.modules.authTitle}
            </h1>
            <p className="text-sm text-[#9AB3A1] leading-relaxed">
              {t.modules.authSub}
            </p>
          </div>

          <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#B7E4A8]">
              {t.hero.sampleDemoBtn}
            </p>
            <button
              type="button"
              onClick={() => onLogin(DEFAULT_FARMER)}
              className="w-full py-2.5 px-4 rounded-full bg-[#70C66B] text-[#050E08] font-bold text-sm hover:bg-[#86d681] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sprout className="w-4 h-4" />
              {t.modules.authDemoBtn}
            </button>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-8 sm:p-10 space-y-6 bg-[#07140C]/90">
          <div className="flex rounded-full bg-white/[0.05] p-1 border border-white/10">
            <button
              type="button"
              onClick={() => setMode('login')}
              className={`flex-1 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#70C66B] text-[#050E08] shadow'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Farmer Login
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`flex-1 py-2 rounded-full text-xs sm:text-sm font-bold transition-colors cursor-pointer ${
                mode === 'signup'
                  ? 'bg-[#70C66B] text-[#050E08] shadow'
                  : 'text-white/70 hover:text-white'
              }`}
            >
              Create Farm Account
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-xs font-semibold text-[#B7E4A8] mb-1">
                      Farmer Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-[#70C66B]/70 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Alex Rivera"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#70C66B]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#B7E4A8] mb-1">
                      Farm Name
                    </label>
                    <input
                      type="text"
                      required
                      value={farmName}
                      onChange={(e) => setFarmName(e.target.value)}
                      placeholder="Greenhaven Acres"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#70C66B]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#B7E4A8] mb-1">
                      Farm Location
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#70C66B]/70 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        placeholder="Salinas Valley, CA"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white placeholder:text-white/35 focus:outline-none focus:border-[#70C66B]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#B7E4A8] mb-1">
                      Acreage
                    </label>
                    <input
                      type="number"
                      min={1}
                      value={acreage}
                      onChange={(e) => setAcreage(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white focus:outline-none focus:border-[#70C66B]"
                    />
                  </div>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-semibold text-[#B7E4A8] mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white focus:outline-none focus:border-[#70C66B]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#B7E4A8] mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-[#70C66B]/70 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-white/[0.05] border border-white/15 text-sm text-white focus:outline-none focus:border-[#70C66B]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#70C66B] text-[#050E08] font-bold text-sm hover:bg-[#86d681] transition-colors flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(112,198,107,0.3)] cursor-pointer"
            >
              {mode === 'login' ? 'Sign In to Farmer Dashboard' : 'Create Account & Enter Dashboard'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-[11px] text-[#9AB3A1]/75 text-center">
            Demo authentication runs locally in your browser — no external credentials required.
          </p>
        </div>
      </div>
    </div>
  );
};
