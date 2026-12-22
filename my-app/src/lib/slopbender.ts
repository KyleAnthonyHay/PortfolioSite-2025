export const slopbender = {
  id: 14,
  title: 'Slopbender',
  image: '/products/slopbender/poster.png',
  link: 'https://www.kyleanthonyhay.com/slopbender',
  landscape: true,
  tagline: 'A pixel-art fighter for one or two players',
  description: 'Fly on jets of fire, slide across ice or punch through a wall of stone. Fight the computer, share a keyboard or invite a friend online.',
  overview: 'Slopbender is a fan-made fighting game for desktop browsers. Zuko can chase an opponent into the air. Katara turns a block into three quick ice darts. Toph raises a stone wall and can punch a piece of it across the arena. Take on the Cinder Guard under an eclipse, practice in Free Play or play a best-of-three match against a friend or the computer.',
  purpose: 'I wanted each fighter to feel distinct on the same keyboard. Every attack in the move guide runs in a second copy of the game. You can study the timing, switch fighters mid-preview and pick up your match on the exact frame you left.',
  techStack: {
    frontend: ['C++', 'WebAssembly', 'Canvas 2D', 'Web Audio'],
    backend: ['WebRTC data channels', 'Next.js invite endpoint'],
    infrastructure: ['Emscripten', 'Unreal Engine 5.9 for Windows', 'Vercel'],
  },
};
