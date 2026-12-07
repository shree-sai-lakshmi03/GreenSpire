import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CloudLightning,
  MessageSquare,
  Plus,
  Satellite,
  ThumbsUp,
  UploadCloud,
} from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { FarmerProfile, PageRoute } from '../types';

interface ForumPost {
  id: string;
  author: string;
  location: string;
  crop: string;
  title: string;
  body: string;
  imageUrl?: string;
  expertReply?: string;
  upvotes: number;
  timeAgo: string;
}

const INITIAL_FORUM_POSTS: ForumPost[] = [
  {
    id: 'fp-1',
    author: 'Ramesh K.',
    location: 'Thanjavur, TN',
    crop: 'Paddy / Rice',
    title: 'Yellowing along lower rice leaf margins after heavy rain',
    body: 'Noticed yellowing on 15% of hills near drainage channel. Should I apply urea now or wait?',
    imageUrl: '/images/sample-wheat-rust.jpg',
    expertReply:
      'Dr. Aris Thorne: Drain standing water for 24h first, then apply split neem-coated nitrogen + 5 kg/acre Zinc sulfate.',
    upvotes: 19,
    timeAgo: '1h ago',
  },
  {
    id: 'fp-2',
    author: 'Marcus Chen',
    location: 'Niphad Block, CA',
    crop: 'Tomato',
    title: 'Straw mulch + 6 AM drip stopped my Early Blight spread',
    body: 'Sharing what worked on Plot B: pruned bottom 25 cm leaves and switched off evening sprinklers.',
    imageUrl: '/images/sample-tomato-blight.jpg',
    expertReply: 'Verified Grower Case Study — matches Greenspire IPM protocol.',
    upvotes: 34,
    timeAgo: '4h ago',
  },
];

const NDVI_CELLS = [
  0.84, 0.86, 0.82, 0.79, 0.85, 0.88,
  0.81, 0.74, 0.48, 0.42, 0.78, 0.84,
  0.83, 0.69, 0.39, 0.45, 0.76, 0.86,
  0.87, 0.82, 0.77, 0.81, 0.85, 0.89,
];

interface SatelliteDroneAndForumProps {
  farmer: FarmerProfile;
  onNavigate: (route: PageRoute) => void;
}

export const SatelliteDroneAndForum: React.FC<SatelliteDroneAndForumProps> = ({
  farmer,
  onNavigate,
}) => {
  const { t } = useLanguage();
  const droneRef = useRef<HTMLInputElement | null>(null);
  const [droneImg, setDroneImg] = useState('/images/hero-farm.jpg');
  const [droneScanNote, setDroneScanNote] = useState(
    'Zone B2 Center Patch: 14% NDVI dip detected (possible early moisture or fungal stress) — Demo Scan.'
  );
  const [selectedCell, setSelectedCell] = useState<number>(9);

  const [posts, setPosts] = useState<ForumPost[]>(INITIAL_FORUM_POSTS);
  const [postTitle, setPostTitle] = useState('');
  const [postCrop, setPostCrop] = useState('Tomato');
  const [postBody, setPostBody] = useState('');

  const handleDroneUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      setDroneImg(reader.result as string);
      setDroneScanNote(
        `Drone orthomosaic "${file.name}" analyzed: 2 localized stress patches flagged along eastern windbreak (Demo Analysis).`
      );
    };
    reader.readAsDataURL(file);
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postTitle.trim() || !postBody.trim()) return;
    setPosts((prev) => [
      {
        id: `fp-${Date.now()}`,
        author: farmer.name,
        location: farmer.location,
        crop: postCrop,
        title: postTitle.trim(),
        body: postBody.trim(),
        upvotes: 1,
        timeAgo: 'Just now',
      },
      ...prev,
    ]);
    setPostTitle('');
    setPostBody('');
  };

  return (
    <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
      {/* Extreme Weather Alert Banner */}
      <div className="rounded-2xl bg-amber-500/15 border border-amber-500/40 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start gap-3">
          <CloudLightning className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
          <div className="text-xs">
            <p className="font-bold text-amber-200">
              {t.satellite.weatherAlertTitle}
            </p>
            <p className="text-amber-100/80">
              {t.satellite.weatherAlertBody}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('expert')}
          className="px-4 py-2 rounded-full bg-amber-400 text-[#050E08] text-xs font-bold shrink-0 cursor-pointer"
        >
          {t.satellite.consultBtn}
        </button>
      </div>

      {/* Satellite NDVI + Drone Field Monitoring */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
              <Satellite className="w-5 h-5 text-[#70C66B]" />
              {t.satellite.ndviTitle}
            </h2>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-[#70C66B]/20 text-[#B7E4A8]">
              Demo Sentinel-2
            </span>
          </div>
          <p className="text-xs text-[#9AB3A1]">
            {t.satellite.ndviSub}
          </p>

          <div className="grid grid-cols-6 gap-2">
            {NDVI_CELLS.map((val, idx) => {
              const color =
                val >= 0.8
                  ? 'bg-[#70C66B] text-[#050E08]'
                  : val >= 0.65
                    ? 'bg-lime-400/75 text-[#050E08]'
                    : 'bg-amber-400 text-[#050E08]';
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setSelectedCell(idx)}
                  className={`h-12 rounded-xl font-bold text-xs flex items-center justify-center transition-transform cursor-pointer ${color} ${
                    selectedCell === idx ? 'ring-2 ring-white scale-105' : ''
                  }`}
                >
                  {val.toFixed(2)}
                </button>
              );
            })}
          </div>

          <div className="rounded-xl bg-white/[0.04] border border-white/10 p-3.5 text-xs flex items-center justify-between">
            <div>
              <span className="font-bold text-white">Sector #{selectedCell + 1} NDVI: </span>
              <span className="text-[#70C66B] font-bold">
                {NDVI_CELLS[selectedCell].toFixed(2)}
              </span>
            </div>
            <span className="text-[#9AB3A1]">
              {NDVI_CELLS[selectedCell] >= 0.75
                ? 'Dense Healthy Canopy'
                : 'Stressed Patch — Ground Inspection Recommended'}
            </span>
          </div>
        </div>

        {/* Drone Field Upload */}
        <div className="lg:col-span-6 glass-card rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-white">
              {t.satellite.droneTitle}
            </h2>
            <button
              type="button"
              onClick={() => droneRef.current?.click()}
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold cursor-pointer"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              {t.satellite.droneUploadBtn}
            </button>
          </div>
          <input
            ref={droneRef}
            type="file"
            accept=".jpg,.jpeg,.png,.webp"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleDroneUpload(f);
            }}
          />
          <div className="relative rounded-2xl overflow-hidden border border-white/15 h-48">
            <img src={droneImg} alt="Drone aerial field view" className="w-full h-full object-cover" />
            <div className="absolute top-8 left-1/3 w-20 h-14 rounded-xl border-2 border-amber-400 bg-amber-400/20 flex items-center justify-center text-[10px] font-bold text-white">
              Patch Stress
            </div>
          </div>
          <p className="text-xs text-[#B7E4A8] flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
            {droneScanNote}
          </p>
        </div>
      </div>

      {/* Farmer Community Forum */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <form
          onSubmit={handleCreatePost}
          className="lg:col-span-4 glass-card rounded-2xl p-5 space-y-3"
        >
          <h2 className="font-display text-base font-bold text-white flex items-center gap-2">
            <Plus className="w-4 h-4 text-[#70C66B]" />
            {t.satellite.forumFormTitle}
          </h2>
          <input
            type="text"
            required
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
            placeholder="Problem title (e.g. Rice leaf yellowing)"
            className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
          />
          <select
            value={postCrop}
            onChange={(e) => setPostCrop(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
          >
            {['Tomato', 'Rice', 'Wheat', 'Cotton', 'Sugarcane', 'Banana'].map((c) => (
              <option key={c} value={c} className="bg-[#07140C]">
                {c}
              </option>
            ))}
          </select>
          <textarea
            rows={3}
            required
            value={postBody}
            onChange={(e) => setPostBody(e.target.value)}
            placeholder="Describe symptoms or share a working field treatment..."
            className="w-full px-3 py-2 rounded-xl bg-white/[0.05] border border-white/15 text-xs text-white"
          />
          <button
            type="submit"
            className="w-full py-2.5 rounded-full bg-[#70C66B] text-[#050E08] text-xs font-bold hover:bg-[#86d681] cursor-pointer"
          >
            {t.satellite.forumSubmitBtn}
          </button>
        </form>

        <div className="lg:col-span-8 space-y-3">
          <h2 className="font-display text-lg font-bold text-white flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-[#70C66B]" />
            {t.satellite.forumTitle}
          </h2>
          {posts.map((p) => (
            <div key={p.id} className="glass-card rounded-2xl p-5 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-[#70C66B]">
                  {p.author} · {p.location} ({p.crop})
                </span>
                <span className="text-[#9AB3A1]">{p.timeAgo}</span>
              </div>
              <h3 className="font-display font-bold text-base text-white">{p.title}</h3>
              <p className="text-xs text-[#9AB3A1]">{p.body}</p>
              {p.expertReply && (
                <div className="rounded-xl bg-[#123D2A]/60 border border-[#70C66B]/30 p-3 text-xs text-[#B7E4A8]">
                  {p.expertReply}
                </div>
              )}
              <button
                type="button"
                onClick={() =>
                  setPosts((prev) =>
                    prev.map((item) =>
                      item.id === p.id ? { ...item, upvotes: item.upvotes + 1 } : item
                    )
                  )
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B7E4A8] hover:text-[#70C66B] cursor-pointer"
              >
                <ThumbsUp className="w-3.5 h-3.5" /> {t.satellite.helpfulBtn} ({p.upvotes})
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
