# The Last Dark

An interactive night sky. Every light you build has a good reason. Together, they erase the stars.

- Live site: ADD GITHUB PAGES LINK HERE
- Repository: ADD REPOSITORY LINK HERE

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
