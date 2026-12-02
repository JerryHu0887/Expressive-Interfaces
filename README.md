# The Last Dark

An interactive night sky about light pollution. Every light you build has a reason, and every light hides stars.

- Live site: https://jerryhu0887.github.io/Expressive-Interfaces/
- Repository: https://github.com/JerryHu0887/Expressive-Interfaces

CCT 360 Web Development and Design II, Project 3: Expressive Interfaces.

## Concept

Nobody decides to remove the stars. People add a porch light, a safer street, a gas station that stays open all night, and together these choices hide the sky. The reasons start as needs and slowly turn into wants, such as billboards and the tallest tower in the city. The visitor builds that city one light at a time and can stop at any point, but the next city on the horizon keeps growing either way.

## How to experience it

1. Click **Look up**.
2. Point at the glowing stars to open five constellations and their stories.
3. Click the shore to build. Each light shows its reason and its cost in stars. Hover a building later to see it again.
4. Stop building at any time with the button in the top right, or build all 20 lights and press and hold the switch to turn the city off. Each choice has its own ending.

Works with a mouse, a touch screen or a keyboard (Space builds, and holding Space works as the switch). Sound is recommended.

## Files

```
index.html      page structure, text panels, audio elements
css.css         styles, fades, intro and ending animations, small-screen layout
script.js       all drawing and interaction (Canvas API and JavaScript)
audio/          night.mp3, city.mp3 and four short sound effects
```

## How the code works

`script.js` is split into 14 numbered sections:

| Line | Section |
|---|---|
| 8 | 1. Canvas and page elements |
| 42 | 2. Story data (`plan`, `sizes`, `constellations`, messages) |
| 197 | 3. Variables that change (`glow`, `nextGlow`, `stage`, `lights`) |
| 240 | 4. Setup and helpers |
| 348 | 5. Drawing the sky |
| 602 | 6. Building the city |
| 727 | 7. Drawing the city |
| 972 | 8. Drawing the lake |
| 1031 | 9. Guides (ghost preview, tour pointer) |
| 1099 | 10. Building card |
| 1161 | 11. Birds |
| 1214 | 12. Story logic |
| 1454 | 13. Animation loop |
| 1496 | 14. Events (mouse, touch, keyboard, resize) |

One loop, `animate()` (line 1455), runs every frame with `requestAnimationFrame`. Almost everything reads one number, `glow`, from 0 (dark sky) to 1 (full city). The main functions:

- `updateGlow()` (1216): moves glow 3% closer to the share of lights that are on, so the sky fades smoothly. It also grows `nextGlow`, the next city on the right, which never switches off.
- `drawStars()` (369): a star is drawn only while its brightness is stronger than the glow, so the faintest stars disappear first.
- `addLight()` (605): reads the next light from the `plan` array and its size from the `sizes` table.
- `countStarsAt()` (671): counts stars before and after a new light with the same rule, so the star cost shown is real.
- `drawConstellations()` (391): opens the nearest constellation within 70 px of the pointer.
- `updateStage()` (1270): changes the stage at 2, 9, 14 and 20 lights, and shows the stop button until the last light.
- `updateHold()` (1362): fills the switch with real time from `Date.now()`, so the hold takes 1.4 seconds on any computer.
- `startBlackout()` (1378) and `updateSound()` (1227): switch lights off one by one; as glow falls, the stars and night sounds return.
- `stopBuilding()` (1397): ends the building early. The lights stay on and the next city grows to full size.
- `showEnding()` (1411): writes one of two endings, for stopping early or switching off, and adds a line based on what the visitor did while building.

## Credits

- Sound: original sounds made for this project with code.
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
