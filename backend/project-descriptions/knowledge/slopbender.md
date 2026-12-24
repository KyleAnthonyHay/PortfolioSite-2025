---
project: Slopbender
slug: slopbender
---

## Overview and context
<!-- meta: {"category":"overview","technologies":["C++","WebAssembly","WebRTC"]} -->
Slopbender is Kyle-Anthony Hay's personal pixel-art fighting game. Play the browser version at https://www.kyleanthonyhay.com/slopbender or see gameplay and the control guide at https://www.kyleanthonyhay.com/projects/14. It is a fan project. No sales, audience or store release figures are available.

Zuko can launch Jet Rush in midair and fire Ember Lance with a full meter. Katara uses Shift for Water Slide and Q + I for Ice Skates. E casts Tidal Smash at full meter. K, L, E or Q + E casts Octopus for half a meter. Aang spins his staff to block and sends out a tornado with K, L, J for half his breath. Ghazan uses E for Lava Kick and Q + E for Caldera. Toph can kick a boulder, raise a wall with U and tap J twice to launch both halves. Her Rupture special slams a slab down and breaks the floor on both sides into spikes, rubble and rolling dust. In solo and online play, all five fighters use J for projectiles. Hold J on the ground and release for a charged attack. K kicks, L jabs, U activates a signature move, I performs a heavy attack and E uses the super. A blocked attack shows a guard made of the defender's own element. Fire scorches and cracks stone, and water darkens it. The player can practice in Free Play, fight waves of Cinder Guard troops or play best-of-three Versus matches against a computer or another player. Each round lasts up to 60 seconds.

## Controls and multiplayer
<!-- meta: {"category":"features","technologies":["WebRTC"]} -->
Players can navigate the web menus with a cursor and fight with a keyboard. Tab opens an animated move list. Press 1 for Zuko, 2 for Katara, 3 for Toph, 4 for Aang or 5 for Ghazan. Two people on one keyboard choose Versus, then change the opponent to P2. On separate computers, choose Online or press N at the title screen, then create a room and send its six-character code or link. Both players can preview fighters and click the arrows to change their own background before choosing Ready. After a match, click Rematch or Change Fighters to stay in the same room. A direct WebRTC connection carries the players' inputs. Networks that restrict peer connections can prevent a match.

## Technical implementation
<!-- meta: {"category":"architecture","technologies":["C++","WebAssembly","Emscripten","Web Audio","Next.js"]} -->
Slopbender now ships only for the web. Emscripten compiles the C++ simulation, 320 by 180 pixel renderer and stereo mixer to WebAssembly. A Next.js route temporarily stores encrypted connection offers and answers. Once connected, each browser runs the same 60-tick simulation using the two streams of keyboard inputs. The site includes a gameplay reel rendered from WebAssembly.
