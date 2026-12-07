import React from 'react';
import { Leaf, Mail, MapPin, ShieldCheck } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { PageRoute } from '../types';

interface FooterProps {
  onNavigate: (route: PageRoute, sectionId?: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { t } = useLanguage();

  return (
    <footer className="relative z-20 bg-[#111916] text-[#E8E5DA] border-t border-[#B6C5B0]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-[#70C66B] flex items-center justify-center">
                <Leaf className="w-4 h-4 text-[#050E08]" />
              </div>
              <span className="font-display font-bold text-xl text-white">
                Green<span className="text-[#70C66B]">spire</span>
              </span>
            </div>
            <p className="text-sm text-[#B6C5B0] max-w-md leading-relaxed">
              {t.footer.tagline}
            </p>
            <div className="flex items-center gap-2 text-xs text-[#70C66B]">
              <ShieldCheck className="w-4 h-4" />
              <span>{t.footer.badge}</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">
              {t.footer.platformHeading}
            </h4>
            <ul className="space-y-2 text-sm text-[#B6C5B0]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('landing', 'features')}
                  className="hover:text-[#70C66B] transition-colors cursor-pointer"
                >
                  {t.nav.features}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('detection')}
                  className="hover:text-[#70C66B] transition-colors cursor-pointer"
                >
                  {t.nav.detection}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('dashboard')}
                  className="hover:text-[#70C66B] transition-colors cursor-pointer"
                >
                  {t.nav.dashboard}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('surveillance')}
                  className="hover:text-[#70C66B] transition-colors cursor-pointer"
                >
                  {t.nav.alerts}
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-sm mb-3">
              {t.footer.networkHeading}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#B6C5B0]">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#70C66B] shrink-0" />
                <span>{t.footer.networkRegion}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#70C66B] shrink-0" />
                <span>agronomy@greenspire.ag</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-[#B6C5B0]/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#B6C5B0]">
          <p>{t.footer.copyright}</p>
          <p>{t.footer.demoNote}</p>
        </div>
      </div>
    </footer>
  );
};
