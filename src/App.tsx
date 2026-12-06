import { useEffect, useMemo, useRef, useState } from "react";
import { Player, PlayerRef } from "@remotion/player";
import { FullEpisode } from "./episode/FullEpisode";
import { WIDTH, HEIGHT, FPS, DURATION, SCENES, sceneStart, sceneEnd, sceneIndexAt, fmtTime } from "./episode/episode.jsx";

const REPO_URL = "https://github.com/gdboy8777-source/opochoy-kari-bou-animation";

export default function App() {
  const ref = useRef<PlayerRef>(null);
  const initial = Number(new URLSearchParams(location.search).get("f") || 0);
  const [frame, setFrame] = useState(initial);
  const [opts, setOpts] = useState({ handheld: 1, boil: true, grain: true });

  useEffect(() => {
    const p = ref.current;
    if (!p) return;
    const h = (e: { detail: { frame: number } }) => setFrame(e.detail.frame);
    p.addEventListener("frameupdate", h as any);
    return () => p.removeEventListener("frameupdate", h as any);
  }, []);

  const cur = sceneIndexAt(frame) as number;
  const inputProps = useMemo(() => ({ ...opts, audio: true }), [opts]);
  const scene = SCENES[cur];

  return (
    <div className="min-h-screen bg-[#120d1c] text-[#fff4e0]" style={{ fontFamily: "'Hind Siliguri', system-ui, sans-serif" }}>
      <header className="mx-auto flex max-w-[1500px] flex-wrap items-end justify-between gap-4 px-6 pt-8 pb-5">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-[#e8788a]">Remotion · 2D cut-paper animation</p>
          <h1 className="mt-1 text-5xl font-bold text-[#ffe6b5]">অপচয়কারী বউ</h1>
          <p className="mt-1 max-w-2xl text-sm text-[#d9c9b0]">
            {SCENES.length} দৃশ্য · {fmtTime(DURATION)} মিনিট · বাংলা ভয়েসওভার + হালকা সাউন্ড ইফেক্ট + পরিবেশের শব্দ যুক্ত। প্লে চাপলেই শব্দ শুরু হবে;
            ঠোঁট-সিঙ্ক ও স্পিচ-বাবল আসল অডিও-টাইমিং থেকে তৈরি।
          </p>
        </div>
        <div className="flex flex-wrap gap-2 text-sm">
          {(["boil", "grain"] as const).map((k) => (
            <button
              key={k}
              onClick={() => setOpts((o) => ({ ...o, [k]: !o[k] }))}
              className={`rounded-full border px-4 py-1.5 transition ${opts[k] ? "border-[#e8788a] bg-[#e8788a]/20" : "border-white/20 opacity-60"}`}
            >
              {k === "boil" ? "লাইন বয়েল" : "গ্রেইন"}
            </button>
          ))}
          <button
            onClick={() => setOpts((o) => ({ ...o, handheld: o.handheld ? 0 : 1 }))}
            className={`rounded-full border px-4 py-1.5 transition ${opts.handheld ? "border-[#e8788a] bg-[#e8788a]/20" : "border-white/20 opacity-60"}`}
          >
            হ্যান্ডহেল্ড ক্যামেরা
          </button>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="rounded-full border border-white/30 px-4 py-1.5 transition hover:bg-white/10">
            GitHub রেপো ↗
          </a>
        </div>
      </header>

      <main className="mx-auto grid max-w-[1500px] gap-6 px-6 pb-16 lg:grid-cols-[minmax(0,1fr)_380px]">
        <section>
          <div className="overflow-hidden rounded-2xl border-4 border-[#2b1d33] bg-black shadow-[10px_14px_0_rgba(232,120,138,0.25)]">
            <Player
              ref={ref}
              component={FullEpisode as any}
              inputProps={inputProps}
              durationInFrames={DURATION}
              compositionWidth={WIDTH}
              compositionHeight={HEIGHT}
              fps={FPS}
              initialFrame={initial}
              controls
              clickToPlay
              showVolumeControls
              allowFullscreen
              spaceKeyToPlayOrPause
              numberOfSharedAudioTags={4}
              acknowledgeRemotionLicense
              style={{ width: "100%", aspectRatio: `${WIDTH} / ${HEIGHT}` }}
            />
          </div>
          <div className="mt-4 rounded-xl bg-white/5 p-4 text-sm leading-relaxed text-[#d9c9b0]">
            <b className="text-[#ffe6b5]">
              এখন চলছে: {scene.name} ({fmtTime(sceneStart(cur))} – {fmtTime(sceneEnd(cur))})
            </b>
            <p className="mt-2">
              ফুল ১০৮০p/৩০fps ভিডিও GitHub Actions-এ রেন্ডার হয় (<code>.github/workflows/render.yml</code>) — একই অডিও ফাইল ব্যবহার হয়, তাই প্রিভিউ ও
              চূড়ান্ত ভিডিও হুবহু একই শব্দ ও টাইমিং পায়।
            </p>
          </div>
        </section>

        <aside className="max-h-[78vh] overflow-y-auto rounded-2xl bg-white/5 p-3 lg:sticky lg:top-4">
          <h2 className="px-2 pt-1 pb-2 text-lg font-semibold text-[#ffe6b5]">স্টোরিবোর্ড</h2>
          <ol className="space-y-2">
            {SCENES.map((s: any, i: number) => (
              <li key={s.id}>
                <button
                  onClick={() => ref.current?.seekTo(sceneStart(i))}
                  className={`w-full rounded-xl border px-3 py-2 text-left transition ${i === cur ? "border-[#e8788a] bg-[#e8788a]/15" : "border-white/10 hover:bg-white/10"}`}
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold">
                      {i + 1}. {s.name}
                    </span>
                    <span className="shrink-0 text-xs text-[#c9b9a0]">{fmtTime(sceneStart(i))}</span>
                  </div>
                  <div className="mt-0.5 text-xs text-[#bfae95]">
                    {s.bg}
                    {s.variant ? `/${s.variant}` : ""} · {s.actors.length} চরিত্র · ক্যামেরা {s.cam.length} কী
                  </div>
                </button>
              </li>
            ))}
          </ol>
        </aside>
      </main>
    </div>
  );
}
