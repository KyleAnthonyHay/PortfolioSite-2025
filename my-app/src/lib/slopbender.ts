export const slopbender = {
  id: 14,
  title: 'Slopbender',
  image: '/products/slopbender/poster.png',
  link: 'https://www.kyleanthonyhay.com/slopbender',
  landscape: true,
  tagline: 'A pixel-art fighter for one or two players',
  description: 'Catch a fireball in a wave or fly straight through the gap. Fight the computer, share a keyboard or invite a friend to play online.',
  overview: 'Slopbender is a fan-made fighting game for desktop browsers. Zuko closes the distance with jets of fire. Katara slides across the arena on ice and can turn a block into three quick ice darts. Try Free Play to learn their moves, then take a best-of-three match against a friend or the computer.',
  purpose: 'The challenge was to make two very different fighters feel responsive on the same keyboard. Every attack in the move guide runs in a second copy of the game. You can study the timing, switch fighters mid-preview and pick up your match on the exact frame you left.',
  techStack: {
    frontend: ['C++', 'WebAssembly', 'Canvas 2D', 'Web Audio'],
    backend: ['WebRTC data channels', 'Next.js invite endpoint'],
    infrastructure: ['Emscripten', 'Unreal Engine 5.9 for Windows', 'Vercel'],
  },
};
