/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import {useState} from 'react';
import ytChannelPfp from './assets/images/yt_channel_pfp_1796818858773.jpg';
import ytChannelBanner from './assets/images/yt_channel_banner_1796818858913.jpg';

type Beat = {
  id: string;
  title: string;
  time: string;
  line: string;
  still: string;
};

type VideoSpec = {
  id: '03_strowger_switch' | '02_cardiff_giant';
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
    id: '03_strowger_switch',
    tabLabel: '03 · Almon Strowger (New)',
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
  const video = VIDEOS[videoIdx];
  const current = video.beats[selected] ?? video.beats[0];

  const handleVideoChange = (idx: number) => {
    setVideoIdx(idx);
    setSelected(0);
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
