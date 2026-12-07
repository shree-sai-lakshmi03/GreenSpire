import React, { useState } from 'react';
import {
  Bot,
  Globe,
  Mic,
  MicOff,
  Send,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import { LanguageCode } from '../i18n/translations';
import { useLanguage } from '../i18n/LanguageContext';
import { FarmRecord, FarmerProfile, PageRoute, SystemEvaluationResult } from '../types';

interface ChatMessage {
  id: string;
  sender: 'farmer' | 'ai';
  text: string;
  timestamp: string;
}

const SAMPLE_PROMPTS: Record<string, string[]> = {
  en: [
    'Why are my rice leaves turning yellow?',
    'Which fertilizer is suitable?',
    'How can I prevent fungal infections?',
    'My neighbor reported blight — what should I do?',
    'Which integrated farming systems suit my farm?',
    'How can I reuse my agricultural byproducts?',
    'Can I combine fish farming with my current crops?',
    'What resources can I exchange with other farmers?',
    'What biosecurity precautions should I consider?',
  ],
  ta: [
    'என் நெல் இலைகள் ஏன் மஞ்சள் நிறமாக மாறுகின்றன?',
    'எந்த உரம் பயன்படுத்துவது சிறந்தது?',
    'பூஞ்சை நோய்களை எப்படி தடுக்கலாம்?',
  ],
  te: [
    'నా వరి ఆకులు ఎందుకు పసుపు రంగులోకి మారుతున్నాయి?',
    'ఏ ఎరువు వాడటం మంచిది?',
    'ఫంగల్ ఇన్ఫెక్షన్లను ఎలా నివారించాలి?',
  ],
  hi: [
    'मेरे धान की पत्तियाँ पीली क्यों हो रही हैं?',
    'कौन सी खाद सबसे उपयुक्त है?',
    'फंगल संक्रमण को कैसे रोकें?',
  ],
};

function generateAssistantReply(query: string, lang: LanguageCode): string {
  const q = query.toLowerCase();

  if (
    q.includes('yellow') ||
    q.includes('rice') ||
    q.includes('மஞ்சள்') ||
    q.includes('நெல்') ||
    q.includes('పసుపు') ||
    q.includes('వరి') ||
    q.includes('पीली') ||
    q.includes('धान')
  ) {
    if (lang === 'ta') {
      return 'நெல் இலைகள் மஞ்சளாக மாறுவது நைட்ரஜன் குறைபாடு, துங்ரோ வைரஸ் அல்லது அதிக நீர் தேக்கத்தால் ஏற்படலாம். முதலில் 24 மணி நேரம் வயல் நீரை வடித்து, கீழ் இலைகளா அல்லது மேல் இலைகளா என பார்க்கவும்; நைட்ரஜன் குறைபாடு எனில் பிரித்து யூரியா/வேப்பம் புண்ணாக்கு இடவும்.';
    }
    if (lang === 'te') {
      return 'వరి ఆకులు పసుపు రంగులోకి మారడానికి నత్రజని లోపం, అధిక నీరు నిలవడం లేదా టుంగ్రో వైరస్ కారణం కావచ్చు. ముందుగా అదనపు నీటిని తీసివేసి, కింది ఆకులు పసుపు పడితే సమతుల్య N-P-K తో పాటు వేప పిండి కలిపిన నత్రజనిని దశలవారీగా ఇవ్వండి.';
    }
    if (lang === 'hi') {
      return 'धान की पत्तियों का पीला पड़ना नाइट्रोजन की कमी, जलभराव या टुंगरो/शीथ ब्लाइट के कारण हो सकता है। खेत से अतिरिक्त पानी निकालें और यदि निचली पत्तियाँ पीली हैं तो नीम-लेपित यूरिया की संतुलित खुराक दें।';
    }
    return 'Yellowing rice leaves commonly point to Nitrogen deficiency (starts on older lower leaves), root waterlogging, or early Sheath Blight / Tungro vector stress. Drain standing water for 24 hours, check lower-leaf V-yellowing, and apply split neem-coated Nitrogen + Zinc sulfate if soil pH is > 6.5 (Demo Advisory).';
  }

  if (
    q.includes('fertilizer') ||
    q.includes('nutrient') ||
    q.includes('உரம்') ||
    q.includes('ఎరువు') ||
    q.includes('खाद')
  ) {
    if (lang === 'ta') {
      return 'உங்கள் மண் அறிக்கையின்படி (pH 6.4, K 81%), பூக்கும் மற்றும் காய்க்கும் நிலையில் பொட்டாசியம் மற்றும் கால்சியம் சத்துள்ள உரங்கள் சிறந்தது. அதிக நைட்ரஜன் இலை நோய்களை அதிகரிக்கும்.';
    }
    if (lang === 'te') {
      return 'మీ నేల pH (6.4) ప్రకారం పూత మరియు కాయ దశలో పొటాషియం (K) మరియు కాల్షియం సమతుల్య ఎరువులు ఉత్తమం. వ్యాధి ఉన్నప్పుడు అధిక నత్రజని వాడకండి.';
    }
    if (lang === 'hi') {
      return 'आपकी मिट्टी (pH 6.4, पोटाश 81%) के अनुसार फूल और फल अवस्था में संतुलित N-P-K के साथ पोटेशियम और कैल्शियम उपयुक्त हैं। सक्रिय फफूंद रोग में अतिरिक्त नाइट्रोजन से बचें।';
    }
    return 'Based on your soil profile (pH 6.4, N 72%, P 65%, K 81%), use a balanced Potassium-rich blend during flowering/fruiting and avoid heavy soluble Nitrogen top-dressing while fungal lesions are active. Pair with organic compost to hold soil carbon near 2.8% (Demo Advisory).';
  }

  if (
    q.includes('fung') ||
    q.includes('blight') ||
    q.includes('neighbor') ||
    q.includes('neighbour') ||
    q.includes('பூஞ்சை') ||
    q.includes('ఫంగల్') ||
    q.includes('फंगल')
  ) {
    if (lang === 'ta') {
      return 'பூஞ்சை நோய்களைத் தடுக்க: 1) காலை 6–8 மணிக்குள் சொட்டு நீர் பாசனம் மட்டும் செய்யவும், 2) கீழ் இலைகளை 25 செ.மீ வரை கவாத்து செய்யவும், 3) பேசிலஸ் சப்டிலிஸ் (Bacillus subtilis) உயிரியல் பூஞ்சாணக்கொல்லியை மாலையில் தெளிக்கவும்.';
    }
    if (lang === 'te') {
      return 'ఫంగల్ ఇన్ఫెక్షన్లను నివారించడానికి: 1) ఉదయం 6–8 గంటల మధ్య డ్రిప్ సాగు మాత్రమే చేయండి, 2) నేలకు దగ్గరగా ఉన్న కింది ఆకులను తొలగించి గడ్డి మల్చ్ వేయండి, 3) సాయంత్రం బాసిల్లస్ సబ్టిలిస్ బయో-ఫంగిసైడ్ పిచికారీ చేయండి.';
    }
    if (lang === 'hi') {
      return 'फंगल संक्रमण रोकने के लिए: 1) सुबह 6–8 बजे केवल ड्रिप सिंचाई करें, 2) मिट्टी के पास की निचली संक्रमित पत्तियाँ हटाएँ और पुआल की मल्च डालें, 3) शाम के समय बैसिलस सबटिलिस जैव-फफूंदनाशी का छिड़काव करें।';
    }
    return 'To prevent fungal infections & protect nearby plots: 1) Switch to early-morning drip irrigation (06:00–08:00 AM) so leaves dry fast, 2) Mulch 5 cm straw to stop soil-splash spores, 3) Prune bottom 25 cm leaves, and 4) Apply Bacillus subtilis or OMRI copper spray before humid troughs (Demo Advisory).';
  }

  return 'Greenspire AI Assistant recommends uploading a leaf photo in the Multi-Crop Scanner for lesion + N-P-K scoring, keeping root moisture between 52–60%, and checking your 20 km Neighbour Alert Radar before irrigating (Demo Advisory).';
}

interface AIFarmingAssistantProps {
  embedded?: boolean;
  onClose?: () => void;
  farmer?: FarmerProfile;
  farms?: FarmRecord[];
  evaluations?: SystemEvaluationResult[] | null;
  onNavigate?: (route: PageRoute) => void;
}

export const AIFarmingAssistant: React.FC<AIFarmingAssistantProps> = ({
  embedded = true,
  onClose,
}) => {
  const { language, setLanguage, languages, t } = useLanguage();
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  const visibleMessages: ChatMessage[] =
    messages.length > 0
      ? messages
      : [
          {
            id: 'm-welcome',
            sender: 'ai',
            text: t.assistant.welcomeMessage,
            timestamp: 'AI Demo',
          },
        ];

  const sendQuestion = (textToSend: string) => {
    const clean = textToSend.trim();
    if (!clean) return;
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'farmer',
      text: clean,
      timestamp: 'Just now',
    };
    const replyText = generateAssistantReply(clean, language);
    const aiMsg: ChatMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'ai',
      text: replyText,
      timestamp: 'AI Demo',
    };
    setMessages((prev) => [...prev, userMsg, aiMsg]);
    setInput('');
  };

  const handleVoiceInput = () => {
    const win = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
      };
    };

    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) {
      setVoiceNote(
        'Browser voice recognition is unavailable in this environment — tap any quick question below or type directly.'
      );
      return;
    }

    setVoiceNote(null);
    setIsListening(true);
    const recognition = new SpeechRec();
    recognition.lang =
      language === 'ta'
        ? 'ta-IN'
        : language === 'te'
          ? 'te-IN'
          : language === 'hi'
            ? 'hi-IN'
            : 'en-US';
    recognition.interimResults = false;
    recognition.onresult = (event) => {
      const spoken = event.results[0]?.[0]?.transcript ?? '';
      if (spoken) {
        setInput(spoken);
        sendQuestion(spoken);
      }
    };
    recognition.onerror = () => {
      setIsListening(false);
      setVoiceNote('Microphone permission denied or unavailable — try typing your question.');
    };
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const speakText = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang =
      language === 'ta'
        ? 'ta-IN'
        : language === 'te'
          ? 'te-IN'
          : language === 'hi'
            ? 'hi-IN'
            : 'en-US';
    window.speechSynthesis.speak(utter);
  };

  const promptList = t.assistant.prompts ?? SAMPLE_PROMPTS[language] ?? SAMPLE_PROMPTS.en;

  return (
    <div className={embedded ? 'relative min-h-[calc(100vh-4.5rem)] overflow-hidden' : ''}>
      {embedded && (
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
          <img
            src="/images/assistant-bg.jpg"
            alt=""
            className="w-full h-full object-cover opacity-50"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(17, 25, 22, 0.35) 0%, rgba(17, 25, 22, 0.68) 55%, rgba(17, 25, 22, 0.88) 100%)',
            }}
          />
        </div>
      )}
    <div
      className={
        embedded
          ? 'relative z-10 p-4 sm:p-6 lg:p-8 max-w-5xl mx-auto space-y-6'
          : 'glass-card rounded-3xl p-4 sm:p-5 bg-[#07140C]/95 border-[#70C66B]/45 shadow-2xl w-full max-w-md space-y-3'
      }
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-[#70C66B] text-[#050E08] flex items-center justify-center shadow">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <h2 className="font-display text-base sm:text-lg font-bold text-white flex items-center gap-1.5">
              {t.assistant.title}
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#70C66B]/20 text-[#B7E4A8]">
                {t.assistant.badge}
              </span>
            </h2>
            <p className="text-[11px] text-[#9AB3A1]">
              {t.assistant.subtitle}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 glass-pill px-2.5 py-1 rounded-full">
            <Globe className="w-3.5 h-3.5 text-[#70C66B]" />
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as LanguageCode)}
              className="bg-transparent text-xs text-white font-semibold focus:outline-none cursor-pointer"
              aria-label="Assistant language"
            >
              {languages.map((l) => (
                <option key={l.code} value={l.code} className="bg-[#07140C]">
                  {l.nativeLabel}
                </option>
              ))}
            </select>
          </div>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Quick Prompt Chips */}
      <div className="flex flex-wrap gap-1.5">
        {promptList.map((prompt) => (
          <button
            key={prompt}
            type="button"
            onClick={() => sendQuestion(prompt)}
            className="text-left px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/10 hover:border-[#70C66B] text-[11px] text-[#B7E4A8] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3 h-3 text-[#70C66B] inline mr-1" />
            {prompt}
          </button>
        ))}
      </div>

      {/* Chat Transcript */}
      <div
        className={`space-y-3 overflow-y-auto pr-1 ${
          embedded ? 'max-h-[420px]' : 'max-h-[260px]'
        }`}
      >
        {visibleMessages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.sender === 'farmer' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`rounded-2xl px-4 py-3 max-w-[85%] text-xs sm:text-sm leading-relaxed ${
                m.sender === 'farmer'
                  ? 'bg-[#70C66B] text-[#050E08] font-semibold'
                  : 'bg-white/[0.06] border border-white/10 text-white'
              }`}
            >
              <p>{m.text}</p>
              <div className="mt-1.5 flex items-center justify-between gap-3 text-[10px] opacity-70">
                <span>{m.timestamp}</span>
                {m.sender === 'ai' && (
                  <button
                    type="button"
                    onClick={() => speakText(m.text)}
                    className="inline-flex items-center gap-1 hover:text-[#70C66B] cursor-pointer"
                    title={t.assistant.listenBtn}
                  >
                    <Volume2 className="w-3 h-3" /> {t.assistant.listenBtn}
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {voiceNote && <p className="text-[11px] text-amber-300">{voiceNote}</p>}

      {/* Input + Voice Mic */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          sendQuestion(input);
        }}
        className="flex items-center gap-2 pt-1"
      >
        <button
          type="button"
          onClick={handleVoiceInput}
          className={`p-3 rounded-full transition-all cursor-pointer shrink-0 ${
            isListening
              ? 'bg-rose-500 text-white animate-pulse'
              : 'glass-pill text-[#70C66B] hover:bg-white/10'
          }`}
          title="Speak your farming question"
        >
          {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
        </button>
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.assistant.placeholder}
          className="flex-1 px-4 py-2.5 rounded-full bg-white/[0.06] border border-white/15 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#70C66B]"
        />
        <button
          type="submit"
          className="p-3 rounded-full bg-[#70C66B] text-[#050E08] hover:bg-[#86d681] cursor-pointer shrink-0"
          aria-label="Send message"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>
    </div>
    </div>
  );
};
