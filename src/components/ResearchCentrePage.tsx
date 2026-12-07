import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  Clock,
  FlaskConical,
  Search,
} from 'lucide-react';
import { RESEARCH_MONOGRAPHS } from '../data/researchData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResearchCategory, ResearchMonograph } from '../types';

const CATEGORIES: Array<'All' | 'Bookmarked' | ResearchCategory> = [
  'All',
  'Bookmarked',
  'Plant Diseases',
  'Pest Management',
  'Soil Science',
  'Irrigation Science',
  'Crop Nutrition',
  'Sustainable Agriculture',
  'Climate & Agriculture',
  'Crop Growth & Development',
  'Agricultural Technology',
];

export const ResearchCentrePage: React.FC = () => {
  const { t } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Bookmarked' | ResearchCategory>(
    'All'
  );
  const [bookmarks, setBookmarks] = useState<string[]>(['res-early-blight', 'res-drip-physics']);
  const [activeId, setActiveId] = useState<string>(RESEARCH_MONOGRAPHS[0].id);

  const toggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const filtered = RESEARCH_MONOGRAPHS.filter((m) => {
    const catOk =
      selectedCategory === 'All'
        ? true
        : selectedCategory === 'Bookmarked'
          ? bookmarks.includes(m.id)
          : m.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const qOk =
      !q ||
      m.title.toLowerCase().includes(q) ||
      m.abstract.toLowerCase().includes(q) ||
      m.category.toLowerCase().includes(q) ||
      m.affectedCrops.some((c) => c.toLowerCase().includes(q));
    return catOk && qOk;
  });

  const activeReport: ResearchMonograph =
    RESEARCH_MONOGRAPHS.find((m) => m.id === activeId) ?? filtered[0] ?? RESEARCH_MONOGRAPHS[0];

  const related = RESEARCH_MONOGRAPHS.filter((m) =>
    activeReport.relatedIds.includes(m.id)
  );

  return (
    <div className="min-h-[calc(100vh-4.5rem)] bg-[#050E08] text-white py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Header */}
        <div className="glass-card rounded-3xl p-6 sm:p-8 border-[#70C66B]/25 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-pill text-xs font-bold text-[#B7E4A8]">
                <BookOpen className="w-4 h-4 text-[#70C66B]" />
                {t.modules.researchBadge}
              </span>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {t.modules.researchTitle}
              </h1>
              <p className="text-sm text-[#9AB3A1] max-w-3xl">
                {t.modules.researchSub}
              </p>
            </div>
            <div className="relative w-full md:w-72 shrink-0">
              <Search className="w-4 h-4 text-[#70C66B] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search papers, crops, science..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/[0.06] border border-white/15 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#70C66B]"
              />
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="flex flex-wrap gap-1.5 pt-2">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#70C66B] text-[#050E08] font-bold'
                    : 'bg-white/[0.05] text-white/75 hover:bg-white/10'
                }`}
              >
                {cat === 'Bookmarked' ? `Bookmarked (${bookmarks.length})` : cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Monograph Index */}
          <div className="lg:col-span-4 space-y-3">
            {filtered.map((item) => {
              const isSelected = item.id === activeReport.id;
              const isBookmarked = bookmarks.includes(item.id);
              return (
                <div
                  key={item.id}
                  onClick={() => setActiveId(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') setActiveId(item.id);
                  }}
                  className={`rounded-2xl p-4 border transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#123D2A]/85 border-[#70C66B] shadow-lg'
                      : 'glass-card border-white/10 hover:border-[#70C66B]/45'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-bold text-[#70C66B]">{item.category}</span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleBookmark(item.id);
                      }}
                      className="text-[#B7E4A8] hover:text-white cursor-pointer"
                      aria-label="Toggle bookmark"
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4 text-[#70C66B]" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                  <h2 className="font-display text-sm font-bold text-white mt-1.5 leading-snug">
                    {item.title}
                  </h2>
                  <p className="text-xs text-[#9AB3A1] mt-1.5 line-clamp-2">{item.abstract}</p>
                  <div className="mt-2.5 flex items-center gap-3 text-[10px] text-white/55">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {item.readMinutes} min read
                    </span>
                    <span>Updated {item.updatedYear}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Detailed Scientific Report Reader */}
          <article className="lg:col-span-8 glass-card rounded-3xl p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div className="space-y-2 max-w-2xl">
                <span className="px-3 py-1 rounded-full bg-[#70C66B]/20 text-[#B7E4A8] text-xs font-bold">
                  {activeReport.category}
                </span>
                <h2 className="font-display text-2xl font-bold text-white leading-tight">
                  {activeReport.title}
                </h2>
                <p className="text-sm text-[#9AB3A1]">{activeReport.abstract}</p>
              </div>
              <button
                type="button"
                onClick={() => toggleBookmark(activeReport.id)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full glass-pill text-xs font-bold text-[#B7E4A8] hover:bg-white/10 cursor-pointer"
              >
                {bookmarks.includes(activeReport.id) ? (
                  <>
                    <BookmarkCheck className="w-4 h-4 text-[#70C66B]" />
                    Bookmarked
                  </>
                ) : (
                  <>
                    <Bookmark className="w-4 h-4" />
                    Bookmark
                  </>
                )}
              </button>
            </div>

            <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 space-y-1.5">
              <h3 className="text-xs font-bold uppercase text-[#70C66B] flex items-center gap-1.5">
                <FlaskConical className="w-4 h-4" />
                Scientific Explanation
              </h3>
              <p className="text-sm text-white/90 leading-relaxed">
                {activeReport.scientificExplanation}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2">
                <h3 className="text-xs font-bold text-[#B7E4A8]">
                  Causes &amp; Contributing Factors
                </h3>
                <ul className="space-y-1.5 text-xs text-[#9AB3A1]">
                  {activeReport.causesAndFactors.map((c) => (
                    <li key={c}>• {c}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2">
                <h3 className="text-xs font-bold text-[#B7E4A8]">
                  Symptoms &amp; Identification
                </h3>
                <ul className="space-y-1.5 text-xs text-[#9AB3A1]">
                  {activeReport.symptomsAndIdentification.map((s) => (
                    <li key={s}>• {s}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2">
                <h3 className="font-bold text-[#B7E4A8]">Affected Crops</h3>
                <div className="flex flex-wrap gap-1.5">
                  {activeReport.affectedCrops.map((crop) => (
                    <span
                      key={crop}
                      className="px-2.5 py-1 rounded-full bg-[#123D2A] text-[#B7E4A8] border border-[#70C66B]/30"
                    >
                      {crop}
                    </span>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-1.5">
                <h3 className="font-bold text-[#B7E4A8]">Environmental Conditions</h3>
                <p className="text-[#9AB3A1] leading-relaxed">
                  {activeReport.environmentalConditions}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2">
                <h3 className="font-bold text-[#70C66B]">Prevention Methods</h3>
                <ul className="space-y-1.5 text-white/85">
                  {activeReport.preventionMethods.map((p) => (
                    <li key={p}>• {p}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-4 space-y-2">
                <h3 className="font-bold text-[#70C66B]">Management Strategies</h3>
                <ul className="space-y-1.5 text-white/85">
                  {activeReport.managementStrategies.map((m) => (
                    <li key={m}>• {m}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl bg-[#123D2A]/60 border border-[#70C66B]/30 p-4 space-y-2 text-xs">
              <h3 className="font-bold text-white">Practical Field Applications &amp; Research Findings</h3>
              <p className="text-[#B7E4A8] leading-relaxed">
                {activeReport.practicalFieldApplications}
              </p>
              <p className="text-white/90 pt-1">
                <strong>Key Empirical Finding:</strong> {activeReport.researchFindings}
              </p>
            </div>

            {/* Citations */}
            <div className="space-y-2 pt-2 border-t border-white/10 text-xs">
              <h3 className="font-bold text-[#B7E4A8]">Credible References &amp; Citations</h3>
              <ol className="space-y-1 text-[#9AB3A1] list-decimal pl-4">
                {activeReport.citations.map((cit) => (
                  <li key={cit}>{cit}</li>
                ))}
              </ol>
            </div>

            {/* Related Reports */}
            {related.length > 0 && (
              <div className="pt-3 border-t border-white/10 space-y-2.5">
                <h3 className="text-xs font-bold uppercase text-[#70C66B]">
                  Related Research Reports
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {related.map((rel) => (
                    <button
                      key={rel.id}
                      type="button"
                      onClick={() => setActiveId(rel.id)}
                      className="rounded-xl bg-white/[0.04] border border-white/10 p-3 text-left hover:border-[#70C66B] transition-colors flex items-center justify-between gap-2 cursor-pointer"
                    >
                      <div>
                        <p className="text-[10px] font-bold text-[#70C66B]">{rel.category}</p>
                        <p className="text-xs font-semibold text-white line-clamp-1">
                          {rel.title}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#70C66B] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}
          </article>
        </div>
      </div>
    </div>
  );
};
