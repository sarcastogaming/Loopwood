/* Loopwood tester wiki: HAND-KEPT NOTES.
   Everything the generator cannot read from the game's own tables lives here.
   After a game change: run the build (see README.md), read the Coverage report it prints,
   and add or fix entries here for anything it flags. Keep entries short and factual. */
window.WIKI_NOTES={
updated:'Final act complete (Iron Door, Clock Tower, Regent, ending)',

changelog:[
 ['QA pass 1','Sunsteel and Climber\'s Resolve now cost about 8M and 16M to max (were 45M and 91M). "Armour" is now "armor" everywhere. The loop-end screen asks you to back up your save after the ending and every 25 loops since your last export.'],
 ['Spire 21-50','Floors 21-30 bring Sun, Dusk and Bell floors (gated by the Prism Lance and the Echo Bell), Sunsteel, the Spire Seal and Climber\'s Resolve. Floors 31-50 open after the ending, with the mage\'s pages and the Summit on floor 50.'],
 ['Tester notes 1','Deeper Purse leaves the shop once you own the Dimensional Wallet. The on-screen bag strip shows only this loop\'s items; Time-Locked items are listed in the Bag menu (I).'],
 ['Final act 5','Iron Door takes the three keys. Clock Tower (Gear Hall, Lamp Stair, Weight Room, Bell Chamber). The Regent, three phases. Hale\'s arrival, the bell, epilogue. Hale has post-game lines.'],
 ['Final act 4','The Keeper\'s Dial on the Glass Flats: four-bell, one-loop light puzzle. The Hour Hand.'],
 ['Final act 3','Abbey of Many Bells opens when all 8 beacons burn. Vesper Hymn puzzle. The Abbot of Dusk. The Minute Hand. Hale learns who he is.'],
 ['Final act 2','Echo Bell spell and its 3 upgrades. Cairn Wardens, Bellwraiths.'],
 ['Final act 1','North Gate and the Gloamfell: dusk, Hollows, beacons, moor hounds, Morrow.'],
 ['Badlands tuning','More high coins and the 50K sunstone coin. Harsher Heat. Prism Lance auto-aims, pierces, toggles with G.']
],

/* Regions in rough order of play. `zones` names keys of the game's zone tables, which the generator expands. */
regions:[
 {id:'glade',name:'The Hollow Glade and the Woods',phase:'Phase 1',
  how:'Every loop starts here, by the old sundial.',
  text:'A forest of wolves and boars with tokens scattered everywhere. The Thornproof Boots lie in the ruins, the warden\'s key in the thorn thicket, and a moonpetal grows for Old Maud. The gate to Ashbrook needs the warden\'s key.'},
 {id:'ashbrook',name:'Ashbrook',phase:'Phases 1 to 3',
  how:'East of the woods, through Warden Bram\'s gate.',
  text:'The village. Old Maud trades a moonpetal for help, Godric the Smith forges the sword, Mayor Aldous pays the bounty on Grimtusk, and Brother Anselm\'s chapel teaches the old arts. Grimtusk, the great boar, roams the northern hollow from the first dawn. The Sealed Hut opens with a word learned from Morwen, and holds something different every dawn after.'},
 {id:'ember',name:'Ember Reach',phase:'Phase 3',
  how:'Past Ashbrook\'s East Gate (the key comes with Grimtusk\'s bounty).',
  text:'Volcanic badlands held by cultists, ember knights and arbalists. Ruby tokens are worth ten gold. Sir Cinderhelm guards the keep; his Emberheart Pendant adds sword damage and wakes the Praying Knight later. Further east, three summoning stones each lower a barrier before the summoning circle, where Ignivar answers and guards the Phase 4 gate. Basalt walls here only open to the Mirror Mere\'s veil.'},
 {id:'rime',name:'Rimeholt',phase:'Phase 4',
  how:'Through Ignivar\'s gate.',
  text:'Frozen country. Frost ground and ice attacks hurt and slow you; sapphire tokens are worth a thousand. The Mirror Mere slides you until something stops you, and hides a Time-Locked veil. Morwen, the rime wraith, knows the word for Ashbrook\'s Sealed Hut. The Howling Pass throws you back unless you shelter behind standing stones; Frost Golems stalk it. At its end Skaldra, Queen of the White Howl, waits in a crystal throne room. Her blizzard swallows your gale; strike when it falters.'},
 {id:'city',name:'Varenhall, City of Lanterns',phase:'Phase 5',
  how:'Through Skaldra\'s gate. The plaza waystone lets you start loops here once reached.',
  zones:['ZN:out','ZN:plaza','ZN:market','ZN:palace','ZN:slums','ZN:yard','ZN:sewer'],
  text:'The hub. Nobody speaks to you until you have Charisma (hidden knowledge from a beggar in the city). Shops in the Lantern Market, pickpockets in the Sinks, Corva\'s Yard, and the Undercroft sewers below. Most quests start here.'},
 {id:'deep',name:'The Deep Undercroft',phase:'Phase 5',
  how:'Below the Undercroft.',
  zones:['ZN:cistern','ZN:drains','ZN:hold','ZN:miasma','ZN:grotto','ZN:gallery'],
  text:'Drains, a drowned hold where Grell the Drowned takes his toll, a corridor of green miasma, the Lotus Grotto of the Bloom Mother, and the Sleepers\' Gallery of the Hushed.'},
 {id:'spire',name:'The Sundered Spire',phase:'Phase 5 onward',
  how:'An abandoned mage tower in the Outskirts, west of the city wall. Needs a sword.',
  text:'A 50-floor climbing challenge. Clear every foe on a floor to open the stair. Elemental floors, sand bolts that steal time from floor 11, clockwork from floor 15. Floors 21-30 (Prism Lance needed past Sanctum IV, Echo Bell past Sanctum V) add Sun floors (mirages, dust devils), dark Dusk floors (hounds, Hollows, braziers to light with the Lance) and Bell floors (Bellwraiths, Cairn Wardens, a two-plate echo seal on the stair); clockwork guards from floor 28. Floors 31-50 open only after the ending. Every fifth floor is a sanctum with a moonwell and a coffer: Far Wind, Rebounding Gale, Orbiting Knives, Chain Bolt arts, Sunsteel, the Spire Seal and Climber\'s Resolve, then the mage\'s three pages, then the note on top. A gold-crowned foe on every fifth floor; five on floor 50.'},
 {id:'palace',name:'The Palace',phase:'Phase 5',
  how:'Watch Badge at the gate, the bread cart (with charisma), or an old drain under the Undercroft.',
  text:'A stealth area. Guards see in a cone; pillars and tables block sight. A glimpse makes them suspicious (?), staying seen raises the alarm (!). Caught: half your purse and hearts, thrown out at the gate. The kitchens, Maren\'s room and the Steward\'s strongroom are unguarded. The top gallery holds the Iron Door to the Clock Tower.'},
 {id:'salt',name:'The Saltmarsh',phase:'Phase 5 onward',
  how:'Down the closed South Road, below the Spire.',
  text:'Sea marshes whose tide keeps time with the loop: low water at dawn, the noon bell and dusk. Low ground floods first; deep water slows you and drags hearts. Paths open near low water. Drowned things rise with the tide. Smugglers hold the east island and a Drowned Warden walks the wreck; both guard heavy armor.'},
 {id:'clock',name:'The Sunken Clockworks',phase:'Late game',
  how:'A brass hatch in Lantern Plaza, before the palace gate.',
  zones:['CWZA:*','CWSUMP'],
  text:'The foundry that cast the great clock. Conveyors, pits to the Sump (cage lifts bring you back), furnace troughs, trapdoors, gear wheels. The Tinker\'s Coil gives the Chain Bolt, which wakes dynamos to open brass doors. The Trapdoor Mills hide the Dimensional Wallet. The Brass Colossus guards the Heart; its heart becomes the Colossus Heart. The Pneumatic Post fires you back to the Sluice Hall, where the Praying Knight kneels.'},
 {id:'badlands',name:'The Scorched Badlands',phase:'Late game',
  how:'The Sun Gate south of Lantern Plaza. The Colossus Heart wakes its engine (permanent).',
  zones:['BDZ:*'],
  text:'Red desert under a moving sun. Heat builds in full sun and burns past 60%; shade, ruins and oases cool you. The Prism Lance waits on the Sunstone Altar. The Observatory\'s mirror puzzle opens the Keeper\'s Vault (Keeper\'s Lens). The Slot Canyons maze holds Ysra\'s Cache (Sun Visor). The Keeper\'s Dial on the Glass Flats holds the Hour Hand.'},
 {id:'gloam',name:'The Gloamfell',phase:'Late game',
  how:'The North Gate at the top of the city. Show Gate Warden Oslo the Keeper\'s Lens (permanent).',
  zones:['GLZ:*'],
  text:'A high moor where dusk deepens through the loop. Hollows rise in the dark and only light hurts them. Eight sun-oil beacons, lit by the Lance, burn all loop and keep Hollows back. The Echo Bell rests in the Cairn Ring. The Abbey of Many Bells opens when all eight beacons burn in one loop, and holds the Vesper Hymn and the Abbot of Dusk.'},
 {id:'tower',name:'The Clock Tower',phase:'Finale',
  how:'The Iron Door in the Palace\'s top gallery, once the Colossus Heart, Hour Hand and Minute Hand are set in its clock face (permanent).',
  zones:['CTWZ:*'],
  text:'Four floors. Each tests a skill: steel (Gear Hall), sunlight (Lamp Stair), your echo (Weight Room). The Regent waits in the Bell Chamber. Gates reset every loop. Once the Regent appears, the loop will not end until the fight does.'}
],

/* Where an NPC or spawn at tile (x,y) belongs, for anything not flagged with its own zone. */
westBands:[[0,64,'glade'],[65,92,'ashbrook'],[93,195,'ember'],[196,435,'rime']],
underBands:[[290,353,'palace'],[354,435,'spire'],[0,289,'salt']],

enemies:{
 wolf:{name:'Wolf',where:'The woods',notes:'Fast, comes in packs. Returns every loop once a blade wakes the woods.'},
 boar:{name:'Boar',where:'The woods',notes:'Charges. Heavy knockback.'},
 bandit:{name:'Bandit',where:'Bandit camp in the north woods',notes:'Throws knives.'},
 boss:{name:'Grimtusk',boss:1,where:'The northern hollow above Ashbrook',notes:'The great boar. Its head claims the bounty from Mayor Aldous (repeatable every dawn) and the East Gate key.'},
 knight:{name:'Ember Knight',where:'Ember Reach',notes:'Armored melee. Sunder helps.'},
 cult:{name:'Cultist',where:'Ember Reach',notes:'Throws fire.'},
 arb:{name:'Arbalist',where:'Ember Reach',notes:'Ranged single bolts every 2 to 3 seconds.'},
 champ:{name:'Sir Cinderhelm',boss:1,where:'The keep at the end of Ember Reach',notes:'Drops the Time-Locked Emberheart Pendant (sword damage; Godric trusts the wearer; wakes the Praying Knight).'},
 sum:{name:'Ignivar, the Summoned',boss:1,where:'The summoning circle, far east of Ember Reach',notes:'Answers once the three summoning stones are down. Guards the Phase 4 gate.'},
 fwolf:{name:'Frost Wolf',where:'Rimeholt',notes:'Pack hunter; frost slows.'},
 rime:{name:'Rime Caster',where:'Rimeholt',notes:'Sprays 3 to 5 ice shards.'},
 icek:{name:'Ice Knight',where:'Rimeholt',notes:'Armored. Its spiked sabatons are wanted by Haskel.'},
 golem:{name:'Frost Golem',where:'The Howling Pass',notes:'Huge and heavy; no knockback.'},
 wraith:{name:'Morwen, the Rime Wraith',boss:1,where:'Rimeholt',notes:'Knows the word that opens Ashbrook\'s Sealed Hut.'},
 bliz:{name:'Skaldra, Queen of the White Howl',boss:1,where:'Crystal throne room, end of the Howling Pass',notes:'Her blizzard swallows Gale Slash; she is truly vulnerable only when it falters. Guards the gate to Varenhall.'},
 rat:{name:'Sewer Rat',where:'The Undercroft and the Deep',notes:'Can poison.'},
 sludge:{name:'Sludge',where:'The Undercroft and the Deep',notes:'Slow; can poison.'},
 ratk:{name:'The Rat King',boss:1,where:'The Undercroft',notes:''},
 thug:{name:'Thug',where:'Corva\'s Yard',notes:'Corva\'s muscle.'},
 thief:{name:'Pickpocket',where:'The Sinks and the market',notes:'Lifts tokens from your purse.'},
 hush:{name:'The Hushed',where:'The Sleepers\' Gallery',notes:'Hooded sleepers. During the Dessa escort they go for her first.'},
 spore:{name:'Spore Pod',where:'The Miasma Run',notes:'Can poison.'},
 drown:{name:'Drowned',where:'The Drowned Hold and the Saltmarsh',notes:'Rise from the mud with the tide in the Saltmarsh.'},
 harp:{name:'Harpooner',where:'The Drowned Hold',notes:'Poisoned harpoons.'},
 grell:{name:'Grell the Drowned',boss:1,where:'The Drowned Hold',notes:'Drops Grell\'s Hook, wanted by Mother Corva.'},
 bloom:{name:'The Bloom Mother',boss:1,where:'The Lotus Grotto',notes:''},
 tick:{name:'Tick',where:'Sunken Clockworks; Spire floors 15+',notes:'Swarming automaton. Chain Bolt wrecks them. Drops orichalcum (10K).'},
 cog:{name:'Cogling',where:'Sunken Clockworks; Spire floors 15+',notes:'Automaton. Drops orichalcum.'},
 brass:{name:'Brass Guard',where:'Sunken Clockworks',notes:'Heavily armored automaton.'},
 sentry:{name:'Brass Sentry',where:'Sunken Clockworks',notes:'Stationary turret.'},
 colos:{name:'The Brass Colossus',boss:1,where:'The Heart Chamber, Sunken Clockworks',notes:'Raises a brass ward that only lightning breaks (it staggers). Drops the Colossus Heart.'},
 scorp:{name:'Burrowing Scorpion',where:'The Badlands',notes:'Waits under the sand and bursts out when you pass close.'},
 mirage:{name:'Mirage',where:'The Badlands; the Sundered Spire from floor 21',notes:'Splits into copies; only the real one casts a shadow.'},
 devil:{name:'Dust Devil',where:'The Badlands; the Sundered Spire from floor 21',notes:'Throws grit.'},
 sentinel:{name:'Stone Sentinel',where:'The Badlands',notes:'Stirs only in shade.'},
 hound:{name:'Moor Hound',where:'The Gloamfell; the Sundered Spire from floor 21',notes:'Packs of three; wake one and the pack comes. Prefers to chase your echo.'},
 hollow:{name:'Hollow',where:'The Gloamfell, after dusk passes 30%; the Sundered Spire from floor 21',notes:'Immune to sword and bolt unless standing in light. The Lance always hurts. Burns and flees in beacon light.'},
 warden:{name:'Cairn Warden',where:'The Cairn Ring, Gloamfell; the Sundered Spire from floor 26',notes:'Turns its face to you: 12% damage from the front, 150% from behind. Slams after a wind-up.'},
 bwraith:{name:'Bellwraith',where:'Bellringers\' Rest, the Abbey, the Weight Room; the Sundered Spire from floor 26',notes:'Its toll stuns and hurts anyone alone within range; an echo nearby answers it.'},
 abbot:{name:'The Abbot of Dusk',boss:1,where:'The Abbey nave, after the Vesper Hymn',notes:'Dusk orbs, a stunning great toll (echo answers it), and a decoy split: only the real Abbot\'s bell glints and only he casts a shadow; Lance auto-aim ignores decoys. Calls two Bellwraiths at half health. Drops the Minute Hand.'},
 tguard:{name:'Clockwork Guard',where:'The Clock Tower; the Sundered Spire from floor 28',notes:'Brass guard with a telegraphed lunge. HP scales with your sword damage.'},
 regent:{name:'The Regent of Varenhall',boss:1,where:'The Bell Chamber, Clock Tower',notes:'Final boss. See Puzzles and solutions.'}
},

powers:[
 {name:'Sword',how:'Forged by Godric in Ashbrook each loop (Boots, key, moonpetal, forge). Swordcraft, Wide Arc, Quick Hands and Blade Mastery improve it.',keys:'Space, J or K'},
 {name:'Dash',how:'Always available.',keys:'Shift or L',ups:['dash']},
 {name:'Gale Slash',how:'An Arcane upgrade: each swing sends a cutting wind. Far Wind, Rebounding Gale, Gale Split and Tempest Focus build on it.',ups:['gale','grange','bounce','split','focus']},
 {name:'Orbiting Knives',how:'Granted by the third Spire sanctum (floor 15).',ups:['kn_n','kn_s','kn_d']},
 {name:'Chain Bolt',how:'The Tinker\'s Coil, in the Sunken Clockworks. Strikes the nearest foe and leaps to others; wrecks and stuns automatons; wakes dynamos. Arts from the fourth Spire sanctum.',keys:'F, U or the Bolt button',ups:['bl_c','bl_d','bl_r','bl_a','bl_s']},
 {name:'Prism Lance',how:'The Sunstone Altar on the Glass Flats. Press G once to focus, again to fire. Auto-aims at the nearest foe, pierces, faster in sun. Counts as light. The Keeper\'s Lens adds ×1.3 and two arts.',keys:'G or the Lance button',ups:['pl_c','pl_d','pl_r','pl_s','pl_g']},
 {name:'Echo Bell',how:'The Cairn Ring, Gloamfell (taking it wakes two Cairn Wardens). Press H to record, H again to stop; the echo replays your path, strikes, bolts, Lance shots and anything you used with E.',keys:'H or the Echo button',ups:['ec_l','ec_d','ec_n']}
],

/* Hidden knowledge not taught directly inside an NPC's own dialogue (the generator finds those itself). */
know:{
 cha:'A beggar in Varenhall tells you what you lack.',
 mast:'Pass the sword trial (TRIAL) a first time.',
 lung:'Escort Dessa safely out of the Sleepers\' Gallery and across the Miasma Run.',
 grange:'First Spire sanctum (floor 5).',bounce:'Second Spire sanctum (floor 10).',
 kn_n:'Third Spire sanctum (floor 15).',kn_s:'Third Spire sanctum.',kn_d:'Third Spire sanctum.',
 bl_c:'The Tinker\'s Coil.',bl_d:'The Tinker\'s Coil.',bl_r:'The Tinker\'s Coil.',bl_a:'Fourth Spire sanctum (floor 20).',bl_s:'Fourth Spire sanctum.',
 sunst:'Fifth Spire sanctum (floor 25).',resolve:'Sixth Spire sanctum (floor 30), with the Spire Seal.',
 pl_c:'Taking the shard at the Sunstone Altar.',pl_d:'Sunstone Altar.',pl_r:'Sunstone Altar.',pl_s:'The Keeper\'s Chest, Keeper\'s Vault.',pl_g:'The Keeper\'s Chest.',
 ec_l:'Taking the Echo Bell.',ec_d:'Taking the Echo Bell.',ec_n:'Taking the Echo Bell.'
},

story:[
 'You wake in the Hollow Glade beside an old sundial. Every loop is the same morning. Tokens you bank and upgrades you buy carry over; almost nothing else does.',
 'Behind it all is the Regent of Varenhall. The Queen lay dying on the morning of her birthday, and the Regent could not bear for it to end. The Abbot of Dusk taught him how to make a moment stay: he jammed the Heart\'s twin into the great bell\'s hammer, and the morning stopped.',
 'Before he did, he rang the Echo Bell on the Cairn and walked away from his own echo: the part of him that wanted no crown. That echo went down the mountain in a straw hat. It is Farmer Hale, planting barley in the Outskirts.',
 'The great clock\'s hands were torn off. The Abbot kept the Minute Hand; the Keeper of the Observatory hid the Hour Hand under his sundial. The Colossus Heart, from the foundry below the city, beats in time with the clock.',
 'With all three set in the Iron Door, you climb the Clock Tower and defeat the Regent. Hale climbs after you and talks his other self into letting the bell ring. The two become one man. You pull the Heart\'s twin from the hammer, the bell rings, and the morning ends. The next day is a new day.'
],

puzzles:[
 {name:'The road to a sword',where:'The woods and Ashbrook',hint:'Boots, key, moonpetal, forge.',sol:'Thornproof Boots from the ruins let you cross thorns; the warden\'s key is in the thorn thicket; give Old Maud a moonpetal; Godric forges the sword. Any order works once you know the steps.'},
 {name:'The Sun Gate',where:'South of Lantern Plaza',hint:'Something in your bag may wake its engine.',sol:'Use the Sun Gate Engine while carrying the Colossus Heart. Opens permanently.'},
 {name:'The Observatory',where:'Scorched Badlands',hint:'Journal pages, the canyon mural and the orrery.',sol:'At Bell III only the West Eye shines, and only if the shutter is open: use the Shutter Winch. Light must FALL onto the lens from the north. Route: West Eye beam runs east to mirror A; turn A to send it north; set the cracked mirror X edge-on (otherwise it throws light into the Thief\'s Eye and you are punished); B turns it east; C turns it down onto the Great Lens. Mirrors and shutters reset each dawn; the Keeper\'s Vault stays open once solved.'},
 {name:'Ysra\'s Cache',where:'Slot Canyons, Badlands',hint:'A brazier, and a mirror at the bend.',sol:'Fire the Prism Lance into the fixed mirror at the bend so the beam lands on the cold brazier. The rock door opens; the cache holds the Sun Visor.'},
 {name:'The North Gate',where:'Top of Varenhall',hint:'Oslo answers to older orders than the Regent\'s.',sol:'Show Gate Warden Oslo the Keeper\'s Lens. Opens permanently.'},
 {name:'The Abbey door',where:'Gloamfell',hint:'Barred, and very quiet.',sol:'Light all 8 beacons with the Prism Lance in one loop. The abbey stays open afterwards.'},
 {name:'The Vesper Hymn',where:'Abbey of Many Bells',hint:'Two hymnal pages disagree; the graveyard settles it; the lectern says count from the highest voice.',sol:'Bells are numbered by pitch, ONE = smallest. Left to right they hang 3, 5, 1, 4, 2. Correct order (Corwin\'s page, Year 279, written while Ansel lived): ONE, THREE, TWO+FIVE, FOUR, ONE+THREE. Wystan\'s page (Year 301, after Ansel died in 280) is wrong. Chords must ring within about 0.35 s: record your echo ringing one bell, ring the other yourself. A gap of over 4.5 s or a wrong chord resets.'},
 {name:'The Keeper\'s Dial',where:'Glass Flats, Badlands',hint:'The shadow is the past; at the last bell the road runs out.',sol:'In ONE loop, at each Bell light the stone the needle\'s shadow will reach next: Bell I Hare, Bell II Lion, Bell III Crown, Bell IV Key (one past the shadow\'s road). The shadowed stone or a wrong stone resets. Reward: the Hour Hand and about 200K.'},
 {name:'The Spire\'s upper stairs',where:'Sundered Spire, sanctums IV to VI',hint:'Each closed stair names what it wants.',sol:'Past Sanctum IV: carry the Prism Lance. Past Sanctum V: carry the Echo Bell. Past Sanctum VI: finish the game (the great clock must run again). Sanctum X has no stair; floor 50 is the top.'},
 {name:'Bell floor seals',where:'Sundered Spire, floors 26 and up',hint:'Two weights, one rope.',sol:'After clearing a Bell floor, two brass plates by the stair hold a seal. Record your echo walking onto one plate and standing there, walk to the other plate yourself, and let the echo replay: both plates held for about half a second opens the stair.'},
 {name:'The Summit',where:'Sundered Spire, floor 50',hint:'Everything at once.',sol:'Dark, burning floor with 4 braziers, every hazard, 8 foes that take about 10 sword blows each and 5 crowned foes that take about 70 (scaled to your sword), each crowned hit costing about 20% of your hearts. Start from Sanctum IX early in a long loop, light the braziers with the Lance first (Hollows), hit the Cairn Warden from behind, keep your echo near Bellwraiths. The Sanctum X coffer holds a million tokens and A Folded Note.'},
 {name:'The Iron Door',where:'Palace top gallery',hint:'Three sockets: round, short, long.',sol:'Carry the Colossus Heart, Hour Hand and Minute Hand and choose Set the keys. Opens permanently.'},
 {name:'The Clock Tower floors',where:'Clock Tower',hint:'Steel, sunlight, echo.',sol:'Gear Hall: destroy the 5 guards. Lamp Stair: light 3 lamps with the Lance (one bottom left, one top right, one in the middle above the long wall). Weight Room: stand on one plate while your echo stands on the other for about half a second (record yourself standing on plate A for a moment, run to plate B, stop recording).'},
 {name:'The Regent',where:'Bell Chamber',hint:'Watch what he shrugs off.',sol:'Phase 1: shielded; destroy two waves of clockwork guards. Phase 2: only echo damage counts (each echo hit takes about 5%); he rewinds you 3 s every 8 s. Phase 3 (from 55%): every 6 s the room switches. Sunstorm: dodge marked shafts, anything hurts him. Duskfall: only light (Lance, or echo Lance) hurts him; each Lance hit takes at least 3%. At zero he kneels; Hale arrives; pull the Heart\'s twin from the hammer.'}
],

npc:{
 hale:'The Regent\'s echo. Progress-based hints; new lines after the Abbot and after the ending.',
 ngd:'Opens the North Gate when shown the Keeper\'s Lens.',
 ysra:'Surveyor in the Badlands. Her cache is in the Slot Canyons.',
 morrow:'Shepherd on the moor. Gloamfell hints.',
 twhale:'Finale only.',twreg:'Finale only.'
},

testing:[
 'Each section is generated from the game file, so numbers here match the build you are playing.',
 'Solutions are folded away. Open them only when you are stuck or checking a bug.',
 'When reporting, say where (region and spot), which loop, your key upgrades, what you expected and what happened. A save code (Satchel, Save code, Export) helps a lot.',
 'Quest progress that is not finished is lost at dawn. Gates, mirrors and tower floors reset each loop unless noted as permanent.'
]
};
