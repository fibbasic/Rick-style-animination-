/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import {useEffect, useState, type ChangeEvent} from 'react';
import {BlobReader, BlobWriter, ZipReader, configure, type FileEntry} from '@zip.js/zip.js';
import {Inflate, Unzip, UnzipInflate, UnzipPassThrough} from 'fflate';
import ytChannelPfp from './assets/images/yt_channel_pfp_1796818858773.jpg';
import ytChannelBanner from './assets/images/yt_channel_banner_1796818858913.jpg';

configure({useWebWorkers: false, useCompressionStream: false});

type ExtractedFile = {
  name: string;
  size: number;
  url: string;
  isVideo: boolean;
  note?: string;
};

type Beat = {
  id: string;
  title: string;
  time: string;
  line: string;
  still: string;
};

type VideoSpec = {
  id:
    | '09_yellow_light'
    | '08_midnight_sedan'
    | '07_shopping_cart'
    | '06_windshield_wiper'
    | '05_spite_house'
    | '04_potato_chip'
    | '03_strowger_switch'
    | '02_cardiff_giant';
  tabLabel: string;
  eyebrow: string;
  title: string;
  meta: string;
  audioSrc: string;
  audioFile: string;
  audioTitle: string;
  audioDesc: string;
  exportCmd: string;
  beats: Beat[];
};

const VIDEOS: VideoSpec[] = [
  {
    id: '09_yellow_light',
    tabLabel: '09 · Yellow Traffic Light (New)',
    eyebrow: '1923 Cleveland · 9:16 Animated Short',
    title: 'Garrett Morgan & The Yellow Traffic Light',
    meta: '52.2 seconds · 10 continuous camera takes · 1,568 frames at 30 FPS',
    audioSrc: '/audio/yellow_light_sfx_bed.mp3',
    audioFile: 'yellow_light_sfx_bed.mp3',
    audioTitle: 'Sound Effects + Music Track (52.2s · Ready for Edits)',
    audioDesc:
      'Synced to every beat (amber hum & impatient horn, police whistle & rush whoosh, 3x tire screeches & fender-bender crashes, workshop ratchet & lightbulb ding, crimson rug yank & slip whistle, whip pan, clock ticks, clutch brake halt, $40k coin cascade & sunny fanfare).',
    exportCmd: 'cd animated-shorts-kit/code && ./render_yellow_light.sh',
    beats: [
      {id: 'hook', title: '1. Yellow Light Hook', time: '0.15s', line: 'He bolted one useless yellow pause light onto every street corner—and drivers hated every extra second.', still: '/stills_yellow/f0105.jpg'},
      {id: 'chaos', title: '2. Zero Warning on Euclid Ave', time: '5.70s', line: 'On Euclid Avenue, old signals snapped straight from green to red with zero warning for speeding cars.', still: '/stills_yellow/f0265.jpg'},
      {id: 'crash', title: '3. Three-Car Theater Pileup', time: '10.07s', line: 'One sedan slammed the brakes. Then another. Then three drivers piled up right outside the theater.', still: '/stills_yellow/f0442.jpg'},
      {id: 'turn', title: '4. Workshop Brass Prototype', time: '15.23s', line: 'Tailor Garrett Morgan locked himself in his workshop and wired a bright amber warning arm between stop and go.', still: '/stills_yellow/f0596.jpg'},
      {id: 'analogy', title: '5. Rug Under a Runner', time: '20.29s', line: '"You see, screaming stop at full speed is like pulling a rug under a runner—nobody freezes in zero seconds."', still: '/stills_yellow/f0710.jpg'},
      {id: 'mock', title: '6. Mocked at the Curb', time: '25.48s', line: 'When his tall brass signal rose by the curb, drivers scoffed, "What a waste!" while crowds yelled, "Just drive!"', still: '/stills_yellow/f0909.jpg'},
      {id: 'worry', title: '7. Five O’Clock Deadline', time: '30.44s', line: "City bosses gave him until five o'clock Friday to prove his two-second delay saved a single bumper.", still: '/stills_yellow/f1000.jpg'},
      {id: 'test', title: '8. Four Fifty-Five Save', time: '35.33s', line: 'At four fifty-five, a rushing banker spotted that amber glow—slammed his brakes just in time as cross traffic cleared.', still: '/stills_yellow/f1212.jpg'},
      {id: 'boom', title: '9. $40,000 Patent Deal', time: '40.68s', line: 'Crashes vanished overnight, every street wired in amber—and General Electric bought his patent for forty thousand dollars.', still: '/stills_yellow/f1358.jpg'},
      {id: 'karma', title: '10. Two Extra Seconds', time: '46.86s', line: 'Even the angry driver who honked first now waits smiling at yellow—sometimes two extra seconds saves the block.', still: '/stills_yellow/f1558.jpg'},
    ],
  },
  {
    id: '08_midnight_sedan',
    tabLabel: '08 · Midnight Sedan',
    eyebrow: '1937 Fictional Horror · 9:16 Animated Short',
    title: 'The Midnight Sedan',
    meta: '47.6 seconds · 10 continuous camera takes · 1,427 frames at 30 FPS',
    audioSrc: '/audio/midnight_sedan_sfx_bed.mp3',
    audioFile: 'midnight_sedan_sfx_bed.mp3',
    audioTitle: 'Horror Sound Effects + Music Track (47.6s · Ready for Edits)',
    audioDesc:
      'Synced to every beat (midnight wind, phantom tire gravel, deadbolt lock & clock ticks, cold headlight shimmer, pocket-watch tick-tock, 12 o’clock church bell toll & horror sting, shaking flashlight click, frost crackle & shock boom, howling tires & lone midnight chime).',
    exportCmd: 'cd animated-shorts-kit/code && ./render_sedan.sh',
    beats: [
      {id: 'hook', title: '1. Empty Sedan Hook', time: '0.15s', line: 'Every night at eleven fifty nine, a black sedan rolled past empty, with nobody behind the wheel.', still: '/stills_sedan/f0100.jpg'},
      {id: 'setup', title: '2. Locked Doors at Midnight', time: '5.32s', line: 'Back in nineteen thirty seven, folks on Oklahoma Avenue locked every door before the clock struck twelve.', still: '/stills_sedan/f0265.jpg'},
      {id: 'worry', title: '3. Cold Headlights', time: '10.51s', line: 'At first, Officer Miller spotted cold headlights drifting past Rialto theater without a single sound.', still: '/stills_sedan/f0440.jpg'},
      {id: 'worse', title: '4. Trailing Down the Block', time: '15.05s', line: 'One night it trailed banker Vance. Then the paperboy. Soon it stopped beside Hotel Kingkade every midnight.', still: '/stills_sedan/f0585.jpg'},
      {id: 'analogy', title: '5. Forgotten Pocket Watch', time: '20.71s', line: 'Picture a forgotten pocket watch still ticking in the dark, like a shadow still turning the wheel.', still: '/stills_sedan/f0695.jpg'},
      {id: 'turn', title: '6. The 1929 Town Ledger', time: '25.08s', line: 'Preacher Hayes checked the dusty town ledger and whispered that very sedan vanished in nineteen twenty nine.', still: '/stills_sedan/f0870.jpg'},
      {id: 'trap', title: '7. Fogged Window', time: '30.30s', line: 'With a shaking flashlight, Miller crept right up to the fogged window to write a ticket.', still: '/stills_sedan/f0985.jpg'},
      {id: 'flip', title: '8. Crimson Tail Lights', time: '34.35s', line: 'The tail lights flared crimson red, frost crept across the glass, and the empty seat stared back.', still: '/stills_sedan/f1140.jpg'},
      {id: 'chase', title: '9. Blue Midnight Fog', time: '38.53s', line: 'Miller dropped his ticket, crowds scattered down the sidewalk, and tires howled through blue midnight fog.', still: '/stills_sedan/f1275.jpg'},
      {id: 'karma', title: '10. Look Inside First', time: '43.38s', line: "So if twin headlights ever stop behind you at midnight, don't wave, look inside the glass first.", still: '/stills_sedan/f1408.jpg'},
    ],
  },
  {
    id: '07_shopping_cart',
    tabLabel: '07 · Shopping Cart',
    eyebrow: '1937 Oklahoma City · 9:16 Animated Short',
    title: 'Sylvester Goldman & The Shopping Cart',
    meta: '44.5 seconds · 10 continuous camera takes · 1,336 frames at 30 FPS',
    audioSrc: '/audio/shopping_cart_sfx_bed.mp3',
    audioFile: 'shopping_cart_sfx_bed.mp3',
    audioTitle: 'Sound Effects + Music Track (44.5s · Ready for Edits)',
    audioDesc:
      'Synced to every beat (cart caster glide, store bell, heavy sigh & slump thud, tumbleweed wind, scoffing brass & baby carriage rattle, suitcase thud, workshop wrench ratchets & lightbulb ding, gliding decoys, register coins & ragtime crowd fanfare).',
    exportCmd: 'cd animated-shorts-kit/code && ./render_cart.sh',
    beats: [
      {id: 'hook', title: '1. Folding Chair Hook', time: '0.15s', line: 'He paid complete strangers to push empty folding chairs up and down his grocery store aisles.', still: '/stills_cart/f0065.jpg'},
      {id: 'setup', title: '2. Shopping Too Short', time: '4.22s', line: 'Back in nineteen thirty seven, owner Sylvester Goldman noticed every customer quit shopping way too early.', still: '/stills_cart/f0210.jpg'},
      {id: 'worry', title: '3. Day One Rejection', time: '9.91s', line: 'On day one of his brand new wheeled carts, not a single person touched them.', still: '/stills_cart/f0355.jpg'},
      {id: 'mock', title: '4. Mocked Down the Aisle', time: '13.63s', line: 'Men claimed carts looked weak, while women snapped they looked like pushing a clunky baby carriage.', still: '/stills_cart/f0480.jpg'},
      {id: 'analogy', title: '5. Heavy Suitcase', time: '18.33s', line: 'Carry a heavy suitcase with no wheels, and once your arms ache, your trip ends right there.', still: '/stills_cart/f0610.jpg'},
      {id: 'turn', title: '6. Workshop Morph', time: '22.19s', line: 'So Goldman bolted wire baskets onto wooden folding chairs, then hired decoy shoppers in secret.', still: '/stills_cart/f0745.jpg'},
      {id: 'trap', title: '7. Secret Decoy Trap', time: '26.72s', line: 'Paid actors of every age glided smoothly past shelves, piling chrome baskets to the brim.', still: '/stills_cart/f0870.jpg'},
      {id: 'flip', title: '8. Day Two Domino', time: '31.10s', line: 'By day two, regular shoppers saw the crowd rolling, and happily grabbed a cart themselves.', still: '/stills_cart/f1005.jpg'},
      {id: 'boom', title: '9. Overflowing Registers', time: '35.61s', line: 'Day three, carts packed every aisle while brass registers overflowed with coins all evening long.', still: '/stills_cart/f1145.jpg'},
      {id: 'karma', title: '10. Go First Finale', time: '40.48s', line: "Sometimes people don't reject your best idea, they just need someone else to go first.", still: '/stills_cart/f1280.jpg'},
    ],
  },
  {
    id: '06_windshield_wiper',
    tabLabel: '06 · Windshield Wiper',
    eyebrow: '1903 Broadway · 9:16 Animated Short',
    title: 'The Woman Who Invented Windshield Wipers',
    meta: '50.2 seconds · 10 continuous camera takes · 1,506 frames at 30 FPS',
    audioSrc: '/audio/windshield_wiper_sfx_bed.mp3',
    audioFile: 'windshield_wiper_sfx_bed.mp3',
    audioTitle: 'Sound Effects + Music Track (50.2s · Ready for Edits)',
    audioDesc:
      'Synced to every beat (blizzard wind & tram bell, icy window scrape, pencil & eureka chime, 3x rejection thuds, rubber wiper squeaks, patent stamp & calendar page flips, rainy car horns, factory cash ding & golden-hour fanfare).',
    exportCmd: 'cd animated-shorts-kit/code && ./render_wiper.sh',
    beats: [
      {id: 'hook', title: '1. Blizzard Streetcar', time: '0.15s', line: 'A streetcar driver leaned into a freezing blizzard every ten seconds just to wipe snow off his glass.', still: '/stills_wiper/f0075.jpg'},
      {id: 'tram', title: '2. Inside the Tram', time: '4.88s', line: 'Inside the freezing tram, Mary watched the driver crank open his icy window to scrape wet snow bare-handed.', still: '/stills_wiper/f0225.jpg'},
      {id: 'sketch', title: '3. Rubber Blade Sketch', time: '10.07s', line: 'She drew a swinging rubber blade pulled by an indoor lever—and pitched it straight to big investors.', still: '/stills_wiper/f0385.jpg'},
      {id: 'worse', title: '4. Rejected Letter', time: '14.63s', line: 'One company rejected her. Then another. A major firm even wrote back: "Not of commercial value!"', still: '/stills_wiper/f0565.jpg'},
      {id: 'turn', title: '5. Clear Glass Demo', time: '20.10s', line: 'You see, wet sleet sticks to glass like glue—until one rubber edge sweeps it clear, like wiping a foggy mirror.', still: '/stills_wiper/f0685.jpg'},
      {id: 'patent', title: '6. Patent & 17 Years', time: '24.94s', line: 'Mary locked in her patent anyway—while winter turned to spring and calendar pages tore away year after year.', still: '/stills_wiper/f0860.jpg'},
      {id: 'boom', title: '7. Rainy Car Boom', time: '30.49s', line: 'Seventeen years slipped past and her patent ran out—just as new cars poured onto every rainy city street.', still: '/stills_wiper/f0990.jpg'},
      {id: 'rain', title: '8. Sweeping Windshields', time: '35.54s', line: 'Drivers hit the exact same blinding storm—bolted Mary’s rubber arm across their soaked windshields, and finally saw the road.', still: '/stills_wiper/f1180.jpg'},
      {id: 'copy', title: '9. Millions of Hoods', time: '41.06s', line: 'Carmakers installed her design onto millions of hoods without paying a single cent.', still: '/stills_wiper/f1295.jpg'},
      {id: 'karma', title: '10. Every Car on Earth', time: '44.97s', line: 'Today every car on Earth swings her exact rubber blade—even the companies that laughed and called it worthless.', still: '/stills_wiper/f1450.jpg'},
    ],
  },
  {
    id: '05_spite_house',
    tabLabel: '05 · Spite House',
    eyebrow: 'Boston Skinny House · 9:16 Animated Short',
    title: 'The Petty Brother Who Built a 10-Foot Spite House',
    meta: '48.6 seconds · 10 continuous camera takes · 1,459 frames at 30 FPS',
    audioSrc: '/audio/spite_house_sfx_bed.mp3',
    audioFile: 'spite_house_sfx_bed.mp3',
    audioTitle: 'Sound Effects + Music Track (48.6s · Ready for Edits)',
    audioDesc:
      'Synced to every beat (brick slam, mansion thuds, mocking brass wah, 3x taunt stings, lamp & brick shadow block, blueprint whoosh, 4-story brick buildup, window-slam booms, brick wall freeze sting & crowd fanfare).',
    exportCmd: 'cd animated-shorts-kit/code && ./render_spite.sh',
    beats: [
      {id: 'hook', title: '1. The 10-Foot Hook', time: '0.15s', line: "He built a house thinner than a hallway just to block his greedy brother's sunlight.", still: '/stills_spite/f0055.jpg'},
      {id: 'lot', title: '2. Stolen Lot', time: '3.73s', line: 'Two brothers shared one sunny lot—until the older brother quietly built a giant mansion over nearly every inch.', still: '/stills_spite/f0210.jpg'},
      {id: 'snob', title: '3. 10-Foot Strip', time: '9.28s', line: 'He left his little brother a narrow ten-foot strip by the street and smirked. "Good luck living on that!"', still: '/stills_spite/f0345.jpg'},
      {id: 'worse', title: '4. Mocked Down the Block', time: '13.97s', line: 'One neighbor laughed. Then another. Soon the rich brother bragged down the block from his bright, sunny windows.', still: '/stills_spite/f0490.jpg'},
      {id: 'turn', title: '5. Brick vs. Lamp', time: '19.44s', line: 'You see, a window only catches sunlight when the path stays empty—like holding one brick in front of a lamp.', still: '/stills_spite/f0660.jpg'},
      {id: 'plan', title: '6. Wild Blueprint', time: '24.47s', line: 'Furious, the younger brother drew up wild blueprints and stacked red bricks straight up on that skinny strip.', still: '/stills_spite/f0842.jpg'},
      {id: 'build', title: '7. Four Stories High', time: '28.84s', line: 'Four stories high rose a razor-thin house—barely wide enough for one bed—pressed nose-to-nose against the mansion.', still: '/stills_spite/f0955.jpg'},
      {id: 'block', title: '8. Windows Slammed Shut', time: '34.39s', line: 'One by one, every sunny window slammed shut behind a solid wall of brick.', still: '/stills_spite/f1115.jpg'},
      {id: 'dark', title: '9. Morning Coffee Freeze', time: '38.60s', line: 'The rich brother stepped inside for morning coffee—pulled back his curtains, stared straight into red brick, and froze.', still: '/stills_spite/f1275.jpg'},
      {id: 'karma', title: '10. Still Stands Today', time: '43.77s', line: 'His mansion stayed in pitch-black shade, crowds lined up outside to laugh, and the skinny Spite House still stands today.', still: '/stills_spite/f1390.jpg'},
    ],
  },
  {
    id: '04_potato_chip',
    tabLabel: '04 · Potato Chip',
    eyebrow: '1853 Moon Lake Lodge · 9:16 Animated Short',
    title: 'The Spiteful Chef Who Invented the Potato Chip',
    meta: '46.3 seconds · 10 continuous camera takes · 1,390 frames at 30 FPS',
    audioSrc: '/audio/potato_chip_sfx_bed.mp3',
    audioFile: 'potato_chip_sfx_bed.mp3',
    audioTitle: 'Sound Effects + Music Track (46.3s · Ready for Edits)',
    audioDesc:
      'Synced to every beat (chip snap, oil sizzle, proud diner bell, 3x plate rejections, wet sponge squish, rapid knife chops, salt shakes, huge *CRUNCH!* freeze hit & 4-bowl fanfare) over a diner groove.',
    exportCmd: 'cd animated-shorts-kit/code && ./render_potato.sh',
    beats: [
      {id: 'hook', title: '1. Spiteful Hook', time: '0.15s', line: "He sliced potatoes paper-thin and fried them crisp as glass just to ruin one picky customer's dinner.", still: '/stills_potato/f0055.jpg'},
      {id: 'diner', title: '2. Quiet Lodge', time: '4.88s', line: 'Chef George cooked at a quiet lodge, proud of every sizzling plate he served.', still: '/stills_potato/f0195.jpg'},
      {id: 'snob', title: '3. Too Soggy!', time: '8.43s', line: 'Then a wealthy banker poked at his thick fries and shoved the tray away. "Too soggy to eat!"', still: '/stills_potato/f0315.jpg'},
      {id: 'worse', title: '4. Mocked 3 Times', time: '12.97s', line: 'One plate came back. Then another. Then the banker mocked him three times in front of every table.', still: '/stills_potato/f0460.jpg'},
      {id: 'turn', title: '5. Steam Trap', time: '18.29s', line: 'You see, thick potato chunks trap steam inside like a wet sponge, so they turn limp in ten seconds.', still: '/stills_potato/f0605.jpg'},
      {id: 'snap', title: '6. Paper-Thin Knife', time: '22.64s', line: 'Furious, George grabbed his sharpest knife and shaved a potato thinner than a dollar bill.', still: '/stills_potato/f0745.jpg'},
      {id: 'fry', title: '7. Boiling Oil', time: '26.85s', line: 'He dropped those razor slices into boiling oil until they curled and blistered like dry autumn leaves.', still: '/stills_potato/f0875.jpg'},
      {id: 'salt', title: '8. Salt Trap', time: '31.74s', line: 'He buried the jagged pile under a scoop of salt, grinning as the waiter carried out the trap.', still: '/stills_potato/f1015.jpg'},
      {id: 'crunch', title: '9. The Crunch', time: '36.28s', line: 'The rich man bit down expecting mush—heard a loud crunch across the whole room, and froze.', still: '/stills_potato/f1155.jpg'},
      {id: 'karma', title: '10. Four More Bowls', time: '40.16s', line: 'He ordered four more bowls on the spot, the whole town lined up outside, and one spiteful prank invented the potato chip.', still: '/stills_potato/f1295.jpg'},
    ],
  },
  {
    id: '03_strowger_switch',
    tabLabel: '03 · Almon Strowger',
    eyebrow: '1889 Kansas City · 9:16 Animated Short',
    title: 'The Petty Revenge That Invented Phone Dialing',
    meta: '45.4 seconds · 10 continuous camera takes · 1,361 frames at 30 FPS',
    audioSrc: '/audio/strowger_sfx_bed.mp3',
    audioFile: 'strowger_sfx_bed.mp3',
    audioTitle: 'Sound Effects + Music Track (45.4s · Ready for Edits)',
    audioDesc:
      'Synced to every beat (pin taps, electric spark, parlor clock ticks, 3x cash chimes, switchboard plug clack, clock-hand wiper ratchet, rotary dial pulses & sad wah-wah) over a workshop groove.',
    exportCmd: 'cd animated-shorts-kit/code && ./render_strowger.sh',
    beats: [
      {id: 'hook', title: '1. The Hatbox Hook', time: '0.15s', line: 'He jammed straight pins into a cardboard hatbox just to ruin one shady phone operator.', still: '/stills_strowger/f0050.jpg'},
      {id: 'shop', title: '2. Silent Parlor', time: '4.38s', line: 'Almon ran a quiet parlor, yet suddenly not a single phone call reached his desk.', still: '/stills_strowger/f0180.jpg'},
      {id: 'rival', title: '3. Smug Rival', time: '8.27s', line: 'Next door, his rival smirked from the doorway as crowds lined up. "Zero calls again?"', still: '/stills_strowger/f0310.jpg'},
      {id: 'worse', title: '4. Every Call Gone', time: '12.45s', line: 'One family vanished. Then another. Then every customer in town called the wrong shop.', still: '/stills_strowger/f0440.jpg'},
      {id: 'switchboard', title: '5. The Switchboard', time: '17.61s', line: 'You see, back then a human operator plugged every call by hand—and she was married to his rival.', still: '/stills_strowger/f0590.jpg'},
      {id: 'steal', title: '6. Stolen Calls', time: '22.64s', line: 'Whenever someone asked for an undertaker, she plugged the cord straight to her husband.', still: '/stills_strowger/f0745.jpg'},
      {id: 'workshop', title: '7. Brass Pins Plan', time: '26.85s', line: 'Furious, Almon locked himself in his workshop with a round collar box and ten rows of brass pins.', still: '/stills_strowger/f0870.jpg'},
      {id: 'analogy', title: '8. Clock-Hand Arm', time: '31.23s', line: 'He wired a clicking metal arm—like a clock hand spinning straight to the number you picked.', still: '/stills_strowger/f0990.jpg'},
      {id: 'dial', title: '9. Rotary Dial', time: '35.30s', line: 'No human switchboard could steal a call again—just spin the wheel and let brass pins find the line.', still: '/stills_strowger/f1115.jpg'},
      {id: 'karma', title: '10. 80-Year Karma', time: '39.20s', line: 'Towns ripped out their old boards, rotary phones ruled for eighty years, and the crooked operator lost her job to a box of pins.', still: '/stills_strowger/f1325.jpg'},
    ],
  },
  {
    id: '02_cardiff_giant',
    tabLabel: '02 · Cardiff Giant',
    eyebrow: '1869 Cardiff Giant · 9:16 Animated Short',
    title: 'The Giant That Fooled America',
    meta: '51.6 seconds · 12 continuous camera takes · 1,548 frames at 30 FPS',
    audioSrc: '/audio/cardiff_sfx_bed.mp3',
    audioFile: 'cardiff_sfx_bed.mp3',
    audioTitle: 'Sound Effects + Music Track (51.6s · Ready for Edits)',
    audioDesc:
      'Synced to every scene (lightbulb ding, chisels, dirt, 3 giant booms, cha-ching, sad wah-wah, gavel & rimshot) over a light sneaky beat.',
    exportCmd: 'cd animated-shorts-kit/code && ./render_cardiff.sh',
    beats: [
      {id: 'hook', title: '1. The Hook', time: '0.15s', line: "He buried a fake stone giant behind his cousin's barn just to win a petty argument.", still: '/stills/f0030.jpg'},
      {id: 'revival', title: '2. The Revival', time: '4.24s', line: 'George Hull had snapped at a preacher who claimed real giants once walked the earth.', still: '/stills/f0185.jpg'},
      {id: 'carve', title: '3. Secret Workshop', time: '7.82s', line: 'So he hired Chicago sculptors to carve a three-thousand-pound block of gypsum into a naked man.', still: '/stills/f0290.jpg'},
      {id: 'bury', title: '4. Deep in Mud', time: '12.60s', line: 'They aged the stone with acid and needles, then buried it deep in New York mud.', still: '/stills/f0440.jpg'},
      {id: 'dig', title: '5. Well Diggers', time: '16.49s', line: 'A year later, cousin Stub hired well-diggers to dig right over the secret spot.', still: '/stills/f0555.jpg'},
      {id: 'shock', title: '6. Foot, Leg, Giant', time: '20.55s', line: 'First they hit a massive stone foot. Then a leg. Then a ten-foot petrified man.', still: '/stills/f0675.jpg'},
      {id: 'tent', title: '7. The Tent', time: '24.73s', line: 'The town panicked. Preachers called it ancient proof, and Stub pitched a tent over the pit.', still: '/stills/f0845.jpg'},
      {id: 'tickets', title: '8. Fifty Cents a Peek', time: '29.43s', line: 'At fifty cents a peek, crowds poured in—until investors bought the giant for thirty-seven thousand dollars.', still: '/stills/f0980.jpg'},
      {id: 'barnum', title: '9. Barnum Refused', time: '34.53s', line: 'Showman P.T. Barnum offered fifty thousand for it, and got laughed out of the room.', still: '/stills/f1100.jpg'},
      {id: 'copy', title: '10. Plaster Copy', time: '39.06s', line: 'Furious, Barnum secretly hired sculptors to cast a bright white plaster copy.', still: '/stills/f1245.jpg'},
      {id: 'twist', title: '11. Fake of a Fake', time: '42.95s', line: "Soon huge crowds lined up for Barnum's fake of a fake, leaving the real fake nearly empty.", still: '/stills/f1315.jpg'},
      {id: 'court', title: '12. Court Verdict', time: '47.18s', line: 'When the owners sued him, Hull confessed—and the judge ruled you cannot sue over a fake.', still: '/stills/f1515.jpg'},
    ],
  },
];

export default function App() {
  const [videoIdx, setVideoIdx] = useState(0);
  const [selected, setSelected] = useState(0);
  const [extracting, setExtracting] = useState(false);
  const [extractProgress, setExtractProgress] = useState<number | null>(null);
  const [extractError, setExtractError] = useState<string | null>(null);
  const [extracted, setExtracted] = useState<ExtractedFile[]>([]);
  const video = VIDEOS[videoIdx];
  const current = video.beats[selected] ?? video.beats[0];

  useEffect(() => {
    return () => {
      extracted.forEach((item) => URL.revokeObjectURL(item.url));
    };
  }, [extracted]);

  const handleVideoChange = (idx: number) => {
    setVideoIdx(idx);
    setSelected(0);
  };

  const readEntryRawViaFflate = async (
    file: File,
    entry: FileEntry,
    mime: string,
    onProgress: (pct: number) => void,
  ): Promise<{blob: Blob; note?: string}> => {
    const headerBuf = new Uint8Array(await file.slice(entry.offset, entry.offset + 30).arrayBuffer());
    if (headerBuf.length < 30 || headerBuf[0] !== 0x50 || headerBuf[1] !== 0x4b || headerBuf[2] !== 0x03 || headerBuf[3] !== 0x04) {
      throw new Error('Local file header signature mismatch inside ZIP.');
    }
    const view = new DataView(headerBuf.buffer);
    const fnameLen = view.getUint16(26, true);
    const extraLen = view.getUint16(28, true);
    const dataStart = entry.offset + 30 + fnameLen + extraLen;
    const maxAvail = Math.max(0, file.size - dataStart);
    const sliceLen = entry.compressedSize > 0 ? Math.min(entry.compressedSize, maxAvail) : maxAvail;
    const truncatedInput = entry.compressedSize > 0 && maxAvail < entry.compressedSize;

    if (entry.compressionMethod === 0) {
      const slice = file.slice(dataStart, dataStart + sliceLen, mime);
      onProgress(100);
      return {
        blob: slice,
        note: truncatedInput ? 'Recovered stored stream from an incomplete ZIP download.' : undefined,
      };
    }

    if (entry.compressionMethod !== 8) {
      throw new Error(`Unsupported ZIP compression method ${entry.compressionMethod}.`);
    }

    const chunks: BlobPart[] = [];
    let decodedBytes = 0;
    let streamError: Error | null = null;
    let streamFinished = false;

    const inflator = new Inflate((chunk, final) => {
      if (chunk.length > 0) {
        chunks.push(new Uint8Array(chunk));
        decodedBytes += chunk.length;
      }
      if (final) streamFinished = true;
    });

    const CHUNK = 512 * 1024;
    for (let pos = 0; pos < sliceLen; pos += CHUNK) {
      const end = Math.min(sliceLen, pos + CHUNK);
      const part = new Uint8Array(await file.slice(dataStart + pos, dataStart + end).arrayBuffer());
      const isLast = end >= sliceLen && !truncatedInput;
      try {
        inflator.push(part, isLast);
      } catch (err) {
        streamError = err instanceof Error ? err : new Error(String(err));
        break;
      }
      if (sliceLen > 0) {
        onProgress(Math.min(99, Math.round((end / sliceLen) * 100)));
      }
      if (streamFinished) break;
    }

    if (!streamFinished && !streamError && truncatedInput) {
      try {
        inflator.push(new Uint8Array(0), true);
      } catch {
        // Keep whatever valid video bytes decoded before truncation
      }
    }

    if (decodedBytes === 0) {
      throw streamError ?? new Error('Unable to decompress any bytes from this ZIP entry.');
    }

    if (streamError && !streamFinished && decodedBytes < 256 * 1024) {
      throw streamError;
    }

    onProgress(100);
    const partialWarning =
      truncatedInput || (!streamFinished && streamError)
        ? `Recovered ${(decodedBytes / (1024 * 1024)).toFixed(1)} MB before a corrupted/incomplete byte in the ZIP download.`
        : undefined;

    return {
      blob: new Blob(chunks, {type: mime}),
      note: partialWarning,
    };
  };

  const extractViaStreamingUnzip = async (
    file: File,
    onProgress: (pct: number) => void,
  ): Promise<ExtractedFile[]> => {
    const outputs: ExtractedFile[] = [];
    const entryBuffers = new Map<string, {chunks: BlobPart[]; bytes: number; err?: string; done: boolean}>();

    const unzipper = new Unzip((entry) => {
      const cleanName = entry.name.split('/').pop() || entry.name;
      if (!cleanName || entry.name.endsWith('/')) return;
      const state = {chunks: [] as BlobPart[], bytes: 0, done: false, err: undefined as string | undefined};
      entryBuffers.set(cleanName, state);
      entry.ondata = (err, data, final) => {
        if (data && data.length > 0) {
          state.chunks.push(new Uint8Array(data));
          state.bytes += data.length;
        }
        if (err) {
          state.err = err.message;
        }
        if (final) state.done = true;
      };
      entry.start();
    });
    unzipper.register(UnzipInflate);
    unzipper.register(UnzipPassThrough);

    const CHUNK = 512 * 1024;
    let pushErr: string | null = null;
    for (let pos = 0; pos < file.size; pos += CHUNK) {
      const end = Math.min(file.size, pos + CHUNK);
      const part = new Uint8Array(await file.slice(pos, end).arrayBuffer());
      try {
        unzipper.push(part, end >= file.size);
      } catch (err) {
        pushErr = err instanceof Error ? err.message : String(err);
        break;
      }
      if (file.size > 0) {
        onProgress(Math.round((end / file.size) * 100));
      }
    }

    for (const [name, state] of entryBuffers.entries()) {
      if (state.bytes === 0) continue;
      if ((state.err || pushErr) && state.bytes < 64 * 1024) continue;
      const isVideo = /\.mp4$/i.test(name);
      const mime = isVideo ? 'video/mp4' : 'application/octet-stream';
      const note = state.err || pushErr ? `Recovered ${(state.bytes / (1024 * 1024)).toFixed(1)} MB (${state.err ?? pushErr}).` : undefined;
      outputs.push({
        name,
        size: state.bytes,
        url: URL.createObjectURL(new Blob(state.chunks, {type: mime})),
        isVideo,
        note,
      });
    }

    if (outputs.length === 0) {
      throw new Error(pushErr ?? 'Streaming unzip could not recover any files.');
    }
    return outputs;
  };

  const handleZipSelect = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setExtracting(true);
    setExtractProgress(0);
    setExtractError(null);
    extracted.forEach((item) => URL.revokeObjectURL(item.url));
    setExtracted([]);

    let entryInfo = '';
    try {
      const headBytes = new Uint8Array(await file.slice(0, 256).arrayBuffer());
      const headText = new TextDecoder().decode(headBytes);
      if (headText.trimStart().startsWith('<')) {
        throw new Error('This file is a GitHub web/login page rather than the real ZIP. Sign in to GitHub in Chrome and download the artifact again.');
      }
      if (headBytes.length >= 8 && headBytes[4] === 0x66 && headBytes[5] === 0x74 && headBytes[6] === 0x79 && headBytes[7] === 0x70) {
        const directName = file.name.replace(/\.zip$/i, '') || 'video.mp4';
        const mp4Name = /\.mp4$/i.test(directName) ? directName : `${directName}.mp4`;
        setExtracted([
          {
            name: mp4Name,
            size: file.size,
            url: URL.createObjectURL(new Blob([file], {type: 'video/mp4'})),
            isVideo: true,
          },
        ]);
        return;
      }

      const reader = new ZipReader(new BlobReader(file), {checkLocalDirectory: false});
      let files: FileEntry[] = [];
      try {
        const entries = await reader.getEntries();
        files = entries.filter((entry): entry is FileEntry => !entry.directory && 'getData' in entry && typeof entry.getData === 'function');
      } catch {
        // Fall through to streaming unzip when central directory is missing/truncated
      }

      if (files.length === 0) {
        await reader.close().catch(() => {});
        const recovered = await extractViaStreamingUnzip(file, setExtractProgress);
        setExtracted(recovered);
        return;
      }

      const out: ExtractedFile[] = [];
      for (const entry of files) {
        const cleanName = entry.filename.split('/').pop() || entry.filename;
        const isVideo = /\.mp4$/i.test(cleanName);
        const mime = isVideo ? 'video/mp4' : 'application/octet-stream';
        entryInfo = `${cleanName} (method ${entry.compressionMethod}, ${(entry.compressedSize / (1024 * 1024)).toFixed(1)} MB compressed → ${(entry.uncompressedSize / (1024 * 1024)).toFixed(1)} MB)`;

        const strategies: Array<() => Promise<{blob: Blob; note?: string}>> = [
          async () => ({
            blob: await entry.getData(new BlobWriter(mime), {
              useCompressionStream: false,
              checkCrc32: true,
              checkLocalDirectory: false,
              onprogress: async (index: number, max: number) => {
                if (max > 0) setExtractProgress(Math.round((index / max) * 100));
              },
            }),
          }),
          async () => ({
            blob: await entry.getData(new BlobWriter(mime), {
              useCompressionStream: false,
              checkCrc32: false,
              checkLocalDirectory: false,
              onprogress: async (index: number, max: number) => {
                if (max > 0) setExtractProgress(Math.round((index / max) * 100));
              },
            }),
            note: 'Extracted with CRC check bypassed.',
          }),
          async () => ({
            blob: await entry.getData(new BlobWriter(mime), {
              useCompressionStream: true,
              checkCrc32: false,
              checkLocalDirectory: false,
              onprogress: async (index: number, max: number) => {
                if (max > 0) setExtractProgress(Math.round((index / max) * 100));
              },
            }),
            note: 'Extracted via browser deflate stream.',
          }),
          () => readEntryRawViaFflate(file, entry, mime, setExtractProgress),
        ];

        let result: {blob: Blob; note?: string} | null = null;
        let lastErr: unknown = null;
        for (const run of strategies) {
          try {
            result = await run();
            break;
          } catch (err) {
            lastErr = err;
          }
        }

        if (!result) {
          throw lastErr instanceof Error ? lastErr : new Error(String(lastErr ?? 'Extraction failed'));
        }

        out.push({
          name: cleanName,
          size: result.blob.size,
          url: URL.createObjectURL(result.blob),
          isVideo,
          note: result.note,
        });
      }
      await reader.close();
      setExtracted(out);
    } catch (err) {
      try {
        const recovered = await extractViaStreamingUnzip(file, setExtractProgress);
        setExtracted(recovered);
        return;
      } catch {
        // Report detailed diagnostics below
      }
      const errObj = err as Error & {cause?: unknown};
      const causeText =
        errObj?.cause instanceof Error
          ? errObj.cause.message
          : typeof errObj?.cause === 'string'
            ? errObj.cause
            : errObj?.cause && typeof errObj.cause === 'object' && 'message' in errObj.cause
              ? String((errObj.cause as {message: unknown}).message)
              : '';
      const baseMsg = errObj?.message || 'Unable to read this ZIP file.';
      const fileMb = (file.size / (1024 * 1024)).toFixed(2);
      setExtractError(
        `${baseMsg}${causeText ? ` (${causeText})` : ''} — File: ${file.name} (${fileMb} MB)${entryInfo ? ` · ${entryInfo}` : ''}. Your phone's download may have corrupted or cut off on mobile data; try re-downloading the artifact from GitHub Actions in Chrome.`,
      );
    } finally {
      setExtracting(false);
      setExtractProgress(null);
      e.target.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-[#151218] text-[#f5efe6] px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <div className="mb-4 flex flex-wrap gap-2">
          {VIDEOS.map((v, idx) => (
            <button
              key={v.id}
              type="button"
              onClick={() => handleVideoChange(idx)}
              className={`rounded-xl border px-3.5 py-2 text-xs font-black transition ${
                idx === videoIdx
                  ? 'border-[#e9b64a] bg-[#2a2130] text-[#e9b64a]'
                  : 'border-[#2c2432] bg-[#1c1720] text-[#cfc6bc] hover:border-[#4c3f56]'
              }`}
            >
              {v.tabLabel}
            </button>
          ))}
        </div>

        <header className="mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#e9b64a]">{video.eyebrow}</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-4xl">{video.title}</h1>
          <p className="mt-2 text-sm text-[#c7bdb3]">{video.meta}</p>
        </header>

        <div className="grid gap-6 md:grid-cols-[280px_1fr]">
          <div className="mx-auto w-full max-w-[280px] overflow-hidden rounded-2xl border border-[#322938] bg-[#1e1922] shadow-2xl">
            <img
              src={current.still}
              alt={current.title}
              className="aspect-[9/16] w-full object-cover"
            />
            <div className="p-3">
              <div className="flex items-center justify-between text-xs text-[#e9b64a]">
                <span className="font-bold">{current.title}</span>
                <span>{current.time}</span>
              </div>
              <p className="mt-1.5 text-sm leading-snug text-[#efe7dc]">{current.line}</p>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {video.beats.map((beat, idx) => (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => setSelected(idx)}
                  className={`rounded-xl border p-2.5 text-left transition ${
                    idx === selected
                      ? 'border-[#e9b64a] bg-[#2a2130]'
                      : 'border-[#2c2432] bg-[#1c1720] hover:border-[#4c3f56]'
                  }`}
                >
                  <div className="text-xs font-bold text-[#e9b64a]">{beat.title}</div>
                  <div className="mt-1 line-clamp-2 text-xs text-[#cfc6bc]">{beat.line}</div>
                </button>
              ))}
            </div>

            <div className="mt-2 rounded-xl border border-[#e9b64a]/40 bg-[#211b27] p-4 text-sm text-[#e6ddd3]">
              <p className="font-bold text-[#f5efe6]">{video.audioTitle}</p>
              <p className="mt-1 text-xs text-[#cfc6bc]">{video.audioDesc}</p>
              <audio controls preload="metadata" src={video.audioSrc} className="mt-3 w-full" />
              <a
                href={video.audioSrc}
                download={video.audioFile}
                className="mt-3 inline-block rounded-lg bg-[#e9b64a] px-4 py-2 text-xs font-black text-[#151218] transition hover:bg-[#f2c96b]"
              >
                Download Sound Effects + Music (.mp3)
              </a>
            </div>

            <div className="rounded-xl border border-[#e9b64a]/40 bg-[#211b27] p-4 text-sm text-[#e6ddd3]">
              <p className="font-bold text-[#f5efe6]">YouTube Channel Branding (PFP & Cover Banner)</p>
              <p className="mt-1 text-xs text-[#cfc6bc]">
                Built in the exact style and palette of the kit (Crimson Red, Marigold Gold, Ink Navy, Cream, and Emerald Teal).
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-[120px_1fr]">
                <div>
                  <img
                    src={ytChannelPfp}
                    alt="YouTube Channel Profile Picture"
                    referrerPolicy="no-referrer"
                    className="aspect-square w-full rounded-full border-2 border-[#e9b64a]/70 object-cover"
                  />
                  <a
                    href="/branding/yt_channel_pfp.jpg"
                    download="yt_channel_pfp.jpg"
                    className="mt-2 block rounded-lg bg-[#e9b64a] px-3 py-1.5 text-center text-xs font-black text-[#151218] transition hover:bg-[#f2c96b]"
                  >
                    Download PFP
                  </a>
                </div>
                <div>
                  <img
                    src={ytChannelBanner}
                    alt="YouTube Channel Cover Banner"
                    referrerPolicy="no-referrer"
                    className="aspect-video w-full rounded-xl border border-[#322938] object-cover"
                  />
                  <a
                    href="/branding/yt_channel_banner.jpg"
                    download="yt_channel_banner.jpg"
                    className="mt-2 inline-block rounded-lg bg-[#e9b64a] px-4 py-1.5 text-xs font-black text-[#151218] transition hover:bg-[#f2c96b]"
                  >
                    Download Cover Banner (2560×1440)
                  </a>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#e9b64a]/50 bg-[#211b27] p-4 text-sm text-[#e6ddd3]">
              <p className="font-bold text-[#f5efe6]">Extract GitHub .zip → Save .mp4 (No Extra App Needed)</p>
              <p className="mt-1 text-xs text-[#cfc6bc]">
                If Android says &ldquo;Unable to extract&rdquo; on a GitHub artifact ZIP, pick it here to unpack the MP4 directly in your browser.
              </p>
              <label className="mt-3 inline-block cursor-pointer rounded-lg bg-[#e9b64a] px-4 py-2 text-xs font-black text-[#151218] transition hover:bg-[#f2c96b]">
                {extracting
                  ? `Extracting${extractProgress !== null ? ` (${extractProgress}%)` : '...'}`
                  : 'Pick GitHub .zip from Downloads'}
                <input
                  type="file"
                  accept=".zip,application/zip,application/x-zip-compressed"
                  disabled={extracting}
                  onChange={handleZipSelect}
                  className="hidden"
                />
              </label>
              {extractError && (
                <p className="mt-2 rounded-lg border border-[#e86b5a]/40 bg-[#2c191b] px-3 py-2 text-xs text-[#ffb4a8]">
                  {extractError}
                </p>
              )}
              {extracted.length > 0 && (
                <div className="mt-3 space-y-3">
                  {extracted.map((item) => (
                    <div key={item.name} className="rounded-lg border border-[#322938] bg-[#151218] p-3">
                      {item.note && (
                        <p className="mb-2 rounded-md border border-[#e9b64a]/30 bg-[#2a2130] px-2.5 py-1.5 text-xs text-[#f2c96b]">
                          {item.note}
                        </p>
                      )}
                      {item.isVideo && (
                        <video controls playsInline src={item.url} className="mb-2.5 aspect-[9/16] max-h-72 w-full rounded-lg bg-black" />
                      )}
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#f5efe6]">
                          {item.name} ({(item.size / (1024 * 1024)).toFixed(1)} MB)
                        </span>
                        <a
                          href={item.url}
                          download={item.name}
                          className="rounded-lg bg-[#3f9a8c] px-3.5 py-1.5 text-xs font-black text-white transition hover:bg-[#4cb4a4]"
                        >
                          Save {item.name}
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-xl border border-[#2c2432] bg-[#1c1720] p-4 text-sm text-[#d6cdc3]">
              <p className="font-bold text-[#f5efe6]">MP4 Export Command (1080×1920 · 30 FPS · H.264)</p>
              <pre className="mt-2 overflow-x-auto rounded-lg bg-[#110e14] p-3 text-xs text-[#f2c23a]">
                {video.exportCmd}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
