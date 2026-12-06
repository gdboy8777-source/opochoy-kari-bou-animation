# অপচয়কারী বউ — Remotion 2D animation ("Chhaya-Cut" style)

18:43 মিনিটের বাংলা গল্প-অ্যানিমেশন। সবকিছু SVG/React/Remotion কোড — কোনো স্টক অ্যাসেট নেই।

## ফোল্ডার
| পথ | কাজ |
|---|---|
| `src/episode/episode.jsx` | ক্যারেক্টার, রুম, দৃশ্য-ডাটা, ক্যামেরা, স্পিচ-বাবল (পুরো ইঞ্জিন) |
| `src/episode/FullEpisode.tsx` | Episode + `<Audio>` (ভয়েসওভার/SFX) |
| `src/remotion/` | `registerRoot` + `<Composition id="Episode">` |
| `src/App.tsx` | ওয়েব প্রিভিউ (Vite + `@remotion/player`) |
| `src/assets/narration.mp3` | মাস্টার অডিও = আসল ভয়েসওভার + SFX + ambience |
| `assets-source/` | বাংলা স্ক্রিপ্ট (আসল `Opochoy-kari-bou.wav` Google Drive থেকে এখানে রেখে `tools/mix-audio.cjs` চালান; ফাইলটি বড় বলে git-এ নেই) |
| `tools/mix-audio.cjs` | অডিও মিক্সার (cue ফ্রেম অনুযায়ী SFX বসায়) |
| `.github/workflows/render.yml` | GitHub Actions রিমোট রেন্ডার |

## রেন্ডার (GitHub Actions)
1. **Actions → Render video (Remotion) → Run workflow**
2. দ্রুত টেস্ট: `frames` = `16301-16900`, `scale` = `0.5`
3. ফুল ভিডিও: `frames` খালি রাখুন, `scale` = `1` → শেষে **Artifacts** ও **Releases**-এ `opochoy-kari-bou.mp4`

## লোকালি
```bash
npm ci
npm run dev                                        # প্রিভিউ
npx remotion studio src/remotion/index.ts          # স্টুডিও
npx remotion render src/remotion/index.ts Episode out/video.mp4
```

## অডিও আবার মিক্স করতে
```bash
npm i --no-save ffmpeg-static
node tools/mix-audio.cjs
```
