# The Last Dark

An interactive night sky. Every light you build has a good reason. Together, they erase the stars.

- Live site: https://jerryhu0887.github.io/Expressive-Interfaces/
- Repository: https://github.com/JerryHu0887/Expressive-Interfaces

CCT 360 Web Development and Design II, Project 3: Expressive Interfaces.

## Concept

Light pollution has no villain. Nobody decides to remove the stars. People add a porch light, a safer street, a gas station that stays open all night. Each choice makes sense on its own, and together they hide the night sky.

The visitor plays the role of the city. They first meet the stars, then build the city that hides them, one reasonable light at a time. At the end they can switch the city off, but the glow of the next city stays on the horizon. Getting the dark back is something people have to choose together.

## How to experience it

1. Click **Look up**.
2. Point at the glowing stars. Five constellations light up one by one, each with a short story.
3. Click the shore to build. Each light shows its reason and its cost in stars.
4. Watch the sky change: the Bortle number rises, the Milky Way fades, birds circle the tallest tower. Try finding a constellation again.
5. After 20 lights, press and hold the switch to turn the city off.

Works with a mouse, a touch screen or a keyboard. Sound is recommended.

**Keyboard:** Enter starts. Space builds the next light. In the final stage, hold Space to switch the city off.

## Stages

| Stage | What happens |
|---|---|
| 1. Dark sky | A guided tour of five constellations |
| 2. Village | Houses and street lamps on the shore |
| 3. Suburbs | The Milky Way fades |
| 4. City | A skyline rises behind the hills; birds circle the tallest tower |
| 5. Inner city | Almost every star is gone; the switch appears |
| 6. Ending | The lights go out one by one; a summary of what the visitor did |

## Interaction and behaviour

- **Building moves the story forward.** There is no menu or next button.
- **One value drives the whole scene.** The amount of sky glow follows the number of lit buildings. It sets the sky colour, which stars are still visible, the Bortle reading, the size of the night and city sounds, and when shooting stars can appear.
- **Content revealed by pointing.** Constellations show their lines and stories when the pointer is near. Once the glow is too strong, only "Something used to be here." remains.
- **Press and hold.** The city can only be switched off by holding the switch.
- **Live feedback.** Stars visible, stars lost, lights built, the cost of each light, and a card with the name and light level of any building.
- **Animation.** Twinkling stars, rising buildings, windows switching on and off, traffic, searchlights, circling birds, ripples on the lake, and CSS transitions for text.
- **Responsive.** The canvas fills any window and stays sharp on high-resolution screens. If the window changes size, the city keeps its shape. Building widths scale with the screen, and the layout changes on narrow screens.
- **Any input.** Mouse, touch and keyboard can all complete the whole experience. CSS animations are turned off for people who ask their system for reduced motion.

## Files

```
index.html      page structure, text panels, audio elements
css.css         styles, fades, intro and ending animations, small-screen layout
script.js       all drawing and interaction (HTML Canvas and JavaScript)
audio/          night.mp3, city.mp3 and four short sound effects
```

## How the code works

### Structure of script.js

The file is split into 14 numbered sections, so each part can be found quickly.

| Lines | Section | What it holds |
|---|---|---|
| 8 | 1. Canvas and page elements | `getElementById` for the canvas, panels, buttons and audio |
| 38 | 2. Story data | `plan` (20 lights), `sizes`, `info`, `constellations`, messages |
| 192 | 3. Variables that change | `glow`, `stage`, `lights`, `holding`, the counters for the ending |
| 233 | 4. Setup and helpers | `resizeCanvas`, `createStars`, colour helpers |
| 341 | 5. Drawing the sky | sky gradient, Milky Way, stars, constellations, meteors |
| 597 | 6. Building the city | `addLight`, `countLit`, `countStarsAt` |
| 721 | 7. Drawing the city | one drawing function per building type |
| 966 | 8. Drawing the lake | reflections and ripples |
| 1027 | 9. Guides | ghost preview and the pointer during the tour |
| 1095 | 10. Building card | the hover card with name and light level |
| 1156 | 11. Birds | birds circling the tallest tower |
| 1209 | 12. Story logic | glow, sound, stages, hold switch, blackout, ending |
| 1406 | 13. Animation loop | `animate()` |
| 1448 | 14. Events | click, mouse, touch, keyboard, resize, restart |

### One loop, one number

`animate()` runs every frame with `requestAnimationFrame` (line 1444). It always works in the same order: update `glow`, update the sound, draw the sky, stars and constellations, the far city, the hills, the near city, the lake and birds, then the guides and the hold switch.

`glow` is a number from 0 (dark sky) to 1 (full city). Every other system reads it, so the sky, the stars, the Bortle meter and the sound always agree with each other.

```js
// updateGlow, line 1212
glow = glow + (countLit() / maxLights - glow) * 0.03;
```

The target is the share of lights that are on. Glow moves 3% of the way there each frame, so the sky fades over about two seconds instead of jumping.

### The star rule

```js
// drawStars, line 370
let v = s.mag - glow * 0.9;
if (v > 0.02) { /* draw the star */ }
```

Every star has its own brightness (`mag`). A star is drawn only while it is brighter than the glow. The faintest stars disappear first, which follows the Bortle scale (Bortle, 2001).

### The city is data

```js
// addLight, line 600
let item = plan[count];          // { type: "lamp", reason: "+ A safer street" }
let size = sizes[item.type];     // [width, height, extra width, extra height, layer, sound]
```

The order of the 20 lights and their reasons live in `plan`. Every building type has one row in `sizes`. Changing the story means editing these tables, and the drawing code stays the same. The layer value decides whether a building stands on the near shore (1) or on the far ridge (0), and each layer moves with its own parallax speed.

### The cost of each light

```js
// addLight, line 637
let cost = countStarsAt(lit / maxLights) - countStarsAt((lit + 1) / maxLights);
```

`countStarsAt` uses the same rule as `drawStars`. It counts the stars before and after the new light, so the number in "− 158 stars" is the real change in the sky on screen.

### Revealing constellations

```js
// drawConstellations, line 419
let d = Math.sqrt(dx * dx + dy * dy);
if (d < 70 && d < nearest) { nearest = d; found = c; }
```

The closest constellation within 70 px of the pointer opens. On phones, a star of Orion sat closer to the pointer than Cygnus did, and the tour got stuck at Cygnus. Now the nearest constellation wins, and during the tour only the glowing one can open. `revealConstellation` then draws lines only if at least 3 of its stars are still visible. Otherwise the caption says "Something used to be here."

### Stages

`updateStage` (line 1259) turns the number of lights into a stage: 2 lights for the village, 9 for the suburbs, 14 for the city and 20 for the inner city. A new stage shows a new message, flashes the Bortle meter, adds birds at the city stage and shows the switch at the end.

### Press and hold

```js
// updateHold, line 1350
let passed = Math.min(100, now - lastFrameTime);   // milliseconds since the last frame
holdProgress += passed / 1400;
```

The switch fills with real time from `Date.now()`, 1.4 seconds to full, and drains faster when released. My first version added a fixed amount every frame. On a slow laptop the frame rate dropped and the hold took much longer, so I changed it to time.

### Blackout and sound

```js
// startBlackout, line 1369
lights[index].on = false;   // inside a setInterval, every 150 ms, newest light first
```

```js
// updateSound, line 1216
nightVolume = 0.6 * (1 - glow);
cityVolume = 0.5 * glow;
```

Because glow comes from the lights that are on, switching them off brings back the sky, the stars and the crickets without any extra code. Each new light also plays a short sound, chosen by its size.

### An ending from behaviour

```js
// drawConstellations, line 437
if (!wasOnConstellation && lights.length > 0 && !blackout) {
    looksAfter++;
    if (!stillThere) { looksLost++; }
}
```

Each time the visitor looks for a constellation while building, it is counted, along with whether the stars were already gone. `showEnding` (line 1380) picks its last sentence from these two numbers, so the ending describes what this visitor actually did.

### Responsive and accessible

- The canvas size is multiplied by `devicePixelRatio` (line 242, capped at 2) so lines stay sharp on high-resolution screens.
- When the window is resized, building positions are scaled to the new width.
- Constellations move lower on screens narrower than 600 px (`skyY`).
- Touch events and the Space key can complete the whole experience.
- `prefers-reduced-motion` turns off CSS animations (css.css line 480).

## Built with

HTML, CSS and JavaScript only. No libraries. Drawing uses the HTML Canvas API with `requestAnimationFrame`. Sound uses the HTML `<audio>` element.

## Credits

- Sound: original sounds made for this project with code (night ambience, city music and four effects).
- Fonts: Cormorant Garamond and Inter, from Google Fonts, under the SIL Open Font License.
- All visuals are drawn with code. No images are used.

## References

Bortle, J. E. (2001, February). Introducing the Bortle dark-sky scale. *Sky & Telescope*.

EarthSky. (n.d.). *Cassiopeia the Queen: Charts, lore, science*. https://earthsky.org/constellations/cassiopeia-the-queen-charts-lore-science/

EarthSky. (n.d.). *Deneb among the farthest stars to be seen*. https://earthsky.org/brightest-stars/deneb-among-the-farthest-stars-to-be-seen

Falchi, F., Cinzano, P., Duriscoe, D., Kyba, C. C. M., Elvidge, C. D., Baugh, K., Portnov, B. A., Rybnikova, N. A., & Furgoni, R. (2016). The new world atlas of artificial night sky brightness. *Science Advances, 2*(6), e1600377. https://doi.org/10.1126/sciadv.1600377

Hesiod. (1914). *Works and days* (H. G. Evelyn-White, Trans.). Harvard University Press.

Meredith, P. (n.d.). Matariki: Te Tau Hou Māori. In *Te Ara: The Encyclopedia of New Zealand*. https://teara.govt.nz/en/matariki-maori-new-year

Van Doren, B. M., Horton, K. G., Dokter, A. M., Klinck, H., Elbin, S. B., & Farnsworth, A. (2017). High-intensity urban light installation dramatically alters nocturnal bird migration. *Proceedings of the National Academy of Sciences, 114*(42), 11175–11180. https://doi.org/10.1073/pnas.1708574114
