// ============================================================
// THE LAST DARK
// An interactive night sky above a lake. Every light the visitor
// builds has a reason, and together the lights erase the stars.
// ============================================================


// ---------- 1. CANVAS AND PAGE ELEMENTS ----------
let canvas = document.getElementById("sky");
let ctx = canvas.getContext("2d");

let intro = document.getElementById("intro");
let startBtn = document.getElementById("startBtn");
let hud = document.getElementById("hud");
let bortleNumber = document.getElementById("bortleNumber");
let bortleName = document.getElementById("bortleName");
let starCount = document.getElementById("starCount");
let lostCount = document.getElementById("lostCount");
let lightCount = document.getElementById("lightCount");
let soundBtn = document.getElementById("soundBtn");
let message = document.getElementById("message");
let storyText = document.getElementById("storyText");
let actionText = document.getElementById("actionText");
let caption = document.getElementById("caption");
let switchBtn = document.getElementById("switchBtn");
let switchFill = document.getElementById("switchFill");
let stopBtn = document.getElementById("stopBtn");
let ending = document.getElementById("ending");
let recap = document.getElementById("recap");
let endTitle = document.getElementById("endTitle");
let endSub = document.getElementById("endSub");
let nextCityText = document.getElementById("nextCityText");
let againBtn = document.getElementById("againBtn");
let nightSound = document.getElementById("nightSound");
let citySound = document.getElementById("citySound");
let smallSound = document.getElementById("smallSound");
let mediumSound = document.getElementById("mediumSound");
let largeSound = document.getElementById("largeSound");
let offSound = document.getElementById("offSound");


// ---------- 2. STORY DATA ----------
// The nine levels of the Bortle dark-sky scale (1 = darkest, 9 = brightest).
let bortleNames = [
    "Excellent dark-sky site",
    "Typical truly dark site",
    "Rural sky",
    "Rural/suburban transition",
    "Suburban sky",
    "Bright suburban sky",
    "Suburban/urban transition",
    "City sky",
    "Inner-city sky"
];

// Every message has two parts: a line of story, and a clear instruction.
// The first message asks the visitor to look at the sky before building anything.
let lookMessage = [
    "For most of human history, this was the sky above everyone.",
    "Point at the glowing stars · 1 of 5"
];

// One message for each stage of the story.
let stageMessages = [
    ["Every light you build has a reason.",
     "Click the shore to build · or press Space · up to 20 lights"],
    ["A village. The faintest stars are already gone.",
     "Keep building along the shore"],
    ["Suburbs. The Milky Way has faded away.",
     "Keep building, or look for the Pleiades"],
    ["A city. Birds circle the tallest tower and cannot find their way out.",
     "Keep building, or look for Orion"],
    ["Inner city. Almost every star is gone.",
     "Press and hold the switch below · or hold Space"]
];

// The city is built in this order. Each light has a type and a reason. The early reasons
// are needs (a porch light, a hospital); the later ones turn into wants (billboards, a searchlight).
let plan = [
    { type: "house", reason: "+ A porch light" },
    { type: "lamp", reason: "+ A safer street" },
    { type: "house", reason: "+ Another family moves in" },
    { type: "gas", reason: "+ Open 24 hours" },
    { type: "shop", reason: "+ A corner store" },
    { type: "lamp", reason: "+ A lit bus stop" },
    { type: "apartment", reason: "+ More homes" },
    { type: "billboard", reason: "+ A new billboard" },
    { type: "highway", reason: "+ A faster commute" },
    { type: "apartment", reason: "+ Student housing" },
    { type: "tower", reason: "+ An office tower" },
    { type: "hospital", reason: "+ A hospital" },
    { type: "stadium", reason: "+ Stadium lights" },
    { type: "mall", reason: "+ A shopping mall" },
    { type: "tower", reason: "+ A bank headquarters" },
    { type: "billboard", reason: "+ A digital billboard" },
    { type: "searchlight", reason: "+ A rooftop searchlight" },
    { type: "apartment", reason: "+ Condos with a view" },
    { type: "tower", reason: "+ A landmark skyscraper" },
    { type: "tower", reason: "+ The tallest tower in the city" }
];

// Each type: [width, height, extra random width, extra random height, layer, sound].
// Width is in pixels. Height is a share of the screen height.
// Layer 1 is the village on the shore, close to you. Layer 0 is the city skyline, far behind.
let sizes = {
    house: [40, 0.045, 0, 0, 1, "small"],
    lamp: [6, 0.1, 0, 0, 1, "small"],
    gas: [90, 0.05, 0, 0, 1, "medium"],
    shop: [75, 0.065, 0, 0, 1, "medium"],
    billboard: [80, 0.1, 0, 0, 1, "medium"],
    highway: [0, 0, 0, 0, 1, "medium"],
    apartment: [55, 0.13, 15, 0.05, 0, "medium"],
    tower: [60, 0.24, 20, 0.04, 0, "large"],
    searchlight: [60, 0.24, 20, 0.04, 0, "large"],
    hospital: [85, 0.13, 0, 0, 0, "large"],
    stadium: [170, 0.07, 0, 0, 0, "large"],
    mall: [170, 0.07, 0, 0, 0, "large"]
};

// The name of each type and how much light it gives, from 1 (dim) to 5 (very bright).
// These are simple levels for comparison, not measured values.
let info = {
    house: ["House", 1],
    lamp: ["Street lamp", 2],
    gas: ["Gas station", 3],
    shop: ["Shop", 2],
    billboard: ["Billboard", 3],
    apartment: ["Apartment block", 3],
    tower: ["Tower", 4],
    searchlight: ["Tower with searchlight", 5],
    hospital: ["Hospital", 4],
    stadium: ["Stadium", 5],
    mall: ["Shopping mall", 4]
};

// Colours that billboards and shop signs switch between, like changing ads.
let signColors = ["255, 80, 160", "80, 200, 255", "120, 240, 140", "255, 210, 80"];

// Five constellations, in the order the visitor is shown them. Each point is [x, y, brightness].
// x and y are fractions of the sky, so they work on any screen size.
// "lines" lists which points connect to each other.
let constellations = [
    {
        name: "The Big Dipper",
        text: "It points to the North Star. For centuries, travellers used it to find north.",
        points: [
            [0.24, 0.25, 0.80], [0.29, 0.20, 0.84], [0.335, 0.185, 0.86], [0.375, 0.20, 0.76],
            [0.385, 0.265, 0.82], [0.445, 0.275, 0.83], [0.44, 0.185, 0.88]
        ],
        lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 3]]
    },
    {
        name: "The Pleiades",
        text: "Many cultures marked their year by this small cluster. " +
            "Its rising still begins Matariki, the Māori New Year.",
        points: [
            [0.53, 0.12, 0.62], [0.544, 0.112, 0.66], [0.557, 0.122, 0.6],
            [0.551, 0.136, 0.64], [0.536, 0.14, 0.58], [0.522, 0.132, 0.56]
        ],
        lines: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]]
    },
    {
        name: "Cygnus, the Swan",
        text: "The Swan flies along the Milky Way. Its brightest star, Deneb, " +
            "is one of the most distant stars you can see without a telescope.",
        points: [
            [0.86, 0.17, 0.9], [0.83, 0.235, 0.8], [0.795, 0.31, 0.7],
            [0.79, 0.2, 0.72], [0.875, 0.27, 0.74]
        ],
        lines: [[0, 1], [1, 2], [3, 1], [1, 4]]
    },
    {
        name: "Orion",
        text: "In ancient Greece, Orion rising before dawn told farmers it was time to thresh their grain.",
        points: [
            [0.63, 0.36, 0.97], [0.725, 0.38, 0.9], [0.662, 0.50, 0.88], [0.68, 0.488, 0.9],
            [0.698, 0.476, 0.86], [0.648, 0.62, 0.87], [0.735, 0.612, 0.98], [0.677, 0.30, 0.72]
        ],
        lines: [[0, 1], [0, 2], [1, 4], [2, 3], [3, 4], [2, 5], [4, 6], [0, 7], [1, 7]]
    },
    {
        name: "Cassiopeia",
        text: "Its W shape circles the North Star. " +
            "Across Canada and the northern United States, it never sets.",
        points: [
            [0.06, 0.52, 0.8], [0.09, 0.575, 0.82], [0.12, 0.535, 0.85],
            [0.15, 0.58, 0.78], [0.18, 0.53, 0.8]
        ],
        lines: [[0, 1], [1, 2], [2, 3], [3, 4]]
    }
];

// Real stars have slightly different colours: blue-white, white and warm.
let starTints = ["200, 215, 255", "240, 242, 255", "255, 228, 196"];


// ---------- 3. VARIABLES THAT CHANGE ----------
let W = 0;              // canvas width
let H = 0;              // canvas height
let horizon = 0;        // y position of the shoreline
let mouseX = 0;
let mouseY = 0;

let started = false;
let looking = false;    // true while the visitor is shown the constellations, one by one
let tourIndex = 0;      // which constellation is glowing during the tour
let tourWaiting = false;    // true while the visitor reads a caption before the next one
let canBuild = false;   // building starts after looking
let soundOn = true;
let stars = [];
let haze = [];          // soft glow of the Milky Way
let lights = [];        // everything the visitor has built
let birds = [];
let cars = [];
let meteors = [];
let highway = null;     // the highway, once it has been built
let maxLights = plan.length;

let glow = 0;           // sky glow: 0 = perfectly dark, 1 = fully lit city
let nextGlow = 0;       // glow of the next city on the right, which grows on its own
let stopped = false;    // true if the visitor chose to stop building early
let stage = 0;
let holding = false;
let holdProgress = 0;
let lastFrameTime = Date.now();  // time of the previous frame, for the hold timer
let blackout = false;
let ended = false;
let mostStars = 0;      // the most stars visible at once (used for "stars lost")
let onConstellation = false;    // true while the mouse is over a constellation
let looksAfter = 0;     // how many times the visitor looked for stars after the city began
let looksLost = 0;      // how many of those times the stars were already gone
let skyHintShown = false;   // the "click lower" hint is only shown once
let usingTouch = false; // true on phones and tablets (no hover)
let hovered = -1;       // the building under the mouse
let hoverTime = 0;      // how many frames the mouse has stayed on that building
let fewestStars = 0;    // the fewest stars visible at once (for the ending)
let frame = 0;


// ---------- 4. SETUP AND HELPERS ----------
// Make the canvas fill the window. The shoreline sits at 72% of the height.
function resizeCanvas() {
    let oldW = W;
    W = window.innerWidth;
    H = window.innerHeight;

    // On high-resolution screens, draw with more pixels so everything stays sharp.
    // The ratio is capped at 2 to keep the animation smooth.
    let ratio = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = W * ratio;
    canvas.height = H * ratio;
    canvas.style.width = W + "px";
    canvas.style.height = H + "px";
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    horizon = H * 0.72;

    // If the window changes size, move every building and car to the same
    // place along the new width, so the city keeps its shape.
    if (oldW > 0) {
        for (let i = 0; i < lights.length; i++) {
            let b = lights[i];
            b.x = (b.x + b.w / 2) * W / oldW - b.w / 2;
        }
        for (let i = 0; i < cars.length; i++) {
            cars[i].x = cars[i].x * W / oldW;
        }
    }
}

// Create random stars. Brightness decides which stars survive the glow.
function createStars() {
    stars = [];
    haze = [];

    // Ordinary stars across the whole sky. Most are faint, a few are bright.
    for (let i = 0; i < 650; i++) {
        let brightness = 0.15 + Math.pow(Math.random(), 2.5) * 0.85;
        addStar(Math.random(), Math.random(), brightness, 0.4 + brightness * 1.4,
                starTints[Math.floor(Math.random() * 3)], 0.2 + Math.random() * 0.8);
    }

    // The Milky Way: many faint stars along a diagonal band.
    for (let i = 0; i < 900; i++) {
        let t = Math.random();
        let spread = (Math.random() - 0.5) * 0.16 * (Math.random() + 0.3);
        addStar(0.02 + t * 0.96 + spread, 0.98 - t * 0.9 + spread, Math.pow(Math.random(), 3) * 0.6,
                0.3 + Math.random() * 0.6, starTints[1], 0.3);
    }

    // Soft glowing clouds that make the Milky Way look like a band.
    for (let i = 0; i < 26; i++) {
        let t = i / 25;
        haze.push({
            x: 0.02 + t * 0.96 + (Math.random() - 0.5) * 0.05,
            y: 0.98 - t * 0.9 + (Math.random() - 0.5) * 0.05,
            size: 0.06 + Math.random() * 0.07
        });
    }
}

// Add one star. x and y are fractions of the sky. depth controls the parallax.
function addStar(x, y, brightness, size, tint, depth) {
    stars.push({
        x: x,
        y: y,
        mag: brightness,
        size: size,
        tint: tint,
        phase: Math.random() * 6.28,
        speed: 0.02 + Math.random() * 0.04,
        depth: depth
    });
}

// Turn a constellation's y (a fraction of the sky) into pixels.
// On narrow screens the constellations sit lower, below the readout in the corner.
function skyY(y) {
    if (W < 600) {
        return (y + 0.17) * horizon;
    }
    return y * horizon;
}

// Mix two colours. t = 0 gives colour a, t = 1 gives colour b.
function mixColor(a, b, t) {
    let r = Math.round(a[0] + (b[0] - a[0]) * t);
    let g = Math.round(a[1] + (b[1] - a[1]) * t);
    let bl = Math.round(a[2] + (b[2] - a[2]) * t);
    return "rgb(" + r + "," + g + "," + bl + ")";
}

// A repeatable "random" number from 0 to 9, used for window patterns.
function pattern(a, b) {
    return (Math.floor(a) * 7 + Math.floor(b) * 13) % 10;
}

// A soft round glow: bright in the middle, fading to nothing at the edge.
// color is written as "red, green, blue", for example "255, 170, 80".
function drawGlow(x, y, radius, color, alpha) {
    let g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, "rgba(" + color + ", " + alpha + ")");
    g.addColorStop(1, "rgba(" + color + ", 0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
}


// ---------- 5. DRAWING THE SKY ----------
// The sky changes from deep blue to dirty orange as the glow grows.
function drawSky() {
    let gradient = ctx.createLinearGradient(0, 0, 0, horizon);
    gradient.addColorStop(0, mixColor([2, 4, 12], [32, 25, 38], glow));
    gradient.addColorStop(1, mixColor([12, 20, 44], [196, 112, 54], glow));
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, W, horizon);
}

// The Milky Way haze disappears first, at only a little glow.
function drawMilkyWay() {
    let alpha = 0.07 * (1 - glow * 2.2);
    if (alpha > 0) {
        for (let i = 0; i < haze.length; i++) {
            drawGlow(haze[i].x * W, haze[i].y * horizon, haze[i].size * W, "190, 200, 255", alpha);
        }
    }
}

// Draw every star that is still brighter than the glow. Returns how many are visible.
function drawStars() {
    let visible = 0;
    // Stars move slightly with the mouse. Closer stars (bigger depth) move more.
    let shiftX = (mouseX - W / 2) * 0.02;
    let shiftY = (mouseY - H / 2) * 0.012;

    for (let i = 0; i < stars.length; i++) {
        let s = stars[i];
        let v = s.mag - glow * 0.9;
        if (v > 0.02) {
            let twinkle = 0.75 + 0.25 * Math.sin(frame * s.speed + s.phase);
            ctx.fillStyle = "rgba(" + s.tint + ", " + (Math.min(1, v * 1.8) * twinkle) + ")";
            ctx.beginPath();
            ctx.arc(s.x * W + shiftX * s.depth, s.y * horizon + shiftY * s.depth, s.size, 0, Math.PI * 2);
            ctx.fill();
            visible++;
        }
    }
    return visible;
}

// Draw the constellation stars, and reveal lines when the mouse is close.
function drawConstellations() {
    let shiftX = (mouseX - W / 2) * 0.007;
    let shiftY = (mouseY - H / 2) * 0.0042;
    let found = -1;
    let nearest = 70;
    let visible = 0;

    for (let c = 0; c < constellations.length; c++) {
        let points = constellations[c].points;
        for (let p = 0; p < points.length; p++) {
            let x = points[p][0] * W + shiftX;
            let y = skyY(points[p][1]) + shiftY;
            let v = points[p][2] - glow * 0.9;

            if (v > 0.02) {
                // Soft halo, then the bright star. During the tour, only the
                // constellation the visitor should look at next has a pulsing halo.
                let halo = 5;
                if (looking && c === tourIndex) {
                    halo = 7 + Math.sin(frame * 0.08) * 4;
                }
                ctx.fillStyle = "rgba(200, 215, 255, " + (v * 0.25) + ")";
                ctx.beginPath();
                ctx.arc(x, y, halo, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = "rgba(245, 248, 255, " + Math.min(1, v * 1.5) + ")";
                ctx.beginPath();
                ctx.arc(x, y, 1.4 + v * 1.4, 0, Math.PI * 2);
                ctx.fill();
                visible++;
            }

            // Is the mouse near this point? Keep the closest constellation.
            let dx = mouseX - x;
            let dy = mouseY - y;
            let d = Math.sqrt(dx * dx + dy * dy);
            if (d < 70 && d < nearest) {
                nearest = d;
                found = c;
            }
        }
    }

    // During the tour, only the glowing constellation can be opened.
    if (looking && found !== tourIndex) {
        found = -1;
    }
    let wasOnConstellation = onConstellation;
    onConstellation = found >= 0 && started && !ended;
    if (onConstellation) {
        let stillThere = revealConstellation(found, shiftX, shiftY);
        // Count each new look after the city began, for the ending.
        if (!wasOnConstellation && lights.length > 0 && !blackout) {
            looksAfter++;
            if (!stillThere) {
                looksLost++;
            }
        }
    }
    return visible;
}

// Move the tour on to the next constellation. After the last one, building begins.
function nextConstellation() {
    tourWaiting = false;
    tourIndex++;
    if (tourIndex >= constellations.length) {
        endLooking();
    } else {
        actionText.innerHTML = "Point at the glowing stars · " + (tourIndex + 1) +
            " of " + constellations.length;
    }
}

// Connect the visible stars of one constellation and show its story.
// If the glow has erased most of its stars, the lines cannot be drawn.
// Returns true if the constellation can still be seen.
function revealConstellation(c, shiftX, shiftY) {
    let con = constellations[c];
    let points = con.points;
    let visibleCount = 0;
    for (let p = 0; p < points.length; p++) {
        if (points[p][2] - glow * 0.9 > 0.12) {
            visibleCount++;
        }
    }

    if (visibleCount >= 3) {
        ctx.strokeStyle = "rgba(170, 190, 255, 0.55)";
        ctx.lineWidth = 1;
        for (let i = 0; i < con.lines.length; i++) {
            let a = points[con.lines[i][0]];
            let b = points[con.lines[i][1]];
            // Only connect two stars if both are still visible.
            if (a[2] - glow * 0.9 > 0.12 && b[2] - glow * 0.9 > 0.12) {
                ctx.beginPath();
                ctx.moveTo(a[0] * W + shiftX, skyY(a[1]) + shiftY);
                ctx.lineTo(b[0] * W + shiftX, skyY(b[1]) + shiftY);
                ctx.stroke();
            }
        }
        caption.innerHTML = "<strong>" + con.name + "</strong>" + con.text;
        // During the tour, give the visitor time to read, then light up the next one.
        if (looking && !tourWaiting) {
            tourWaiting = true;
            setTimeout(nextConstellation, 3500);
        }
        showCaption();
        return true;
    }
    caption.innerHTML = "<strong>...</strong>Something used to be here.";
    showCaption();
    return false;
}

// Show the caption box next to the mouse, kept inside the window.
function showCaption() {
    let left = mouseX + 18;
    if (left > W - 300) {
        left = mouseX - 300;
    }
    let top = mouseY + 18;
    if (top > H - 160) {
        top = mouseY - 160;
    }
    caption.style.left = Math.max(10, left) + "px";
    caption.style.top = top + "px";
    caption.classList.add("show");
}

// Shooting stars appear now and then, but only while the sky is dark.
function drawMeteors() {
    if (glow < 0.3 && Math.random() < 0.004) {
        meteors.push({
            x: Math.random() * W * 0.8 + W * 0.1,
            y: Math.random() * horizon * 0.4,
            vx: -(4 + Math.random() * 4),
            vy: 2 + Math.random() * 2,
            life: 1
        });
    }
    for (let i = meteors.length - 1; i >= 0; i--) {
        let m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life -= 0.02;
        let alpha = m.life * (1 - glow * 3);
        if (m.life <= 0) {
            meteors.splice(i, 1);
        } else if (alpha > 0) {
            // The tail fades from white at the head to clear at the end.
            let tail = ctx.createLinearGradient(m.x, m.y, m.x - m.vx * 12, m.y - m.vy * 12);
            tail.addColorStop(0, "rgba(255, 255, 255, " + alpha + ")");
            tail.addColorStop(1, "rgba(255, 255, 255, 0)");
            ctx.strokeStyle = tail;
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(m.x - m.vx * 12, m.y - m.vy * 12);
            ctx.stroke();
        }
    }
}

// The orange dome of light over the city. It is drawn over the stars to wash them out.
function drawSkyglow() {
    drawGlow(W / 2, horizon, Math.max(W, H) * 0.75, "255, 150, 70", glow * 0.55);

    // The next city on the right grows while you build, and it never switches off.
    drawGlow(W, horizon, Math.max(W, H) * 0.5, "255, 145, 65", 0.7 * nextGlow);
}

// Dark hills along the shoreline.
function drawHills() {
    ctx.fillStyle = "#05060a";
    ctx.beginPath();
    ctx.moveTo(0, horizon + 2);
    for (let x = 0; x <= W; x += 20) {
        let y = horizon - 8 - Math.sin(x * 0.004) * 9 - Math.sin(x * 0.011) * 4;
        ctx.lineTo(x, y);
    }
    ctx.lineTo(W, horizon + 2);
    ctx.closePath();
    ctx.fill();
}


// A distant ridge behind the shore. The far skyline stands behind it.
// It is lighter than the close hills, so it looks further away.
function drawFarHills() {
    ctx.fillStyle = mixColor([10, 12, 22], [72, 46, 40], glow);
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    for (let x = 0; x <= W; x += 20) {
        let y = horizon - H * 0.03 - 6 - Math.sin(x * 0.006 + 1) * 8 - Math.sin(x * 0.017) * 3;
        ctx.lineTo(x, y);
    }
    ctx.lineTo(W, horizon);
    ctx.closePath();
    ctx.fill();
}

// Before the first light, a soft line pulses along the shore to show where to click.
function drawShoreHint() {
    if (canBuild && lights.length === 0) {
        ctx.fillStyle = "rgba(240, 179, 106, " + (0.35 + Math.sin(frame * 0.08) * 0.25) + ")";
        ctx.fillRect(0, horizon - 1, W, 2);
    }
}


// ---------- 6. BUILDING THE CITY ----------
// Build the next light where the visitor clicked. Its type comes from the plan,
// and the type decides whether it stands on the shore or in the far skyline.
function addLight(x) {
    let count = lights.length;
    let item = plan[count];
    let size = sizes[item.type];
    // Widths are smaller on a phone. Far buildings are 80% of their size.
    let unit = Math.max(0.6, Math.min(1.2, W / 1280));
    let far = 1;
    if (size[4] === 0) {
        far = 0.8;
    }
    let b = {
        type: item.type,
        layer: size[4],
        w: (size[0] + Math.random() * size[2]) * unit * far,     // width in pixels
        h: (size[1] + Math.random() * size[3]) * far,            // height as a share of the screen height
        x: 0,
        seed: Math.floor(Math.random() * 10),
        on: true,
        age: 0          // frames since it was built, used for the rising animation
    };
    // Towers get taller as the city grows. The last one is the tallest of all.
    if (b.type === "tower" || b.type === "searchlight") {
        b.h += count * 0.008 * far;
    }
    if (count === maxLights - 1) {
        b.h = 0.46 * far;
    }
    if (b.type === "highway") {
        highway = b;
        createCars();
    }

    b.reason = item.reason;
    b.x = x - b.w / 2;

    // The cost of this light: how many fewer stars will be visible once it is on.
    let lit = countLit();
    let cost = countStarsAt(lit / maxLights) - countStarsAt((lit + 1) / maxLights);

    b.cost = cost;      // remembered for the building card
    lights.push(b);
    showReason(x, groundOf(b) - b.h * H - 40, item.reason, cost);

    // Bigger buildings make a heavier sound when they switch on.
    if (size[5] === "small") {
        playSound(smallSound);
    } else if (size[5] === "medium") {
        playSound(mediumSound);
    } else {
        playSound(largeSound);
    }
}

// How many lights are switched on right now.
function countLit() {
    let lit = 0;
    for (let i = 0; i < lights.length; i++) {
        if (lights[i].on) {
            lit++;
        }
    }
    return lit;
}

// How many stars (and constellation stars) are visible at a given amount of glow.
// It uses the same rule as drawStars: a star shows if it is brighter than the glow.
function countStarsAt(g) {
    let count = 0;
    for (let i = 0; i < stars.length; i++) {
        if (stars[i].mag - g * 0.9 > 0.02) {
            count++;
        }
    }
    for (let c = 0; c < constellations.length; c++) {
        for (let p = 0; p < constellations[c].points.length; p++) {
            if (constellations[c].points[p][2] - g * 0.9 > 0.02) {
                count++;
            }
        }
    }
    return count;
}

// Far buildings stand higher up, behind the distant ridge. Close ones stand on the shore.
function groundOf(b) {
    if (b.layer === 0) {
        return horizon - H * 0.035;
    }
    return horizon;
}

// How far a layer moves with the mouse. Close things move more than far things.
function layerShift(layer) {
    return (mouseX - W / 2) * (0.006 + layer * 0.008);
}

// Find the tallest building that is still lit. Returns -1 if there is none.
function findTallest() {
    let tallest = -1;
    for (let i = 0; i < lights.length; i++) {
        if (lights[i].on && lights[i].type !== "highway" &&
            (tallest === -1 || lights[i].h > lights[tallest].h)) {
            tallest = i;
        }
    }
    return tallest;
}

// Every now and then, someone switches a light on or off in a random building.
function changeWindows() {
    if (frame % 45 === 0 && lights.length > 0) {
        let b = lights[Math.floor(Math.random() * lights.length)];
        b.seed = (b.seed + 1) % 10;
    }
}

// A billboard shows a new "ad" (colour) every 1.5 seconds.
function billboardColor(b) {
    return signColors[(Math.floor(frame / 90) + b.seed) % 4];
}


// ---------- 7. DRAWING THE CITY ----------
// Draw all buildings in one layer. The far layer is drawn before the hills,
// and the close layer after them, so things in front cover things behind.
function drawCity(layer) {
    let tallest = findTallest();
    // Move the whole layer with the mouse (parallax), using translate from class 11.
    ctx.save();
    ctx.translate(layerShift(layer), 0);
    // Far buildings are slightly see-through, so they look hazy.
    if (layer === 0) {
        ctx.globalAlpha = 0.85;
    }
    for (let i = 0; i < lights.length; i++) {
        let b = lights[i];
        if (b.layer === layer && b.type !== "highway") {
            drawBuilding(b, i === tallest);
        }
    }
    ctx.restore();
}

// Draw one building, lamp or sign. Each type has its own drawing function.
function drawBuilding(b, isTallest) {
    b.age++;
    // New buildings rise out of the ground over half a second.
    let rise = Math.min(1, b.age / 30);
    let base = groundOf(b);
    let h = b.h * H * rise;
    let top = base - h;
    let lit = b.on && b.age > 30;

    // A warm pool of light on the ground behind it.
    if (b.on) {
        drawGlow(b.x + b.w / 2, base, b.h * H + 70, "255, 170, 80", 0.22);
    }

    if (b.type === "house") {
        drawHouse(b, top, h, base, lit);
    } else if (b.type === "lamp") {
        drawLamp(b, top, h, base, lit);
    } else if (b.type === "gas") {
        drawGas(b, top, h, lit);
    } else if (b.type === "billboard") {
        drawBillboard(b, top, h, lit);
    } else if (b.type === "stadium") {
        drawStadium(b, top, h, base, lit);
    } else {
        drawBlock(b, top, h, base, lit);
    }

    // Extra details on top of some buildings.
    if (lit && b.type === "hospital") {
        ctx.fillStyle = "#ff4d4d";
        ctx.fillRect(b.x + b.w / 2 - 2, top - 14, 4, 12);
        ctx.fillRect(b.x + b.w / 2 - 6, top - 10, 12, 4);
    }
    if (lit && b.type === "searchlight") {
        drawSearchlight(b, top);
    }
    if (b.on && isTallest && b.h > 0.15 && frame % 60 < 30) {
        // Blinking red warning light on the tallest tower.
        ctx.fillStyle = "#ff3b30";
        ctx.beginPath();
        ctx.arc(b.x + b.w / 2, top - 3, 2.5, 0, Math.PI * 2);
        ctx.fill();
    }
}

// A building with a grid of windows. Windows switch on one by one after it is built.
function drawBlock(b, top, h, base, lit) {
    ctx.fillStyle = "#07080d";
    ctx.fillRect(b.x, top, b.w, h + 12);
    if (!b.on) {
        return;
    }
    // Shops and malls have a bright band at street level and a coloured sign.
    if (b.type === "shop" || b.type === "mall") {
        ctx.fillStyle = "rgba(255, 236, 200, 0.85)";
        ctx.fillRect(b.x + 3, base - 12, b.w - 6, 8);
        ctx.fillStyle = "rgb(" + signColors[b.seed % 4] + ")";
        ctx.fillRect(b.x + 6, top + 4, b.w - 12, 5);
    }
    // Windows are always fully bright, even in the hazy far layer.
    let layerAlpha = ctx.globalAlpha;
    ctx.globalAlpha = 1;
    ctx.fillStyle = "rgba(255, 205, 120, 0.9)";
    for (let wy = top + 6; wy < base - 16; wy += 9) {
        for (let wx = b.x + 4; wx < b.x + b.w - 5; wx += 7) {
            let n = pattern(wx - b.x + b.seed, wy - top);
            if (n > 2 && b.age > 30 + n * 6) {
                ctx.fillRect(wx, wy, 3, 4);
            }
        }
    }
    ctx.globalAlpha = layerAlpha;
}

// A small house with a pitched roof, one window and a porch light.
function drawHouse(b, top, h, base, lit) {
    ctx.fillStyle = "#07080d";
    ctx.fillRect(b.x, top, b.w, h + 4);
    ctx.beginPath();
    ctx.moveTo(b.x - 4, top);
    ctx.lineTo(b.x + b.w / 2, top - b.w * 0.4);
    ctx.lineTo(b.x + b.w + 4, top);
    ctx.fill();
    if (lit) {
        ctx.fillStyle = "rgba(255, 205, 120, 0.95)";
        ctx.fillRect(b.x + b.w * 0.2, top + h * 0.3, b.w * 0.22, b.w * 0.22);
        drawGlow(b.x + b.w - 6, base - 10, 22, "255, 210, 140", 0.8);
    }
}

// A street lamp: a pole, a head and a cone of light.
function drawLamp(b, top, h, base, lit) {
    ctx.fillStyle = "#11131b";
    ctx.fillRect(b.x, top, 4, h + 4);
    ctx.fillRect(b.x, top, 16, 4);
    if (lit) {
        ctx.fillStyle = "rgba(255, 220, 160, 0.18)";
        ctx.beginPath();
        ctx.moveTo(b.x + 10, top + 4);
        ctx.lineTo(b.x - 20, base);
        ctx.lineTo(b.x + 40, base);
        ctx.fill();
        ctx.fillStyle = "#ffe2a8";
        ctx.fillRect(b.x + 6, top + 3, 9, 4);
    }
}

// A gas station: a flat canopy on two posts, bright underneath.
function drawGas(b, top, h, lit) {
    ctx.fillStyle = "#0b0c12";
    ctx.fillRect(b.x, top, b.w, 6);
    ctx.fillRect(b.x + 8, top, 4, h + 4);
    ctx.fillRect(b.x + b.w - 12, top, 4, h + 4);
    if (lit) {
        ctx.fillStyle = "rgba(235, 245, 255, 0.95)";
        ctx.fillRect(b.x + 2, top + 6, b.w - 4, 2);
        ctx.fillStyle = "rgba(220, 235, 255, 0.12)";
        ctx.fillRect(b.x, top + 8, b.w, h - 8);
    }
}

// A billboard on two legs. Its screen switches colour like changing ads.
function drawBillboard(b, top, h, lit) {
    ctx.fillStyle = "#0b0c12";
    ctx.fillRect(b.x + 10, top, 3, h + 4);
    ctx.fillRect(b.x + b.w - 13, top, 3, h + 4);
    ctx.fillRect(b.x, top - 4, b.w, h * 0.55);
    if (lit) {
        let color = billboardColor(b);
        ctx.fillStyle = "rgb(" + color + ")";
        ctx.fillRect(b.x + 3, top - 1, b.w - 6, h * 0.55 - 6);
        drawGlow(b.x + b.w / 2, top + h * 0.2, b.w, color, 0.25);
    }
}

// A stadium: a low bowl with four tall light masts.
function drawStadium(b, top, h, base, lit) {
    ctx.fillStyle = "#07080d";
    ctx.fillRect(b.x, top, b.w, h + 12);
    let mastH = h + 40 * Math.min(1, b.age / 30);
    for (let m = 0; m < 4; m++) {
        let mx = b.x + 6 + m * (b.w - 12) / 3;
        ctx.fillStyle = "#11131b";
        ctx.fillRect(mx, base - mastH, 2, mastH);
        if (lit) {
            ctx.fillStyle = "#f4f8ff";
            ctx.fillRect(mx - 5, base - mastH - 3, 12, 4);
            ctx.fillStyle = "rgba(235, 242, 255, 0.1)";
            ctx.beginPath();
            ctx.moveTo(mx - 4, base - mastH);
            ctx.lineTo(b.x + b.w / 2 - 30, top);
            ctx.lineTo(b.x + b.w / 2 + 30, top);
            ctx.fill();
        }
    }
}

// Two beams that sweep slowly across the sky.
function drawSearchlight(b, top) {
    let baseX = b.x + b.w / 2;
    for (let k = 0; k < 2; k++) {
        let angle = -Math.PI / 2 + Math.sin(frame * 0.01 + k * 2) * 0.6;
        let g = ctx.createLinearGradient(baseX, top, baseX + Math.cos(angle) * H, top + Math.sin(angle) * H);
        g.addColorStop(0, "rgba(255, 245, 225, 0.22)");
        g.addColorStop(1, "rgba(255, 245, 225, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(baseX, top);
        ctx.lineTo(baseX + Math.cos(angle - 0.04) * H, top + Math.sin(angle - 0.04) * H);
        ctx.lineTo(baseX + Math.cos(angle + 0.04) * H, top + Math.sin(angle + 0.04) * H);
        ctx.fill();
    }
}

// The highway: a road along the shore with headlights and tail lights.
function createCars() {
    cars = [];
    for (let i = 0; i < 16; i++) {
        let direction = 1;
        if (i % 2 === 0) {
            direction = -1;
        }
        cars.push({ x: Math.random() * W, speed: (1 + Math.random() * 1.5) * direction });
    }
}

// Draw the road, its lamps and the moving cars.
function drawHighway() {
    if (highway === null) {
        return;
    }
    let roadY = horizon - 2;
    ctx.fillStyle = "#0d0e14";
    ctx.fillRect(0, roadY - 3, W, 6);
    if (!highway.on) {
        return;
    }
    // Road lamps every 70 pixels.
    ctx.fillStyle = "rgba(255, 190, 110, 0.9)";
    for (let x = 20; x < W; x += 70) {
        ctx.fillRect(x, roadY - 9, 3, 2);
    }
    // Cars: white headlights go right, red tail lights go left.
    for (let i = 0; i < cars.length; i++) {
        let c = cars[i];
        c.x += c.speed;
        if (c.x > W + 10) {
            c.x = -10;
        }
        if (c.x < -10) {
            c.x = W + 10;
        }
        if (c.speed > 0) {
            ctx.fillStyle = "#fff8e6";
        } else {
            ctx.fillStyle = "#ff3b3b";
        }
        ctx.fillRect(c.x, roadY - 1, 4, 2);
    }
}


// ---------- 8. DRAWING THE LAKE ----------
// The lake mirrors the sky, the brightest stars and the city lights.
function drawLake() {
    let g = ctx.createLinearGradient(0, horizon, 0, H);
    g.addColorStop(0, mixColor([8, 13, 30], [110, 64, 34], glow));
    g.addColorStop(1, mixColor([2, 3, 8], [18, 14, 20], glow));
    ctx.fillStyle = g;
    ctx.fillRect(0, horizon, W, H - horizon);

    // Reflected stars: every second star, flipped upside down and squashed.
    for (let i = 0; i < stars.length; i += 2) {
        let s = stars[i];
        let v = s.mag - glow * 0.9;
        let ry = horizon + 4 + (1 - s.y) * (H - horizon) * 0.95;
        if (v > 0.12 && ry < H) {
            let ripple = Math.sin(frame * 0.05 + ry * 0.2) * 1.5;
            ctx.fillStyle = "rgba(220, 230, 255, " + (v * 0.5) + ")";
            ctx.fillRect(s.x * W + ripple, ry, s.size * 2.2, 1.2);
        }
    }

    // The next city glows on the right side of the water too.
    let n = ctx.createLinearGradient(W * 0.55, 0, W, 0);
    n.addColorStop(0, "rgba(255, 145, 65, 0)");
    n.addColorStop(1, "rgba(255, 145, 65, " + (0.25 * nextGlow) + ")");
    ctx.fillStyle = n;
    ctx.fillRect(W * 0.55, horizon, W * 0.45, (H - horizon) * 0.6);

    // Reflected city lights: short wavy dashes below each lit building.
    // Far buildings have shorter and fainter reflections.
    for (let i = 0; i < lights.length; i++) {
        let b = lights[i];
        if (b.on && b.type !== "highway" && b.age > 30) {
            let color = "255, 190, 110";
            if (b.type === "billboard") {
                color = billboardColor(b);
            }
            let strength = 0.28;
            let length = Math.min(H - horizon, b.h * H * 0.8 + 20);
            if (b.layer === 0) {
                strength = 0.16;
                length = length * 0.6;
            }
            let x = b.x + layerShift(b.layer) + b.w * 0.25;
            for (let y = horizon + 4; y < horizon + length; y += 4) {
                let fade = 1 - (y - horizon) / length;
                let wave = Math.sin(frame * 0.04 + y * 0.15) * 3;
                ctx.fillStyle = "rgba(" + color + ", " + (fade * strength) + ")";
                ctx.fillRect(x + wave, y, b.w * 0.5, 2);
            }
        }
    }

    // A thin shimmering line at the shore.
    ctx.fillStyle = "rgba(255, 255, 255, " + (0.05 + glow * 0.1) + ")";
    ctx.fillRect(0, horizon + 2, W, 1);
}


// ---------- 9. GUIDES ----------
// Is the mouse low enough to build? (Near the horizon, the shore or the water.)
function inBuildZone(y) {
    return y > horizon - H * 0.3;
}

// A see-through preview of the next building, under the mouse, with its reason.
// It shows the visitor what a click will do and where it will go.
function drawGhost() {
    if (!canBuild || blackout || usingTouch || lights.length >= maxLights || !inBuildZone(mouseY)) {
        return;
    }
    let item = plan[lights.length];
    let size = sizes[item.type];
    let far = 1;
    if (size[4] === 0) {
        far = 0.8;
    }
    let unit = Math.max(0.6, Math.min(1.2, W / 1280));
    let w = Math.max(10, size[0] * unit * far);
    let h = size[1] * H * far;
    let base = horizon;
    if (size[4] === 0) {
        base = horizon - H * 0.035;
    }
    if (item.type === "highway") {
        // The highway runs along the whole shore.
        ctx.fillStyle = "rgba(240, 179, 106, 0.4)";
        ctx.fillRect(0, horizon - 4, W, 4);
    } else {
        ctx.fillStyle = "rgba(240, 179, 106, 0.15)";
        ctx.fillRect(mouseX - w / 2, base - h, w, h);
        ctx.strokeStyle = "rgba(240, 179, 106, 0.8)";
        ctx.lineWidth = 1;
        ctx.strokeRect(mouseX - w / 2, base - h, w, h);
    }
    ctx.fillStyle = "rgba(240, 179, 106, 0.95)";
    ctx.font = "12px Inter, Arial, sans-serif";
    ctx.textAlign = "center";
    // The label is only needed for the very first light.
    if (lights.length === 0) {
        ctx.fillText("Click to build", mouseX, base - h - 12);
    }
}

// During the tour, a pulsing ring and a label show which constellation to point at.
function drawLookPointer() {
    // Hide it while the visitor is reading the caption of the one they just found.
    if (!looking || tourWaiting) {
        return;
    }
    let points = constellations[tourIndex].points;
    let star = points[Math.floor(points.length / 2)];
    let x = star[0] * W + (mouseX - W / 2) * 0.007;
    let y = skyY(star[1]) + (mouseY - H / 2) * 0.0042;
    let pulse = Math.sin(frame * 0.08);
    ctx.strokeStyle = "rgba(240, 179, 106, " + (0.6 + pulse * 0.3) + ")";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, 34 + pulse * 6, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = "rgba(240, 179, 106, 0.95)";
    ctx.font = "600 12px Inter, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("POINT HERE", x, y + 58);
}


// ---------- 10. BUILDING CARD ----------
// Find the building under the mouse. Close buildings are checked first,
// because they stand in front. Returns -1 if there is none.
function findBuilding() {
    for (let layer = 1; layer >= 0; layer--) {
        for (let i = lights.length - 1; i >= 0; i--) {
            let b = lights[i];
            if (b.layer === layer && b.type !== "highway") {
                let left = b.x + layerShift(layer) - 6;
                let right = left + Math.max(b.w, 6) + 12;
                let top = groundOf(b) - b.h * H;
                if (mouseX > left && mouseX < right && mouseY > top && mouseY < groundOf(b)) {
                    return i;
                }
            }
        }
    }
    return -1;
}

// When the mouse rests on a building for half a second, show its name,
// why it was built, how much light it gives and how many stars it hid.
function updateBuildingCard() {
    if (onConstellation) {
        return;
    }
    let found = -1;
    if (started && !ended) {
        found = findBuilding();
    }
    if (found !== hovered) {
        hovered = found;
        hoverTime = 0;
    }
    hoverTime++;

    if (hovered >= 0 && hoverTime > 45) {
        let b = lights[hovered];
        let level = info[b.type][1];
        let bars = "";
        for (let i = 0; i < 5; i++) {
            if (i < level) {
                bars += "■";
            } else {
                bars += "□";
            }
        }
        let status = "1 of " + lights.length + " lights in this city.";
        if (!b.on) {
            status = "Switched off.";
        }
        caption.innerHTML = "<strong>" + info[b.type][0] + "</strong>" +
            "Why: " + b.reason.replace("+ ", "") + "<br>" +
            "Light: " + bars + "<br>" +
            "Hid " + b.cost + " stars when it was built.<br>" + status;
        showCaption();
    } else {
        caption.classList.remove("show");
    }
}


// ---------- 11. BIRDS ----------
// Birds circle the tallest tower. After the blackout they fly away.
function drawBirds() {
    if (birds.length === 0) {
        return;
    }
    let t = findTallest();
    let centerX = 0;
    let centerY = 0;
    if (t >= 0) {
        let tower = lights[t];
        centerX = tower.x + tower.w / 2 + layerShift(tower.layer);
        centerY = groundOf(tower) - tower.h * H - 14;
    }

    ctx.strokeStyle = "rgba(255, 232, 205, 0.9)";
    ctx.lineWidth = 1.3;
    for (let i = 0; i < birds.length; i++) {
        let b = birds[i];
        if (t >= 0 && !blackout) {
            b.angle += b.speed;
            b.x = centerX + Math.cos(b.angle) * b.radius;
            b.y = centerY + Math.sin(b.angle) * b.radius * 0.45;
        } else {
            // Free: fly up and to the left, away from the glow.
            b.x -= 1.8;
            b.y -= 0.9;
        }
        // Wings flap with a sine wave.
        let flap = Math.sin(frame * 0.25 + b.radius) * 2.5;
        ctx.beginPath();
        ctx.moveTo(b.x - 5, b.y - flap);
        ctx.lineTo(b.x, b.y);
        ctx.lineTo(b.x + 5, b.y - flap);
        ctx.stroke();
    }
}

// Nine birds, each with its own circle size and speed.
function createBirds() {
    birds = [];
    for (let i = 0; i < 9; i++) {
        birds.push({
            angle: Math.random() * 6.28,
            radius: 30 + Math.random() * 50,
            speed: 0.02 + Math.random() * 0.015,
            x: 0,
            y: 0
        });
    }
}


// ---------- 12. STORY LOGIC ----------
// The glow slowly follows the number of lit things, so changes feel smooth.
function updateGlow() {
    glow = glow + (countLit() / maxLights - glow) * 0.03;
    // The next city keeps pace with yours. If you stop early, it keeps growing to full size.
    let nextTarget = lights.length / maxLights;
    if (stopped) {
        nextTarget = 1;
    }
    nextGlow = nextGlow + (nextTarget - nextGlow) * 0.01;
}

// Night sounds fade as the city gets louder. Volume must stay between 0 and 1.
function updateSound() {
    let nightVolume = 0;
    let cityVolume = 0;
    if (soundOn && started) {
        nightVolume = 0.6 * (1 - glow);
        cityVolume = 0.5 * glow;
    }
    nightSound.volume = Math.max(0, Math.min(1, nightVolume));
    citySound.volume = Math.max(0, Math.min(1, cityVolume));
}

// Play a short sound from the start, if sound is on.
function playSound(sound) {
    if (soundOn) {
        sound.currentTime = 0;
        sound.play();
    }
}

// The looking part is over: ask the visitor to build.
function endLooking() {
    if (looking) {
        looking = false;
        canBuild = true;
        showMessage(stageMessages[0]);
    }
}

// Create a floating text element and remove it after its animation ends.
// The first line is the reason, the second line is the cost in stars.
function showReason(x, y, text, cost) {
    let tag = document.createElement("div");
    tag.className = "reason";
    tag.innerHTML = text + "<span class=\"cost\">− " + cost + " stars</span>";
    tag.style.left = x + "px";
    tag.style.top = y + "px";
    document.body.appendChild(tag);
    setTimeout(function () {
        tag.remove();
    }, 2200);
}

// Decide which stage the story is in from the number of things built.
function updateStage() {
    let f = lights.length / maxLights;
    let newStage = 0;
    if (lights.length >= maxLights) {
        newStage = 4;
    } else if (f >= 0.7) {
        newStage = 3;
    } else if (f >= 0.45) {
        newStage = 2;
    } else if (f >= 0.1) {
        newStage = 1;
    }

    if (newStage !== stage) {
        stage = newStage;
        showMessage(stageMessages[stage]);
        flashHud();
        if (stage === 3 && birds.length === 0) {
            createBirds();
        }
        if (stage === 4) {
            switchBtn.classList.add("show");
        }
    }
    // The visitor can stop at any light before the last one.
    if (lights.length > 0 && lights.length < maxLights) {
        stopBtn.classList.add("show");
    } else {
        stopBtn.classList.remove("show");
    }
}

// The Bortle number grows and turns amber for a moment when a new stage begins.
function flashHud() {
    bortleNumber.classList.add("flash");
    setTimeout(function () {
        bortleNumber.classList.remove("flash");
    }, 900);
}

// Turns a number into "once", "twice" or "3 times".
function timesText(n) {
    if (n === 1) {
        return "once";
    }
    if (n === 2) {
        return "twice";
    }
    return n + " times";
}

// Fade the old message out, then fade the new one in.
function showMessage(parts) {
    message.classList.remove("show");
    setTimeout(function () {
        storyText.innerHTML = parts[0];
        actionText.innerHTML = parts[1];
        message.classList.add("show");
    }, 400);
}

// A short hint that floats up where the visitor clicked, then removes itself.
function showHint(x, y, text) {
    let tag = document.createElement("div");
    tag.className = "hint";
    tag.innerHTML = text;
    tag.style.left = x + "px";
    tag.style.top = (y - 30) + "px";
    document.body.appendChild(tag);
    setTimeout(function () {
        tag.remove();
    }, 1800);
}

// The Bortle number is calculated from the glow, so it also counts back down.
// It also remembers the most and fewest stars seen, for the ending.
function updateHud(visible) {
    let bortle = 1 + Math.round(glow * 8);
    bortleNumber.innerHTML = bortle;
    bortleName.innerHTML = bortleNames[bortle - 1];
    starCount.innerHTML = visible;
    mostStars = Math.max(mostStars, visible);
    // Stars lost climbs as the glow grows, so it rolls upward after every new light.
    lostCount.innerHTML = mostStars - visible;
    lightCount.innerHTML = lights.length;
    if (started && (fewestStars === 0 || visible < fewestStars)) {
        fewestStars = visible;
    }
}

// While the visitor holds down, the bar fills. Letting go drains it.
// It uses real time (Date.now), so it takes 1.4 seconds on fast and slow computers alike.
function updateHold() {
    let now = Date.now();
    let passed = Math.min(100, now - lastFrameTime);
    lastFrameTime = now;
    if (holding) {
        holdProgress += passed / 1400;
    } else {
        holdProgress = Math.max(0, holdProgress - passed / 500);
    }
    switchFill.style.width = (holdProgress * 100) + "%";
    if (holdProgress >= 1 && !blackout) {
        startBlackout();
    }
}

// Switch the lights off one by one, newest first.
function startBlackout() {
    blackout = true;
    holding = false;
    switchBtn.classList.remove("show");
    showMessage(["Switching the city off, one light at a time...", "Watch the sky"]);

    let index = lights.length - 1;
    let timer = setInterval(function () {
        lights[index].on = false;
        playSound(offSound);
        index--;
        if (index < 0) {
            clearInterval(timer);
            setTimeout(showEnding, 3500);
        }
    }, 150);
}

// The visitor chose to stop early. The lights stay on, and the next city keeps growing.
function stopBuilding() {
    if (!canBuild || stopped || lights.length === 0) {
        return;
    }
    stopped = true;
    canBuild = false;
    stopBtn.blur();
    stopBtn.classList.remove("show");
    showMessage(["You stopped building. Look to the right.", "The next city did not stop"]);
    setTimeout(showEnding, 5000);
}

// The ending sums up the city, then says what this visitor actually did.
// It changes depending on whether the visitor stopped early or switched the city off.
function showEnding() {
    ended = true;
    let summary = "";
    if (stopped) {
        let word = " lights.";
        if (lights.length === 1) {
            word = " light.";
        }
        endTitle.innerHTML = "You stopped.";
        endSub.innerHTML = "<em>Some stars stayed.</em>";
        summary = lights.length + word + " " + fewestStars + " of " + mostStars + " stars still visible.";
        nextCityText.innerHTML = "See the orange glow on the right? That is the next city. " +
            "It kept building after you stopped.";
    } else {
        endTitle.innerHTML = "The sky came back.";
        endSub.innerHTML = "<em>Almost.</em>";
        summary = lights.length + " lights. " + (mostStars - fewestStars) + " of " + mostStars + " stars gone.";
        nextCityText.innerHTML = "See the orange glow on the right? That is the next city. " +
            "It grew while you built, and you cannot switch it off alone.";
    }
    let personal = "";
    if (looksAfter === 0) {
        personal = "After the first light, you never looked up again.";
    } else if (looksLost === 0) {
        personal = "You looked up " + timesText(looksAfter) + " while you built. " +
            "Each time, the stars were still there.";
    } else if (looksLost === looksAfter) {
        personal = "You looked up " + timesText(looksAfter) + " while you built. " +
            "Each time, the stars were already gone.";
    } else if (looksLost === 1) {
        personal = "You looked up " + timesText(looksAfter) + " while you built. " +
            "The last time, the stars were already gone.";
    } else {
        personal = "You looked up " + timesText(looksAfter) + " while you built. " +
            "The last " + looksLost + " times, the stars were already gone.";
    }
    recap.innerHTML = summary + "<br>" + personal;
    message.classList.remove("show");
    hud.classList.remove("show");
    ending.classList.add("show");
}


// ---------- 13. ANIMATION LOOP ----------
function animate() {
    frame++;
    updateGlow();
    updateSound();
    changeWindows();

    ctx.clearRect(0, 0, W, H);
    drawSky();
    drawMilkyWay();
    let visible = drawStars();
    visible += drawConstellations();
    drawMeteors();
    drawSkyglow();
    drawCity(0);
    drawFarHills();
    drawHills();
    drawCity(1);
    drawHighway();
    drawShoreHint();
    drawLake();
    drawBirds();
    drawGhost();
    drawLookPointer();
    updateBuildingCard();
    updateHold();

    // The cursor shows when a click will build something.
    if (canBuild && !blackout && lights.length < maxLights && inBuildZone(mouseY)) {
        canvas.style.cursor = "pointer";
    } else {
        canvas.style.cursor = "crosshair";
    }

    // The numbers do not need to change every frame.
    if (frame % 6 === 0) {
        updateHud(visible);
    }
    requestAnimationFrame(animate);
}


// ---------- 14. EVENTS ----------
startBtn.addEventListener("click", function () {
    // Take keyboard focus off the hidden button, so Enter and Space cannot press it again.
    startBtn.blur();
    started = true;
    intro.classList.add("hide");
    hud.classList.add("show");
    soundBtn.classList.add("show");
    // First, a short tour of the constellations. Building starts after all five are found.
    // If the visitor does not find them, building starts anyway after a minute.
    looking = true;
    showMessage(lookMessage);
    setTimeout(endLooking, 60000);
    // Browsers only allow sound to start after a click, so it starts here.
    nightSound.volume = 0;
    citySound.volume = 0;
    nightSound.play();
    citySound.play();
});

soundBtn.addEventListener("click", function () {
    soundOn = !soundOn;
    soundBtn.setAttribute("aria-pressed", soundOn);
    if (soundOn) {
        soundBtn.innerHTML = "Sound: On";
    } else {
        soundBtn.innerHTML = "Sound: Off";
    }
});

// Clicking near the shore builds the next light. Other clicks get a short hint,
// so the visitor always knows what to do next.
canvas.addEventListener("click", function (e) {
    if (!started || blackout || stopped) {
        return;
    }
    let rect = canvas.getBoundingClientRect();
    let x = e.clientX - rect.left;
    let y = e.clientY - rect.top;
    if (looking) {
        return;
    }
    if (lights.length >= maxLights) {
        showHint(x, y, "The city is complete. Hold the switch below");
        return;
    }
    if (!inBuildZone(y)) {
        // Only explain this once. After that, clicks in the sky are just for looking.
        if (!skyHintShown) {
            skyHintShown = true;
            showHint(x, y, "Click lower, near the shore, to build");
        }
        return;
    }
    // Remove the parallax shift, so the building lands right under the mouse.
    let layer = sizes[plan[lights.length].type][4];
    addLight(x - layerShift(layer));
    updateStage();
});

// Track the mouse (or finger) for the parallax and the constellations.
window.addEventListener("mousemove", function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
});
window.addEventListener("touchmove", function (e) {
    mouseX = e.touches[0].clientX;
    mouseY = e.touches[0].clientY;
});

// The switch only works while it is held down. Letting go drains it again.
function startHold(e) {
    e.preventDefault();
    if (stage === 4 && !blackout) {
        holding = true;
    }
}
// Letting go (or moving off the switch) stops the hold.
function stopHold() {
    holding = false;
}
switchBtn.addEventListener("mousedown", startHold);
// Stopping early is a choice the visitor can make at any light before the last one.
stopBtn.addEventListener("click", stopBuilding);
switchBtn.addEventListener("touchstart", startHold);
switchBtn.addEventListener("mouseleave", stopHold);
window.addEventListener("mouseup", stopHold);
window.addEventListener("touchend", stopHold);

// Phones and tablets have no hover, so the preview is not shown there.
window.addEventListener("touchstart", function () {
    usingTouch = true;
});

// Keyboard: Space builds the next light at a random place on the shore.
// In the final stage, holding Space works like holding the switch.
window.addEventListener("keydown", function (e) {
    if (e.code !== "Space" || !started) {
        return;
    }
    e.preventDefault();
    if (e.repeat) {
        return;     // ignore the extra events a key sends while it is held down
    }
    if (stage === 4 && !blackout) {
        holding = true;
    } else if (canBuild && !blackout && lights.length < maxLights) {
        addLight(W * (0.08 + Math.random() * 0.84));
        updateStage();
    }
});
window.addEventListener("keyup", function (e) {
    if (e.code === "Space") {
        stopHold();
    }
});

// Start again from a dark sky.
againBtn.addEventListener("click", function () {
    lights = [];
    birds = [];
    cars = [];
    highway = null;
    stage = 0;
    blackout = false;
    ended = false;
    stopped = false;
    stopBtn.classList.remove("show");
    holdProgress = 0;
    fewestStars = 0;
    looksAfter = 0;
    looksLost = 0;
    ending.classList.remove("show");
    hud.classList.add("show");
    canBuild = true;
    showMessage(stageMessages[0]);
});

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
createStars();
mouseX = W / 2;
mouseY = H / 2;
animate();
