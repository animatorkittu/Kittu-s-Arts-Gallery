// Curated catalog of all 34 unique paintings in KittuPaintings.
// Exact byte duplicates (ChatGPT Image Sep 17, 2026 copies of 1.png and 2.png) are excluded.

const PAINTINGS = [
  {
    id: "p-01",
    number: 1,
    title: "Moonlit Rangoli & Temple Procession",
    category: "Sacred & Temple",
    mood: "Devotion beneath a silver full moon and glowing diyas",
    orientation: "landscape",
    width: 1400,
    height: 1050,
    full: "assets/paintings/full/p-01.jpg",
    thumb: "assets/paintings/thumbs/p-01.jpg",
    palette: ["#274489", "#c82d3f", "#f2b84b", "#5c3d35"],
    description: [
      "Under a deep indigo night sky washed in moonlight, a young woman in a crimson and gold sari kneels carefully across the temple flagstones, drawing the final luminous petals of a multi-colored rangoli. Brass oil lamps ring her work and step upward along the pillared verandah, throwing liquid ribbons of gold across the worn stone.",
      "Beyond her in the warm haze of the courtyard, a festive procession gathers beneath scarlet ceremonial umbrellas and a garlanded palanquin, crowned by the illuminated silhouette of a tiered South Indian gopuram. The composition balances intimate quietness in the foreground with the collective rhythm of evening worship."
    ]
  },
  {
    id: "p-02",
    number: 2,
    title: "Dawn Over the Stone Courtyard",
    category: "Sacred & Temple",
    mood: "First golden light breaking across ancient temple walls",
    orientation: "landscape",
    width: 1400,
    height: 1050,
    full: "assets/paintings/full/p-02.jpg",
    thumb: "assets/paintings/thumbs/p-02.jpg",
    palette: ["#1e4f91", "#f4a33a", "#9c8d7a", "#b5492c"],
    description: [
      "A lingering full moon hangs in cobalt blue as sunrise ignites the clouds behind a classical granite temple complex. Warm amber beams sweep diagonally across the vast courtyard flagstones, catching the carved pilasters, pierced stone latticework, and terracotta-tiled cloisters lined with flickering morning lamps.",
      "Small groups of priests and early devotees pause in quiet conversation, their long shadows knitting together the stillness of the hour. Framed by swaying coconut palms, the painting captures that fleeting threshold when night relinquishes a sacred place to day."
    ]
  },
  {
    id: "p-03",
    number: 3,
    title: "Hilltop Shrine at Sunrise",
    category: "Sacred & Temple",
    mood: "A solitary stone sanctum greeting the valley mist",
    orientation: "landscape",
    width: 1400,
    height: 1050,
    full: "assets/paintings/full/p-03.jpg",
    thumb: "assets/paintings/thumbs/p-03.jpg",
    palette: ["#f6c84f", "#3e78b2", "#4e7a3b", "#a78f71"],
    description: [
      "Weathered stone steps wind up a rocky ridge bordered by sunlit foliage toward a small, resolute shrine perched above a sweeping mountain valley. Across the distant chasm, rugged cliffs glow in first light while blue mist pools softly around a meandering river far below.",
      "Radiant gold from the rising sun washes every leaf and step edge in crisp warmth, turning a humble hilltop climb into a quiet metaphor for pilgrimage. The vast open sky invites the eye to linger long after reaching the summit."
    ]
  },
  {
    id: "p-04",
    number: 4,
    title: "Offering to the Serpent Crown",
    category: "Sacred & Temple",
    mood: "Ritual stillness amid jasmine garlands and temple brass",
    orientation: "landscape",
    width: 1400,
    height: 1050,
    full: "assets/paintings/full/p-04.jpg",
    thumb: "assets/paintings/thumbs/p-04.jpg",
    palette: ["#a02678", "#2d6a3c", "#d9a72e", "#e56a4b"],
    description: [
      "Seated cross-legged on a low wooden plank in a magenta silk dhoti edged in gold zari, a temple priest leans forward with serene concentration to place fresh white flowers upon a gilded five-hooded serpent deity. Layered garlands of jasmine, marigold, and rose petals cradle the sacred image amidst glossy green leaves.",
      "Offerings of split coconut, ripe bananas, lime, and a brass kalasha anchor the foreground, while tall oil lamps burn against emerald walls framing distant painted gopurams and a softly lit inner sanctum. Every gesture honors generations of unbroken coastal ritual."
    ]
  },
  {
    id: "p-05",
    number: 5,
    title: "Gentle Calf in Evening Light",
    category: "Village & Pastoral",
    mood: "Warm tenderness against a deep storm-blue canvas",
    orientation: "landscape",
    width: 1400,
    height: 1050,
    full: "assets/paintings/full/p-05.jpg",
    thumb: "assets/paintings/thumbs/p-05.jpg",
    palette: ["#b86c25", "#f0d49c", "#143d59", "#c8b948"],
    description: [
      "Painted with velvety brushwork and luminous warmth, a young golden-brown calf turns curiously toward the soft light streaming from the upper right. Fine sunlit strokes rim its outstretched ears, soft brow, and pale chest against a rich painterly backdrop of Prussian blue and muted ochre.",
      "Its dark, liquid eyes hold a calm innocence that elevates this intimate rural portrait into something timeless. The bold interplay of cool shadow and golden fur gives the subject quiet monumentality."
    ]
  },
  {
    id: "p-06",
    number: 6,
    title: "White Horse in Sunlit Woods",
    category: "Landscapes & Coast",
    mood: "A luminous glance through golden shafts of forest light",
    orientation: "landscape",
    width: 1400,
    height: 1057,
    full: "assets/paintings/full/p-06.jpg",
    thumb: "assets/paintings/thumbs/p-06.jpg",
    palette: ["#7f97b0", "#c8c553", "#496342", "#5d4c3b"],
    description: [
      "A white horse pauses at the edge of a quiet woodland clearing, turning its head gracefully back into a tangle of tall trunks pierced by warm diagonal sunbeams. Cool blue-violet shadows sweep across its broad flank while the golden light catches the fine crest of its mane and neck.",
      "Loose, expressive brushstrokes lend movement to the undergrowth and glowing canopy beyond. The painting balances strength and serenity, capturing a fleeting moment of wild stillness."
    ]
  },
  {
    id: "p-07",
    number: 7,
    title: "Grace in Crimson and Gold",
    category: "Portraits & Heritage",
    mood: "A classical dancer smiling softly beneath tropical palms",
    orientation: "portrait",
    width: 1098,
    height: 1400,
    full: "assets/paintings/full/p-07.jpg",
    thumb: "assets/paintings/thumbs/p-07.jpg",
    palette: ["#a32028", "#e2b228", "#2d603f", "#3b7ca8"],
    description: [
      "Dressed in a richly bordered crimson and gold sari with traditional temple jewelry, green glass bangles, and ornate hair ornaments, a graceful woman lowers her gaze in a gentle, joyful smile. One hand delicately draws near a spray of garden leaves and a white blossom, evoking the poetic poise of Bharatanatyam.",
      "Lush coastal foliage and swaying palms rise behind her against a soft blue sky, keeping the focus firmly on her radiant expression and the shimmering folds of silk. The portrait celebrates classical South Indian grace and quiet warmth."
    ]
  },
  {
    id: "p-08",
    number: 8,
    title: "Quiet Cottage in the Pine Grove",
    category: "Village & Pastoral",
    mood: "A sun-drenched forest retreat along a winding dirt track",
    orientation: "landscape",
    width: 1400,
    height: 999,
    full: "assets/paintings/full/p-08.jpg",
    thumb: "assets/paintings/thumbs/p-08.jpg",
    palette: ["#2d5e2e", "#d3cf6d", "#5c5342", "#47786a"],
    description: [
      "Tall vertical trunks stand like quiet sentinels across a lush forest clearing where soft morning rays gild the thatched roof of a solitary cottage. Shadows stripe the thick emerald grass beside a curved earthen lane leading deeper into the cool teal mist of the woods.",
      "There are no figures to interrupt the calm—only the promise of fresh air, damp earth, and slow mornings far from the city. Rich layers of green and pale yellow give the canvas a gentle, restorative glow."
    ]
  },
  {
    id: "p-09",
    number: 9,
    title: "Reverie Above the Waterfall Valley",
    category: "Portraits & Heritage",
    mood: "Quiet contemplation framed by silk, jasmine, and blue peaks",
    orientation: "landscape",
    width: 1400,
    height: 958,
    full: "assets/paintings/full/p-09.jpg",
    thumb: "assets/paintings/thumbs/p-09.jpg",
    palette: ["#8f2633", "#cfa235", "#356588", "#506544"],
    description: [
      "Reclining comfortably in an intricately embroidered maroon and saffron sari adorned with gold necklaces and bangles, a woman holds two fragrant white blooms close, eyes half-closed in peaceful delight. A brass vessel brimming with rose petals rests quietly at her feet.",
      "Behind her unfolds a dramatic romantic panorama of blue mountains, a distant silver waterfall plunging down sheer cliffs, and a winding valley river vanishing into the haze. The composition echoes classic Indian narrative portraiture with a lush coastal sensitivity."
    ]
  },
  {
    id: "p-10",
    number: 10,
    title: "Pagoda Beneath the Snow Peak",
    category: "Landscapes & Coast",
    mood: "Crisp Himalayan air framing timber eaves and sunlit ice",
    orientation: "landscape",
    width: 1400,
    height: 937,
    full: "assets/paintings/full/p-10.jpg",
    thumb: "assets/paintings/thumbs/p-10.jpg",
    palette: ["#1e4f8c", "#dfe9f5", "#6a3b37", "#234a3c"],
    description: [
      "Against a clear, deep alpine sky, a towering snow-clad pyramid catches crisp morning light while rolling clouds drift gently through the chasm beneath. On a sheer forested crag to the right rises a multi-tiered red-timber pagoda ringed by slender evergreen pines.",
      "The contrast between cold sculpted ice and warm handcrafted architecture gives the composition tremendous vertical drama. Every shadowed ridge and crisp sunlit plane speaks to the hushed grandeur of high altitude."
    ]
  },
  {
    id: "p-11",
    number: 11,
    title: "Morning Drift Over the River Valley",
    category: "Landscapes & Coast",
    mood: "Pale lavender dawn spreading above emerald fields and water",
    orientation: "landscape",
    width: 1400,
    height: 929,
    full: "assets/paintings/full/p-11.jpg",
    thumb: "assets/paintings/thumbs/p-11.jpg",
    palette: ["#d8dfa9", "#5c8ab5", "#4c8b39", "#6a7b91"],
    description: [
      "Seen from an elevated hillside, a broad silvery river bends lazily through a patchwork of vivid green pastures and woodland ridges toward soft blue hills on the horizon. Faint wisps of hearth smoke curl upward from the trees beside a tiny solitary farmhouse nestled in the meadow.",
      "Overhead, pastel washes of lemon yellow, rose, and pale sky blue capture the gentle hush of early morning. Twin dark trees in the right foreground anchor the sweeping distance and draw the viewer across the tranquil valley."
    ]
  },
  {
    id: "p-12",
    number: 12,
    title: "Guardians of the Yakshagana Stage",
    category: "Portraits & Heritage",
    mood: "Resplendent crowns, bold kohl, and living coastal theatre",
    orientation: "portrait",
    width: 1034,
    height: 1400,
    full: "assets/paintings/full/p-12.jpg",
    thumb: "assets/paintings/thumbs/p-12.jpg",
    palette: ["#10448c", "#d5a423", "#a2232c", "#6c488a"],
    description: [
      "Two commanding figures from coastal Karnataka's traditional Yakshagana theatre gaze straight from a deep royal-blue stage backdrop. Elaborate striped and peacock-plumed headgear (mundasu and kirita), shimmering gilded breastplates, carved shoulder ornaments, and beaded necklaces radiate theatrical splendor.",
      "Starkly painted eyebrows, bold facial markings, and expressive eyes preserve the electrifying intensity of an all-night performance illuminated by oil lamps. This vibrant portrait is a heartfelt tribute to the artistry of folk performance."
    ]
  },
  {
    id: "p-13",
    number: 13,
    title: "Ceremonial Procession by the Lake",
    category: "Sacred & Temple",
    mood: "Festive drums, crimson parasols, and rhythmic temple steps",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-13.jpg",
    thumb: "assets/paintings/thumbs/p-13.jpg",
    palette: ["#a82430", "#d4a62e", "#5b89ab", "#4c8044"],
    description: [
      "Walking in lively formation along a verdant lakeside embankment, temple bearers carry an ornate embroidered umbrella and gleaming golden ritual crests ahead of two drummers clad in blue. Soft grey-pink monsoon clouds stretch across the sky behind a quiet distant shrine mirrored in still water.",
      "The warm crimson dhotis and flashes of brass vibrate against the cool misty greens and blues of the surrounding shoreline. Every stride captures the sound, dignity, and joyful pulse of a traditional festival day."
    ]
  },
  {
    id: "p-14",
    number: 14,
    title: "The Grand Temple Chariot (Rathotsava)",
    category: "Sacred & Temple",
    mood: "A sea of devotees beneath towering ribbons of magenta and gold",
    orientation: "portrait",
    width: 1049,
    height: 1400,
    full: "assets/paintings/full/p-14.jpg",
    thumb: "assets/paintings/thumbs/p-14.jpg",
    palette: ["#cf2d7b", "#e8c437", "#2d928f", "#9e5c47"],
    description: [
      "Towering above terracotta-roofed town lanes and green canopies, a colossal wooden temple chariot rises adorned in vivid horizontal bands of magenta, teal, yellow, and white garlands topped with fluttering pennants. Below, hundreds of closely gathered devotees move together along the street in a tapestry of living color.",
      "From a quiet nearby rooftop, two small figures pause to watch the joyous tide roll toward the distant hills under a pastel peach-and-blue sky. The elevated perspective captures the sheer wonder and communal energy of a coastal car festival."
    ]
  },
  {
    id: "p-15",
    number: 15,
    title: "Preparing the Village Chariot",
    category: "Sacred & Temple",
    mood: "Golden afternoon warmth along a quiet temple street",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-15.jpg",
    thumb: "assets/paintings/thumbs/p-15.jpg",
    palette: ["#d09a3c", "#2d6a4f", "#3a6ea5", "#7a4c32"],
    description: [
      "Before the crowds arrive, a rustic temple town glows under soft afternoon sunlight pouring between ochre plaster houses and tiled verandas. In the sandy square, women string fresh flower garlands while a mother leads her curious little daughter toward a tall emerald-roofed wooden chariot parked before the stone shrine.",
      "Blue mountain slopes lift into drifting white clouds in the distance, framing everyday village life against timeless sacred architecture. Warm shadows and natural gestures give the painting an inviting sense of memory and belonging."
    ]
  },
  {
    id: "p-16",
    number: 16,
    title: "Dusk Return Through Paddy Fields",
    category: "Village & Pastoral",
    mood: "Indigo ridges towering over humble thatched homes",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-16.jpg",
    thumb: "assets/paintings/thumbs/p-16.jpg",
    palette: ["#1e467a", "#3c7e35", "#6d5139", "#a3c0d1"],
    description: [
      "Along a narrow earthen bund cutting through bright emerald fields, a farmer wrapped in a deep blue shawl guides two cattle slowly homeward between whitewashed, thatch-roofed cottages. A lone dark tree stands beside the winding dusk path while cool mist gathers along the base of dramatic indigo mountain peaks.",
      "The rich saturation of green grass and slate-blue sky conveys the fresh stillness right before twilight settles over rural India. It is a tender celebration of daily labor and quiet harmony with the land."
    ]
  },
  {
    id: "p-17",
    number: 17,
    title: "Soft Sunrise Over the Gorge",
    category: "Landscapes & Coast",
    mood: "Delicate watercolor glow cradling a calm mountain bend",
    orientation: "portrait",
    width: 1049,
    height: 1400,
    full: "assets/paintings/full/p-17.jpg",
    thumb: "assets/paintings/thumbs/p-17.jpg",
    palette: ["#f6e16b", "#5c8bbd", "#478b59", "#695591"],
    description: [
      "A gentle lemon-gold sunrise rises softly through the saddle between layered blue-green peaks, casting pearlescent reflections across a placid river curving into the foreground. A quiet footpath shaded in muted violet skirts the grassy water's edge toward the misty forested slopes.",
      "Feathery transitions and restrained tonal harmony give this vertical composition an airy, meditative calm. It reads like a deep breath taken in cool mountain air at dawn."
    ]
  },
  {
    id: "p-18",
    number: 18,
    title: "Sanctuary on the Still Water",
    category: "Sacred & Temple",
    mood: "A salmon-pink shrine mirrored beside a distant waterfall",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-18.jpg",
    thumb: "assets/paintings/thumbs/p-18.jpg",
    palette: ["#d8946e", "#1e61b0", "#3b8055", "#76a29d"],
    description: [
      "Resting upon a stepped plinth right at the edge of a glassy lake, a sculpted warm-ochre and terracotta temple shikhara glows between soft morning mist and deep cobalt clouds. Beyond the lush bank to the right, twin silver ribbons of a distant waterfall slip quietly into the forested cove.",
      "Rippling water repeats every sunlit arch and cornice with dreamy softness, uniting earth, water, and architecture in serene balance. The painting invites peaceful reflection and unhurried viewing."
    ]
  },
  {
    id: "p-19",
    number: 19,
    title: "Bullock Cart Along the Misty Valley",
    category: "Village & Pastoral",
    mood: "Sunbeams piercing highland clouds over a morning harvest path",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-19.jpg",
    thumb: "assets/paintings/thumbs/p-19.jpg",
    palette: ["#6d85a6", "#467d39", "#8c5b32", "#dfe2b5"],
    description: [
      "A lone farmer in a crimson turban walks steadily beside a single brown bullock drawing a covered timber cart along rutted tracks through dewy green crops. A faint veil of ground mist separates the bright meadow from blue-slate rolling hills rising into radiant clouds broken by soft rays of sunlight.",
      "The deliberate horizontal pacing and authentic rustic detail evoke early mornings in the Western Ghats, where work begins gently alongside the waking mist."
    ]
  },
  {
    id: "p-20",
    number: 20,
    title: "Smile Beneath the Palm Umbrella",
    category: "Portraits & Heritage",
    mood: "Radiant childhood joy framed by woven coastal craft",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-20.jpg",
    thumb: "assets/paintings/thumbs/p-20.jpg",
    palette: ["#008fa6", "#8c723f", "#145385", "#c84673"],
    description: [
      "Set against a luminous bokeh-like wash of deep cerulean and teal, a young girl in a bright turquoise top smiles joyfully as she grips the bamboo handle of a large traditional woven palm-leaf umbrella. Sunlight filters lightly across the concentric bamboo ribs behind her, forming an earthy halo.",
      "Warm skin tones, a pink bangle, and sparkling eyes create an instant, affectionate connection with the viewer. This portrait lovingly preserves both the sparkle of youth and the beauty of coastal craftsmanship."
    ]
  },
  {
    id: "p-21",
    number: 21,
    title: "Dolphins at the Golden Horizon",
    category: "Landscapes & Coast",
    mood: "Joyful movement leaping across sunset ripples",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-21.jpg",
    thumb: "assets/paintings/thumbs/p-21.jpg",
    palette: ["#f5a623", "#254e9c", "#423a73", "#8593a6"],
    description: [
      "Two sleek dolphins arc gracefully above deep violet-blue ocean swells, framed by a blazing amber sunset radiating upward through dramatic billowing clouds. Sparkling arcs of sea spray trail cleanly off their curving backs as light glides along their smooth flanks.",
      "The sweeping contrast between cool sculpted wave shadows and fiery golden light charges the seascape with exhilaration, freedom, and coastal wonder."
    ]
  },
  {
    id: "p-22",
    number: 22,
    title: "Dawn Grazing by the Pond",
    category: "Village & Pastoral",
    mood: "Quiet companionship under soft rose-and-blue skies",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-22.jpg",
    thumb: "assets/paintings/thumbs/p-22.jpg",
    palette: ["#4a7eb5", "#d9c28c", "#4f5e59", "#9e3131"],
    description: [
      "At daybreak, a water buffalo and her young calf step gently along a mossy bank overlooking a narrow puddle mirroring pale clouds and distant hills. A young herder in a muted red shirt follows calmly at their heel as the first golden sliver of sun clears the horizon.",
      "Delicate rim lighting separates the dark muscular silhouettes from the foggy pasture behind them, lending quiet tenderness to an unassuming rural scene."
    ]
  },
  {
    id: "p-23",
    number: 23,
    title: "Mother's Warmth",
    category: "Portraits & Heritage",
    mood: "An intimate portrait of laughter, tenderness, and closeness",
    orientation: "portrait",
    width: 1049,
    height: 1400,
    full: "assets/paintings/full/p-23.jpg",
    thumb: "assets/paintings/thumbs/p-23.jpg",
    palette: ["#4a587e", "#d2a27c", "#9da5b5", "#3b2c25"],
    description: [
      "Against a calm muted slate-blue studio background, a mother leans gently inward to kiss the soft cheek of her delighted baby. The child's wide bright eyes and open-mouthed laugh radiate pure warmth and security beside her delicate lace collar and gathered dark hair.",
      "Soft blended brushwork captures gentle skin tones and emotional immediacy without unnecessary ornament. Everything extraneous falls away to honor the timeless bond between mother and child."
    ]
  },
  {
    id: "p-24",
    number: 24,
    title: "Boatman of the Waterfall Gorge",
    category: "Landscapes & Coast",
    mood: "A solitary wooden skiff drifting below mist-wrapped cliffs",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-24.jpg",
    thumb: "assets/paintings/thumbs/p-24.jpg",
    palette: ["#2a516c", "#4b7b59", "#8ea7bf", "#d5c7a3"],
    description: [
      "Rising sheer above dark emerald water, monumental misty canyon walls send slender silver waterfalls cascading down mossy ledges into the quiet basin below. In the center foreground, a lone oarsman poles a simple wooden boat with a seated passenger toward the gleaming reflections under a softly clearing sky.",
      "The grand scale of rock and mist dwarfs the tiny vessel, emphasizing both nature's quiet majesty and the serene courage of travelers moving peacefully across it."
    ]
  },
  {
    id: "p-25",
    number: 25,
    title: "Portrait in the Crimson Turban",
    category: "Portraits & Heritage",
    mood: "Dignified resolve framed by bold folds of scarlet cloth",
    orientation: "portrait",
    width: 1049,
    height: 1400,
    full: "assets/paintings/full/p-25.jpg",
    thumb: "assets/paintings/thumbs/p-25.jpg",
    palette: ["#a82722", "#e0ded9", "#5c656c", "#748b4f"],
    description: [
      "Set against a soft suggestion of sandy track and palms, a charismatic rural elder meets the viewer's gaze directly from beneath a vividly folded crimson turban. Silver hoop earrings, a proud curled mustache, weathered creases around expressive eyes, and a brass-tipped walking staff lend quiet authority to his likeness.",
      "His raised hand feels caught mid-thought or conversation, giving the portrait a living, human immediacy. Rich warm reds play cleanly against crisp white cotton and muted smoky grey."
    ]
  },
  {
    id: "p-26",
    number: 26,
    title: "Radha and Krishna Under the Full Moon",
    category: "Sacred & Temple",
    mood: "Flute melodies echoing softly across a midnight grove",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-26.jpg",
    thumb: "assets/paintings/thumbs/p-26.jpg",
    palette: ["#0d1b3e", "#941d3c", "#1b589c", "#d8b44c"],
    description: [
      "Illuminated by a luminous full moon and a flowering branch sweeping in from the right, Krishna raises his golden flute while Radha stands close beside him holding a painted clay pot. Deep midnight indigo encloses the pair alongside the quiet silhouette of a white cow emerging softly from shadow.",
      "Jeweled crowns, peacock feathers, crimson drapery, and electric-blue silk glow vividly against the dark nocturnal field. The painting conveys the lyrical devotion and timeless romance of classic Indian iconography."
    ]
  },
  {
    id: "p-27",
    number: 27,
    title: "Night Lights Above the Sea Temple",
    category: "Sacred & Temple",
    mood: "Strings of golden bulbs glimmering beside a moonlit ocean",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-27.jpg",
    thumb: "assets/paintings/thumbs/p-27.jpg",
    palette: ["#274c7e", "#f0b94b", "#8a7545", "#c8d5e3"],
    description: [
      "Perched high above a darkening tropical coast, a towering temple dome glitters with concentric tiers of warm festival lights while small silhouetted families stroll along its illuminated parapet. Across the misty palms below, the full moon casts a shimmering silver pathway over the quiet Arabian Sea.",
      "Deep twilight blues wrap softly around the glowing amber shrine, capturing the nostalgic enchantment of coastal Karnataka festival nights spent listening to the ocean breeze."
    ]
  },
  {
    id: "p-28",
    number: 28,
    title: "Golden Climb to the Ridge Shrine",
    category: "Sacred & Temple",
    mood: "Warm sunrise brushstrokes illuminating terraced hills",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-28.jpg",
    thumb: "assets/paintings/thumbs/p-28.jpg",
    palette: ["#e5c158", "#588c91", "#5a7c32", "#a07d56"],
    description: [
      "A painterly companion study of the hilltop shrine, rendered with bolder visible brushwork and sweeping terraced ridges spiraling down into a misty valley. Golden morning rays catch the steep carved rock steps winding up between bright mossy trees to the quiet sanctum overlooking the cliffs.",
      "Compared to its crisp counterpart, this interpretation embraces softer edges and atmospheric light, letting sky, stone, and foliage melt into a single luminous hymn to dawn."
    ]
  },
  {
    id: "p-29",
    number: 29,
    title: "Headland Above the Quiet Bay",
    category: "Landscapes & Coast",
    mood: "Misty coastal calm where green cliffs meet pale sea",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-29.jpg",
    thumb: "assets/paintings/thumbs/p-29.jpg",
    palette: ["#5c88ab", "#335c47", "#d8d18c", "#6c7a89"],
    description: [
      "Viewed from a grassy hilltop ridge, a sweeping wooded promontory curves softly around a sheltered silver bay dotted with a solitary distant islet. Soft lemon-and-slate clouds stretch across the expansive coastal horizon, bathing dense treetops in cool blue-green serenity.",
      "There is a gentle meditative stillness in the understated brushwork—a portrait of the Konkan or Gokarna coastline just before the morning heat begins to lift the sea haze."
    ]
  },
  {
    id: "p-30",
    number: 30,
    title: "Evening Shore & Fishing Boats (Framed Study)",
    category: "Landscapes & Coast",
    mood: "Pastel dusk lingering over gentle breakers and orange flags",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-30.jpg",
    thumb: "assets/paintings/thumbs/p-30.jpg",
    palette: ["#e8c5b5", "#5a7fa6", "#a8835c", "#d95b2b"],
    description: [
      "Photographed framed on a soft gallery wall, this gentle coastal scene gazes across warm golden sand toward dark wooden fishing boats flying bright saffron pennants. Small figures wander along the receding waterline and wade into creamy evening foam framed by soft coastal hills under pastel peach-and-blue clouds.",
      "The quiet proportions and natural light evoke unhurried childhood evenings by the sea, watching the sky turn rose and lilac over the rhythmic hush of waves."
    ]
  },
  {
    id: "p-31",
    number: 31,
    title: "White Dome Overlooking the Coast",
    category: "Sacred & Temple",
    mood: "Pastel dawn wrapping a cliffside shrine and curving beach",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-31.jpg",
    thumb: "assets/paintings/thumbs/p-31.jpg",
    palette: ["#7ba1c9", "#e5c89e", "#608065", "#4c5f8a"],
    description: [
      "A serene whitewashed domed shrine stands sentry on a grassy bluff high above a long sweeping crescent of beach lined with tiny red-roofed coastal homes and palm groves. Pale lavender shadows rest softly across its stone masonry as morning light reflects gently over curving turquoise waves.",
      "Painted in delicate airy strokes of periwinkle, cream, and sage, the scene radiates timeless coastal stillness—where sacred architecture gazes endlessly out over the horizon."
    ]
  },
  {
    id: "p-32",
    number: 32,
    title: "Lighting the Evening Lamps",
    category: "Sacred & Temple",
    mood: "Warm hospitality, golden silk, and reflections of home",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-32.jpg",
    thumb: "assets/paintings/thumbs/p-32.jpg",
    palette: ["#c48f2e", "#5e3d6b", "#9e2b25", "#2d6a4f"],
    description: [
      "Clad in a shimmering gold and emerald silk sari, a smiling woman kneels gracefully upon a polished floor to kindle the tall brass deepa resting on a colorful circular mat. A delicate geometric kolam adorned with tiny clay diyas glows in the right foreground while flame reflections stretch softly across the room.",
      "Behind her, a decorated home shrine framed in floral garlands adds a quiet festive intimacy. The golden glow on her face and hands captures the warmth, peace, and blessing of traditional evening prayers."
    ]
  },
  {
    id: "p-33",
    number: 33,
    title: "Ferry to the Flooded Mandapa",
    category: "Sacred & Temple",
    mood: "Magenta hills and golden twilight mirroring an ancient pavilion",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-33.jpg",
    thumb: "assets/paintings/thumbs/p-33.jpg",
    palette: ["#9e356d", "#e8d66b", "#2d637d", "#756a5d"],
    description: [
      "Against dramatic rose-magenta ridges and a sweeping twilight sky painted in violet and butter yellow, a lone boatman poles a small wooden skiff carrying three quiet passengers past a submerged stone temple mandapa. Stepped stone ledges catch the last warm rays of day while rippling water breaks their reflection into gold and emerald.",
      "Bold expressive color transforms this historic riverside moment into a poetic visual memory—suspended peacefully between water, light, and antiquity."
    ]
  },
  {
    id: "p-34",
    number: 34,
    title: "Evening Shore & Fishing Boats",
    category: "Landscapes & Coast",
    mood: "Full edge-to-edge coastal twilight along the Arabian Sea",
    orientation: "landscape",
    width: 1400,
    height: 1049,
    full: "assets/paintings/full/p-34.jpg",
    thumb: "assets/paintings/thumbs/p-34.jpg",
    palette: ["#d9a7b0", "#4d789e", "#9e794c", "#e05a28"],
    description: [
      "This full uncropped view of the coastal dusk scene immerses the viewer right along the damp sand beneath pastel peach and sky-blue ribbons sweeping across the heavens. Crisp details shine in the wooden grain of the moored boats, their bright saffron flags waving softly, and the gentle reflections beneath two silhouettes wading in the white surf.",
      "Distant green hills cradle the bay in calm closure, turning a simple seaside walk into a serene ode to light, tide, and quiet companionship."
    ]
  }
];
