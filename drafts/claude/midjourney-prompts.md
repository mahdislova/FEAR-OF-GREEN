# The Green Gallows: Midjourney prompt book

**Status: proposal, not canon.** Every dossier in `characters/` still reads "Look: to be written", except for a few fixed details (listed per character). Any face, hair colour, build or costume detail below that isn't marked **[canon]** is Claude's suggestion. If the writer finalizes a look, it goes into that character's dossier, and these prompts should then be brought into line with it.

Written for Midjourney v7. Everything after `--` is a parameter. Paste one prompt block at a time.

---

## 0. How to use this book

**The style anchor.** Every prompt ends with the same visual DNA, so the whole set reads as one show. If you want shorter prompts, generate one hero frame you love (e.g. W1, the Works), then add `--sref <that image URL>` to everything else and drop the style tail.

**Style tail (append to any prompt):**
> cinematic still from a prestige gothic period drama, London 1889, the only light source is a sickly green-white gaslight glow, deep crushed blacks, cold teal shadows, practical light, anamorphic lens, shallow depth of field, 35mm film grain, volumetric fog, painterly realism, muted palette of soot, bone and verdigris with a single accent of colour

**Parameters, by use:**
| Use | Parameters |
| --- | --- |
| Wide establishing / key art | `--ar 21:9 --style raw --s 250 --v 7` |
| Scene stills | `--ar 16:9 --style raw --s 200 --v 7` |
| Character portraits | `--ar 2:3 --style raw --s 150 --v 7` |
| Posters | `--ar 2:3 --s 400 --v 7` |
| Exploration (looser) | add `--chaos 20` |

**Keeping a character consistent.** Once you have a face you like, use it as an omni reference: `--oref <image URL> --ow 100` (raise to 200–300 to hold the face harder; lower it if the costume is being copied too rigidly). Midjourney doesn't know our names, so every prompt describes the person; the names are only for you.

**Rules the images must keep (from canon):**
- The light is **green-white**, never emerald neon. It lights everything; it's sickly, not pretty.
- **Morgana** is never fully seen until late in the season: show her as a silhouette in the pod, a palm on frosted glass, an eye. (Full-reveal prompts are in their own section, marked late-season.)
- **The ship** is never seen whole until the finale: until then, only fragments built into the Works machinery.
- **The stepfather is never shown.** At most, the back of a man's head, a belt buckle, a floorboard.
- **The Lost One** looks like Miriam as she was in the river, held exactly so by the cold, with frost at her cuffs and lips when she feels too much. She bleeds from the nose after a burst.
- **Nathaniel** has two fingers of his right hand missing **from Episode 7 on**. Earlier images show him whole.

---

## 1. The world

### W1. The Harding Works over Tyburn (hero establishing shot)
> A colossal Victorian power works built over the old Tyburn gallows field at night, iron and soot-black brick cathedral of industry, chimneys venting pale green vapour, enormous riveted pipes plunging into the earth, a faint green-white glow leaking from vents in the ground like breath, the stump of an old gallows beam preserved in the forecourt, wet cobbles reflecting green, a lone lamplighter dwarfed at the gates, fog rolling across Oxford Street, ominous, monumental --ar 21:9 --style raw --s 250 --v 7

### W2. London lit green (the city skyline)
> Aerial view over London rooftops in November 1889 at dusk, thousands of street lamps glowing an eerie green-white instead of gold, the dome of St Paul's silhouetted, the Thames a black ribbon with green reflections, chimney smoke drifting through green haze, the glow brightest in the wealthy West and thinning to darkness in the East End, a city running on something unnatural, epic, melancholy --ar 21:9 --style raw --s 250 --v 7

### W3. The Ring (the lamp grid under the streets)
> Underground Victorian conduit tunnel beneath London, brick vaulted ceiling, a thick glass-and-brass pipe running its length carrying a slow-pulsing green-white liquid light, valve wheels and district labels stencilled on iron plates (MAYFAIR, WHITECHAPEL, SHADWELL), an engineer with a hand lamp checking a gauge, condensation dripping, the light flickering unevenly as if it's tired --ar 16:9 --style raw --s 200 --v 7

### W4. The core and the pod (early-season version: Morgana unseen)
> Deep beneath a Victorian works, a vast circular chamber of iron and ancient alien metal fused together, at its centre a tall frosted cryogenic pod made of something not of this world, smooth and organic and veined, wrapped in Victorian brass clamps, rivets and draining pipes that carry glowing green-white light upward, the glass completely frosted over, only the faint shadow of a slender figure inside, a single handprint melted on the frost from the inside, engineers tiny on the gantries above, cathedral scale, sacrilegious, cold breath in the air --ar 21:9 --style raw --s 250 --v 7

### W5. The draw room and the cleaning wheel
> Victorian industrial draw room, a huge iron spoked wheel like a mill wheel set into the floor, brass gauges, pressure dials falling, green light pulsing through glass tubes into the ceiling, steam, core guards in dark coats with lanterns, an iron catwalk, the mechanism half Victorian engineering and half smooth alien metal grown into it --ar 16:9 --style raw --s 200 --v 7

### W6. Gin Lane and the East End
> A narrow East End slum street in 1889, Gin Lane, leaning tenements, laundry lines frozen stiff, the street lamps dimmer here and failing, flickering green, children in rags around a brazier, a gin shop's window glowing, rime on the cobbles, the old cracked lamp housings strapped with iron bands, poverty and cold, beautiful and grim --ar 16:9 --style raw --s 200 --v 7

### W7. Gin Lane after the blast (Ep 6 tag / Ep 7)
> A London slum street the morning after a catastrophic explosion, a smoking crater where a lamp housing and half a tenement block stood, shattered green glass glittering everywhere like frost, surviving houses sheathed in ice, people frozen mid-step, a woman kneeling in the snow over a covered body, Lantern Guards in long coats with green lanterns holding back a crowd, grey dawn light, the only colour the faint green glow still bleeding from broken pipes, devastating, quiet --ar 21:9 --style raw --s 250 --v 7

### W8. Harding House, Mayfair
> Exterior of a grand Mayfair townhouse at night, white stucco, tall windows glowing green-white from within, wrought iron railings, a black carriage waiting, a footman with an umbrella, a family crest carved above the door, rain, everything rich and immaculate and slightly cold --ar 16:9 --style raw --s 200 --v 7

### W9. The study at Harding House (where Jamie dies)
> A dark Victorian gentleman's study, walls of leather books, a mahogany desk, a green-shaded gaslight casting pools of light, frost spreading across the window glass and the desk from one point, a shattered ornate metal ornament on the rug, glittering pieces of strange silvery alien alloy, a decanter knocked over, something terrible just happened here --ar 16:9 --style raw --s 200 --v 7

### W10. The servants' stair
> A narrow, steep Victorian servants' staircase lit by a single green oil lamp, worn wooden treads, a bell board on the wall with brass bells labelled for each room, peeling paint, the heart of the hidden house beneath the grand one, claustrophobic, intimate --ar 2:3 --style raw --s 150 --v 7

### W11. Nathaniel's workshop
> A cramped Victorian inventor's workshop in a Clerkenwell attic, workbench crowded with brass lenses, gears, half-built mechanical gauntlets, drawings pinned to the walls, a strange cold-sink device in the corner made of brass coils and frosted pipes, breath visible in the air, green lamp light, ink stains everywhere, tools hung neatly, the room of a genius who doesn't know why he's a genius --ar 16:9 --style raw --s 200 --v 7

### W12. The Shadwell laundry (the Vykra)
> Interior of a vast Victorian riverside laundry in Shadwell at night, steam rolling off copper tubs, wet sheets hanging in long white curtains, women working with sleeves rolled up and knives at their belts, a single old woman seated in a high-backed chair at the far end like a throne, green lamplight through the steam, shadows behind the linen, a den of spies disguised as honest work --ar 16:9 --style raw --s 200 --v 7

### W13. Newgate, the hill prison
> A massive prison carved into the face of a great white chalk hill at the edge of Victorian London, tiers of cell galleries cut into the cliff, iron walkways, a transfer tower that drops between levels, a moving stair, an upland railway line curving up to the gates, guards with green lanterns patrolling, a man with mechanical lantern wings gliding down toward the valley freight line, moody stormy sky, epic scale --ar 21:9 --style raw --s 250 --v 7

### W14. Blackwood Bridge at night (Ep 1)
> An old stone bridge over the black Thames at night, fog thick on the water, a single green lamp on the parapet, the arch beneath in deep shadow, a narrow stair leading down to the water, the river moving fast and cold, a red wool mitten caught on the stone rail, silence and dread --ar 16:9 --style raw --s 200 --v 7

### W15. Lambrick House
> Interior of an old-money coal baron's mansion, heavy dark wood panelling, a roaring coal fire, the only warm orange light in a world of green, oil portraits of stern ancestors, coal dust in the creases of the leather chairs, a great ledger open on a desk, wealth built from the earth --ar 16:9 --style raw --s 200 --v 7

### W16. The Harding woods, c. 1780 (Ep 1 cold open)
> A dark English forest at night in 1780, trees snapped and burned in a long scar, a crashed vessel half-buried in the earth, smooth seamless pale metal unlike anything human, steam rising, faint light pulsing deep inside it, a man in an 18th-century greatcoat holding up a tin lantern, its beam finding a slender pale hand in the wreckage, awe and greed --ar 21:9 --style raw --s 250 --v 7

### W17. Hargrave frozen (Ep 8 cold open)
> An 18th-century English village frozen solid in a single night, thatched cottages encased in thick blue-white ice, villagers frozen mid-step in the lane, a dog frozen mid-bark, a well with ice spilling over its edge like a waterfall caught still, dawn breaking pale, one small child in an oversized adult's greatcoat standing alone in the middle of it, haunting --ar 21:9 --style raw --s 250 --v 7

### W18. The clock card
> Title card typography, the words "THE LIGHT HAS 49 DAYS" in elegant Victorian serif letters glowing faint green-white, etched as if into frosted glass, black background, thin frost creeping at the edges, minimal --ar 16:9 --style raw --s 100 --v 7

*(Change the number per episode.)*

---

## 2. Factions and objects

### F1. The Royal Lantern Guard
> A squad of Victorian elite guardsmen in long dark military greatcoats with brass fittings, each carrying a glowing green lantern on a pole and a mechanical gauntlet on one arm, tether hooks on their belts, leaping between rooftops in the fog, one mid-air on spring-loaded leap boots, a lantern rifle across a back, disciplined and dangerous --ar 16:9 --style raw --s 200 --v 7

### F2. The Vykra glove (the knot)
> Extreme close-up of a woman's worn black leather glove turned inside out, a small intricate knot stitched in dark red thread inside the cuff, a needle still through it, candlelight, hands with calloused knuckles holding it, secret sign of a guild of women spies --ar 4:5 --style raw --s 150 --v 7

### F3. The ornament (a piece of the ship)
> An ornate object that looks like a Victorian mantel ornament but is a piece of alien containment technology, smooth silver-grey alloy with impossible seamless curves, Victorian brass filigree added around it to disguise it, faint light swimming inside like something alive and trapped, resting under a glass dome on a velvet cushion --ar 1:1 --style raw --s 200 --v 7

### F4. The Harding book (Alistair's cipher)
> An 18th-century leather-bound journal lying open, pages dense with a hand-written cipher of strange symbols mixed with technical diagrams of an alien pod and drawing tubes, faded brown ink, a small blood stain on one page, a candle and a magnifying lens beside it --ar 4:5 --style raw --s 150 --v 7

### F5. Byron's protection ring
> Close-up of an old man's hand wearing a heavy silver ring set with a cloudy pale stone, the stone faintly glowing green from within, the edge of a butler's starched cuff, dark background --ar 1:1 --style raw --s 150 --v 7

### F6. The protection ring firing (Ep 6 / 7)
> An elderly butler standing in the heart of an explosion, a shell of crystal blooming from his ring and closing around his body like translucent quartz petals, fire and green light and flying debris breaking against it, his face calm inside, the street behind him blowing apart --ar 16:9 --style raw --s 250 --v 7

### F7. Glim (the undercity drug)
> A dim East End den, a young man with green-tinged eyes and powder on his lips listening with his head against the wall as if he hears something weeping under the floor, a twist of paper of glowing green dust on the table, haunting --ar 16:9 --style raw --s 200 --v 7

---

## 3. The characters

Each character gets a **definitive portrait** (casting reference, `--ar 2:3`) and one or two **dynamic** frames. Canon details are marked **[canon]**; everything else is a proposal.

### Nathaniel Harding: 21, second son, gauntlet engineer
**Canon:** awkward, ink-stained, better with brass than people. From Ep 7, two fingers of his right hand are gone.
**Proposed look:** lean, dark untidy hair, pale, sharp intelligent features, shadows under the eyes, waistcoat buttoned wrong.

**Portrait**
> Portrait of a 21-year-old Victorian gentleman engineer, lean and pale, untidy dark hair falling over his forehead, sharp intelligent face with tired shadowed eyes, ink stains on his fingers and jaw, shirtsleeves rolled, brass-rimmed magnifying loupe pushed up on his head, waistcoat buttoned one hole crooked, a half-built mechanical gauntlet in his hands, green workshop lamp light on one side of his face, haunted and brilliant --ar 2:3 --style raw --s 150 --v 7

**Dynamic: the misfire (Ep 1)**
> A young Victorian engineer at a grand exhibition demonstrating a brass mechanical gauntlet on his arm, it misfires in a burst of green-white sparks and smoke, the crowd of top hats and silk dresses recoiling and laughing, one young woman in the crowd not laughing, his face mortified, chandelier light --ar 16:9 --style raw --s 200 --v 7

**Dynamic: after Ep 7**
> A young Victorian man sitting on a cellar step in the dark, his right hand bandaged with two fingers missing, frost burns up his wrist, a young woman's burned hand held in his ruined one, faces close, only a candle, grief and tenderness --ar 16:9 --style raw --s 200 --v 7

### Alice Bounds: 20, glim-runner, Vykra knife
**Canon:** the Vykra knot stitched inside her glove. Counts fence posts when afraid.
**Proposed look:** small, wiry, quick; dark hair cropped roughly or pinned back; a sharp, watchful face; men's boots, a patched coat, a knife.

**Portrait**
> Portrait of a 20-year-old working-class woman from Victorian London's East End, wiry and small, sharp watchful face with a hard jaw and eyes that never stop moving, dark hair pinned back roughly with loose strands, patched wool coat too big for her, fingerless black leather gloves, a slim knife in her hand held low, scuffed men's boots, green street lamp light from above, defiant and wary, someone who has never been protected --ar 2:3 --style raw --s 150 --v 7

**Dynamic: the rooftop run**
> A young woman thief running across wet slate rooftops of the East End at night, coat flaring, leaping a gap between buildings, green-lit city below in the fog, a Lantern Guard's lantern beam sweeping after her, motion blur, adrenaline --ar 21:9 --style raw --s 250 --v 7

**Dynamic: the knife at Grise's throat (Ep 6)**
> In a steaming Victorian laundry a young woman holds a knife to the throat of an old woman seated in a high-backed chair, the young woman shaking with fury, the old woman calm and almost amused, wet sheets hanging around them, green lamp light through the steam, tense --ar 16:9 --style raw --s 200 --v 7

### The Lost One: Morgana's child, wearing Miriam
**Canon:** Miriam as she was in the river, held exactly so by the cold. Frost at the cuffs and lips when she feels too much. Won't take off Miriam's red mittens. A nosebleed after every burst. Kills by touch.
**Proposed look:** Miriam's face, but too still; lips faintly blue; wet hair that never dries; eyes that hold something far older; she doesn't blink enough.

**Portrait**
> Portrait of a young Victorian woman of 24 who drowned and is not quite alive, beautiful hard face held perfectly still as if preserved in ice, skin very pale with a faint blue tinge at the lips, dark hair damp and clinging as if just pulled from a river, delicate frost crystals forming at her lips and at the cuffs of her worn coat, red knitted wool mittens on her hands, eyes that look ancient and newborn at once, a single thin line of blood from one nostril, cold mist around her, the only warm colour in the frame is the red of the mittens, uncanny and heartbreaking --ar 2:3 --style raw --s 150 --v 7

**Dynamic: the market (Ep 3)**
> In a crowded Victorian street market a young woman in red mittens raises a hand and a wave of frost explodes outward from her, freezing a fruit stall, oranges cracking in ice, a man thrown back frozen, people screaming and scattering, green lamp light, her face terrified of herself, blood running from her nose --ar 21:9 --style raw --s 250 --v 7

**Dynamic: the stair (Ep 7)**
> A young woman in a worn coat and red wool mittens sitting alone on a dark tenement stair at night, waiting outside a door she has no key for, frost slowly creeping up the banister from where her hand rests, the window behind her showing a burning street, lonely, patient --ar 2:3 --style raw --s 150 --v 7

**Dynamic: "I choose the cold with you" (Ep 10)**
> A young woman in red mittens on a frozen London street at dawn, looking up at an immense alien light in the clouds, then back over her shoulder at another young woman reaching for her hand, the city dark behind them, snow falling, a choice being made --ar 21:9 --style raw --s 250 --v 7

### Miriam Bounds: 24, Alice's sister (alive; Ep 1 and cold opens)
**Canon:** hard, quick, funny. Red mittens. Jamie's lover. Dies on Blackwood Bridge.
**Proposed look:** older, taller and warmer-faced than Alice; same jaw; a grin that's half threat.

**Portrait**
> Portrait of a 24-year-old Victorian woman spy, tall and confident, hard quick face with a crooked grin, windburned cheeks, dark hair under a knitted cap, worn coat, red knitted wool mittens, a knife hilt at her belt, half an orange in one hand, green street lamp light, alive and reckless and loved --ar 2:3 --style raw --s 150 --v 7

**Dynamic: the fall (Ep 1)**
> A young woman in red mittens falling backward over the parapet of a stone bridge into the black Thames at night, fog, a single green lamp, a dark hooded figure in the shadows of the bridge backing away, face unseen, on a stair below a second young woman watching frozen, devastating, silent --ar 21:9 --style raw --s 250 --v 7

### Nixon Hargrave: 23, the youngest Lantern-Captain
**Canon:** Lantern-Captain; raised below stairs by Ada; Eldgard's right hand; holds the keys to the house. From Ep 10, his uncle's spectacles, mended with Ada's thread.
**Proposed look:** broad-shouldered, upright, clean-shaven, close-cut fair hair, a face trained to show nothing; a Guard greatcoat with captain's brass; a ring of keys.

**Portrait**
> Portrait of a 23-year-old Victorian military captain of an elite lantern guard, broad-shouldered and upright, close-cropped fair hair, clean-shaven, a handsome working-class face held carefully neutral, eyes that want approval, long dark greatcoat with polished brass captain's insignia, a green lantern in one hand, a heavy ring of house keys at his belt, green light, loyalty and doubt --ar 2:3 --style raw --s 150 --v 7

**Dynamic: the dawn raid (Ep 7)**
> Victorian lantern guardsmen storming a workshop attic at dawn, a captain on the rooftop opposite watching through the window, a net of crackling green-white light being thrown, frost erupting inside the room, a young man diving under the net, shattered glass, chaos --ar 21:9 --style raw --s 250 --v 7

**Dynamic: the last Hargrave (Ep 10)**
> A young guard captain in a soot-stained greatcoat standing in a dark ruined London street, wearing a dead man's old wire spectacles mended with a thread, holding his lantern up as other guardsmen gather behind him, the city without light, resolve --ar 2:3 --style raw --s 150 --v 7

### Eldgard Harding: 58, Keeper of the core
**Canon:** the aura's most loyal and comfortable servant. Mesmerised Nathaniel with a swinging lantern. Ends sealed alive in crystal.
**Proposed look:** tall, silver-haired, immaculate, a beautiful voice; frock coat, a Harding signet; never raises it.

**Portrait**
> Portrait of a 58-year-old Victorian industrial patriarch, tall and immaculate, silver hair swept back, neatly trimmed silver beard, calm grey eyes, black frock coat, high collar, a heavy signet ring, standing at a window overlooking a green-lit city with hands clasped behind his back, his face lit from below by green light, reasonable, warm, utterly ruthless --ar 2:3 --style raw --s 150 --v 7

**Dynamic: the mesmerism, 1873 (Ep 6 reveal)**
> A Victorian nursery at night, a tall man in a frock coat crouching before a frightened five-year-old boy in a nightshirt, slowly swinging a small green lantern on a chain before the child's eyes, the boy's face going slack, deep shadows, the light leaving trails, a terrible tenderness --ar 16:9 --style raw --s 200 --v 7

**Dynamic: sealed in crystal (Ep 10)**
> A silver-haired Victorian gentleman sealed upright inside a block of glowing green-white crystal beside an empty open cryogenic pod, deep underground, his eyes still open and moving, his hand raised as if about to speak, Royal Engineers with lanterns finding him, horror --ar 2:3 --style raw --s 200 --v 7

### Josephine Harding: 50, the matriarch, ex-Vykra
**Canon:** outside the aura; does everything fully awake. Burns her Vykra gloves (Ep 2). Takes the Harding pearls.
**Proposed look:** striking, controlled, dark-haired with grey streaks, a dancer's posture, gloves always on; the street still under the silk.

**Portrait**
> Portrait of a 50-year-old Victorian aristocratic matriarch, striking and controlled, dark hair with grey at the temples in an elegant coiffure, sharp cheekbones, dark silk gown buttoned to the throat, a long rope of pearls, black kid gloves, standing with the stillness of someone trained to fight, eyes that measure every exit, green candlelight, elegance hiding a knife --ar 2:3 --style raw --s 150 --v 7

**Dynamic: burning the gloves (Ep 2)**
> An elegant Victorian woman alone in a dark drawing room kneeling at a coal grate, feeding a pair of black leather gloves into the fire, a small red knot stitched inside one cuff curling in the flames, firelight on her face, no expression at all --ar 16:9 --style raw --s 200 --v 7

**Dynamic: downriver (Ep 10)**
> Two women in a small boat sliding down the black Thames at night, an old woman at the oars and an elegant older woman in a fine cloak holding a jewel case of pearls, the city dark behind them, a strange light high in the clouds, fog, escape --ar 21:9 --style raw --s 250 --v 7

### Jamie Harding: 25, the heir
**Canon:** immune to the aura; Miriam's lover; frees the child; dies of its wounds.
**Proposed look:** golden heir; handsome, open, impulsive; his father's height and his mother's eyes.

**Portrait**
> Portrait of a 25-year-old Victorian heir, handsome and golden, light brown hair, open warm face with a reckless smile, evening dress with loose white tie, a hothouse rose in his lapel, green chandelier light, the boy everyone loved, doomed --ar 2:3 --style raw --s 150 --v 7

**Dynamic: breaking the ornament (Ep 1)**
> A young Victorian gentleman in evening dress smashing an ornate silver ornament on a study desk with a fire poker, a blinding burst of cold white-green light and a shrieking shadow exploding out of it, frost blasting across the room, his face lit in terror and hope --ar 16:9 --style raw --s 250 --v 7

### Tamara Lambrick: 19, codebreaker, the heir nobody named
**Canon:** the only one who can break Alistair's cipher; relines Nixon's coat; kills Hector in the Gin Lane crater; named heir.
**Proposed look:** small, composed, severe dark dress, ink at her fingertips; very still; a face that's always working.

**Portrait**
> Portrait of a 19-year-old Victorian heiress and codebreaker, composed and very still, dark hair in a severe braided chignon, intelligent pale face, dark eyes that are always calculating, high-necked charcoal silk dress, ink on her fingertips, a pencil in one hand and a cipher page in the other, warm coal-fire light on one side and cold green light on the other, brilliant and underestimated --ar 2:3 --style raw --s 150 --v 7

**Dynamic: the crater (Ep 9 tag)**
> At night in a bomb crater in a ruined frozen slum street, a young woman in a dark cloak kneels to fasten the cuff of a dying man in an expensive coat, a bloody knife in her other hand, a big man with his hat in his hands standing at the crater's rim, snow falling, green light bleeding from broken pipes, cold and intimate --ar 21:9 --style raw --s 250 --v 7

**Dynamic: the wedding (Ep 8)**
> A Victorian society wedding in a cold candlelit church, the bride in ivory silk with a face like a closed door, the groom beside her with a bandaged hand, a handsome guard captain in uniform watching from the pews, an old man in a wheeled chair at the front, frost on the stained glass, beautiful and wrong --ar 21:9 --style raw --s 250 --v 7

### Hector Lambrick: 34, heir apparent, arch-nemesis
**Canon:** runs the coal empire for his dying father; wants London back on coal; dies in the Gin Lane crater.
**Proposed look:** big, handsome, ruddy, charming, beautifully tailored, a laugh that fills rooms; coal money worn loudly.

**Portrait**
> Portrait of a 34-year-old Victorian coal magnate's heir, big and handsome, ruddy complexion, thick dark hair and mutton-chop whiskers, an expensive tailored coat with a fur collar and gold watch chain, confident easy smile that doesn't reach his eyes, a cigar, warm orange coal-fire light, charm and entitlement --ar 2:3 --style raw --s 150 --v 7

**Dynamic: the hearing (Ep 4)**
> In the Victorian House of Lords a big confident man in a fine coat stands mid-speech holding up a sheet of figures, the green gas lamps along the walls flickering and dimming on cue, lords in ermine turning in alarm, an old duke in the front bench looking broken, dramatic --ar 21:9 --style raw --s 250 --v 7

### Lord Augustus Lambrick: 74, the dying founder
**Canon [look is written]:** a big man gone to bone in a wheeled chair by the fire, blanket over his knees, a rattle in his chest; his hands still black in the creases.

**Portrait**
> Portrait of a 74-year-old Victorian coal baron, once a huge man now wasted to bone, sitting in a wheeled invalid chair by a roaring coal fire, tartan blanket over his knees, large hands with coal dust still black in every crease and knuckle, sunken shrewd eyes, wisps of white hair, warm orange firelight, dying but still the most dangerous man in the room --ar 2:3 --style raw --s 150 --v 7

### Byron: 64, the Harding butler
**Canon:** wears a Harding protection ring. In Ep 9, his thirty-year-old guard's coat. Survives Gin Lane inside the ring's shield.
**Proposed look:** tall, spare, white-haired, a soldier's back under the livery; a face that has kept every secret in the house.

**Portrait**
> Portrait of a 64-year-old Victorian butler, tall and spare with a soldier's straight back, close-cut white hair, lined patient face, kind tired eyes, immaculate black tailcoat and white gloves, a heavy silver ring with a pale stone over one glove, standing in a dark hallway holding a green lamp, sixteen years of silence in his face --ar 2:3 --style raw --s 150 --v 7

**Dynamic: the entrance (Ep 9)**
> An old man in a faded thirty-year-old military greatcoat of a guard regiment bursting through a hidden stair door into a vast underground chamber, sword drawn, putting a younger guard into the wall, the alien pod glowing behind, the old soldier awake again --ar 16:9 --style raw --s 250 --v 7

### Ada Hargrave: about 60, head housekeeper
**Canon:** has polished the same lamps for forty years; keeps the cryo clean; the Lamp Saint faith; calls Nixon "love"; dies on the servants' stair, her lamp smashed.
**Proposed look:** small, upright, iron-grey hair under a cap, a chatelaine of keys; sleeves pushed up; prayerful hands.

**Portrait**
> Portrait of a 60-year-old Victorian head housekeeper, small and upright, iron-grey hair under a white lace cap, plain black dress, a chatelaine of keys and scissors at her waist, polishing a brass green-glowing lamp with a cloth as if tending a shrine, a small saint's medal at her throat, kind face and stubborn faith, soft green light --ar 2:3 --style raw --s 150 --v 7

**Dynamic: tending the pod**
> A small elderly housekeeper in a black dress and white cap kneeling with a bucket and cloth, carefully wiping frost from the base of a vast alien cryogenic pod deep underground, lips moving in prayer, candles set around it like a shrine, the glowing pipes rising above her, devotion to something monstrous --ar 16:9 --style raw --s 200 --v 7

### Tobias Marsh: Newgate prisoner, Ada's brother
**Canon:** declared mad; whispers the true Hargrave history; dies with his arm through the wheel, wearing the spectacles Ada sent him.
**Proposed look:** gaunt, long grey hair and beard, wild clear eyes; wire spectacles.

**Portrait**
> Portrait of a gaunt elderly prisoner in a Victorian cell cut into chalk, long tangled grey hair and beard, prison rags, wire-rimmed spectacles with one cracked lens, wild but entirely sane eyes, fingers pressed to the bars, chalk dust on his skin, a thin shaft of green lantern light, the man nobody believed --ar 2:3 --style raw --s 150 --v 7

**Dynamic: the wheel (Ep 9)**
> An old prisoner in rags with wire spectacles bracing his whole arm through the spokes of a huge iron wheel in an industrial draw room, two armed guards in dark coats seizing him, green light pulsing in the pipes, his face calm and defiant --ar 16:9 --style raw --s 250 --v 7

### Mother Grise: 70, head of the Vykra
**Canon:** runs the guild from the Shadwell laundry; sells to everyone, loves no one.
**Proposed look:** heavy, slow, steam-reddened hands, black widow's dress, a pipe; a voice like a warm bath with a blade in it.

**Portrait**
> Portrait of a 70-year-old Victorian crime matriarch seated in a high-backed chair in a steaming laundry, heavy and slow-moving, black widow's dress, a shawl, steam-reddened hands folded over a cane, a clay pipe, small shrewd eyes in a soft lined face, a grandmotherly smile that is entirely a weapon, wet white sheets behind her, green lamplight through steam --ar 2:3 --style raw --s 150 --v 7

### Jennie: 19, Grise's best knife
**Canon:** a scar through the left eyebrow. Silent; does something useful instead of saying a feeling. Toasts crumpets on the cold-sink.
**Proposed look:** tall, rangy, cropped hair, a laundry coat three sizes too big, a face that never blinks first.

**Portrait**
> Portrait of a 19-year-old Victorian street assassin, tall and rangy, cropped dark hair, a pale scar cutting through her left eyebrow, steady unblinking eyes, an oversized laundry worker's coat with sleeves rolled, a knife at her hip, a stolen bun in her hand, deadpan face that is secretly kind, green lamp light --ar 2:3 --style raw --s 150 --v 7

**Dynamic: under the bridge arch (Ep 1)**
> A young woman with a scarred eyebrow pressed against the wet stone under a bridge arch at night, frozen with fear, watching a figure fall from the parapet above into the black river, her hand over her own mouth, fog, green lamp light, guilt being born --ar 16:9 --style raw --s 200 --v 7

### Ajax Fink: 35, Lambrick's enforcer
**Canon:** ex-Guardsman, drummed out. Funny, patient, terrifying. Loyal to his men.
**Proposed look:** huge, bald or shaven, a broken nose, a bowler hat, the remains of a Guard coat with its insignia torn off; gentle voice.

**Portrait**
> Portrait of a 35-year-old Victorian enforcer, huge and calm, shaven head under a battered bowler hat, a broken nose, a faint amused smile, an old military guard greatcoat with the insignia torn off, a dark mechanical gauntlet on one hand, brass knuckles, coal-fire light, funny, patient and terrifying --ar 2:3 --style raw --s 150 --v 7

### Alistair Harding: the founder, c. 1780 (cold opens)
**Canon:** a failed inventor until the crash; tortures Morgana; breaks his word.
**Proposed look:** thin, feverish, powdered queue gone wild, 18th-century coat, burnt fingers; ambition like a sickness.

**Portrait**
> Portrait of a thin feverish man in 1780, a failed gentleman inventor, unpowdered greying hair tied back in a ragged queue, an old 18th-century greatcoat, burn scars on his fingers, intense starving eyes, holding a quill over a cipher journal, an alien glowing light reflected in his face, candlelight, ambition curdled into cruelty --ar 2:3 --style raw --s 150 --v 7

**Dynamic: "You have my word" (Ep 4)**
> In a candlelit 18th-century barn a gaunt man in a greatcoat holds out his hand to a figure chained in the shadows whose shape we cannot see, only a pale long-fingered hand reaching back and a faint impossible light, alien diagrams chalked on the walls, a promise being made that will be broken --ar 16:9 --style raw --s 200 --v 7

### The Works' chief engineer (name unset)
**Canon:** not Harding blood; Nathaniel's mentor; sells the yield figures to Lambrick.
**Proposed look:** fifties, heavy, grey mutton-chops, oil to the elbow, reading glasses on a cord; a man who believes numbers.

**Portrait**
> Portrait of a Victorian chief engineer in his fifties, stocky, grey mutton-chop whiskers, oil and soot to the elbows, reading spectacles on a cord, a clipboard of falling yield figures, standing before huge green-glowing pressure gauges whose needles are dropping, a face that knows a terrible truth --ar 2:3 --style raw --s 150 --v 7

---

## 4. Morgana and the ship

### Before the reveal (early to mid season)
> Extreme close-up of a frosted alien cryogenic pod glass, on the other side a slender pale palm pressed flat against it, long fingers, the frost melting around the hand in the shape of it, faint green light behind, and in the frost a single eye, vast and limitless as the night sky, opening --ar 16:9 --style raw --s 200 --v 7

> A Victorian lantern guard engineer asleep on duty beside a frosted pod, and the faint silhouette inside the frost has turned its head to look at him --ar 16:9 --style raw --s 200 --v 7

### Late-season reveal (Eps 8–10 only)
> A tall alien woman, elegant, emaciated after a century of being drained, skin pale and faintly luminous, long limbs, eyes vast and dark and full of stars, tubes and Victorian brass clamps still fixed to her arms, stepping out of an open cryogenic pod in a cloud of freezing vapour, the green light around her dying, beautiful, terrible and utterly justified in her rage --ar 2:3 --style raw --s 250 --v 7

### The ship (finale only)
> An immense alien ship descending through the clouds over Victorian London at night, smooth organic pale hull too vast to comprehend, its wake tearing the spires off churches and toppling chimneys across Fleet Street, the whole city dark for the first time in a century, tiny people in the streets looking up, its light the only light, awe and catastrophe --ar 21:9 --style raw --s 300 --v 7

> From a frozen street in the East End two young women hold hands and look up at a vast alien ship hanging silent above the dark city at dawn, snow falling, one of them wearing red mittens --ar 21:9 --style raw --s 250 --v 7

---

## 5. Key art and posters

### P1. Main poster
> Theatrical poster for a gothic period drama, a young Victorian man with ink-stained hands and a young East End woman with a knife stand back to back on a London rooftop, behind them a vast green-lit city, below them a frozen pod deep in the earth glowing through the ground like a buried heart, the gallows silhouette of the old Tyburn tree in the clouds, title space at the bottom, green and black --ar 2:3 --s 400 --v 7

### P2. Character poster: the Lost One
> Poster portrait of a drowned young Victorian woman preserved in ice, wet hair, blue lips, frost at her collar, red mittens raised to her face, one line of blood from her nose, behind her the silhouette of a mother figure in a frosted pod, minimalist, cold, tagline space --ar 2:3 --s 400 --v 7

### P3. Ensemble: "Who pays for the light"
> Victorian ensemble painting composition: a patriarch in a frock coat at the top lit green, below him a matriarch in pearls and black gloves, a guard captain, a codebreaker heiress, a coal baron's son, an old butler, a housekeeper with a lamp, and at the bottom in the dark a young thief and a drowned girl in red mittens, all of them standing on the roof of a buried frozen pod --ar 2:3 --s 400 --v 7

### P4. The ending (season finale)
> A London street at dawn with every lamp dead for the first time, frost on everything, coal smoke rising for the first time in a century, a small upstairs window over a dyehouse lit warm orange, inside two young women halving an orange, high above the clouds a vast ship leaving --ar 21:9 --style raw --s 300 --v 7

---

## 6. Troubleshooting

- **The green is too neon:** add `desaturated, sickly pale green-white like old gaslight, not neon` and lower `--s`.
- **It looks like steampunk cosplay:** add `historically accurate 1889 costume, no goggles, no cogs on clothing` and `--no steampunk, goggles, gears on clothes`.
- **Faces drift between shots:** lock a face with `--oref <url> --ow 150`; keep the age and the one canon detail (the scar, the mittens) in every prompt.
- **The pod looks sci-fi clean:** add `ancient, organic, weathered, half-swallowed by Victorian brass and rivets`.
- **Too much fantasy glamour on the Lost One:** add `naturalistic, documentary realism, no glowing eyes, no magic effects`; the horror is in how still she is.
- **The ship appears too early:** don't use the ship prompts before you're designing the finale. Earlier, use the fragments: F3 and W5.
