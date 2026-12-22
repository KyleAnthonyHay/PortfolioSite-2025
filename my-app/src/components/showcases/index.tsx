'use client';

import {
  BookOpen,
  Brain,
  FolderTree,
  Gauge,
  Globe,
  Highlighter,
  LayoutDashboard,
  Library,
  MessageSquare,
  Mic,
  Play,
  Search,
  Sparkles,
  Sun,
} from 'lucide-react';
import ProductShowcase, { type ShowcaseItem } from '@/components/ProductShowcase';
import WalkthroughPlayer from '@/components/WalkthroughPlayer';

const ic = 'w-4 h-4';

interface Showcase {
  eyebrow?: string;
  heading: string;
  orientation?: 'portrait' | 'landscape';
  items: ShowcaseItem[];
}

const selahNote: Showcase = {
  heading: 'Everything a sermon leaves behind, in one app.',
  items: [
    {
      label: 'Film',
      icon: <Play className={ic} />,
      title: 'This is SelahNote.',
      description: 'The SelahNote film: what the app is for, and what it looks like in a service.',
      media: { kind: 'walkthrough', src: '/products/selahnote/walkthrough.mp4', poster: '/products/selahnote/walkthrough-poster.jpg' },
    },
    {
      label: 'Tour',
      icon: <Play className={ic} />,
      title: 'From spoken word to structured notes.',
      description:
        'A full pass through the app: open a sermon, follow the live transcript, and land on notes that are already organized and referenced.',
      media: {
        kind: 'phone',
        screen: {
          type: 'video',
          src: '/demos/selahnote/onboarding.mp4',
          webm: '/demos/selahnote/onboarding.webm',
          poster: '/demos/selahnote/onboarding-poster.jpg',
        },
      },
    },
    {
      label: 'Record',
      icon: <Mic className={ic} />,
      title: 'Transcription that keeps up with the room.',
      description:
        'Audio streams to AssemblyAI over a WebSocket while you record, so the transcript fills in live. A batch pass runs afterward for accuracy.',
      media: { kind: 'phone', screen: { type: 'image', src: '/demos/selahnote/transcript.png', alt: 'Live transcript while recording a sermon' } },
    },
    {
      label: 'AI notes',
      icon: <Sparkles className={ic} />,
      title: 'Summaries written for sermons, not meetings.',
      description:
        'GPT-4o runs against prompts tuned for preaching and lecture content, returning structured markdown with headings, takeaways, and quoted passages.',
      media: { kind: 'phone', screen: { type: 'image', src: '/demos/selahnote/summary.png', alt: 'AI-generated sermon summary' } },
    },
    {
      label: 'Ask',
      icon: <MessageSquare className={ic} />,
      title: 'Ask the sermon what you missed.',
      description:
        'A chat per sermon, answered by an agent that searches that message\'s transcript, its detected references and the Bible text, in the translation you pick. It works mid-recording too, and you can ask by voice.',
      media: { kind: 'phone', screen: { type: 'image', src: '/demos/selahnote/ask.png', alt: 'Asking SelahNote what a sermon was about' } },
    },
    {
      label: 'Scripture',
      icon: <BookOpen className={ic} />,
      title: 'Every reference caught and timestamped.',
      description:
        'Scripture mentions are detected as they are spoken, matched against the text, and linked back to the moment in the recording.',
      media: { kind: 'phone', screen: { type: 'image', src: '/demos/selahnote/references.png', alt: 'Detected scripture references with timestamps' } },
    },
    {
      label: 'Bible',
      icon: <Highlighter className={ic} />,
      title: 'A Bible that works offline, with your highlights.',
      description:
        'KJV and World English Bible text ship inside the app. Tap a verse to highlight it in a colour, save it, copy it or share it, and the reader remembers where you left off.',
      media: { kind: 'phone', screen: { type: 'image', src: '/demos/selahnote/bible.png', alt: 'Matthew 13 in the built-in Bible reader with highlighted verses' } },
    },
    {
      label: 'Organize',
      icon: <FolderTree className={ic} />,
      title: 'Folders that hold a season of notes.',
      description:
        'Drag notes between folders, search across every transcription, and keep it all local-first with SwiftData while Convex syncs across devices.',
      media: { kind: 'phone', screen: { type: 'image', src: '/demos/selahnote/home.png', alt: 'SelahNote home screen with folders' } },
    },
    {
      label: 'Library',
      icon: <Library className={ic} />,
      title: 'The whole archive, one search away.',
      description:
        'Notes group by month and stay searchable by transcript text, so a half-remembered line is enough to find the sermon it came from.',
      media: { kind: 'phone', screen: { type: 'image', src: '/demos/selahnote/library.png', alt: 'All notes grouped by month' } },
    },
  ],
};

const countryApp: Showcase = {
  heading: 'Every country in the world, one tap away.',
  items: [
    {
      label: 'Browse',
      icon: <Globe className={ic} />,
      title: 'A reference tool that loads without blocking.',
      description:
        'Built in UIKit with Swift Concurrency: the REST Countries API is fetched with async/await while a custom UIImageView extension streams each flag in, so the table stays responsive as 250 countries populate.',
      media: { kind: 'phone-image', src: '/demos/country-viewer/device.png', alt: 'Country list with flags and official names' },
    },
  ],
};

const onTract: Showcase = {
  heading: 'Contract intelligence for teams buried in paperwork.',
  orientation: 'landscape',
  items: [
    {
      label: 'Walkthrough',
      icon: <Play className={ic} />,
      title: 'A narrated tour of OnTract.',
      description:
        'Under a minute in the real app: the dashboard, the terms OnTract reads for you, an answer that quotes its clause, and the client portal.',
      media: { kind: 'walkthrough', src: '/products/ontract/tour.mp4', poster: '/products/ontract/tour-poster.jpg' },
    },
  ],
};

const sentio: Showcase = {
  heading: 'Thousands of reviews, reduced to what actually matters.',
  orientation: 'landscape',
  items: [
    {
      label: 'Walkthrough',
      icon: <Play className={ic} />,
      title: 'A narrated tour of Sentio+.',
      description:
        'Under a minute in the real app: the analytics, a question answered with the numbers and the reviews behind them, and the live customer map.',
      media: { kind: 'walkthrough', src: '/products/sentio/tour.mp4', poster: '/products/sentio/tour-poster.jpg' },
    },
  ],
};

const chatgptClone: Showcase = {
  heading: 'A policy expert that never has to guess.',
  orientation: 'landscape',
  items: [
    {
      label: 'Chat',
      icon: <MessageSquare className={ic} />,
      title: 'Answers grounded in the actual handbook.',
      description:
        'Every reply is retrieved from institutional policy documents in ChromaDB before generation, and LangGraph keeps conversation state in PostgreSQL so follow-up questions carry context. Where a general model would improvise, this one cites.',
      media: { kind: 'browser', src: '/demos/chatgpt-clone/chat.jpg', alt: 'Institutional policy chat interface', url: 'chat-gpt-clone-delta-ten.vercel.app', ratio: 1800 / 1012 },
    },
  ],
};

const yarnScript: Showcase = {
  heading: 'A teleprompter that listens while you speak.',
  orientation: 'landscape',
  items: [
    {
      label: 'Demo',
      icon: <Play className={ic} />,
      title: 'From pasted script to live delivery.',
      description:
        'Paste a script, allow microphone access, and start reading. AssemblyAI transcribes your voice over a WebSocket while YarnScript highlights each spoken word — and when you ad-lib, skip, or rephrase, semantic search over OpenAI embeddings recovers your position and keeps the active line centered.',
      media: {
        kind: 'browser-video',
        src: '/demos/yarnscript/demo.mp4',
        webm: '/demos/yarnscript/demo.webm',
        poster: '/demos/yarnscript/demo-poster.jpg',
        url: 'yarn-script.vercel.app',
        ratio: 16 / 9,
      },
    },
  ],
};

const soundSnag: Showcase = {
  heading: 'Save the sound, convert the file, never leave your Mac.',
  orientation: 'landscape',
  items: [
    {
      label: 'Demo',
      icon: <Play className={ic} />,
      title: 'Paste a link, keep the audio.',
      description:
        'Paste a YouTube, Instagram, or TikTok link and SoundSnag previews it, then saves the audio in its original format through a bundled, pinned yt-dlp. Drop images, PDFs, audio, or video on Convert Files and ImageIO and ffmpeg handle the rest locally, all inside the App Sandbox with no accounts and no server.',
      media: {
        kind: 'recording',
        src: '/demos/soundsnag/demo.mp4',
        poster: '/demos/soundsnag/demo-poster.jpg',
        ratio: 1280 / 820,
      },
    },
  ],
};

const selahNoteDashboard: Showcase = {
  heading: 'A creator program, run from one live dashboard.',
  orientation: 'landscape',
  items: [
    {
      label: 'Demo',
      icon: <Play className={ic} />,
      title: 'Referrals, rewards, and payouts as they happen.',
      description:
        'Every page is a Convex subscription, so a RevenueCat webhook landing on the backend shows up without a refresh. Staff follow each creator\'s trials and conversions, log their UGC posts, and record a month\'s payout as a single serializable transaction that cannot pay the same reward twice.',
      media: {
        kind: 'recording',
        src: '/demos/selahnote-ugc/demo.mp4',
        webm: '/demos/selahnote-ugc/demo.webm',
        poster: '/demos/selahnote-ugc/demo-poster.jpg',
        ratio: 1440 / 870,
      },
    },
  ],
};

const prodBot: Showcase = {
  heading: 'Answers for the production booth before the service starts.',
  orientation: 'landscape',
  items: [
    {
      label: 'Walkthrough',
      icon: <Play className={ic} />,
      title: 'A narrated tour of ProdBot.',
      description:
        'Under a minute in the real app: a volunteer asks for help, ProdBot starts from the point in the signal chain closest to the problem, and the fix becomes next week’s docs.',
      media: { kind: 'walkthrough', src: '/products/prodbot/tour.mp4', poster: '/products/prodbot/tour-poster.jpg' },
    },
  ],
};

const playback: Showcase = {
  heading: 'Voice support with every step in view.',
  orientation: 'landscape',
  items: [
    {
      label: 'Start here',
      icon: <Mic className={ic} />,
      title: 'Call from the browser or your phone.',
      description: 'A focused entry point for song-loading and audio-output support. Built as a Regal take-home demo, with AI disclosure and simulation boundaries visible before the call.',
      media: { kind: 'browser', src: '/products/playback/landing.jpg', alt: 'Playback Support Agent landing page with browser-call entry and Playback artwork', url: 'playback.kyleanthonyhay.com', ratio: 16 / 10 },
    },
    {
      label: 'Call screen',
      icon: <MessageSquare className={ic} />,
      title: 'Hear the answer. See the work behind it.',
      description: 'The phone-style call screen sits beside the agent activity panel. During a call, the conversation and tool results appear here, with live API reads, documentation, and simulated account actions labeled separately.',
      media: { kind: 'browser', src: '/products/playback/call.jpg', alt: 'Playback browser call screen beside the empty agent activity panel before a call', url: 'playback.kyleanthonyhay.com/call', ratio: 16 / 10 },
    },
  ],
};

const sovereignRealms: Showcase = {
  eyebrow: 'Gameplay reel \u00b7 45 seconds',
  heading: 'The Oath of Iron',
  orientation: 'landscape',
  items: [
    {
      label: 'Showreel',
      icon: <Play className={ic} />,
      title: 'Sovereign Realms in 45 seconds.',
      description: 'Build a kingdom, sail into battle and lead the charge in first person. Turn on sound for The Oath of Iron.',
      media: { kind: 'walkthrough', src: '/products/sovereign-realms/showreel.mp4', poster: '/products/sovereign-realms/poster.jpg' },
    },
  ],
};

const showcases: Record<number, Showcase> = {
  1: selahNote,
  4: countryApp,
  5: onTract,
  6: sentio,
  7: chatgptClone,
  8: yarnScript,
  9: soundSnag,
  10: selahNoteDashboard,
  11: prodBot,
  12: playback,
  13: sovereignRealms,
  14: {
    eyebrow: 'Gameplay \u00b7 20 seconds',
    heading: 'Fire against water',
    orientation: 'landscape',
    items: [{
      label: 'Gameplay',
      icon: <Play className={ic} />,
      title: 'A fireball meets a wall of water.',
      description: 'Watch Katara catch the first shot, then see both fighters unleash their specials in Free Play. Turn on sound to hear the score.',
      media: { kind: 'walkthrough', src: '/products/slopbender/gameplay.mp4', poster: '/products/slopbender/poster.png' },
    }],
  },
};

export default function ProjectShowcase({ projectId }: { projectId: number }) {
  const showcase = showcases[projectId];
  if (!showcase) return null;

  // The walkthrough video leads; the screenshots follow for anyone who wants a closer look.
  const walkthrough = showcase.items.find((item) => item.media.kind === 'walkthrough');
  if (walkthrough && walkthrough.media.kind === 'walkthrough') {
    const rest = showcase.items.filter((item) => item !== walkthrough);
    return (
      <>
        <div className="relative overflow-hidden rounded-[2rem] md:rounded-[2.5rem] bg-zinc-100/70 border border-slate-200/50">
          <div className="px-6 py-12 md:px-14 md:py-16">
            <p className="text-[11px] uppercase tracking-widest text-zinc-400 font-medium mb-4">{showcase.eyebrow ?? 'Walkthrough'}</p>
            <h2 className="max-w-[46rem] text-3xl md:text-[2.75rem] font-semibold tracking-tighter leading-[1.05] text-zinc-900 text-balance">
              {showcase.heading}
            </h2>
            <WalkthroughPlayer src={walkthrough.media.src} poster={walkthrough.media.poster} silent={walkthrough.media.silent} className="mt-12" />
          </div>
        </div>
        {rest.length > 0 && (
          <div className="mt-6">
            <ProductShowcase
              eyebrow="Inside the app"
              heading="A closer look at the screens."
              items={rest}
              orientation={showcase.orientation}
              compact
            />
          </div>
        )}
      </>
    );
  }

  return (
    <ProductShowcase
      heading={showcase.heading}
      items={showcase.items}
      orientation={showcase.orientation}
    />
  );
}
