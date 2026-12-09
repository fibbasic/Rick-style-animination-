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

const BEATS: Beat[] = [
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
];

export default function App() {
  const [selected, setSelected] = useState(0);
  const current = BEATS[selected];

  return (
    <div className="min-h-screen bg-[#151218] text-[#f5efe6] px-4 py-6 sm:px-8">
      <div className="mx-auto max-w-4xl">
        <header className="mb-6">
          <p className="text-xs uppercase tracking-[0.2em] text-[#e9b64a]">1869 Cardiff Giant · 9:16 Animated Short</p>
          <h1 className="mt-1 text-2xl font-black tracking-tight sm:text-4xl">The Giant That Fooled America</h1>
          <p className="mt-2 text-sm text-[#c7bdb3]">51.6 seconds · 12 continuous camera takes · 1,548 frames at 30 FPS</p>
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
              {BEATS.map((beat, idx) => (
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
              <p className="font-bold text-[#f5efe6]">Sound Effects + Music Track (51.6s · Ready for Edits)</p>
              <p className="mt-1 text-xs text-[#cfc6bc]">
                Synced to every scene (lightbulb ding, chisels, dirt, 3 giant booms, cha-ching, sad wah-wah, gavel & rimshot) over a light sneaky beat.
              </p>
              <audio controls preload="metadata" src="/audio/cardiff_sfx_bed.mp3" className="mt-3 w-full" />
              <a
                href="/audio/cardiff_sfx_bed.mp3"
                download="cardiff_sfx_bed.mp3"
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
                cd animated-shorts-kit/code && ./render_cardiff.sh
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
