export const slopbender = {
  id: 14,
  title: 'Slopbender',
  image: '/products/slopbender/poster.png',
  link: 'https://www.kyleanthonyhay.com/slopbender',
  landscape: true,
  tagline: 'A pixel-art fighter for one or two players',
  description: 'Fly on jets of fire, surf a wave of stone or punch through a wall of stone. Fight the computer, share a keyboard or send a friend a room code.',
  overview: 'Slopbender is a fan-made fighting game for desktop browsers. Chase a rival into the air with Zuko, turn a block into three ice darts with Katara or lift the floor under an opponent with Toph. Ride the Air Scooter with Aang or send a wave of lava across the arena with Ghazan. Fire and water burst into steam on contact. A boulder breaks into glowing chips when a fireball hits it. Practice in Free Play, take on the Cinder Guard or play a best-of-three match against a friend or the computer.',
  purpose: 'I wanted each fighter to feel distinct on the same keyboard. Every attack in the move guide runs in a second copy of the game. You can study the timing, switch fighters mid-preview and pick up your match on the exact frame you left.',
  techStack: {
    frontend: ['C++', 'WebAssembly', 'Canvas 2D', 'Web Audio'],
    backend: ['WebRTC data channels', 'Next.js room endpoint'],
    infrastructure: ['Emscripten', 'Vercel'],
  },
};
