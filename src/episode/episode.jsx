/* eslint-disable */
// Episode engine – "Chhaya-Cut" style (de-minified from the original build, readable names are in comments)
import React from "react";
import * as jsxRuntime from "react/jsx-runtime";
import { AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame } from "remotion";
import { noise2D } from "@remotion/noise";
import { loadFont } from "@remotion/google-fonts/HindSiliguri";

const u = jsxRuntime;
const d = React;
const yc = AbsoluteFill;
const Ht = Easing;
const Qt = interpolate;
const mn = random;
const bn = noise2D;
const Br = useCurrentFrame;
const ii = spring;

const $n = 1920,
  Pn = 1080,
  li = 30,
  Oe = {
    ink: "#2b1d33",
    wall: "#ecdfcc",
    night: "#27345a",
    nightDeep: "#18203d",
    lamp: "#ffc97a",
    paper: "#fffaf0",
    shadow: "rgba(110,52,72,0.16)",
    blush: "#e8788a",
  },
  _y = {
    neutral: { browY: 0, browAngle: 0, lid: 0.05, mouth: "flat", blush: 0.25 },
    happy: { browY: -5, browAngle: 7, lid: 0.18, mouth: "smile", blush: 0.5 },
    worried: { browY: -7, browAngle: 15, lid: 0.12, mouth: "frown", blush: 0.2 },
    grumpy: { browY: 3, browAngle: -13, lid: 0.32, mouth: "frown", blush: 0.15 },
    surprised: { browY: -16, browAngle: 2, lid: -0.15, mouth: "o", blush: 0.3 },
    tired: { browY: 0, browAngle: 9, lid: 0.45, mouth: "flat", blush: 0.2 },
    sad: { browY: -6, browAngle: 19, lid: 0.3, mouth: "frown", blush: 0.5 },
    asleep: { browY: 2, browAngle: 6, lid: 1, mouth: "flat", blush: 0.15 },
  },
  zy = 405,
  t6 = { x: 50, y: -287 },
  kc = 72,
  Ol = 66;
function n6(t, r) {
  const o = t === "L" ? -1 : 1,
    i = (r.a * Math.PI) / 180,
    s = ((r.a + r.b) * Math.PI) / 180,
    c = o * t6.x + o * Math.sin(i) * kc,
    m = t6.y + Math.cos(i) * kc;
  return { x: c + o * Math.sin(s) * Ol, y: m + Math.cos(s) * Ol };
}
const Wh = {
    ma: {
      skin: "#d9b48f",
      headwear: "scarf",
      cloth: "#ece6d8",
      hairTone: "#7d8fb0",
      hairBack: "#a8a2ab",
      top: "#e9e3d5",
      topLight: "#b9c4d6",
      bottom: "saree",
      bottomColor: "#e1dacb",
      hem: "#7d8fb0",
      brow: "#8b8591",
      glasses: !0,
      wrinkles: !0,
      forearm: "sleeve",
      cane: !0,
      size: 0.93,
    },
    rehana: {
      skin: "#e3b88e",
      headwear: "scarf",
      cloth: "#c0503c",
      hairTone: "#f0c35a",
      hairBack: "#2b1d33",
      top: "#c0503c",
      topLight: "#eaa98c",
      bottom: "saree",
      bottomColor: "#b4452f",
      hem: "#f0c35a",
      brow: Oe.ink,
      lashes: !0,
      bangles: !0,
      forearm: "sleeve",
      size: 0.98,
    },
    jalal: {
      skin: "#c99366",
      headwear: "hair",
      cloth: "#2b1d33",
      top: "#8aa0b5",
      topLight: "#b4c6d6",
      bottom: "lungi",
      bottomColor: "#3f6a56",
      hem: "#e8d9b8",
      brow: Oe.ink,
      moustache: !0,
      forearm: "skin",
      size: 1.03,
    },
    narrator: {
      skin: "#d6a47a",
      headwear: "hair",
      cloth: "#3a2a2a",
      top: "#cf8b3f",
      topLight: "#e7b36b",
      bottom: "trousers",
      bottomColor: "#4a4f62",
      hem: "#4a4f62",
      brow: Oe.ink,
      forearm: "sleeve",
      parting: !0,
      size: 1,
    },
    sohel: {
      skin: "#e0b085",
      headwear: "hair",
      cloth: "#2b1d33",
      top: "#4b79a8",
      topLight: "#7aa3cc",
      bottom: "trousers",
      bottomColor: "#2f3a52",
      hem: "#2f3a52",
      brow: Oe.ink,
      forearm: "sleeve",
      size: 0.98,
    },
    doctor: {
      skin: "#e2b48a",
      headwear: "hair",
      cloth: "#6f6874",
      top: "#f6f4ee",
      topLight: "#dfe7ee",
      bottom: "trousers",
      bottomColor: "#39445c",
      hem: "#39445c",
      brow: "#6f6874",
      glasses: !0,
      coat: !0,
      forearm: "sleeve",
      parting: !0,
      size: 1.04,
    },
    clerk: {
      skin: "#d3a074",
      headwear: "hair",
      cloth: "#2b1d33",
      top: "#cdd8e6",
      topLight: "#e8eef6",
      bottom: "trousers",
      bottomColor: "#4d4a5c",
      hem: "#4d4a5c",
      brow: Oe.ink,
      glasses: !0,
      tie: "#9a3b3b",
      forearm: "sleeve",
      parting: !0,
      size: 1,
    },
    girl: {
      skin: "#efc9a3",
      headwear: "pigtails",
      cloth: "#2b1d33",
      top: "#e39ab0",
      topLight: "#f4c3d0",
      bottom: "frock",
      bottomColor: "#e39ab0",
      hem: "#fff3df",
      brow: Oe.ink,
      lashes: !0,
      forearm: "sleeve",
      size: 0.62,
    },
    nani: {
      skin: "#d4ab85",
      headwear: "scarf",
      cloth: "#93a47c",
      hairTone: "#e6d9a8",
      hairBack: "#b2acb4",
      top: "#93a47c",
      topLight: "#c2cfae",
      bottom: "saree",
      bottomColor: "#7e8f69",
      hem: "#e6d9a8",
      brow: "#8b8591",
      wrinkles: !0,
      forearm: "sleeve",
      size: 0.9,
    },
    man1: {
      skin: "#c28d62",
      headwear: "hair",
      cloth: "#2b1d33",
      top: "#b9573d",
      topLight: "#dc8d70",
      bottom: "lungi",
      bottomColor: "#7a3b4c",
      hem: "#e8d9b8",
      brow: Oe.ink,
      moustache: !0,
      forearm: "skin",
      size: 1,
    },
    man2: {
      skin: "#d8a678",
      headwear: "hair",
      cloth: "#4a3a30",
      top: "#6a8f7a",
      topLight: "#97b8a4",
      bottom: "trousers",
      bottomColor: "#5a4a43",
      hem: "#5a4a43",
      brow: Oe.ink,
      forearm: "sleeve",
      size: 1,
    },
    woman1: {
      skin: "#e8bf98",
      headwear: "scarf",
      cloth: "#3f7fa6",
      hairTone: "#f0d08a",
      hairBack: "#2b1d33",
      top: "#3f7fa6",
      topLight: "#8cbad6",
      bottom: "saree",
      bottomColor: "#376f93",
      hem: "#f0d08a",
      brow: Oe.ink,
      lashes: !0,
      forearm: "sleeve",
      size: 0.97,
    },
  },
  Ee = Oe.ink,
  pr = 5,
  Dy = (t, r) => {
    const o = parseInt(t.slice(1), 16),
      i = Math.max(0, Math.min(255, (o >> 16) + r)),
      s = Math.max(0, Math.min(255, ((o >> 8) & 255) + r)),
      c = Math.max(0, Math.min(255, (o & 255) + r));
    return `rgb(${i},${s},${c})`;
  },
  r6 = ({ name: t, f: r }) => {
    switch (t) {
      case "ledger":
        return u.jsxs("g", {
          transform: "translate(0,-14) rotate(-8)",
          children: [
            u.jsx("rect", {
              x: -30,
              y: -40,
              width: 60,
              height: 78,
              rx: 5,
              fill: "#7a4b32",
              stroke: Ee,
              strokeWidth: 4,
            }),
            u.jsx("rect", { x: -24, y: -34, width: 6, height: 66, fill: "#e8d3a8" }),
            u.jsx("rect", {
              x: -10,
              y: -24,
              width: 30,
              height: 10,
              rx: 3,
              fill: "#f1e2bd",
              stroke: Ee,
              strokeWidth: 2.5,
            }),
            u.jsx("path", { d: "M -8,0 H 20 M -8,10 H 16", stroke: "#e8d3a8", strokeWidth: 3 }),
          ],
        });
      case "passbook":
        return u.jsxs("g", {
          transform: "translate(0,-16) rotate(-6)",
          children: [
            u.jsx("rect", {
              x: -24,
              y: -34,
              width: 48,
              height: 64,
              rx: 4,
              fill: "#2f6fb5",
              stroke: Ee,
              strokeWidth: 4,
            }),
            u.jsx("rect", { x: -14, y: -24, width: 28, height: 14, rx: 2, fill: "#f6efe2" }),
            u.jsx("path", { d: "M -14,4 H 14 M -14,12 H 8", stroke: "#cfe0ff", strokeWidth: 3 }),
          ],
        });
      case "paper":
        return u.jsxs("g", {
          transform: "translate(0,-22) rotate(4)",
          children: [
            u.jsx("path", {
              d: "M -30,-34 L 30,-34 L 30,34 L -30,34 Z",
              fill: "#fffaf0",
              stroke: Ee,
              strokeWidth: 4,
              strokeLinejoin: "round",
            }),
            u.jsx("path", {
              d: "M -20,-18 H 20 M -20,-6 H 22 M -20,6 H 16 M -20,18 H 22",
              stroke: Ee,
              strokeWidth: 3,
              opacity: 0.5,
            }),
          ],
        });
      case "bag":
        return u.jsxs("g", {
          transform: "translate(0,6)",
          children: [
            u.jsx("path", { d: "M -20,-14 Q 0,-48 20,-14", stroke: Ee, strokeWidth: 5, fill: "none" }),
            u.jsx("path", {
              d: "M -34,-14 H 34 L 40,50 H -40 Z",
              fill: "#6f5a3c",
              stroke: Ee,
              strokeWidth: 4.5,
              strokeLinejoin: "round",
            }),
            u.jsx("path", { d: "M -34,-2 H 34", stroke: Ee, strokeWidth: 3, opacity: 0.5 }),
            u.jsx("rect", {
              x: -8,
              y: 4,
              width: 16,
              height: 12,
              rx: 3,
              fill: "#d9b563",
              stroke: Ee,
              strokeWidth: 3,
            }),
          ],
        });
      case "notes":
        return u.jsxs("g", {
          transform: "translate(0,-10) rotate(-10)",
          children: [
            u.jsx("rect", {
              x: -26,
              y: -16,
              width: 52,
              height: 28,
              rx: 3,
              fill: "#9fcf9a",
              stroke: Ee,
              strokeWidth: 4,
            }),
            u.jsx("rect", {
              x: -26,
              y: -20,
              width: 52,
              height: 28,
              rx: 3,
              fill: "#b6df9f",
              stroke: Ee,
              strokeWidth: 4,
            }),
            u.jsx("circle", { cx: 0, cy: -6, r: 8, fill: "none", stroke: Ee, strokeWidth: 3, opacity: 0.6 }),
          ],
        });
      case "sandal":
        return u.jsxs("g", {
          transform: "translate(0,0) rotate(-20)",
          children: [
            u.jsx("path", {
              d: "M -34,6 Q -36,-8 -18,-10 L 30,-8 Q 40,0 30,10 L -26,12 Z",
              fill: "#c98b4b",
              stroke: Ee,
              strokeWidth: 4,
              strokeLinejoin: "round",
            }),
            u.jsx("path", { d: "M -8,-9 Q 0,-30 10,-8", stroke: Ee, strokeWidth: 4, fill: "none" }),
            u.jsx("path", { d: "M -12,0 L -2,-8 M 14,4 l 10,2", stroke: "#fff3df", strokeWidth: 2.5 }),
          ],
        });
      case "tools":
        return u.jsxs("g", {
          transform: "translate(0,4)",
          children: [
            u.jsx("path", {
              d: "M -30,-8 H 30 L 34,36 H -34 Z",
              fill: "#b8402f",
              stroke: Ee,
              strokeWidth: 4.5,
              strokeLinejoin: "round",
            }),
            u.jsx("path", { d: "M -12,-8 Q 0,-30 12,-8", stroke: Ee, strokeWidth: 5, fill: "none" }),
            u.jsx("path", {
              d: "M -14,-10 L -18,-34 M 4,-10 L 8,-38",
              stroke: "#d6d0c4",
              strokeWidth: 7,
              strokeLinecap: "round",
            }),
            u.jsx("path", {
              d: "M -14,-10 L -18,-34 M 4,-10 L 8,-38",
              stroke: Ee,
              strokeWidth: 2,
              strokeLinecap: "round",
            }),
          ],
        });
      case "towel":
        return u.jsxs("g", {
          transform: `rotate(${Math.sin(r / 5) * 4})`,
          children: [
            u.jsx("path", {
              d: "M -17,-6 L 17,-6 L 20,56 L -20,56 Z",
              fill: "#d9503f",
              stroke: Ee,
              strokeWidth: 4,
            }),
            u.jsx("path", {
              d: "M -17,10 H 17 M -18,30 H 18 M -6,-6 V 56 M 6,-6 V 56",
              stroke: "#fff3df",
              strokeWidth: 3,
              opacity: 0.8,
            }),
          ],
        });
      case "phone":
        return u.jsxs("g", {
          transform: "translate(0,-8)",
          children: [
            u.jsx("rect", {
              x: -12,
              y: -24,
              width: 24,
              height: 44,
              rx: 5,
              fill: "#2a2a34",
              stroke: Ee,
              strokeWidth: 4,
            }),
            u.jsx("rect", { x: -8, y: -18, width: 16, height: 30, rx: 2, fill: "#9fd0f0" }),
          ],
        });
      case "plate":
        return u.jsxs("g", {
          transform: "translate(0,-6)",
          children: [
            u.jsx("ellipse", { rx: 36, ry: 10, fill: "#f5efe3", stroke: Ee, strokeWidth: 4 }),
            u.jsx("ellipse", { cy: -3, rx: 22, ry: 5, fill: "#f1e2a0" }),
          ],
        });
    }
  },
  a6 = ({ len: t, color: r }) =>
    u.jsx("rect", { x: -6.5, y: -6, width: 13, height: t + 8, rx: 6.5, fill: r, stroke: Ee, strokeWidth: 4 }),
  o6 = ({ side: t, arm: r, look: o }) => {
    const i = t === "L" ? -1 : 1;
    return u.jsxs("g", {
      transform: `translate(${i * 50},-287) rotate(${-i * r.a})`,
      children: [
        u.jsxs("g", {
          transform: `translate(0,${kc}) rotate(${-i * r.b})`,
          children: [
            u.jsx(a6, { len: Ol, color: o.forearm === "skin" ? o.skin : o.top }),
            o.bangles &&
              u.jsx("rect", {
                x: -8,
                y: Ol - 10,
                width: 16,
                height: 7,
                rx: 3,
                fill: "#f0c35a",
                stroke: Ee,
                strokeWidth: 2.5,
              }),
            u.jsx("circle", { cy: Ol + 2, r: 11.5, fill: o.skin, stroke: Ee, strokeWidth: 4 }),
          ],
        }),
        u.jsx(a6, { len: kc, color: o.top }),
      ],
    });
  },
  i6 = ({ id: t, side: r, look: o, lid: i, px: s, py: c }) => {
    const h = Math.max(-0.2, Math.min(1, i)),
      v = -22 + 44 * h,
      b = `eye-${t}-${r}`;
    return u.jsxs("g", {
      transform: `translate(${r * 40},-2)`,
      children: [
        u.jsx("clipPath", { id: b, children: u.jsx("ellipse", { rx: 19, ry: 22 }) }),
        u.jsx("ellipse", { rx: 19, ry: 22, fill: "#fffdf6" }),
        u.jsxs("g", {
          clipPath: `url(#${b})`,
          children: [
            u.jsx("circle", { cx: s, cy: c, r: 11.5, fill: Ee }),
            u.jsx("circle", { cx: s + 3.5, cy: c - 4.5, r: 3.6, fill: "#fff" }),
            h > 0.01 && u.jsx("rect", { x: -22, y: -25, width: 44, height: v + 22 + 3, fill: o.skin }),
          ],
        }),
        u.jsx("ellipse", { rx: 19, ry: 22, fill: "none", stroke: Ee, strokeWidth: 4 }),
        h > 0.04 &&
          u.jsx("path", { d: `M -19,${v} Q 0,${v + 3} 19,${v}`, stroke: Ee, strokeWidth: 4, fill: "none" }),
        o.lashes &&
          u.jsx("path", {
            d: `M ${r * 16},-15 l ${r * 10},-8 M ${r * 19},-8 l ${r * 10},-3`,
            stroke: Ee,
            strokeWidth: 3.5,
            strokeLinecap: "round",
          }),
        o.glasses && u.jsx("circle", { r: 29, fill: "rgba(255,255,255,0.18)", stroke: Ee, strokeWidth: 3.5 }),
      ],
    });
  },
  Cj = ({ shape: t, speaking: r, rest: o }) => {
    const i = "#5a2330",
      s = { stroke: Ee, strokeWidth: 4.5, fill: "none", strokeLinecap: "round" };
    if (!r)
      return o === "smile"
        ? u.jsx("path", { d: "M -24,-2 Q 0,22 24,-2", ...s })
        : o === "frown"
          ? u.jsx("path", { d: "M -17,9 Q 0,-5 17,9", ...s })
          : o === "o"
            ? u.jsx("ellipse", { rx: 10, ry: 13, fill: i, stroke: Ee, strokeWidth: 4 })
            : u.jsx("path", { d: "M -14,3 Q 0,6 14,3", ...s });
    switch (t) {
      case "A":
        return u.jsxs("g", {
          children: [
            u.jsx("ellipse", { rx: 17, ry: 15, fill: i, stroke: Ee, strokeWidth: 4 }),
            u.jsx("ellipse", { cy: 8, rx: 10, ry: 5, fill: "#e0707f" }),
          ],
        });
      case "O":
        return u.jsx("ellipse", { rx: 10, ry: 12, fill: i, stroke: Ee, strokeWidth: 4 });
      case "E":
        return u.jsx("path", {
          d: "M -22,0 Q 0,14 22,0 Q 0,-4 -22,0 Z",
          fill: i,
          stroke: Ee,
          strokeWidth: 4,
          strokeLinejoin: "round",
        });
      case "teeth":
        return u.jsxs("g", {
          children: [
            u.jsx("path", {
              d: "M -21,-2 Q 0,18 21,-2 Q 0,-6 -21,-2 Z",
              fill: i,
              stroke: Ee,
              strokeWidth: 4,
              strokeLinejoin: "round",
            }),
            u.jsx("path", { d: "M -15,-1 Q 0,-4 15,-1 L 13,4 Q 0,2 -13,4 Z", fill: "#fffdf6" }),
          ],
        });
      default:
        return u.jsx("path", { d: "M -13,2 Q 0,8 13,2", ...s });
    }
  },
  Ej = ({ f: t }) =>
    u.jsx("g", {
      children: [-1, 1].map((r) =>
        [0, 1].map((o) => {
          const i = ((t + o * 17 + (r > 0 ? 9 : 0)) % 34) / 34;
          return u.jsx(
            "path",
            {
              transform: `translate(${r * 52},${14 + i * 62}) scale(${0.7 + 0.3 * (1 - i)})`,
              opacity: 1 - i * i,
              d: "M 0,-9 Q 7,2 0,8 Q -7,2 0,-9 Z",
              fill: "#bfe3ff",
              stroke: Ee,
              strokeWidth: 2.2,
            },
            `${r}${o}`,
          );
        }),
      ),
    }),
  jj = ({ id: t, look: r, f: o, st: i }) => {
    const s = i.gaze,
      c = i.em,
      m = c.lid + i.blink * (1 - c.lid),
      p = i.env,
      h = s.headX * 0.9,
      v = h * 30,
      b = s.headY * 10,
      x =
        s.headX * 2.5 +
        bn(t + "t", o / 40, 0) * 1.8 +
        (i.emotion === "worried" || i.emotion === "sad" ? 3 : i.emotion === "tired" ? -3 : 0) +
        Math.sin(o / 5.5) * 1.6 * p,
      S = Math.sin(o / 4.3) * 2.2 * p,
      C = s.eyeX * 8.5,
      E = s.eyeY * 9,
      k = 104,
      j = 110,
      A = v * 0.35,
      T = i.emotion === "sad";
    return u.jsxs("g", {
      transform: `translate(${h * 8},${-zy + S}) rotate(${x},0,100)`,
      children: [
        r.hairBack &&
          u.jsx("circle", { cx: -92, cy: -98, r: 38, fill: r.hairBack, stroke: Ee, strokeWidth: pr }),
        r.headwear === "pigtails" &&
          u.jsxs("g", {
            children: [
              u.jsx("circle", { cx: -k - 14, cy: 30, r: 30, fill: r.cloth, stroke: Ee, strokeWidth: pr }),
              u.jsx("circle", { cx: k + 14, cy: 30, r: 30, fill: r.cloth, stroke: Ee, strokeWidth: pr }),
              u.jsx("path", {
                d: `M ${-k - 14},4 l -6,-14 l 20,6 Z`,
                fill: "#e8788a",
                stroke: Ee,
                strokeWidth: 3,
              }),
              u.jsx("path", {
                d: `M ${k + 14},4 l 6,-14 l -20,6 Z`,
                fill: "#e8788a",
                stroke: Ee,
                strokeWidth: 3,
              }),
            ],
          }),
        (r.headwear === "hair" || r.headwear === "pigtails") &&
          u.jsxs("g", {
            children: [
              u.jsx("circle", { cx: -k + 2, cy: 10, r: 19, fill: r.skin, stroke: Ee, strokeWidth: pr }),
              u.jsx("circle", { cx: k - 2, cy: 10, r: 19, fill: r.skin, stroke: Ee, strokeWidth: pr }),
              u.jsx("path", {
                d: `M ${-k},10 q 8,-2 10,8 M ${k},10 q -8,-2 -10,8`,
                stroke: Ee,
                strokeWidth: 3,
                fill: "none",
              }),
            ],
          }),
        u.jsx("clipPath", { id: `head-${t}`, children: u.jsx("ellipse", { rx: k, ry: j }) }),
        u.jsx("ellipse", { rx: k, ry: j, fill: r.skin }),
        u.jsxs("g", {
          clipPath: `url(#head-${t})`,
          children: [
            u.jsx("ellipse", { rx: k, ry: j, fill: Dy(r.skin, -34), opacity: 0.5 }),
            u.jsx("ellipse", { cx: 15, cy: -8, rx: k, ry: j, fill: r.skin }),
          ],
        }),
        u.jsx("ellipse", { rx: k, ry: j, fill: "none", stroke: Ee, strokeWidth: pr }),
        u.jsxs("g", {
          transform: `translate(${v},${b})`,
          children: [
            u.jsx("circle", { cx: -62, cy: 38, r: 20, fill: Oe.blush, opacity: c.blush }),
            u.jsx("circle", { cx: 62, cy: 38, r: 20, fill: Oe.blush, opacity: c.blush }),
            r.wrinkles &&
              u.jsxs("g", {
                stroke: Ee,
                strokeWidth: 2.5,
                opacity: 0.55,
                fill: "none",
                strokeLinecap: "round",
                children: [
                  u.jsx("path", { d: "M -48,-72 Q 0,-82 48,-72" }),
                  u.jsx("path", { d: "M -40,-62 Q 0,-70 40,-62" }),
                  u.jsx("path", { d: "M -66,-8 l -14,-6 M -66,2 l -16,2" }),
                  u.jsx("path", { d: "M 66,-8 l 14,-6 M 66,2 l 16,2" }),
                  u.jsx("path", { d: "M -34,60 q -6,12 0,24 M 34,60 q 6,12 0,24" }),
                ],
              }),
            u.jsx(i6, { id: t, side: -1, look: r, lid: m, px: C, py: E }),
            u.jsx(i6, { id: t, side: 1, look: r, lid: m, px: C, py: E }),
            r.glasses &&
              u.jsx("path", { d: "M -11,-4 Q 0,-12 11,-4", stroke: Ee, strokeWidth: 3.5, fill: "none" }),
            u.jsx("g", {
              transform: `translate(-40,${-46 + c.browY}) rotate(${-c.browAngle})`,
              children: u.jsx("path", {
                d: "M -19,2 Q 0,-8 19,0",
                stroke: r.brow,
                strokeWidth: 7,
                fill: "none",
                strokeLinecap: "round",
              }),
            }),
            u.jsx("g", {
              transform: `translate(40,${-46 + c.browY}) rotate(${c.browAngle})`,
              children: u.jsx("path", {
                d: "M -19,0 Q 0,-8 19,2",
                stroke: r.brow,
                strokeWidth: 7,
                fill: "none",
                strokeLinecap: "round",
              }),
            }),
            u.jsx("path", {
              d: `M ${h * 4},12 Q ${h * 4 - 9},32 ${h * 4 + 5},34`,
              stroke: Ee,
              strokeWidth: 4,
              fill: "none",
              strokeLinecap: "round",
            }),
            r.moustache &&
              u.jsx("path", {
                d: "M -30,52 Q -14,40 0,48 Q 14,40 30,52 Q 14,58 0,53 Q -14,58 -30,52 Z",
                fill: r.cloth,
                stroke: Ee,
                strokeWidth: 3,
                strokeLinejoin: "round",
              }),
            u.jsx("g", {
              transform: "translate(0,66)",
              children: u.jsx(Cj, { shape: i.mouth.shape, speaking: i.mouth.speaking, rest: i.rest }),
            }),
            T && u.jsx(Ej, { f: o }),
          ],
        }),
        r.headwear === "scarf"
          ? u.jsxs("g", {
              children: [
                u.jsx("path", {
                  fillRule: "evenodd",
                  fill: r.cloth,
                  stroke: Ee,
                  strokeWidth: pr,
                  strokeLinejoin: "round",
                  d: `M -122,-6 C -134,-100 -70,-146 0,-146 C 70,-146 134,-100 122,-6 L 130,108 Q 104,142 56,132 L -56,132 Q -104,142 -130,108 Z
                M ${A - 90},4 a 90,100 0 1,0 180,0 a 90,100 0 1,0 -180,0 Z`,
                }),
                r.hairTone &&
                  u.jsx("path", {
                    d: "M -126,60 L -130,108 Q -104,142 -56,132 M 126,60 L 130,108 Q 104,142 56,132",
                    stroke: r.hairTone,
                    strokeWidth: 9,
                    fill: "none",
                    strokeLinecap: "round",
                  }),
                u.jsx("path", {
                  d: "M -108,-76 Q -60,-120 -8,-126",
                  stroke: "#fff",
                  strokeWidth: 5,
                  opacity: 0.25,
                  fill: "none",
                  strokeLinecap: "round",
                }),
              ],
            })
          : u.jsxs("g", {
              children: [
                u.jsx("path", {
                  clipPath: `url(#head-${t})`,
                  d: "M -120,-20 C -124,-134 124,-134 120,-20 C 104,-66 70,-84 30,-72 C 6,-96 -40,-80 -64,-62 C -86,-50 -104,-38 -120,-20 Z",
                  fill: r.cloth,
                  stroke: Ee,
                  strokeWidth: pr,
                  strokeLinejoin: "round",
                }),
                r.parting &&
                  u.jsx("path", {
                    clipPath: `url(#head-${t})`,
                    d: "M -30,-100 Q -22,-84 -16,-74",
                    stroke: Ee,
                    strokeWidth: 4,
                    fill: "none",
                    strokeLinecap: "round",
                  }),
                u.jsx("path", {
                  d: "M -60,-100 Q -10,-122 40,-104",
                  stroke: "#fff",
                  strokeWidth: 5,
                  opacity: 0.28,
                  fill: "none",
                  strokeLinecap: "round",
                }),
              ],
            }),
      ],
    });
  },
  Rj = ({ id: t, frame: r, st: o }) => {
    if (o.visible === !1) return null;
    const i = Wh[t],
      s = t.length * 7,
      lLie = Math.abs(o.rot) > 45,
      c = 1 + Math.sin(r / 21 + s) * 0.013,
      m = !lLie && o.sit < 0.5 ? Math.sin(r / 67 + s) * 3 + bn(t + "w", r / 50, 2) * 2 : 0,
      p = o.walk ? Math.sin(o.walk * 0.42) : 0,
      cl = o.climb ? Math.sin(o.climb * 0.36) : 0,
      h = o.walk ? Math.abs(p) * -7 : o.climb ? Math.abs(cl) * -4 : 0,
      v = n6("L", o.arms.L),
      b = n6("R", o.arms.R),
      x = o.sit * 70,
      S = i.bottom === "lungi",
      C = i.bottom === "trousers",
      E = i.bottom === "frock",
      k = S ? -48 : E ? -92 : -52,
      j = C ? i.bottomColor : i.skin,
      elevSit = o.sit > 0.5 && o.y < 720;
    return u.jsxs("g", {
      transform: `translate(${o.x},${o.y}) rotate(${o.rot}) scale(${o.scale * i.size})`,
      children: [
        !lLie &&
          u.jsx("ellipse", {
            cx: 0,
            cy: elevSit ? -8 : 6,
            rx: elevSit ? 66 : 92 - o.sit * 14,
            ry: elevSit ? 10 : 15 - o.sit * 2,
            fill: Oe.shadow,
            opacity: elevSit ? 0.55 : 1,
          }),
        u.jsxs("g", {
          transform: `rotate(${o.lean},0,0) translate(${m},${h})`,
          children: [
            [-1, 1].map((A) => {
              const T = p * 18 * A - o.sit * A * 4,
                R = o.walk
                  ? Math.max(0, p * A) * 12
                  : o.climb
                    ? (cl * A * 0.5 + 0.5) * 22
                    : o.sit * 8;
              return u.jsxs(
                "g",
                {
                  transform: `translate(${A * 24 + T},${-R})`,
                  children: [
                    u.jsx("rect", {
                      x: -7,
                      y: -70,
                      width: 14,
                      height: 64 - o.sit * 8,
                      rx: 5,
                      fill: j,
                      stroke: Ee,
                      strokeWidth: 4,
                    }),
                    u.jsx("path", {
                      d: "M -17,-4 Q -17,-17 -2,-15 Q 14,-14 19,-5 Q 20,3 12,3 L -13,3 Q -18,3 -17,-4 Z",
                      fill: Ee,
                    }),
                  ],
                },
                A,
              );
            }),
            u.jsxs("g", {
              transform: `translate(0,${x})`,
              children: [
                o.sit > 0.4 &&
                  u.jsx("ellipse", {
                    cx: 0,
                    cy: -72,
                    rx: 58,
                    ry: 16 * o.sit,
                    fill: i.bottomColor,
                    stroke: Ee,
                    strokeWidth: 4,
                  }),
                i.cane &&
                  !lLie &&
                  o.sit < 0.4 &&
                  u.jsxs("g", {
                    children: [
                      u.jsx("path", {
                        d: `M ${v.x},${v.y} L ${v.x - 6},${-x}`,
                        stroke: Ee,
                        strokeWidth: 11,
                        strokeLinecap: "round",
                      }),
                      u.jsx("path", {
                        d: `M ${v.x},${v.y} L ${v.x - 6},${-x}`,
                        stroke: "#b07a45",
                        strokeWidth: 5,
                        strokeLinecap: "round",
                      }),
                    ],
                  }),
                S
                  ? u.jsxs("g", {
                      children: [
                        u.jsx("defs", {
                          children: u.jsxs("pattern", {
                            id: `chk-${t}`,
                            width: 26,
                            height: 26,
                            patternUnits: "userSpaceOnUse",
                            children: [
                              u.jsx("rect", { width: 26, height: 26, fill: i.bottomColor }),
                              u.jsx("rect", { width: 13, height: 26, fill: "#fff", opacity: 0.2 }),
                              u.jsx("rect", { width: 26, height: 13, fill: "#fff", opacity: 0.2 }),
                            ],
                          }),
                        }),
                        u.jsx("path", {
                          d: "M -50,-158 L 50,-158 L 62,-48 L -62,-48 Z",
                          fill: `url(#chk-${t})`,
                          stroke: Ee,
                          strokeWidth: pr,
                          strokeLinejoin: "round",
                        }),
                        u.jsx("path", {
                          d: "M -61,-58 L 61,-58 L 62,-48 L -62,-48 Z",
                          fill: i.hem,
                          stroke: Ee,
                          strokeWidth: 3,
                        }),
                      ],
                    })
                  : C
                    ? u.jsxs("g", {
                        children: [
                          u.jsx("path", {
                            d: "M -50,-162 L 50,-162 L 52,-60 L 6,-60 L 0,-130 L -6,-60 L -52,-60 Z",
                            fill: i.bottomColor,
                            stroke: Ee,
                            strokeWidth: pr,
                            strokeLinejoin: "round",
                          }),
                          u.jsx("path", { d: "M -50,-150 H 50", stroke: Ee, strokeWidth: 3, opacity: 0.5 }),
                        ],
                      })
                    : u.jsxs("g", {
                        children: [
                          u.jsx("path", {
                            d: `M -50,-162 Q -76,-100 -84,${k} L 84,${k} Q 76,-100 50,-162 Z`,
                            fill: i.bottomColor,
                            stroke: Ee,
                            strokeWidth: pr,
                            strokeLinejoin: "round",
                          }),
                          u.jsx("path", {
                            d: `M -83,${k - 10} L 83,${k - 10} L 84,${k} L -84,${k} Z`,
                            fill: i.hem,
                            stroke: Ee,
                            strokeWidth: 3,
                          }),
                          i.bottom === "saree" &&
                            u.jsx("path", {
                              d: "M -30,-150 Q -20,-100 -26,-56 M 0,-150 Q 4,-100 0,-56 M 30,-150 Q 22,-100 28,-56",
                              stroke: Ee,
                              strokeOpacity: 0.22,
                              strokeWidth: 3,
                              fill: "none",
                            }),
                        ],
                      }),
                u.jsxs("g", {
                  transform: `translate(0,-150) scale(1,${c}) translate(0,150)`,
                  children: [
                    u.jsx("clipPath", {
                      id: `torso-${t}`,
                      children: u.jsx("path", { d: "M -54,-285 Q 0,-308 54,-285 L 48,-148 L -48,-148 Z" }),
                    }),
                    u.jsx("path", { d: "M -54,-285 Q 0,-308 54,-285 L 48,-148 L -48,-148 Z", fill: i.top }),
                    u.jsxs("g", {
                      clipPath: `url(#torso-${t})`,
                      children: [
                        u.jsx("rect", {
                          x: -60,
                          y: -300,
                          width: 34,
                          height: 160,
                          fill: Dy(i.top, -30),
                          opacity: 0.4,
                        }),
                        i.bottom === "saree" &&
                          u.jsx("path", {
                            d: "M -54,-290 L -18,-290 L 56,-170 L 56,-140 L 10,-140 Z",
                            fill: i.topLight,
                            opacity: 0.75,
                          }),
                        i.bottom === "saree" &&
                          i.hem &&
                          u.jsx("path", {
                            d: "M -54,-290 L -18,-290 L 56,-170",
                            stroke: i.hem,
                            strokeWidth: 6,
                            fill: "none",
                            opacity: 0.9,
                          }),
                        i.bottom === "frock" &&
                          u.jsx("path", {
                            d: "M -30,-290 L 30,-290 L 22,-250 L -22,-250 Z",
                            fill: i.topLight,
                            opacity: 0.6,
                          }),
                        (i.bottom === "lungi" || i.bottom === "trousers") &&
                          !i.coat &&
                          u.jsxs("g", {
                            children: [
                              u.jsx("path", {
                                d: "M 0,-296 L 0,-148",
                                stroke: Ee,
                                strokeWidth: 3,
                                opacity: 0.5,
                              }),
                              u.jsx("circle", { cx: 9, cy: -250, r: 3, fill: Ee }),
                              u.jsx("circle", { cx: 9, cy: -214, r: 3, fill: Ee }),
                              u.jsx("circle", { cx: 9, cy: -178, r: 3, fill: Ee }),
                            ],
                          }),
                        i.coat &&
                          u.jsxs("g", {
                            children: [
                              u.jsx("path", {
                                d: "M -30,-298 L 0,-200 L 30,-298",
                                stroke: Ee,
                                strokeWidth: 4,
                                fill: "#e9eff5",
                              }),
                              u.jsx("path", {
                                d: "M 0,-200 V -148",
                                stroke: Ee,
                                strokeWidth: 3,
                                opacity: 0.6,
                              }),
                              u.jsx("rect", {
                                x: 18,
                                y: -210,
                                width: 26,
                                height: 30,
                                rx: 3,
                                fill: "none",
                                stroke: Ee,
                                strokeWidth: 3,
                                opacity: 0.6,
                              }),
                            ],
                          }),
                        i.tie &&
                          u.jsx("path", {
                            d: "M -9,-298 L 9,-298 L 6,-262 L 12,-200 L 0,-186 L -12,-200 L -6,-262 Z",
                            fill: i.tie,
                            stroke: Ee,
                            strokeWidth: 3,
                          }),
                      ],
                    }),
                    u.jsx("path", {
                      d: "M -54,-285 Q 0,-308 54,-285 L 48,-148 L -48,-148 Z",
                      fill: "none",
                      stroke: Ee,
                      strokeWidth: pr,
                      strokeLinejoin: "round",
                    }),
                  ],
                }),
                u.jsx("rect", {
                  x: -15,
                  y: -312,
                  width: 30,
                  height: 30,
                  fill: i.skin,
                  stroke: Ee,
                  strokeWidth: 4,
                }),
                u.jsx("rect", { x: -11, y: -314, width: 22, height: 10, fill: i.skin }),
                i.coat &&
                  u.jsx("path", {
                    d: "M -30,-300 Q -34,-232 0,-228 Q 34,-232 30,-300",
                    stroke: Ee,
                    strokeWidth: 4,
                    fill: "none",
                  }),
                u.jsx(jj, { id: t, look: i, f: r, st: o }),
                u.jsxs("g", {
                  children: [
                    u.jsx(o6, { side: "L", arm: o.arms.L, look: i }),
                    u.jsx(o6, { side: "R", arm: o.arms.R, look: i }),
                  ],
                }),
                o.items.L &&
                  u.jsx("g", {
                    transform: `translate(${v.x},${v.y})`,
                    children: u.jsx(r6, { name: o.items.L, f: r }),
                  }),
                o.items.R &&
                  u.jsx("g", {
                    transform: `translate(${b.x},${b.y})`,
                    children: u.jsx(r6, { name: o.items.R, f: r }),
                  }),
              ],
            }),
          ],
        }),
      ],
    });
  },
  Fe = (t, r) => ({ who: t, to: r }),
  Gh = {
    1: Fe("ma", "rehana"),
    19: Fe("ma", "rehana"),
    21: Fe("ma", "rehana"),
    22: Fe("rehana", "ma"),
    24: Fe("ma", "rehana"),
    26: Fe("rehana", "ma"),
    28: Fe("ma", "rehana"),
    31: Fe("ma", "rehana"),
    34: Fe("rehana", "ma"),
    36: Fe("ma", "rehana"),
    44: Fe("ma", "rehana"),
    46: Fe("rehana", "ma"),
    48: Fe("ma", "rehana"),
    51: Fe("rehana", "ma"),
    53: Fe("ma", "rehana"),
    57: Fe("rehana", "jalal"),
    59: Fe("jalal", "rehana"),
    61: Fe("rehana", "jalal"),
    64: Fe("rehana", "jalal"),
    66: Fe("jalal", "rehana"),
    73: Fe("narrator", "rehana"),
    75: Fe("rehana", "narrator"),
    88: Fe("rehana", "jalal"),
    90: Fe("jalal", "rehana"),
    93: Fe("rehana", "jalal"),
    96: Fe("rehana", "jalal"),
    98: Fe("jalal", "rehana"),
    120: Fe("ma", "rehana"),
    123: Fe("rehana", "ma"),
    125: Fe("ma", "rehana"),
    130: Fe("narrator", "ma"),
    132: Fe("ma", "narrator"),
    138: Fe("sohel", "ma"),
    143: Fe("ma", "sohel"),
    146: Fe("rehana", "ma"),
    151: { who: "narrator", to: "sohel", letter: !0 },
    152: { who: "narrator", to: "sohel", letter: !0 },
    153: { who: "narrator", to: "sohel", letter: !0 },
    154: { who: "narrator", to: "sohel", letter: !0 },
    155: { who: "narrator", to: "sohel", letter: !0 },
    156: { who: "narrator", to: "sohel", letter: !0 },
    157: { who: "narrator", to: "sohel", letter: !0 },
    168: Fe("jalal", "rehana"),
    170: Fe("rehana", "jalal"),
    172: Fe("jalal", "rehana"),
    175: Fe("rehana", "jalal"),
    178: Fe("rehana", "jalal"),
    182: Fe("jalal", "rehana"),
    185: Fe("rehana", "jalal"),
    196: Fe("jalal", "ma"),
    198: Fe("jalal", "ma"),
    201: Fe("ma", "rehana"),
    203: Fe("rehana", "ma"),
    212: Fe("narrator", "rehana"),
    214: Fe("rehana", "narrator"),
    223: { who: "jalal", none: !0 },
  },
  Mj = 30,
  Tj = 33703,
  Aj = JSON.parse(
    '[{"s":0,"e":132,"kind":"narration","text":"আমার মা হাসপাতালের বারান্দায় বড় ভাইয়ের বউ রেহানারে বলছিলেন,","full":"আমার মা হাসপাতালের বারান্দায় বড় ভাইয়ের বউ রেহানারে বলছিলেন,"},{"s":158,"e":365,"kind":"dialogue","text":"তুই আমার ছেলের রোজগার খাইয়া শেষ করছস! আজ ছেলের জীবন বাঁচানোর সময় তোর কাছে চিকিৎসার টাকাটাও নাই?","full":"তুই আমার ছেলের রোজগার খাইয়া শেষ করছস! আজ ছেলের জীবন বাঁচানোর সময় তোর কাছে চিকিৎসার টাকাটাও নাই?"},{"s":406,"e":602,"kind":"narration","text":"ভাবি কোনো প্রতিবাদ করেন নাই। শুধু হাসপাতালের বিছানায় অচেতন স্বামীর দিকে চাইয়া ফুঁপাইয়া কাঁদতেছিলেন।","full":"ভাবি কোনো প্রতিবাদ করেন নাই। শুধু হাসপাতালের বিছানায় অচেতন স্বামীর দিকে চাইয়া ফুঁপাইয়া কাঁদতেছিলেন।"},{"s":639,"e":869,"kind":"narration","text":"ঠিক সেই সময় আমার ছোট ভাই সোহেল বড় ভাইয়ের পুরান ব্যাগে একটা নীল রঙের ব্যাংকের পাসবই পাইলো।","full":"ঠিক সেই সময় আমার ছোট ভাই সোহেল বড় ভাইয়ের পুরান ব্যাগে একটা নীল রঙের ব্যাংকের পাসবই পাইলো।"},{"s":901,"e":1048,"kind":"narration","text":"পাসবই খুলে দেখা গেল, জমা আছে দুই লাখ আশি হাজার টাকা।","full":"পাসবই খুলে দেখা গেল, জমা আছে দুই লাখ আশি হাজার টাকা।"},{"s":1082,"e":1156,"kind":"narration","text":"হিসাবের মালিকের নাম রেহানা বেগম।","full":"হিসাবের মালিকের নাম রেহানা বেগম।"},{"s":1184,"e":1451,"kind":"narration","text":"আর সবচেয়ে অবাক করা বিষয় হইল, এই টাকা ভাবি জমায় নাই। দশ বছর ধইরা আমার বড় ভাই নিজে অল্প অল্প কইরা জমাইছিল।","full":"আর সবচেয়ে অবাক করা বিষয় হইল, এই টাকা ভাবি জমায় নাই। দশ বছর ধইরা আমার বড় ভাই নিজে অল্প অল্প কইরা জমাইছিল।"},{"s":1490,"e":1729,"kind":"narration","text":"যে বউরে এই বাড়ির সবাই অপচয়কারী কইয়া গালি দিত, তার নামেই স্বামী নিজের জীবনের সবচেয়ে বড় সঞ্চয়টা রাখছিল।","full":"যে বউরে এই বাড়ির সবাই অপচয়কারী কইয়া গালি দিত, তার নামেই স্বামী নিজের জীবনের সবচেয়ে বড় সঞ্চয়টা রাখছিল।"},{"s":1766,"e":2084,"kind":"narration","text":"কিন্তু পাসবইয়ের পাশে পাওয়া একটা চিঠি পড়ার পর ভাবি এমন একটা কথা কইছিলেন, যেই কথার জবাব দিতে আমার বড় ভাইয়ের চোখ দিয়া পানি গড়াইয়া পড়ছিল।","full":"কিন্তু পাসবইয়ের পাশে পাওয়া একটা চিঠি পড়ার পর ভাবি এমন একটা কথা কইছিলেন, যেই কথার জবাব দিতে আমার বড় ভাইয়ের চোখ দিয়া পানি গড়াইয়া পড়ছিল।"},{"s":2119,"e":2307,"kind":"narration","text":"সেই কথাটা কী ছিল, আর কেনই বা সবাই ভাবিরে অপচয়কারী ভাবত, সেই ঘটনাই কই।","full":"সেই কথাটা কী ছিল, আর কেনই বা সবাই ভাবিরে অপচয়কারী ভাবত, সেই ঘটনাই কই।"},{"s":2386,"e":2519,"kind":"narration","text":"আমার বড় ভাই জালালের সঙ্গে রেহানার বিয়া হইছিল প্রায় দশ বছর আগে।","full":"আমার বড় ভাই জালালের সঙ্গে রেহানার বিয়া হইছিল প্রায় দশ বছর আগে।"},{"s":2558,"e":2858,"kind":"narration","text":"ভাই ইলেকট্রিক মিস্ত্রির কাজ করত। কোনোদিন বাড়ির তার টানত, কোনোদিন দোকানের লাইন ঠিক করত, আবার কোনোদিন পাম্পের মোটর সারাই করত।","full":"ভাই ইলেকট্রিক মিস্ত্রির কাজ করত। কোনোদিন বাড়ির তার টানত, কোনোদিন দোকানের লাইন ঠিক করত, আবার কোনোদিন পাম্পের মোটর সারাই করত।"},{"s":2899,"e":2999,"kind":"narration","text":"কোনো মাসে ভালো কামাই হইত, কোনো মাসে কাজই থাকত না।","full":"কোনো মাসে ভালো কামাই হইত, কোনো মাসে কাজই থাকত না।"},{"s":3043,"e":3372,"kind":"narration","text":"আমার বাবা মারা যাওয়ার পর আমরা দুই ভাই মায়ের সঙ্গেই এক বাড়িতে থাকতাম। বড় ভাই, ভাবি, মা, আমি, আমার বউ আর মাইয়াটা মিলাইয়া বড় সংসার।","full":"আমার বাবা মারা যাওয়ার পর আমরা দুই ভাই মায়ের সঙ্গেই এক বাড়িতে থাকতাম। বড় ভাই, ভাবি, মা, আমি, আমার বউ আর মাইয়াটা মিলাইয়া বড় সংসার।"},{"s":3406,"e":3610,"kind":"narration","text":"সংসারের বাজার-সদাই, রান্নাবান্না, বিদ্যুতের বিল, মায়ের ওষুধপত্র, সবকিছুর হিসাব রাখত রেহানা ভাবি।","full":"সংসারের বাজার-সদাই, রান্নাবান্না, বিদ্যুতের বিল, মায়ের ওষুধপত্র, সবকিছুর হিসাব রাখত রেহানা ভাবি।"},{"s":3660,"e":3913,"kind":"narration","text":"ভাই কাজ থেইকা ফিরলে সংসারের খরচের টাকা ভাবির হাতে দিয়া দিত। আমিও নিজের কামাই থেইকা সামর্থ্য অনুযায়ী কিছু টাকা দিতাম।","full":"ভাই কাজ থেইকা ফিরলে সংসারের খরচের টাকা ভাবির হাতে দিয়া দিত। আমিও নিজের কামাই থেইকা সামর্থ্য অনুযায়ী কিছু টাকা দিতাম।"},{"s":3946,"e":4264,"kind":"narration","text":"ভাবি একটা পুরান খাতা রাখত। কোন দিন কত টাকার বাজার হইল, কার ওষুধ কেনা হইল, কোন জিনিসের দাম কত বাড়ল, সব লিখা থাকত সেই খাতায়।","full":"ভাবি একটা পুরান খাতা রাখত। কোন দিন কত টাকার বাজার হইল, কার ওষুধ কেনা হইল, কোন জিনিসের দাম কত বাড়ল, সব লিখা থাকত সেই খাতায়।"},{"s":4294,"e":4378,"kind":"narration","text":"কিন্তু আমার মা কোনোদিন সেই খাতা খুলে দেখতেন না।","full":"কিন্তু আমার মা কোনোদিন সেই খাতা খুলে দেখতেন না।"},{"s":4413,"e":4454,"kind":"narration","text":"মায়ের কাছে একটা কথাই ছিল,","full":"মায়ের কাছে একটা কথাই ছিল,"},{"s":4483,"e":4568,"kind":"dialogue","text":"এই সংসারে টাকা ঢোকে, কিন্তু টাকা থাকে না।","full":"এই সংসারে টাকা ঢোকে, কিন্তু টাকা থাকে না।"},{"s":4603,"e":4751,"kind":"narration","text":"প্রায়ই দেখতাম, বাজার থেইকা ফিরলেই মা রান্নাঘরে গিয়া ভাবিরে জেরা শুরু করতেন।","full":"প্রায়ই দেখতাম, বাজার থেইকা ফিরলেই মা রান্নাঘরে গিয়া ভাবিরে জেরা শুরু করতেন।"},{"s":4779,"e":4829,"kind":"dialogue","text":"আজকে মাছ কিনছস কত দিয়া?","full":"আজকে মাছ কিনছস কত দিয়া?"},{"s":4860,"e":4930,"kind":"dialogue","text":"একশো আশি টাকা কেজি মা।","full":"ভাবি বলত, একশো আশি টাকা কেজি মা।"},{"s":4964,"e":5002,"kind":"narration","text":"মা অবাক হইয়া কইতেন,","full":"মা অবাক হইয়া কইতেন,"},{"s":5021,"e":5134,"kind":"dialogue","text":"কী কস! আমাগো সময় একশো টাকায় কত মাছ পাওয়া যাইত!","full":"কী কস! আমাগো সময় একশো টাকায় কত মাছ পাওয়া যাইত!"},{"s":5167,"e":5210,"kind":"narration","text":"ভাবি বুঝাইয়া কইত,","full":"ভাবি বুঝাইয়া কইত,"},{"s":5227,"e":5348,"kind":"dialogue","text":"এখন তো আর আগের দাম নাই মা। বাজারে সবকিছুর দাম বাড়ছে।","full":"এখন তো আর আগের দাম নাই মা। বাজারে সবকিছুর দাম বাড়ছে।"},{"s":5380,"e":5423,"kind":"narration","text":"মা তখন বিরক্ত হইয়া বলতেন,","full":"মা তখন বিরক্ত হইয়া বলতেন,"},{"s":5440,"e":5590,"kind":"dialogue","text":"দাম বাড়ছে বইলাই কি সব টাকা উড়ায়া ফেলতে হইব? সংসার চালাইতে একটু বুদ্ধি লাগে।","full":"দাম বাড়ছে বইলাই কি সব টাকা উড়ায়া ফেলতে হইব? সংসার চালাইতে একটু বুদ্ধি লাগে।"},{"s":5622,"e":5651,"kind":"narration","text":"ভাবি চুপ কইরা যাইত।","full":"ভাবি চুপ কইরা যাইত।"},{"s":5685,"e":5801,"kind":"narration","text":"একদিন মা চালের বস্তার পাশে দাঁড়াইয়া ভাবিরে কইলেন,","full":"একদিন মা চালের বস্তার পাশে দাঁড়াইয়া ভাবিরে কইলেন,"},{"s":5828,"e":6010,"kind":"dialogue","text":"তোর হাতে টাকা দিলে টাকা আর ফেরত আসে না। তুই সংসার চালাস, নাকি টাকা গিলাস?","full":"তোর হাতে টাকা দিলে টাকা আর ফেরত আসে না। তুই সংসার চালাস, নাকি টাকা গিলাস?"},{"s":6038,"e":6182,"kind":"narration","text":"ভাবি সেদিন পুরান খাতাটা নিয়া মায়ের সামনে ধরছিল।","full":"ভাবি সেদিন পুরান খাতাটা নিয়া মায়ের সামনে ধরছিল।"},{"s":6205,"e":6213,"kind":"narration","text":"কইছিল,","full":"কইছিল,"},{"s":6236,"e":6478,"kind":"dialogue","text":"মা, এই মাসে চাল কিনছি, আপনার ওষুধ আনছি, বিদ্যুতের বিল দিছি। এই যে খাতায় সব লেখা আছে, একবার দেইখা নেন।","full":"মা, এই মাসে চাল কিনছি, আপনার ওষুধ আনছি, বিদ্যুতের বিল দিছি। এই যে খাতায় সব লেখা আছে, একবার দেইখা নেন।"},{"s":6513,"e":6574,"kind":"narration","text":"মা খাতাটার দিকে না চাইয়াই কইলেন,","full":"মা খাতাটার দিকে না চাইয়াই কইলেন,"},{"s":6602,"e":6717,"kind":"dialogue","text":"আমারে আর হিসাব দেখাইতে হইব না। নিজেরে খুব হিসাবি মনে করস, না?","full":"আমারে আর হিসাব দেখাইতে হইব না। নিজেরে খুব হিসাবি মনে করস, না?"},{"s":6748,"e":6835,"kind":"narration","text":"ভাবি খাতাটা বন্ধ কইরা আবার আলমারিতে রাইখা দিল।","full":"ভাবি খাতাটা বন্ধ কইরা আবার আলমারিতে রাইখা দিল।"},{"s":6862,"e":6970,"kind":"narration","text":"কিন্তু এই বাড়িতে শুধু সংসারের খরচের হিসাব নিয়া কথা হইত না।","full":"কিন্তু এই বাড়িতে শুধু সংসারের খরচের হিসাব নিয়া কথা হইত না।"},{"s":6997,"e":7113,"kind":"narration","text":"ভাবির নিজের মায়ের জন্য টাকা পাঠানো নিয়াও মায়ের অনেক আপত্তি আছিল।","full":"ভাবির নিজের মায়ের জন্য টাকা পাঠানো নিয়াও মায়ের অনেক আপত্তি আছিল।"},{"s":7143,"e":7426,"kind":"narration","text":"ভাবির বাবা অনেক আগেই মারা গেছিলেন। মা একা গ্রামে থাকতেন। শরীরও ভালো ছিল না। মাঝে মাঝে ওষুধ কেনার জন্য মেয়ের কাছে টাকা চাইতেন।","full":"ভাবির বাবা অনেক আগেই মারা গেছিলেন। মা একা গ্রামে থাকতেন। শরীরও ভালো ছিল না। মাঝে মাঝে ওষুধ কেনার জন্য মেয়ের কাছে টাকা চাইতেন।"},{"s":7452,"e":7584,"kind":"narration","text":"ভাবি নিজের প্রয়োজনের টাকা জমাইয়া একবার মায়ের কাছে সাতশো টাকা পাঠাইছিল।","full":"ভাবি নিজের প্রয়োজনের টাকা জমাইয়া একবার মায়ের কাছে সাতশো টাকা পাঠাইছিল।"},{"s":7614,"e":7717,"kind":"narration","text":"সেই খবর মা কীভাবে জানলেন, আমি জানি না।","full":"সেই খবর মা কীভাবে জানলেন, আমি জানি না।"},{"s":7738,"e":7811,"kind":"narration","text":"কিন্তু সন্ধ্যায় বাড়ি ফিরেই মা বললেন,","full":"কিন্তু সন্ধ্যায় বাড়ি ফিরেই মা বললেন,"},{"s":7840,"e":7967,"kind":"dialogue","text":"শুনলাম, তুই নাকি তোর মায়ের কাছে টাকা পাঠাইছস?","full":"শুনলাম, তুই নাকি তোর মায়ের কাছে টাকা পাঠাইছস?"},{"s":7991,"e":8001,"kind":"narration","text":"ভাবি বলল,","full":"ভাবি বলল,"},{"s":8026,"e":8085,"kind":"dialogue","text":"হ মা। মায়ের ওষুধ কিনতে হবে। তাই পাঠাইছি।","full":"হ মা। মায়ের ওষুধ কিনতে হবে। তাই পাঠাইছি।"},{"s":8123,"e":8153,"kind":"narration","text":"মা রাগ কইরা কইলেন,","full":"মা রাগ কইরা কইলেন,"},{"s":8172,"e":8351,"kind":"dialogue","text":"স্বামীর টাকা কি তোর বাপের বাড়িতে বিলাইবার জন্য দিছে? নিজের সংসার সামলাইতে পারস না, আবার মায়ের দায়িত্বও নিতে হইব!","full":"স্বামীর টাকা কি তোর বাপের বাড়িতে বিলাইবার জন্য দিছে? নিজের সংসার সামলাইতে পারস না, আবার মায়ের দায়িত্বও নিতে হইব!"},{"s":8392,"e":8426,"kind":"narration","text":"ভাবি কিছুক্ষণ চুপ থাকল।","full":"ভাবি কিছুক্ষণ চুপ থাকল।"},{"s":8457,"e":8483,"kind":"narration","text":"তারপর আস্তে কইল,","full":"তারপর আস্তে কইল,"},{"s":8516,"e":8758,"kind":"dialogue","text":"মা, আমার মা তো একা মানুষ। শরীরও ভালো না। সাতশো টাকা দিছি। এই টাকায় কি আমাদের সংসার বন্ধ হইয়া গেছে?","full":"মা, আমার মা তো একা মানুষ। শরীরও ভালো না। সাতশো টাকা দিছি। এই টাকায় কি আমাদের সংসার বন্ধ হইয়া গেছে?"},{"s":8791,"e":8806,"kind":"narration","text":"মা কইলেন,","full":"মা কইলেন,"},{"s":8828,"e":8880,"kind":"dialogue","text":"তোর মায়ের দায়িত্ব কি এখন আমার ছেলের?","full":"তোর মায়ের দায়িত্ব কি এখন আমার ছেলের?"},{"s":8911,"e":8945,"kind":"narration","text":"ভাবি আর কোনো উত্তর দেয় নাই।","full":"ভাবি আর কোনো উত্তর দেয় নাই।"},{"s":8977,"e":9112,"kind":"narration","text":"সেদিন রাতে বড় ভাই বাড়ি ফিরলে ভাবি তাঁর কাছে কথাটা তুলছিল।","full":"সেদিন রাতে বড় ভাই বাড়ি ফিরলে ভাবি তাঁর কাছে কথাটা তুলছিল।"},{"s":9128,"e":9141,"kind":"narration","text":"কইছিল,","full":"কইছিল,"},{"s":9166,"e":9272,"kind":"dialogue","text":"জালাল, তোমার মায়ের কাছে আমার মায়ের জন্য সাতশো টাকা পাঠানোও অপরাধ?","full":"জালাল, তোমার মায়ের কাছে আমার মায়ের জন্য সাতশো টাকা পাঠানোও অপরাধ?"},{"s":9303,"e":9326,"kind":"narration","text":"ভাই বলছিল,","full":"ভাই বলছিল,"},{"s":9337,"e":9465,"kind":"dialogue","text":"মায়ের কথায় মন খারাপ কইরো না। বুড়া মানুষ, যা মনে আসে কইয়া ফেলে।","full":"মায়ের কথায় মন খারাপ কইরো না। বুড়া মানুষ, যা মনে আসে কইয়া ফেলে।"},{"s":9487,"e":9519,"kind":"narration","text":"ভাবি তখন কইছিল,","full":"ভাবি তখন কইছিল,"},{"s":9551,"e":9826,"kind":"dialogue","text":"তোমার মা আমারে কথা শোনায়, আমি সহ্য করি। কিন্তু তুমি তো আমার স্বামী। তুমি একবারও কও না যে আমি অন্যায় করি নাই।","full":"তোমার মা আমারে কথা শোনায়, আমি সহ্য করি। কিন্তু তুমি তো আমার স্বামী। তুমি একবারও কও না যে আমি অন্যায় করি নাই।"},{"s":9885,"e":9915,"kind":"narration","text":"ভাই চুপ কইরা ছিল।","full":"ভাই চুপ কইরা ছিল।"},{"s":9966,"e":9997,"kind":"narration","text":"ভাবি আবার কইল,","full":"ভাবি আবার কইল,"},{"s":10035,"e":10353,"kind":"dialogue","text":"আমি কি তোমার কাছে কখনো নিজের জন্য বেশি কিছু চাইছি? একটা ভালো শাড়ি চাইছি, তাও কতবার? তোমার সংসারের জন্য যা লাগে, সেইটাই তো কিনি। তবু আমার এত বদনাম ক্যান?","full":"আমি কি তোমার কাছে কখনো নিজের জন্য বেশি কিছু চাইছি? একটা ভালো শাড়ি চাইছি, তাও কতবার? তোমার সংসারের জন্য যা লাগে, সেইটাই তো কিনি। তবু আমার এত বদনাম ক্যান?"},{"s":10387,"e":10425,"kind":"narration","text":"ভাই শুধু বলছিল,","full":"ভাই শুধু বলছিল,"},{"s":10484,"e":10514,"kind":"dialogue","text":"সময় হলে সব বুঝবা।","full":"সময় হলে সব বুঝবা।"},{"s":10556,"e":10599,"kind":"narration","text":"এই কথাটা সে প্রায়ই বলত।","full":"এই কথাটা সে প্রায়ই বলত।"},{"s":10662,"e":10706,"kind":"narration","text":"কিন্তু সেই সময় আর আসতেছিল না।","full":"কিন্তু সেই সময় আর আসতেছিল না।"},{"s":10755,"e":10808,"kind":"narration","text":"ভাবির নিজের অবস্থাও তেমন ভালো ছিল না।","full":"ভাবির নিজের অবস্থাও তেমন ভালো ছিল না।"},{"s":10884,"e":11247,"kind":"narration","text":"ঈদ আসলে মা, ভাই, আমি, আমার বউ, এমনকি বাড়ির বাচ্চাদের জন্যও নতুন কাপড় কেনা হইত। কিন্তু ভাবির নিজের জন্য কিছু কেনা হইত না।","full":"ঈদ আসলে মা, ভাই, আমি, আমার বউ, এমনকি বাড়ির বাচ্চাদের জন্যও নতুন কাপড় কেনা হইত। কিন্তু ভাবির নিজের জন্য কিছু কেনা হইত না।"},{"s":11313,"e":11394,"kind":"narration","text":"একবার দেখলাম, তাঁর স্যান্ডেলের ফিতা ছিঁড়া।","full":"একবার দেখলাম, তাঁর স্যান্ডেলের ফিতা ছিঁড়া।"},{"s":11438,"e":11456,"kind":"narration","text":"আমি কইলাম,","full":"আমি কইলাম,"},{"s":11485,"e":11549,"kind":"dialogue","text":"ভাবি, নতুন স্যান্ডেল কিনেন না ক্যান?","full":"ভাবি, নতুন স্যান্ডেল কিনেন না ক্যান?"},{"s":11610,"e":11643,"kind":"narration","text":"ভাবি হাসি দিয়া কইল,","full":"ভাবি হাসি দিয়া কইল,"},{"s":11671,"e":11745,"kind":"dialogue","text":"এইডা আর কয় দিন চলব। এখন থাক।","full":"এইডা আর কয় দিন চলব। এখন থাক।"},{"s":11842,"e":12005,"kind":"narration","text":"অথচ আমার মাইয়ার স্কুলের বেতন দিতে দেরি হইলে সেই টাকা ভাবিই নিজের হাত থেইকা দিত।","full":"অথচ আমার মাইয়ার স্কুলের বেতন দিতে দেরি হইলে সেই টাকা ভাবিই নিজের হাত থেইকা দিত।"},{"s":12035,"e":12110,"kind":"narration","text":"মায়ের ওষুধ শেষ হইলে ভাবিই বাজারে যাইত।","full":"মায়ের ওষুধ শেষ হইলে ভাবিই বাজারে যাইত।"},{"s":12133,"e":12216,"kind":"narration","text":"মা অসুস্থ হইলে রাত জাইগা পাশে বইসা থাকত।","full":"মা অসুস্থ হইলে রাত জাইগা পাশে বইসা থাকত।"},{"s":12246,"e":12418,"kind":"narration","text":"কিন্তু এত কিছুর পরও মায়ের কাছে ভাবির একটা পরিচয়ই আছিল, সে নাকি টাকা উড়ায়।","full":"কিন্তু এত কিছুর পরও মায়ের কাছে ভাবির একটা পরিচয়ই আছিল, সে নাকি টাকা উড়ায়।"},{"s":12447,"e":12469,"kind":"narration","text":"আর আমার বড় ভাই?","full":"আর আমার বড় ভাই?"},{"s":12492,"e":12520,"kind":"narration","text":"সে সব দেখত।","full":"সে সব দেখত।"},{"s":12542,"e":12569,"kind":"narration","text":"কিন্তু মুখ খুলত না।","full":"কিন্তু মুখ খুলত না।"},{"s":12598,"e":12666,"kind":"narration","text":"এইখানেই ভাইয়ের একটা বড় ভুল আছিল।","full":"এইখানেই ভাইয়ের একটা বড় ভুল আছিল।"},{"s":12694,"e":12999,"kind":"narration","text":"সে ভাবির জন্য গোপনে টাকা জমাইতেছিল ঠিকই, কিন্তু যেই মানুষটা দিনের পর দিন তার বউরে অপমান করত, তার সামনে একবারও স্ত্রীর সম্মানের পক্ষে দাঁড়াইতে পারে নাই।","full":"সে ভাবির জন্য গোপনে টাকা জমাইতেছিল ঠিকই, কিন্তু যেই মানুষটা দিনের পর দিন তার বউরে অপমান করত, তার সামনে একবারও স্ত্রীর সম্মানের পক্ষে দাঁড়াইতে পারে নাই।"},{"s":13030,"e":13130,"kind":"narration","text":"বিয়ের পাঁচ বছর পর একদিন ভাই ভাবিরে নিয়া ব্যাংকে গেছিল।","full":"বিয়ের পাঁচ বছর পর একদিন ভাই ভাবিরে নিয়া ব্যাংকে গেছিল।"},{"s":13154,"e":13223,"kind":"narration","text":"ভাবির নামে একটা সঞ্চয়ী হিসাব খুলে দিছিল।","full":"ভাবির নামে একটা সঞ্চয়ী হিসাব খুলে দিছিল।"},{"s":13248,"e":13274,"kind":"narration","text":"ভাবি জিগাইছিল,","full":"ভাবি জিগাইছিল,"},{"s":13292,"e":13328,"kind":"dialogue","text":"আমার নামে হিসাব খুলতেছ ক্যান?","full":"আমার নামে হিসাব খুলতেছ ক্যান?"},{"s":13355,"e":13375,"kind":"narration","text":"ভাই কইছিল,","full":"ভাই কইছিল,"},{"s":13394,"e":13511,"kind":"dialogue","text":"তোর নামে একটু সঞ্চয় থাকুক। কখনো বিপদ-আপদ হইলে কাজে লাগব।","full":"তোর নামে একটু সঞ্চয় থাকুক। কখনো বিপদ-আপদ হইলে কাজে লাগব।"},{"s":13537,"e":13578,"kind":"narration","text":"ভাবি তখন বেশি কিছু ভাবে নাই।","full":"ভাবি তখন বেশি কিছু ভাবে নাই।"},{"s":13603,"e":13632,"kind":"narration","text":"শুধু বলছিল,","full":"শুধু বলছিল,"},{"s":13652,"e":13804,"kind":"dialogue","text":"তুমি টাকা জমাইবা, জমাও। সংসারের খরচ যেন ঠিকমতো চলে, সেইটাই আগে দেইখো।","full":"তুমি টাকা জমাইবা, জমাও। সংসারের খরচ যেন ঠিকমতো চলে, সেইটাই আগে দেইখো।"},{"s":13832,"e":13887,"kind":"narration","text":"ভাই পাসবইটা নিজের কাছে রাইখা দিছিল।","full":"ভাই পাসবইটা নিজের কাছে রাইখা দিছিল।"},{"s":13916,"e":13950,"kind":"narration","text":"মাঝে মাঝে ভাবি জিগাইত,","full":"মাঝে মাঝে ভাবি জিগাইত,"},{"s":13966,"e":13997,"kind":"dialogue","text":"হিসাবে কিছু জমছে?","full":"হিসাবে কিছু জমছে?"},{"s":14022,"e":14053,"kind":"narration","text":"ভাই হাসি দিয়া কইত,","full":"ভাই হাসি দিয়া কইত,"},{"s":14070,"e":14122,"kind":"dialogue","text":"অল্প অল্প জমতেছে। চিন্তা কইরো না।","full":"অল্প অল্প জমতেছে। চিন্তা কইরো না।"},{"s":14145,"e":14179,"kind":"narration","text":"ভাবিও আর চাপ দিত না।","full":"ভাবিও আর চাপ দিত না।"},{"s":14197,"e":14395,"kind":"narration","text":"সে জানত, সংসারের অবস্থা ভালো না। স্বামীর আয়ও নিয়মিত না। তাই হিসাবের টাকা নিয়া কোনোদিন মাথা ঘামায় নাই।","full":"সে জানত, সংসারের অবস্থা ভালো না। স্বামীর আয়ও নিয়মিত না। তাই হিসাবের টাকা নিয়া কোনোদিন মাথা ঘামায় নাই।"},{"s":14420,"e":14465,"kind":"narration","text":"কিন্তু ভাইয়ের একটা অভ্যাস ছিল।","full":"কিন্তু ভাইয়ের একটা অভ্যাস ছিল।"},{"s":14488,"e":14838,"kind":"narration","text":"কোনোদিন বাড়ির কাজ শেষ কইরা জরুরি ইলেকট্রিকের কাজ পাইলে রাতে গিয়া সেই কাজ করত। কোনো ছুটির দিনে অন্য গ্রামে কাজ নিত। সেই বাড়তি কামাইয়ের কিছু অংশ সে ওই ব্যাংক অ্যাকাউন্টে জমা দিত।","full":"কোনোদিন বাড়ির কাজ শেষ কইরা জরুরি ইলেকট্রিকের কাজ পাইলে রাতে গিয়া সেই কাজ করত। কোনো ছুটির দিনে অন্য গ্রামে কাজ নিত। সেই বাড়তি কামাইয়ের কিছু অংশ সে ওই ব্যাংক অ্যাকাউন্টে জমা দিত।"},{"s":14858,"e":14962,"kind":"narration","text":"কখনো পাঁচশো, কখনো এক হাজার, কখনো কয়েক হাজার টাকা।","full":"কখনো পাঁচশো, কখনো এক হাজার, কখনো কয়েক হাজার টাকা।"},{"s":14988,"e":15063,"kind":"narration","text":"এইভাবে বছরের পর বছর টাকা জমা হইতে থাকল।","full":"এইভাবে বছরের পর বছর টাকা জমা হইতে থাকল।"},{"s":15086,"e":15160,"kind":"narration","text":"ভাইয়ের ইচ্ছা ছিল, একদিন ভাবিরে সব দেখাইব।","full":"ভাইয়ের ইচ্ছা ছিল, একদিন ভাবিরে সব দেখাইব।"},{"s":15182,"e":15363,"kind":"narration","text":"বলব, এই টাকা তোর। জীবনে কখনো বিপদে পড়লে কারও কাছে হাত পাততে হইব না।","full":"বলব, এই টাকা তোর। জীবনে কখনো বিপদে পড়লে কারও কাছে হাত পাততে হইব না।"},{"s":15377,"e":15445,"kind":"narration","text":"কিন্তু ভাই একটা জিনিস বুঝে নাই।","full":"কিন্তু ভাই একটা জিনিস বুঝে নাই।"},{"s":15475,"e":15689,"kind":"narration","text":"মানুষের ভবিষ্যতের জন্য টাকা জমাইতে হয় ঠিকই, কিন্তু বর্তমানের অপমান থেইকা বাঁচানোর দায়িত্বও নিতে হয়।","full":"মানুষের ভবিষ্যতের জন্য টাকা জমাইতে হয় ঠিকই, কিন্তু বর্তমানের অপমান থেইকা বাঁচানোর দায়িত্বও নিতে হয়।"},{"s":15729,"e":15791,"kind":"narration","text":"তারপর একদিন সেই দুর্ঘটনা ঘটল।","full":"তারপর একদিন সেই দুর্ঘটনা ঘটল।"},{"s":15821,"e":15938,"kind":"narration","text":"সেদিন বিকালে ভাই কাজ শেষ কইরা মোটরসাইকেলে বাড়ি ফিরতেছিল।","full":"সেদিন বিকালে ভাই কাজ শেষ কইরা মোটরসাইকেলে বাড়ি ফিরতেছিল।"},{"s":15962,"e":16124,"kind":"narration","text":"বাজারের কাছাকাছি একটা মোড়ে একটা দ্রুতগামী গাড়ির ধাক্কায় ভাই রাস্তার পাশে ছিটকা পড়ে।","full":"বাজারের কাছাকাছি একটা মোড়ে একটা দ্রুতগামী গাড়ির ধাক্কায় ভাই রাস্তার পাশে ছিটকা পড়ে।"},{"s":16151,"e":16199,"kind":"narration","text":"মাথায় প্রচণ্ড আঘাত লাগে।","full":"মাথায় প্রচণ্ড আঘাত লাগে।"},{"s":16225,"e":16272,"kind":"narration","text":"লোকজন তাঁরে হাসপাতালে নিয়া যায়।","full":"লোকজন তাঁরে হাসপাতালে নিয়া যায়।"},{"s":16301,"e":16374,"kind":"narration","text":"খবর পাইয়া আমরা সবাই হাসপাতালে ছুটলাম।","full":"খবর পাইয়া আমরা সবাই হাসপাতালে ছুটলাম।"},{"s":16406,"e":16710,"kind":"narration","text":"ডাক্তার পরীক্ষা কইরা বললেন, মাথার ভেতরে রক্তক্ষরণ হইছে। দ্রুত অস্ত্রোপচার করতে হবে। চিকিৎসার জন্য আগেই বেশ কিছু টাকা জমা দিতে হবে।","full":"ডাক্তার পরীক্ষা কইরা বললেন, মাথার ভেতরে রক্তক্ষরণ হইছে। দ্রুত অস্ত্রোপচার করতে হবে। চিকিৎসার জন্য আগেই বেশ কিছু টাকা জমা দিতে হবে।"},{"s":16745,"e":16778,"kind":"narration","text":"ভাই তখন অচেতন।","full":"ভাই তখন অচেতন।"},{"s":16808,"e":16894,"kind":"narration","text":"মা হাসপাতালের করিডোরে বসে কান্নাকাটি করতেছিলেন।","full":"মা হাসপাতালের করিডোরে বসে কান্নাকাটি করতেছিলেন।"},{"s":16928,"e":17023,"kind":"narration","text":"ভাবি এক কোণে দাঁড়াইয়া বারবার ভাইয়ের দিকে তাকাইতেছিল।","full":"ভাবি এক কোণে দাঁড়াইয়া বারবার ভাইয়ের দিকে তাকাইতেছিল।"},{"s":17053,"e":17243,"kind":"narration","text":"ডাক্তার যখন দ্রুত টাকার ব্যবস্থা করতে বললেন, তখন মা হঠাৎ ভাবির দিকে তাকাইয়া কইলেন,","full":"ডাক্তার যখন দ্রুত টাকার ব্যবস্থা করতে বললেন, তখন মা হঠাৎ ভাবির দিকে তাকাইয়া কইলেন,"},{"s":17280,"e":17557,"kind":"dialogue","text":"এত বছর আমার ছেলে কামাই করল। সংসারের সব টাকা তোর হাতে দিত। তুই এত টাকা খরচ করলি কোথায়? কিছুই কি জমাইতে পারলি না?","full":"এত বছর আমার ছেলে কামাই করল। সংসারের সব টাকা তোর হাতে দিত। তুই এত টাকা খরচ করলি কোথায়? কিছুই কি জমাইতে পারলি না?"},{"s":17588,"e":17632,"kind":"narration","text":"ভাবি মায়ের দিকে তাকাইয়া রইল।","full":"ভাবি মায়ের দিকে তাকাইয়া রইল।"},{"s":17665,"e":17704,"kind":"narration","text":"কিছুক্ষণ পর আস্তে কইল,","full":"কিছুক্ষণ পর আস্তে কইল,"},{"s":17734,"e":17853,"kind":"dialogue","text":"মা, সংসারের খরচের বাইরে আমার কাছে তো কোনো টাকা নাই।","full":"মা, সংসারের খরচের বাইরে আমার কাছে তো কোনো টাকা নাই।"},{"s":17883,"e":17940,"kind":"narration","text":"মা কান্নার মধ্যেই রাগ কইরা কইলেন,","full":"মা কান্নার মধ্যেই রাগ কইরা কইলেন,"},{"s":17973,"e":18112,"kind":"dialogue","text":"তাইলে এতদিন টাকা গেল কই? আমার ছেলের সব কামাই কি তুই খাইয়া ফেলছস?","full":"তাইলে এতদিন টাকা গেল কই? আমার ছেলের সব কামাই কি তুই খাইয়া ফেলছস?"},{"s":18140,"e":18172,"kind":"narration","text":"ভাবি কোনো কথা বলল না।","full":"ভাবি কোনো কথা বলল না।"},{"s":18202,"e":18248,"kind":"narration","text":"নিজের আঁচল দিয়া চোখ মুছল।","full":"নিজের আঁচল দিয়া চোখ মুছল।"},{"s":18278,"e":18347,"kind":"narration","text":"আমি মায়ের কথাটা শুনে আর থাকতে পারলাম না।","full":"আমি মায়ের কথাটা শুনে আর থাকতে পারলাম না।"},{"s":18374,"e":18394,"kind":"narration","text":"কইলাম,","full":"কইলাম,"},{"s":18398,"e":18525,"kind":"dialogue","text":"মা, এখন এইসব কথা কইয়া লাভ কী? আগে ভাইয়ের চিকিৎসার ব্যবস্থা করি।","full":"মা, এখন এইসব কথা কইয়া লাভ কী? আগে ভাইয়ের চিকিৎসার ব্যবস্থা করি।"},{"s":18551,"e":18579,"kind":"narration","text":"মা আবার কইলেন,","full":"মা আবার কইলেন,"},{"s":18604,"e":18740,"kind":"dialogue","text":"আমি তো সত্য কথাই কইতেছি। টাকা যদি জমাইত, আজকে কাজে লাগত।","full":"আমি তো সত্য কথাই কইতেছি। টাকা যদি জমাইত, আজকে কাজে লাগত।"},{"s":18765,"e":18899,"kind":"narration","text":"ঠিক সেই সময় সোহেল বাড়ি থেইকা ভাইয়ের একটা পুরান ব্যাগ নিয়া হাসপাতালে আসল।","full":"ঠিক সেই সময় সোহেল বাড়ি থেইকা ভাইয়ের একটা পুরান ব্যাগ নিয়া হাসপাতালে আসল।"},{"s":18926,"e":19173,"kind":"narration","text":"ডাক্তার কিছু কাগজপত্র আনতে বলছিলেন। সেই কাগজ খুঁজতে গিয়াই ব্যাগের ভেতর একটা নীল রঙের ব্যাংকের পাসবই পাওয়া গেল।","full":"ডাক্তার কিছু কাগজপত্র আনতে বলছিলেন। সেই কাগজ খুঁজতে গিয়াই ব্যাগের ভেতর একটা নীল রঙের ব্যাংকের পাসবই পাওয়া গেল।"},{"s":19203,"e":19289,"kind":"narration","text":"সোহেল পাসবইটা খুলে প্রথম পাতায় নাম দেখল।","full":"সোহেল পাসবইটা খুলে প্রথম পাতায় নাম দেখল।"},{"s":19318,"e":19345,"kind":"narration","text":"রেহানা বেগম।","full":"রেহানা বেগম।"},{"s":19377,"e":19410,"kind":"narration","text":"সে অবাক হইয়া বলল,","full":"সে অবাক হইয়া বলল,"},{"s":19435,"e":19480,"kind":"dialogue","text":"এইটা তো ভাবির নামে!","full":"এইটা তো ভাবির নামে!"},{"s":19518,"e":19560,"kind":"narration","text":"মা পাসবইটা হাতে নিলেন।","full":"মা পাসবইটা হাতে নিলেন।"},{"s":19580,"e":19706,"kind":"narration","text":"শেষের পাতায় জমার হিসাব দেইখা সবাই থমকে গেলাম।","full":"শেষের পাতায় জমার হিসাব দেইখা সবাই থমকে গেলাম।"},{"s":19740,"e":19822,"kind":"narration","text":"দুই লাখ আশি হাজার টাকার বেশি জমা।","full":"দুই লাখ আশি হাজার টাকার বেশি জমা।"},{"s":19862,"e":19908,"kind":"narration","text":"মা অবিশ্বাসের সুরে কইলেন,","full":"মা অবিশ্বাসের সুরে কইলেন,"},{"s":19941,"e":19995,"kind":"dialogue","text":"এত টাকা আবার কার?","full":"এত টাকা আবার কার?"},{"s":20035,"e":20131,"kind":"narration","text":"ভাবি পাসবইটা হাতে নিয়া অনেকক্ষণ তাকাইয়া রইল।","full":"ভাবি পাসবইটা হাতে নিয়া অনেকক্ষণ তাকাইয়া রইল।"},{"s":20158,"e":20190,"kind":"narration","text":"তারপর আস্তে কইল,","full":"তারপর আস্তে কইল,"},{"s":20225,"e":20460,"kind":"dialogue","text":"এই হিসাবটা তো জালাল আমার নামে খুলছিল। কিন্তু এত টাকা জমছে, সেইটা তো আমি জানতাম না!","full":"এই হিসাবটা তো জালাল আমার নামে খুলছিল। কিন্তু এত টাকা জমছে, সেইটা তো আমি জানতাম না!"},{"s":20493,"e":20618,"kind":"narration","text":"সোহেল আবার ব্যাগের ভেতর হাত দিয়া একটা ভাঁজ করা কাগজ বের করল।","full":"সোহেল আবার ব্যাগের ভেতর হাত দিয়া একটা ভাঁজ করা কাগজ বের করল।"},{"s":20645,"e":20706,"kind":"narration","text":"কাগজটা ভাইয়ের নিজের হাতের লেখা।","full":"কাগজটা ভাইয়ের নিজের হাতের লেখা।"},{"s":20744,"e":20803,"kind":"narration","text":"আমি কাগজটা খুলে পড়তে শুরু করলাম।","full":"আমি কাগজটা খুলে পড়তে শুরু করলাম।"},{"s":20831,"e":20866,"kind":"narration","text":"সেখানে লেখা ছিল,","full":"সেখানে লেখা ছিল,"},{"s":20892,"e":20944,"kind":"dialogue","text":"রেহানার নামে জমা টাকা।","full":"রেহানার নামে জমা টাকা।"},{"s":20977,"e":21121,"kind":"dialogue","text":"দশ বছর ধইরা যা পারছি, একটু একটু কইরা জমাইছি।","full":"দশ বছর ধইরা যা পারছি, একটু একটু কইরা জমাইছি।"},{"s":21151,"e":21272,"kind":"dialogue","text":"সংসারের খরচের টাকা থেইকা না। নিজের বাড়তি কামাই থেইকা।","full":"সংসারের খরচের টাকা থেইকা না। নিজের বাড়তি কামাই থেইকা।"},{"s":21300,"e":21511,"kind":"dialogue","text":"কোনোদিন ওর নিজের দরকার হয়, কোনোদিন নিজের মায়ের জন্য টাকা লাগে, তাও যেন কারও কাছে হাত পাততে না হয়।","full":"কোনোদিন ওর নিজের দরকার হয়, কোনোদিন নিজের মায়ের জন্য টাকা লাগে, তাও যেন কারও কাছে হাত পাততে না হয়।"},{"s":21536,"e":21659,"kind":"dialogue","text":"এই মেয়েটা সবার কথা ভাবে। নিজের কথা ভাবে সবার শেষে।","full":"এই মেয়েটা সবার কথা ভাবে। নিজের কথা ভাবে সবার শেষে।"},{"s":21687,"e":21797,"kind":"dialogue","text":"আমার ইচ্ছা, একদিন ওরে নিজের একটা নিরাপদ আশ্রয় দিমু।","full":"আমার ইচ্ছা, একদিন ওরে নিজের একটা নিরাপদ আশ্রয় দিমু।"},{"s":21822,"e":21902,"kind":"dialogue","text":"এই টাকা ওর। ওর ভবিষ্যতের জন্য।","full":"এই টাকা ওর। ওর ভবিষ্যতের জন্য।"},{"s":21939,"e":22076,"kind":"narration","text":"কাগজটা পড়া শেষ হইতেই হাসপাতালের বারান্দায় সবাই চুপ হইয়া গেল।","full":"কাগজটা পড়া শেষ হইতেই হাসপাতালের বারান্দায় সবাই চুপ হইয়া গেল।"},{"s":22108,"e":22165,"kind":"narration","text":"মা পাসবইটার দিকে তাকাইয়া ছিলেন।","full":"মা পাসবইটার দিকে তাকাইয়া ছিলেন।"},{"s":22190,"e":22419,"kind":"narration","text":"যে বউরে তিনি এত দিন অপচয়কারী ভাবছেন, সেই বউয়ের নামেই তাঁর ছেলে দশ বছর ধইরা টাকা জমাইছে।","full":"যে বউরে তিনি এত দিন অপচয়কারী ভাবছেন, সেই বউয়ের নামেই তাঁর ছেলে দশ বছর ধইরা টাকা জমাইছে।"},{"s":22447,"e":22489,"kind":"narration","text":"ভাবি কাগজটা হাতে নিল।","full":"ভাবি কাগজটা হাতে নিল।"},{"s":22520,"e":22544,"kind":"narration","text":"একবার পড়ল।","full":"একবার পড়ল।"},{"s":22574,"e":22600,"kind":"narration","text":"আবার পড়ল।","full":"আবার পড়ল।"},{"s":22633,"e":22723,"kind":"narration","text":"তারপর ভাইয়ের হাসপাতালের বিছানার কাছে গিয়া বসে পড়ল।","full":"তারপর ভাইয়ের হাসপাতালের বিছানার কাছে গিয়া বসে পড়ল।"},{"s":22752,"e":22807,"kind":"narration","text":"কিছুক্ষণ পর ভাইয়ের জ্ঞান ফিরল।","full":"কিছুক্ষণ পর ভাইয়ের জ্ঞান ফিরল।"},{"s":22837,"e":22881,"kind":"narration","text":"রেহানা ভাবি তাঁর হাত ধরল।","full":"রেহানা ভাবি তাঁর হাত ধরল।"},{"s":22905,"e":22955,"kind":"narration","text":"ভাই দুর্বল গলায় জিগাইল,","full":"ভাই দুর্বল গলায় জিগাইল,"},{"s":22986,"e":23062,"kind":"dialogue","text":"কী হইছে রেহানা? কাঁদতেছ ক্যান?","full":"কী হইছে রেহানা? কাঁদতেছ ক্যান?"},{"s":23093,"e":23144,"kind":"narration","text":"ভাবি কাঁপা গলায় কইল,","full":"ভাবি কাঁপা গলায় কইল,"},{"s":23168,"e":23232,"kind":"dialogue","text":"তুমি আমার নামে এত টাকা জমাইছ?","full":"তুমি আমার নামে এত টাকা জমাইছ?"},{"s":23260,"e":23296,"kind":"narration","text":"ভাই আস্তে মাথা নাড়ল।","full":"ভাই আস্তে মাথা নাড়ল।"},{"s":23322,"e":23389,"kind":"dialogue","text":"হ। তোর জন্যই রাখছিলাম।","full":"হ। তোর জন্যই রাখছিলাম।"},{"s":23415,"e":23470,"kind":"narration","text":"ভাবি কিছুক্ষণ চুপ কইরা রইল।","full":"ভাবি কিছুক্ষণ চুপ কইরা রইল।"},{"s":23495,"e":23669,"kind":"narration","text":"তারপর এমন একটা কথা কইল, যেই কথায় ভাইয়ের চোখ দিয়া পানি গড়াইয়া পড়ল।","full":"তারপর এমন একটা কথা কইল, যেই কথায় ভাইয়ের চোখ দিয়া পানি গড়াইয়া পড়ল।"},{"s":23696,"e":24125,"kind":"dialogue","text":"জালাল, তুমি আমার ভবিষ্যতের জন্য টাকা জমাইছ, সেইটা দেইখা আমার ভালো লাগছে। কিন্তু একটা কথা কও তো, এত দিন যখন তোমার মা আমারে অপমান করছে, তখন তুমি আমার পাশে দাঁড়াও নাই ক্যান?","full":"জালাল, তুমি আমার ভবিষ্যতের জন্য টাকা জমাইছ, সেইটা দেইখা আমার ভালো লাগছে। কিন্তু একটা কথা কও তো, এত দিন যখন তোমার মা আমারে অপমান করছে, তখন তুমি আমার পাশে দাঁড়াও নাই ক্যান?"},{"s":24150,"e":24187,"kind":"narration","text":"ভাই কিছু কইতে পারল না।","full":"ভাই কিছু কইতে পারল না।"},{"s":24212,"e":24245,"kind":"narration","text":"ভাবি আবার বলল,","full":"ভাবি আবার বলল,"},{"s":24272,"e":24754,"kind":"dialogue","text":"আমি তোমার কাছে বাড়ি চাই নাই, গয়না চাই নাই, টাকা চাই নাই। আমি শুধু চাইছিলাম, তুমি একদিন সবার সামনে কও যে তোমার বউ চুরি করে না, অপচয় করে না। সংসারের জন্য যেটুকু লাগে, সেইটুকুই খরচ করে।","full":"আমি তোমার কাছে বাড়ি চাই নাই, গয়না চাই নাই, টাকা চাই নাই। আমি শুধু চাইছিলাম, তুমি একদিন সবার সামনে কও যে তোমার বউ চুরি করে না, অপচয় করে না। সংসারের জন্য যেটুকু লাগে, সেইটুকুই খরচ করে।"},{"s":24779,"e":24820,"kind":"narration","text":"ভাইয়ের চোখে পানি জমল।","full":"ভাইয়ের চোখে পানি জমল।"},{"s":24844,"e":24899,"kind":"narration","text":"সে স্ত্রীর হাত শক্ত কইরা ধরল।","full":"সে স্ত্রীর হাত শক্ত কইরা ধরল।"},{"s":24922,"e":24939,"kind":"narration","text":"কইল,","full":"কইল,"},{"s":24962,"e":25382,"kind":"dialogue","text":"আমি ভাবছিলাম, একদিন সব টাকা দেখাইলে তুই বুঝবি, আমি তোর জন্য কী করছি। কিন্তু বুঝি নাই, তুই প্রতিদিন আমার সামনে কত অপমান সহ্য করতেছস। আমি ভুল করছি রেহানা।","full":"আমি ভাবছিলাম, একদিন সব টাকা দেখাইলে তুই বুঝবি, আমি তোর জন্য কী করছি। কিন্তু বুঝি নাই, তুই প্রতিদিন আমার সামনে কত অপমান সহ্য করতেছস। আমি ভুল করছি রেহানা।"},{"s":25436,"e":25470,"kind":"narration","text":"ভাবি চোখ মুছল।","full":"ভাবি চোখ মুছল।"},{"s":25498,"e":25513,"kind":"narration","text":"কইল,","full":"কইল,"},{"s":25516,"e":25859,"kind":"dialogue","text":"তুমি টাকা জমাইছ, সেইটা ভালোবাসা। কিন্তু আমি যখন অপমানিত হইছি, তখন তুমি চুপ থাকছ। ওই চুপ থাকাটাও আমার মনে অনেক কষ্ট দিছে।","full":"তুমি টাকা জমাইছ, সেইটা ভালোবাসা। কিন্তু আমি যখন অপমানিত হইছি, তখন তুমি চুপ থাকছ। ওই চুপ থাকাটাও আমার মনে অনেক কষ্ট দিছে।"},{"s":25917,"e":25978,"kind":"narration","text":"এইবার ভাইয়ের আর কোনো কথা ছিল না।","full":"এইবার ভাইয়ের আর কোনো কথা ছিল না।"},{"s":26017,"e":26277,"kind":"narration","text":"পরদিন ভাবি নিজের পরিচয়পত্র নিয়া ব্যাংকে গেল। পাসবইয়ের টাকা থেইকা চিকিৎসার জন্য প্রয়োজনীয় টাকা তুলল।","full":"পরদিন ভাবি নিজের পরিচয়পত্র নিয়া ব্যাংকে গেল। পাসবইয়ের টাকা থেইকা চিকিৎসার জন্য প্রয়োজনীয় টাকা তুলল।"},{"s":26316,"e":26378,"kind":"narration","text":"ভাইয়ের চিকিৎসা শুরু হইল।","full":"ভাইয়ের চিকিৎসা শুরু হইল।"},{"s":26420,"e":26435,"kind":"narration","text":"আর মা?","full":"আর মা?"},{"s":26459,"e":26835,"kind":"narration","text":"মা হাসপাতালের এক পাশে বসে ছিলেন। সারাজীবন যে বউরে অপচয়কারী কইয়া গেছেন, সেই বউই আজ নিজের নামে জমা টাকা দিয়া তাঁর ছেলের চিকিৎসার ব্যবস্থা করতেছে।","full":"মা হাসপাতালের এক পাশে বসে ছিলেন। সারাজীবন যে বউরে অপচয়কারী কইয়া গেছেন, সেই বউই আজ নিজের নামে জমা টাকা দিয়া তাঁর ছেলের চিকিৎসার ব্যবস্থা করতেছে।"},{"s":26875,"e":26935,"kind":"narration","text":"মা একবার ভাবির দিকে তাকাইলেন।","full":"মা একবার ভাবির দিকে তাকাইলেন।"},{"s":26961,"e":27001,"kind":"narration","text":"কিন্তু কিছু কইতে পারলেন না।","full":"কিন্তু কিছু কইতে পারলেন না।"},{"s":27033,"e":27152,"kind":"narration","text":"কয়েক মাস চিকিৎসার পর ভাই সুস্থ হইয়া বাড়ি ফিরল।","full":"কয়েক মাস চিকিৎসার পর ভাই সুস্থ হইয়া বাড়ি ফিরল।"},{"s":27172,"e":27338,"kind":"narration","text":"বাড়ি ফেরার পর একদিন সবাইরে সামনে ডাইকা ভাই ভাবির হাত ধরল।","full":"বাড়ি ফেরার পর একদিন সবাইরে সামনে ডাইকা ভাই ভাবির হাত ধরল।"},{"s":27366,"e":27417,"kind":"narration","text":"তারপর মায়ের দিকে চাইয়া কইল,","full":"তারপর মায়ের দিকে চাইয়া কইল,"},{"s":27451,"e":27954,"kind":"dialogue","text":"মা, রেহানা দশ বছর ধইরা এই সংসারের জন্য কত কিছু করছে, তার হিসাব আমি জানি। ওর হাতে সংসারের টাকা দিছি, আর ও সেই টাকা দিয়া আমাদের সবার প্রয়োজন মিটাইছে। নিজের জন্য একটা জিনিসও ঠিকমতো কেনে নাই।","full":"মা, রেহানা দশ বছর ধইরা এই সংসারের জন্য কত কিছু করছে, তার হিসাব আমি জানি। ওর হাতে সংসারের টাকা দিছি, আর ও সেই টাকা দিয়া আমাদের সবার প্রয়োজন মিটাইছে। নিজের জন্য একটা জিনিসও ঠিকমতো কেনে নাই।"},{"s":27981,"e":28025,"kind":"narration","text":"একটু থাইমা আবার কইল,","full":"একটু থাইমা আবার কইল,"},{"s":28048,"e":28505,"kind":"dialogue","text":"আমি বাড়তি কামাইয়ের টাকা জমাইছি ওর নামে। আর তুমি ভাবছ, ও আমার টাকা নষ্ট করে। এই ভুলটা শুধু তোমার না মা। আমিও দোষী। কারণ তোমার সামনে আমি কোনোদিন সত্য কথাটা কই নাই।","full":"আমি বাড়তি কামাইয়ের টাকা জমাইছি ওর নামে। আর তুমি ভাবছ, ও আমার টাকা নষ্ট করে। এই ভুলটা শুধু তোমার না মা। আমিও দোষী। কারণ তোমার সামনে আমি কোনোদিন সত্য কথাটা কই নাই।"},{"s":28548,"e":28605,"kind":"narration","text":"মা মাথা নিচু কইরা বইসা রইলেন।","full":"মা মাথা নিচু কইরা বইসা রইলেন।"},{"s":28633,"e":28732,"kind":"narration","text":"কিছুক্ষণ পর ভাবির কাছে গিয়া বললেন,","full":"কিছুক্ষণ পর ভাবির কাছে গিয়া বললেন,"},{"s":28760,"e":28869,"kind":"dialogue","text":"বউমা, আমারে মাফ কইরা দিস। আমি তোরে অনেক কথা শুনাইছি।","full":"বউমা, আমারে মাফ কইরা দিস। আমি তোরে অনেক কথা শুনাইছি।"},{"s":28902,"e":28958,"kind":"narration","text":"ভাবি মায়ের দিকে তাকাইয়া কইল,","full":"ভাবি মায়ের দিকে তাকাইয়া কইল,"},{"s":28984,"e":29315,"kind":"dialogue","text":"মা, আমি তো এই বাড়িতে কোনোদিন আপনাদের পর মনে করি নাই। আপনারে নিজের মায়ের মতোই দেখছি। শুধু একটা কষ্ট আছিল, আপনারা আমারে আপন ভাবেন নাই।","full":"মা, আমি তো এই বাড়িতে কোনোদিন আপনাদের পর মনে করি নাই। আপনারে নিজের মায়ের মতোই দেখছি। শুধু একটা কষ্ট আছিল, আপনারা আমারে আপন ভাবেন নাই।"},{"s":29338,"e":29397,"kind":"narration","text":"মায়ের চোখ দিয়া পানি পড়তে লাগল।","full":"মায়ের চোখ দিয়া পানি পড়তে লাগল।"},{"s":29426,"e":29465,"kind":"narration","text":"তিনি ভাবির হাত ধরলেন।","full":"তিনি ভাবির হাত ধরলেন।"},{"s":29505,"e":29584,"kind":"narration","text":"কিন্তু এত বছরের অপমান কি আর একদিনে মুছা যায়?","full":"কিন্তু এত বছরের অপমান কি আর একদিনে মুছা যায়?"},{"s":29626,"e":30031,"kind":"narration","text":"সেদিনের পর মা আর ভাবির খরচ নিয়া আগের মতো কথা বলতেন না। ভাইও একটা জিনিস বুঝতে পারল। শুধু স্ত্রীর নামে টাকা জমাইলে স্বামীর দায়িত্ব শেষ হয় না। স্ত্রীর সম্মানটাও রক্ষা করতে হয়।","full":"সেদিনের পর মা আর ভাবির খরচ নিয়া আগের মতো কথা বলতেন না। ভাইও একটা জিনিস বুঝতে পারল। শুধু স্ত্রীর নামে টাকা জমাইলে স্বামীর দায়িত্ব শেষ হয় না। স্ত্রীর সম্মানটাও রক্ষা করতে হয়।"},{"s":30074,"e":30187,"kind":"narration","text":"ভাবি সেই ব্যাংকের পাসবইটা নিজের আলমারিতে যত্ন কইরা রাইখা দিল।","full":"ভাবি সেই ব্যাংকের পাসবইটা নিজের আলমারিতে যত্ন কইরা রাইখা দিল।"},{"s":30213,"e":30291,"kind":"narration","text":"কিন্তু পুরান সংসারের খাতাটা ফেলে দিল না।","full":"কিন্তু পুরান সংসারের খাতাটা ফেলে দিল না।"},{"s":30322,"e":30464,"kind":"narration","text":"একদিন আমি তাঁর ঘরে গিয়া দেখলাম, পুরান খাতার পাশে ব্যাংকের পাসবইটা রাখা।","full":"একদিন আমি তাঁর ঘরে গিয়া দেখলাম, পুরান খাতার পাশে ব্যাংকের পাসবইটা রাখা।"},{"s":30494,"e":30517,"kind":"narration","text":"আমি জিগাইলাম,","full":"আমি জিগাইলাম,"},{"s":30523,"e":30595,"kind":"dialogue","text":"ভাবি, এই খাতাডা এখনো রাখছেন ক্যান?","full":"ভাবি, এই খাতাডা এখনো রাখছেন ক্যান?"},{"s":30622,"e":30678,"kind":"narration","text":"ভাবি মুচকি হাসি দিয়া কইল,","full":"ভাবি মুচকি হাসি দিয়া কইল,"},{"s":30688,"e":30987,"kind":"dialogue","text":"এই খাতায় আমার দশ বছরের সংসারের হিসাব আছে। আর ওই পাসবইয়ে আছে জালালের দশ বছরের জমানো টাকা। দুইটাই আমার জীবনের হিসাব।","full":"এই খাতায় আমার দশ বছরের সংসারের হিসাব আছে। আর ওই পাসবইয়ে আছে জালালের দশ বছরের জমানো টাকা। দুইটাই আমার জীবনের হিসাব।"},{"s":31015,"e":31057,"kind":"narration","text":"আমি আর কিছু কইতে পারলাম না।","full":"আমি আর কিছু কইতে পারলাম না।"},{"s":31080,"e":31150,"kind":"narration","text":"সেদিন একটা কথা খুব ভালো কইরা বুঝছিলাম।","full":"সেদিন একটা কথা খুব ভালো কইরা বুঝছিলাম।"},{"s":31173,"e":31562,"kind":"narration","text":"একটা সংসার চালাইতে যে বউ প্রতিদিন বাজারের হিসাব করে, নিজের শখ বাদ দেয়, নিজের মায়ের ওষুধের জন্যও হিসাব কইরা টাকা পাঠায়, তারে অপচয়কারী বলা খুব সহজ।","full":"একটা সংসার চালাইতে যে বউ প্রতিদিন বাজারের হিসাব করে, নিজের শখ বাদ দেয়, নিজের মায়ের ওষুধের জন্যও হিসাব কইরা টাকা পাঠায়, তারে অপচয়কারী বলা খুব সহজ।"},{"s":31590,"e":31836,"kind":"narration","text":"কিন্তু সেই সংসারে তার যে কতটা শ্রম, কতটা সময়, আর কতটা নিজের জীবন খরচ হয়, সেই হিসাব কেউ রাখে না।","full":"কিন্তু সেই সংসারে তার যে কতটা শ্রম, কতটা সময়, আর কতটা নিজের জীবন খরচ হয়, সেই হিসাব কেউ রাখে না।"},{"s":31865,"e":32004,"kind":"narration","text":"আর স্বামীর ভালোবাসা শুধু গোপনে টাকা জমাইয়া রাখার মধ্যে সীমাবদ্ধ না।","full":"আর স্বামীর ভালোবাসা শুধু গোপনে টাকা জমাইয়া রাখার মধ্যে সীমাবদ্ধ না।"},{"s":32029,"e":32306,"kind":"narration","text":"যে মানুষটা সবার সামনে তোমারে ছোট করে, তার সামনে তোমার স্বামীর চুপ থাকা কোনো নিরপেক্ষতা না। সেই নীরবতাও এক ধরনের কষ্ট।","full":"যে মানুষটা সবার সামনে তোমারে ছোট করে, তার সামনে তোমার স্বামীর চুপ থাকা কোনো নিরপেক্ষতা না। সেই নীরবতাও এক ধরনের কষ্ট।"},{"s":32328,"e":32438,"kind":"narration","text":"কারণ একজন বউয়ের সবসময় অনেক টাকার প্রয়োজন হয় না।","full":"কারণ একজন বউয়ের সবসময় অনেক টাকার প্রয়োজন হয় না।"},{"s":32462,"e":32632,"kind":"narration","text":"কখনো কখনো তার শুধু এতটুকুই দরকার হয়, স্বামী সবার সামনে দাঁড়াইয়া একবার বলুক,","full":"কখনো কখনো তার শুধু এতটুকুই দরকার হয়, স্বামী সবার সামনে দাঁড়াইয়া একবার বলুক,"},{"s":32658,"e":32932,"kind":"dialogue","text":"আমার বউ এই সংসারের টাকা নষ্ট করে না। এই সংসারটা টিকাইয়া রাখার জন্য সে নিজের কত কিছু বাদ দিছে, সেই হিসাব আমি জানি।","full":"আমার বউ এই সংসারের টাকা নষ্ট করে না। এই সংসারটা টিকাইয়া রাখার জন্য সে নিজের কত কিছু বাদ দিছে, সেই হিসাব আমি জানি।"},{"s":32960,"e":33300,"kind":"narration","text":"কিন্তু আফসোস, সংসারের মানুষগুলো অনেক সময় টাকা খরচের হিসাব রাখে, অথচ যে মানুষটা নিজের জীবন খরচ করে সংসারটা বাঁচায়, তার হিসাব রাখে না।","full":"কিন্তু আফসোস, সংসারের মানুষগুলো অনেক সময় টাকা খরচের হিসাব রাখে, অথচ যে মানুষটা নিজের জীবন খরচ করে সংসারটা বাঁচায়, তার হিসাব রাখে না।"},{"s":33326,"e":33630,"kind":"narration","text":"একটা কথা ভাবেন তো, যে বউয়ের নামে স্বামী দুই লাখ আশি হাজার টাকা জমাইতে পারে, সেই বউয়ের সম্মান রক্ষা করতে সবার সামনে একটা কথাও কি বলতে পারে না?","full":"একটা কথা ভাবেন তো, যে বউয়ের নামে স্বামী দুই লাখ আশি হাজার টাকা জমাইতে পারে, সেই বউয়ের সম্মান রক্ষা করতে সবার সামনে একটা কথাও কি বলতে পারে না?"}]',
  ),
  Lj =
    "2456677886577554455566555444345753232055422655664664555555555553776655422256667773497444442155555444433554444432344432226634332220000000000000000000000000000299978656777311332465666621356676451698754467645534437988973982344520133433210000000000000000001179996333354179969983433699488766597626755553332566467776306993267736970024497119950576892039952991998679997654200000000000000000000000000000000000000002445546653555530155225526530216632222211111110000000000000000000229999842664650676066567532248724425645545554444441444223332222121444455433254255104553322333330000331320343322332023320002223320011100000000000000000000000000000000000001069734549976772997775433331000000000000000002779940563272497446775234469865689761000000000000003349999998434566655000022998998877652795663365466540088530000000026776789989999974699766887522495544346621001655545420233221011111122210000000000000000000000000000003887643328864132665652543135434553333210000000000026634886767766666433256662200002566666455544444556763004420025644343347752333333343300023330242221000000000000000000000000000000000059766986664444355564228744444577653211100000000000000158852266332222113220000000000000000000000000000064443540136500034447787200058877647644297761999587654100011110000035663099750477511233244331332555435554332332210000000000000000000000004599976652233244355543316653131554456666661111110078665552267667774356665555566643775553334542038543330132254332222441122144550021110000000000000000000000000000000000000045998468888888876677655266564422332155388777620001000018851267635676665155565455664454436533355256514432210000000110000774566665565344355545554443123325543444334441454212234155444432222215200010023783344333211133332233222122212130145521221000000000000000000000000000000000000031000000034999969897439989986411288898986535865333771277766776441006762024465453881366557765211146677775431100000000000000045545577554455567887760037756565378704467775653869974320000000000000000000000127764166543276445765665522257741477766664454544244457775665554000224553320022444330002445679985664332221132344422111000000000000000000000000000000000001111551653254431011444244355311000000000000000000000000000188310059999999999997543787998884445467566666427744664326655534444010045532100000000000000000000000000000122553113345444444044322110000000000000000000000000000000000000000000000000000000000000000000000000000007999995337777996667999733687555567687554332686665476663224445555444544234566665577655445445441025443332210453344322102432313322221110000000000000000000000000000000000000000043466776455666510467521566441365454146653332232100221100000000000000000000000000436666566666552000000000000489987742000687550000098775540576444333010000245455344433333228868865554444445777553466400555220033221100000000000000000005768723566774776430001000009988553399555545665489634445243314221103210000000000000000000000000000000000000000001135675444442553455454255555898988887166532000000000000000000000046755465336605434545992666310675332100000000000000000000000000000000000000000000346666366668874465566655655542016899998330000000000000001886899946999876666786566566785444376553676664552115554421321221110332210000000000000000000000000000000066655543444444443312454551443344422333444444433210000000000000000576666555553330000000001244555532255677876656645345554443554554344444433352222333344332232232222442322100000000000000000000000000000000001239999738994665387766776343566266665433210000266666666746654433444322222111554321554155343214555664432000000000000001898777566532588300477502266542223557990025884485541143378867974102443333222332212210000000000000000000000000000000000000000000000000000003445665167655231175266311674377875530000111110022776633777771442778754861003665136765335555423331431333321220221000000000000000000000027889999989899774320001889995999613777889987322772003787766530000000000121776664330257765545564206444514655413223203322200000000000000000000000000000003778688651000000000000000001522761049886643223562554421000221000000000000000000000000000366567765553776665552455266265415544224465355544115544554433231000000000244444443221540114545543455455432100000000000000002566776547876533475322665555442244134324355545555444200000000000000000233277772345522243233112444444312331111000000000000000000000000000000013546642000000000001676887765677777741687999599864447750125535421335266510025322111000000000000000000000000000000000004453455256555566653000661254133332223210000000000000000000000000000000366643335544433465564036441254233255312564320000000000015535540433214423335541333111100000000000000000000000000000000000888766624310043200000000000000000000000025996578721245025202346545599885100000000002588788888776557763665542355554456455355315677798632243312321033210000000000000000000000000002663638850001101001577885551996456631494255243233100000000000000000000000000000004456775556641377730000000000000000002542337654444375662442255334433321000000000000000000000000000000000134444455666885886622166664166642663331000000000000000000032576125993112221110000000000000006666668857773266566666655551222255165425551025535237786666653305654665455513320000000000000000000000000000000001556977410001100000599757998763776177640000000000000000000003452118753787666555345521176665444545664433444441000000000000000002766488788530000000023328840123555771177665466555743222000000000000000000000000000000004676662653176552167665110258995543465522664410000000000000001211334556776675577643233297299999989622454332187101364236766588887317666417767753442000000000000000000012176553366026668888177138842247842049996531000000000000000000000000000000000025556564312265100255231221122000000000000000000000000000000000014789855899999566553000000000000000477788860237645577754298533301765288734884364444554555353233895664023344344443211100000000000000000000000000277778755223444045416653126635554665402553312455554012203433221221221222211000000000000000000001057876640000124414445444266324775664443331000000000000000059952748854376479967521133221000000000000000000000000000244333445652276378765542100001244666655432123224415444444566555544443333222322233222223321233442220000000000000000000000000000001454433788973000000000000000000000000000455665320000000000000000000000466555433540014464444321132222221110000000000000000001563066630014432321665532233321210000000000000000013997528852864315654443132233330000000000000000000000177654661442442443333113455233333124443223221000000000000000187114752024210021254222110000000000000000000000000000000000003567787511244445456533661676444344312465445655234444466543210000000000000000000000000000077888999999999871166534666222765565315433122111110000000000000000000288799994449952149854999675532222143332234588850000000000000000000000000000004655667860235653656764455567666425675666654444444555553333333222220142211000223321111110000000000000000000000000000288738765566663888777418976644375664322445565442667762132675533773321233432552155443242421434221332033322211000000000000000000000000005678888766656774999777556887443898779991574555777288654777777776768886655455555434455455542244413420003532222223211110000000000000000000000000000024558888653664667886545665566652553433455432222221222223322210000000000000000000000000000678777655662355542444332222332220023221000000000000000000002344299999999945435654323334421222220000000000000000000000002999799999899987432774322888886577777997555554177543543665224433332110231110000000000000000000000000005577878997678995499985033887876887873088653277635554455566667653333344348886543344432465235643332224412332251443155325424322333331110000000000000000000000000000001223299820162222499999999997887566778888500021199478989943476588679999998765566424432211122210000000000000000000000000000000221199588640000000000222199998999667789972144978888866666757789988775544300000000000000000000000000001339999999977653210000002899999949984997888899855765572885698666776345533322210000000000000000000000000000000035566884786665443000000000000000000000000129995432110000000000000000000000000566656655545454111444324322212110000000007854333323213333220000000000000000000000000000000000000078876555555223555421666676444200000000000000000002339999994009996993562897588849987887772886788997999889999978744441100000000000000000577668732388765347733377666552562555642336666789777766554678888422886771000499999963999981330000000000000000000000000000000000000000004646688325386610544233300033330211000000000000000000000000000000007763765544465055126665664300000000000000000000000000000000599988776550000000000000000000046799987777773898343032332112211112221100000000000000000123499996996354411111111000000000000000000000013436996145558838761552135998220000000000000000000036651597337651177567477443166642785444567768677776523359841000000000000000000000000000000000788751587766554200000000000000000000399779999999965999710993299995799789874286319999963000000000000000000000000000000000566786776521355443100233103232111100000000000000000000000000000000239999988991995999997899999878722697655442000000000000055688787377416644664443466643564267622110000000000000000000000000039986699675300000000000000000667765666653200000000000000000000000000498888786666677327775547886667776310000000377677763238867632325521232773653266155433225556666542244443100110000000000000000000000000000067779987997859988630000000000000001588888887426963666556555225554013432221111000000000000000004677666542322002222221000000000053556665666777665455552254422201231210000000000000000000000378768985973166646664332774542100000000000000000000000000000000048899989988888777666775122340324432214332211110000000000000000000016664332775213442111010000000000000000000000000000000000016435540035665534654565233432235644322100000000000000000000000000000025667665432277576416777775665433100000000013676666666666776665555225554443333455322000000000000000000000000000000000000000000000000000000000002456630335410013444133122110110000000000000000000000000000000000000000000000000026785887666577776205544433444320000000000000000000000000000000000000004667763993997875177327757751297776776774687434676666632551225515433121477565344287310000000000000000000000000000015327874333676555554432466664324664433433310000000000000000000466651023553157642664443221000000000000000000000000000000000000000000000027777644359897551997762799799889876677753765552221277639999189611552100000000000000000000000000000000003375579998997651386456883469873321110000000000000000000000000000000000000000000000000000000000000067688863297465667886644986652210000000000000000000000000000000000000000123337788887377576533115634565210993332023330000000000000000000000000000000000000000000000000000000000000005662266635377532562000245566554223321000311100000000000000000000000000000000000000000000000017765543211664322115665666654443322122012212122111111110000000000000000000000000000000000000000000000000000000000000000000000000005669989879998749978866744212177765066666555422245443222132111111100000000000000000000000000000000000297768874221476655555555555555422324655554444433445555555554444455552255554442110000001699974995888887655554002685796339877787766666662775654661253124444321022021000000000000000000000000000000000000012243221124466544445552177632366455541111133114444333332243331100000000000000000000000000000000000000000000000000000000000000000001595499959990499985210000000000000000077753555787686466420042146247753332144441110000000000000000000000000000000000000000000007766546666776653100000000000000000000000000000235767764300000000000000000256762277643367667755427768865565144310000000000000000000000000000000000000000000000000000000000002777887524664335655666411565366520000000000000000000000000000588498876034778499863344422113200000000000000000000000016632663153244100010000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000998885000000017993994399974001777999999877777666787632211287688642886336666655277638998676767762234431000000012266534552354388344552876999997656643321220222121021000000000000000000000000000000066555555554444336523328853377757983000000000034666994887799872664432421012100000000000000000000000444445542256342299999665520000000344666786445777355552787536444366444233211220001100000000000000000000000000000016642540044442266336325843078987765511000000036776677653155337534445445643013451000077406766523554333223332111000000000000000000000000000122554441164000075332033332212412110000000000000000000000000000034433344325555654566531000000000000000000000002267332477678455466220102200000000000000000000000001542444455400215532322211100000000000000000000000000000169972389788764100000005667877765178743144368867764445554322332211100000000000000000000000000000012995665876753377567653688514776776107754247767754433133333333232331010000000000000000000000002775653777776566321685444676777664056664234457887626555345556666566314567766644551002333200000000000000003554222665566300023566102244335566665555320000024301587653441254546655542035421266335533332232132221021000000000000000000000000000000001356665416656643255432662027555552000000000000066435886554566634425556655555555545544432343222343211110000000000000000000000056676776655555777665056422216665533565553255235770031243332124421111100000000000000000000000005776874887862386994100000000000000000000000467888765767766663366003586355334212210000000000000000000000000055553566437755541000000000000000000000067788868887877773049843331566654466520326430231002210000000000000025851999972777178877651664324554775046754532220002000000000000000000000000000588777377399898885366266499544388365542100000000000000000000000000247995664999995775995565332220000000000000000000497983775527774477777666355543246666543210000000000000000011227766623366674332176665236666514476215663585546655554000111000122277638866555444323322121220000000000000000000000000000777889976188764325664886886794266333344423322133222232210000000000000000000000000000399998999778846676464378766652155430000000000000000465399776254345448877443764332100000000000000000000000004777655555224423454312432122211000000000000000023444520177872055445455414422221111265555522332211210000000000000000000000008866886877789973388663215522323331000000000000000000226634666654123310000125544224423465312441453426644422222100000000000000226887784535756777996677776555333313222000000000000000000038777532221465469967510666277566554136656456644443335532243322211111000000000000000000000000039959853454666997771078644320397533233222111100000000000000000000003677773776554266666542367622332664661366656633100011100004459998998998566797003472476327763422776556654555077433455321541255444224420023210000000000000000000036655559953795327756663011111078898799646986665466653255423431000000000000000000012487421664430002882266555555661016655664565661227742011110023365334565332544555433551236664334433443322132122110000000000000000000100176278553035533332225533322210273144433343234663444332100100000000038419986163565551122554551025532221000000000000000000000000057777879773365545566466520277332454453443200244315554444433366233122101111100000000000000000000000025565665663088666659746433334554236655434774554544442144443113321111110111000000000000000000000035644267765110000000000000000000000034553662266003553224322211000000000000000000000004547768877658833876434552197556512995535541011000013244564456877523366620006640024424442132123310000000000000000000009999999954546579998886304774423477799987532015453369993221100000000000000000000000000000007888877635565442113699883333885277335896776228662176437777765275355420031179502244333320000000000000000003376455321126664110008866666677320026644387677566652346345553255433466545432124445431100036455543213331121110000000000000000000000000000000000000000004765541001654455566553326644333663255577335534443442222002212100000000000000000000000000000023389757765588237765654420000000000556776400038867761333388644128997776666537744465422544333556664322221022233111111000000000000000000000000055577766665552137776366264477631066555456667887772011111138713995431499994399969998986487666653324215530004665665556665555433205542044332440022166222023311111121000000000000000000000000000055544433355320166325666676556655332223111333322100000000000000000000000001997764457777747666522664550452265754555543322110000000000000000000000000000033399699954797777886111110289778975355988888753555331244154551325532222220000000000000000000000000000000055996410057663157664021442777763356665555444300000000000000000006666555223266533266126646663565201103541012244442211443331000000000000000000000000000005636777643887676266025442665543103420044324324410000000000000000000000299388255298338878997111111138788578876636676433218833537752654763433221031213499510000000000000000000000000000000000055442653233213433211121222112201000000000000000000000000000000057767777874277432277658677630268767647766652442345510055445444441461442343002345332221000000000000000000000000000000000077666637777751000025556676477666656656676444444455634455555333233320014314304431222223222112211000000000000000000000000000001879998782126654344422298666410000000066546999824881366543554344449998416636630663255555688644433320000000000000022334666666777775314650387610000000114997677532166266235431344444244433455333100000000000000000000000000000000000035544102775366543335675666562043244442124444444422233211222000000000000000000000023499774458866434333355664111075515510088985336426522220221000000000000000000000000000027620233330354276224301411466771460265344011244442100000000000000000000000024997749981995997997387997789864332000000000000000000000000000000136688677666555555335416505531033344333321111000000000000000000000000000000001664440228641155555443450254113445555442100000000000000000000000000004565555433110000000000000000000000012246555533344344211512554443355345444444433334412443342252155452025432124443222100110000000000000000000000000000017887206776666665555533256663677420001455553015544444332210000000000000000000000000000000033443344315535644303432034422333335531133222000000000000000000000000000000004766514455553322215664113455565314215403133332221677332121222221000000000000000000000000000025555551544324431244333222221110000000000000000000000000000000355554444433465443544444411455410033323321122000000000000000000000000000000009988665577777754565255553222215665665541100235510025323322233222221100000000000000000000000000376435442110000000000000045778888875553188656674466311696155157665333446511102233331000000000000000000000016777984556765004472274444786554333323333221000000000000000000000000000068888665777776631222331233100000000000000000000000000299997894222229930003992992299842886145243344210000000000000000000000029994399849989995487667667629987777553556750032243566443203103322100000000000000000000000003770112332688733366665555432244553454435885443155215542000000000154455455420451014887866665556665662455555554344322033033232221222222000000000000000000000000000055663111553310000000016647405666376550661236422212123223122232100000000000000000000000000000376995137679858854312795542995577999766543000000000144599776887646771266553004776654556566655467655555544221574566431365540026666664443566421455553233331110000000000000000000000000000001344776676651088665316662563131265577650011110001787399874077656655455677444222002233100000000000000000000000000000023888763566445441431031111000000000000000000000000000000012299987758875113665554773346542000000000000000000000000002355334123543200000333333443112198886664211110000000000000000000000000000000000000049999995298774337643553226422653222222100000000000000000000000023332553333555230055440255444533555556665441003333233311155421312443210000000000000000000000023312344421396144333233312321333100000000000000000000000000000000015541685488543322455443330031100155554442664223354254210043222332033333242543122131000000000000000000000000000000000000000078855555541863333232333333213243212266746664430000000000000000000000000000000011211111345554420068764058641024555556761005523322121210000000000000000000000000000000000000000888689989870886643257753773234550055445544444300111111015553553000044455314543213220222222211211000000000000000000000000000266422433333333201231122455434321000000000000000000000000000000000277654320000002333344400044202444300000002353322233333110022455333323343144325524324333212110000000000000000000000000000000001155122432100000110000333333223144056521155111786663442553212221033212332013444323233434664333343203444343233220000000000000000000000000000000002599997599987315677478888438776377651561166442355422116655544420011100056108883122266542440276444113444336652315542222432211100000000000000000000000000000265535653463773333444444543444432344311113311442222310441110000000000000000000000000000000000000046655344555565334363053166566430014520005522246121432112542000000000000000000000000000012255235566544444224762337755542221000000000000000000000000005577775456545665454455556654337874443322333111221000000000000000000000000000000000000337765532101454222565322021666555554200000000000013366444401555414699332210000000000000000553000000005555334445530000564025654553255555442355322000000000000000000000000000000112277786323555552151166444135300453033222330034233222100000000000000000000566535544225543320026513654344442222310031221100000000000000000000000000003676775666466666666548884226643213665331143332210000000000000000001366664575456662773333333567775437755552444234433332443310000000000000000000000000333466645555544445553144444421234440000053200034322222114443220000000000000000000000000066665666555145532222145535664113432344221231232110000000000000000006788747772045413552224534543222134443444432121331222221000000000000000000000000000001166444355410133245542000000000000000027742366565555555665346655440045443444444442444333221112225433313322232100000000000000000000000000554035431023443344444333100000000000000000034552100774265444444155223344332221000000000000000000000000000000000000021442343232342023333333222443222155420466442000011100000000000011114332135414434553243334443344442222534443100122776662011144443322322222000000000000000000000000000000000576540076554220365545552265366305541145554443022663333210000000000000000000000000066699843587776577630255455544415545665555533486227777646657764346610033154332000000000000000000012226665347776657775556664687655420000000000000000036640233215644664104652322222102554222165210042145566365411665225544443555434444320000000000000000000000000000223444663035543455355464222430054444443333000000000000000000000000000000125521054430024433332442100000000000000000000000000000001144325434431035544336652100000000000000000000000000000004553167641143266554556622111554331254266555532255333143443314432243144441333233442233222311000000000000000000000000000014453310346443036678755433465455321356665530441745423221000000000000000000000000000000288536645542664453664222234451000251144334320000000000000000000000005575645777324877886467776554444333322540332332211000000000000000000000000000000031225556544333243122224322110000000000000000000000000033554000287332312322110000000000000000000000000000000145556455410366652555435444333014434445543200000000000000000000000000000000043232321000000004663456886557755665433126657755675776677534444210000000000000000000000000000144333343233311554432132543344423321000000000000000000000000000155554420000000000000000000000000036665533675445554344423443433222000000000000000000000000004566666751153432103366420033552000000155434332333332221000000000000000000000000044332100244444434456655210454011574666212277788799754210000000000000000000000000000003436544400555432467544322225675444430000256665412022665540004455687652663333333055211111000000000000000000000000000007778767886643100000000000000000000000000012999998878762112664756656641663266576306542166466656664222664310000000000000000000000022225553442255102557655645533544465412222200000000000000000000000000022564355332104420333433366313443411430000000000000000000000000024553035544220255567776665541154432444444344555444555444443305555554441243322222774320000000000000000000000000330006650354168876676400334343662003543457998687542034432100000000000000000000000002355554316644421244552552544431322221000000000000000000000000145648844444376666355455566652000000000000000000000000000000344456650553343236321532105533355422254332233220000000000000000000055367788987787522443432333310000000000000000000000764432067542233222233200000000000000000000000000012499653663551353443334867774420000000000000000002555110024554001022774343266255443255555400025545677643255105534453211333442002325667621954232222210000000000000000001997214863466540442232121110000000000000000000000001233234443346655412276455413444055036555444245530000000000000000145661687519971996144243211221343210000000000000000000000000049966543441033421351005555566633433331210000000000000000000000000122649932266543554413443264100222441244554222155432131000000000000000000000000015887664777653100000000000000000000000028988762776637757556775431000000000017882499864443335444221001875553888743985532388756661276521344423123331000000000000001999910465445699767610012145307745654433220000000000000000000000000000000000010442242213343356555554210000000000000000267511276569837997775775333365555565204333136654333204557777753221553155241332331222331124443221000000000000000000000000000000000000000000000012777752012455553143322234433333322331000000000000000000000000000000000000000000000000000000043566634430235554122344322222231000000000000000000000000000000002786655532200000000000000000000000000000000199999398773799467545543433110000000000000000000000022377399733234454333342221000000000000000000000000000022795265447788567557761343326657888871995897664663100000111000000000047742665355552033255200152331333110000000000000000000000000045530023354300023144225077664220000000346654445666654455666500017311222231123332000000000000000000000000000000000000000000000000000000000005567589986333355666665445531000334555555106212233233222111110000000000000000000000000000000000000000000001111111110000000000000000000000299995999976688878877788658998655531000079877666665224443377677777774377665534543333334431000000000000000000000000099876442455555550473324442255422665542000000000000688617714447743365455212555435544544305678534441033221101110000000000000000000000000000000000000003455543444320000000000000000000033742553466432147744322220111000000000000000000000000000000000000000000001775555655553200000000000000000000000000001111100000000000000000000000099999975898541687587587666621067553355545531144344333543321111100000000000000000000000000000000000000222588998658878999969963177677677720344412675478876177664236654443558977743220000000000000000000122166521565567866666533011000000000056788748996764677766787433565445555144661377524566666254412221433441012551450245552144342222225530220012122100000000000000000000000000000000000000000011000000058999997459994556765562265155005543223332111000000000000000000000000000000001232433333431011333330249422100133201110000000000000000000000000000000000000000000000000000000000000000069999949999956885993668961099999732111000003455675322154432345546656552543232054332122100000000000000000000199999999995299278899986200998778878864310000045422255444553444465664454453254455555544644555224886542210000000000000000000000257766653554455533334431000436612221111000000000000000000000000000010564066355555555332772154122434433440367765788643220000000000000000000000000000000000576666775552111000000000000000000147998589989973336556775333244553518863045877476676445634455534355455322356544550005233103664233443551025555446647764200000000000000000047884545555658876531000000000000000000000555456643123111110000000000000000000000000000000000001699864883774446666643266761038753366663565443442210000000001344666544775307755266657788665455446523333246699998410145667764677654442042226886110000000000000000000005999799955997785045640000099974346999986599406677015552352002244445542222210000000000000000000000000001640881464476665666665555533665455431000000000000000000000000000002776998441877766300885178887888766652006965527788852155665565666456477100046555665432322122110000000000000000000000000025320007999999833598269999998642001000000000000000005554542104530354221232355034302221311000000000000000000000000000000000197732239984599753263552049878999864454344466520000000000000000000004677598788624553477444210000000000000000000000000000025888773007888999949666676566677665566300088878987775445427620000773466525665761017444332111221100000000000000000000000000000000000000000002333344553333322565455430377424555555334322334552111122210000000000000000000000000000037756504476499973466588622885566245666625554567754200011000000000000000000000000000024665467665430000000000000000000000000000011554455444445511033433222111123232000000000000000000000000002367726677764434566510005532232344233223326767200000000000000000000000000000000003888577666666666332265146525331456666552598767775310000000000000000000000000000001344556665531000000000000000000000002459970266444166654166105686763775543205873771000039846899544333331353211123322000000000000000000000000188329997767985996655445689989776673888632332146774100000000000000000000000002448599865310008991677434447777777996665411100000000000000000000000177421077667765556667543210227743233278432100222100000000000000000000000389999999920166875322677651045564664076420333222211133211000000000000000000000000000000057577464355757664235543000423322111111000000000000000000000000000000000000000026636877799404895476362886778997327767777856776555553221345776554435477656664321000000000000000000000000000000000000000000011111001447994999998401999999777656877898778999996699698599950077266667754427999997886536775665525631354344652333212322112222100000000000000000000000000077547999999865677512995488666643255433214313221111110000000000000000000002399398554023997998779997886059864299747776776646654321454444322665430034433333333132322212110000000000000000000000000000121155664344567655557874367665434310235522321003331133110000000000000000000000000000000000000000000077999999999999896598449988763377440099776331057660665565346555556665577654315551455540135531444444543122552331121000000000000000000000000000099645641111111110168999897654424788763325567623334444344303355232121122121110000000000000000000000000000000047743676411111110069987299731652776775378887377701388665330000000012799999977544266166752055577337733865553245530077644410144423332322022223100000000000000000000000000000105555466389989998300000000000045569899841000000188200333378827771788777512999996777413355996532323211000000000000000000000000001555576566566554232047763665331435666511377795997510100000000000000477335378772777898887767763324655665210155342354543233144443223433333244233333223235432000000000000000000000000001136566666411111000078999956614787898977776435665545776565555442106665542211463325555422135433443333204321012211000000000000000000000000000154776468888877777641234434443222100222222110000000000000000000000000000000555567887731774440245544155344333332222221000000000000000000000000111112279799798549909998378618955364599899539998643443134366344433210000000000000000000000009985203998732239999995553599985444887777775422765666663457766532213887788763101256751799994229986898888775497774776676555256533176500047766653200000000000000047897499833332224576662126435544321166443110000000000000000149999959998977776677656888875548889999449966666688766543798100288776405430065166513124332210000000000000000688777998731786578777177688677765444003222265430232233213332121100000000000000000000000000003763555536652332455665434245544434330254331244035523554442223332245455545443332221033333433321111144355544443221000011110012565116643451565665666468982212224576345687653331255454343166442210000000000000002225554411553222554221115553344331113321110000000000000000000000000000005653343326776665666556435657656664322665665224526632212677864555555203666511776267657655555556651236544443215554331444444333100434321122110000000000000000000000000006666644334455523303553222127757788743324765545533544444321224564366425543322200000000000000117877654455255455556655426655542332245556655210000347730118946225532554664455657750674014153353321111000000000000000000023269965554344555543444125567544442103224332233103222222032110000000000000000000000005766778886665444676499988763328987766999876344213356741244244555444664000006644425555411666554554322333322232210000000000000000000000278521776654651227565535443334437750044541661554256553365553446554166666531100000000000000001331267666655433211565566663332564555542545544444443333322255421112332221000440000000000000000000000000005777765522147766765444200555332223455423255344000475415664334444223203430222221122110000000000000000000278852223666775344660007750000477359977766666664147543788666777611111110132998996699510005554442998327744188447767763334665547655222055552552325553220145443321252222111110000000000000000000000000000399762885444763334444431111222222211100000000000001255398774437766656655676666433126637775443367787244428667760089960498352167643487332775674564234443022120000000000000000000000000001992255149985011111100499966554453230377677479932044895699997661442886652442563553324444232151006662466535566654332100111112101788455410553336522244313213311100000000000000000000000000135145403564446535536533223310000000000011111113399954199999999987898788644369878767421688998773456666543044305565333277521266449860002971587366557765045315554443320001122221023366655368755543443156655456665445520054550533111366431112211023328834422222664456630255101100651244755466117738852566567554333320000000000000000000000000000000000000000000000000000000000000000000000000",
  ff = { fps: Mj, total: Tj, units: Aj, env: Lj },
  Fy = ff.fps,
  Vr = ff.total,
  An = ff.units,
  l6 = ff.env,
  y = (t, r = 0) => An[t].s + Math.round(r * Fy),
  oe = (t, r = 0) => An[t].e + Math.round(r * Fy);
function df(t) {
  let r = 0,
    o = An.length - 1,
    i = -1;
  for (; r <= o;) {
    const s = (r + o) >> 1;
    An[s].s <= t ? ((i = s), (r = s + 1)) : (o = s - 1);
  }
  return i;
}
function s6(t) {
  return (l6.charCodeAt(Math.max(0, Math.min(l6.length - 1, t))) - 48) / 9;
}
const Hr = (t, r, o) => t + (r - t) * o,
  Oj = Ht.inOut(Ht.cubic),
  Rl = (t, r, o) =>
    Qt(t, [r, o], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Ht.inOut(Ht.quad) });
function Qh(t, r) {
  const o = t.keys,
    i = (k, j = 0, A = 0, cl = 0) => ({
      x: k.x,
      y: k.y,
      scale: k.scale ?? 1,
      rot: k.rot ?? 0,
      sit: k.sit ? 1 : 0,
      visible: k.visible ?? !0,
      walk: j,
      climb: cl,
      lean: A,
    });
  if (r <= o[0].f) return i(o[0]);
  const s = o[o.length - 1];
  if (r >= s.f) return i(s);
  let c = 0;
  for (; c < o.length - 2 && r >= o[c + 1].f;) c++;
  const m = o[c],
    p = o[c + 1],
    h = (r - m.f) / Math.max(1, p.f - m.f),
    v = Oj(h),
    b = Math.abs(p.x - m.x) + Math.abs(p.y - m.y) > 8,
    x = !!p.walk && b && h > 0.02 && h < 0.98,
    cl = !!p.climb && b && h > 0.02 && h < 0.98,
    S = m.sit ? 1 : 0,
    C = p.sit ? 1 : 0,
    E = S === C ? S : Hr(S, C, Rl(r, m.f, Math.min(p.f, m.f + 18)));
  return {
    x: Hr(m.x, p.x, v),
    y: Hr(m.y, p.y, v),
    scale: Hr(m.scale ?? 1, p.scale ?? 1, v),
    rot: Hr(m.rot ?? 0, p.rot ?? 0, v),
    sit: E,
    visible: (h < 1 ? m.visible : p.visible) ?? !0,
    walk: x ? r - m.f + 1 : 0,
    climb: cl ? r - m.f + 1 : 0,
    lean: x ? Math.sign(p.x - m.x) * 3 : cl ? -2 : 0,
  };
}
const Iy = (t) => Wh[t].size;
function ya(t, r) {
  const o = Qh(t, r),
    i = (zy - o.sit * 70) * o.scale * Iy(t.id),
    s = (o.rot * Math.PI) / 180;
  return { x: o.x + Math.sin(s) * i, y: o.y - Math.cos(s) * i };
}
function Nj(t, r) {
  const o = Qh(t, r),
    i = (548 - o.sit * 70) * o.scale * Iy(t.id),
    s = (o.rot * Math.PI) / 180;
  return {
    x: o.x + Math.sin(s) * i,
    y: o.y - Math.cos(s) * i - (Math.abs(o.rot) > 45 ? 68 * o.scale : 0),
  };
}
function $y(t, r) {
  let o = "neutral";
  for (const [i, s] of t.emo ?? []) r >= i && (o = s);
  return o;
}
function _j(t, r) {
  const i = { browY: 0, browAngle: 0, lid: 0, blush: 0 };
  for (let s = 0; s < 7; s++) {
    const c = _y[$y(t, r - s * 2)];
    ((i.browY += c.browY / 7),
      (i.browAngle += c.browAngle / 7),
      (i.lid += c.lid / 7),
      (i.blush += c.blush / 7));
  }
  return i;
}
function Py(t, r) {
  const o = df(r);
  if (o < 0) return -1;
  const i = Gh[o];
  return !i || i.none || i.who !== t || r > An[o].e + 3 ? -1 : o;
}
function u6(t, r = 0) {
  const o = df(t + r);
  if (o < 0) return null;
  const i = Gh[o];
  return !i || i.none || t + r > An[o].e + 6 ? null : { who: i.who, to: i.to, u: o };
}
function zj(t, r) {
  const o = Py(t, r + 4);
  if (o < 0) return 0;
  const i = An[o];
  return Math.min(1, (r - (i.s - 4)) / 8, (i.e + 8 - r) / 10);
}
function Dj(t, r) {
  if (Py(t, r) < 0) return { shape: "closed", speaking: !1 };
  const i = Math.max(s6(r), s6(r - 1) * 0.9);
  if (i < 0.14) return { shape: "closed", speaking: !0 };
  const s = mn(`${t}m${Math.floor(r / 2)}`);
  let c;
  return (
    i < 0.3
      ? (c = s < 0.6 ? "E" : "O")
      : i < 0.55
        ? (c = s < 0.4 ? "O" : s < 0.8 ? "E" : "A")
        : (c = s < 0.5 ? "A" : s < 0.8 ? "teeth" : "O"),
    { shape: c, speaking: !0 }
  );
}
const Fj = { x: 0, y: 0 };
function Ij(t, r, o, i) {
  const s = ya(r, i);
  if (typeof o == "object") return o;
  if (o === "down") return { x: s.x + 40, y: s.y + 420 };
  if (o === "up") return { x: s.x, y: s.y - 400 };
  if (o === "away") return { x: s.x + (mn(r.id) > 0.5 ? 1 : -1) * 600, y: s.y + 20 };
  if (o === "awayL") return { x: s.x - 600, y: s.y + 30 };
  if (o === "awayR") return { x: s.x + 600, y: s.y + 30 };
  const c = t.actors.find((m) => m.id === o);
  return c ? ya(c, i) : Fj;
}
function Hu(t, r, o, i) {
  const s = ya(t, r),
    c = mn(`${t.id}-dir-${o}`) > 0.5 ? 1 : -1;
  return i ? { x: s.x + c * 260, y: s.y - 190 } : { x: s.x + c * 380, y: s.y + 110 };
}
function $j(t, r, o) {
  for (const v of r.gaze ?? []) if (o >= v.f0 && o < v.f1) return Ij(t, r, v.at, o);
  const i = r.talk ?? t.actors.find((v) => v.id !== r.id)?.id,
    s = i ? t.actors.find((v) => v.id === i) : void 0,
    c = s ? ya(s, o) : { x: ya(r, o).x + 500, y: ya(r, o).y },
    m = u6(o);
  if (m && m.who === r.id) {
    const v = An[m.u];
    if (o - v.s < 9) return Hu(r, o, v.s, !0);
    const b = Math.floor(o / 46);
    if (o % 46 < 8 && b % 3 === 1 && v.e - o > 14) return Hu(r, o, b, !1);
    const x = m.to ? t.actors.find((S) => S.id === m.to) : void 0;
    return x ? ya(x, o) : c;
  }
  const p = u6(o, 7);
  if (p && p.who !== r.id) {
    const v = t.actors.find((b) => b.id === p.who);
    if (v) {
      const b = Math.floor(o / 52);
      return (o + Math.floor(mn(r.id) * 30)) % 52 < 9 && b % 3 === 2 ? Hu(r, o, b + 50, !1) : ya(v, o);
    }
  }
  const h = (o + Math.floor(mn(r.id + "i") * 60)) % 118;
  return h < 12 ? Hu(r, o, Math.floor(o / 118), h < 6) : c;
}
function c6(t, r, o, i) {
  let s = 0,
    c = 0;
  for (let m = 0; m < i; m++) {
    const p = $j(t, r, o - m);
    ((s += p.x), (c += p.y));
  }
  return { x: s / i, y: c / i };
}
function Pj(t, r, o) {
  const i = ya(r, o),
    s = c6(t, r, o, 4),
    c = c6(t, r, o, 15),
    m = (x) => ({
      x: (x.x - i.x) / (Math.abs(x.x - i.x) + 240),
      y: (x.y - i.y) / (Math.abs(x.y - i.y) + 240),
    }),
    p = m(s),
    h = m(c),
    v = (mn(`${r.id}sx${Math.floor(o / 17)}`) - 0.5) * 0.12,
    b = (mn(`${r.id}sy${Math.floor(o / 23)}`) - 0.5) * 0.1;
  return { eyeX: p.x + v, eyeY: p.y + b, headX: h.x, headY: h.y };
}
function Vj(t, r) {
  const i = Math.floor(r / 104),
    s = i * 104 + Math.floor(mn(`${t}b${i}`) * 80),
    c = r - s;
  return c >= 0 && c < 6 ? 1 - Math.abs(c - 2.5) / 3 : 0;
}
const Po = (t, r, o) => ({ a: Hr(t.a, r.a, o), b: Hr(t.b, r.b, o) }),
  qu = {
    rest: () => ({ a: 7, b: 3 }),
    chest: () => ({ a: 18, b: -100 }),
    wipe: (t) => ({ a: 140, b: 52 + (Math.sin(t / 3) * 0.5 + 0.5) * 22 }),
    point: () => ({ a: 88, b: 4 }),
    up: (t) => ({ a: 122 + Math.sin(t / 6) * 4, b: 14 }),
    give: () => ({ a: 80, b: 6 }),
    hip: () => ({ a: 55, b: -85 }),
    reach: () => ({ a: 96, b: 18 }),
    face: () => ({ a: 128, b: 40 }),
    hold: () => ({ a: 25, b: -80 }),
    read: () => ({ a: 40, b: -135 }),
    wave: (t) => ({ a: 128 + Math.sin(t / 3) * 14, b: 10 }),
  };
function Hj(t, r, o) {
  const i = t.id,
    s = bn(i + "a1", r / 14, 0),
    c = bn(i + "a2", r / 11, 3),
    m = (b) => ({ a: 7 + bn(i + "i" + b, r / 40, 1) * 2.5, b: 3 + bn(i + "j" + b, r / 35, 2) * 2 }),
    p = { L: { a: 10 + c * 4, b: 8 }, R: { a: 22 + s * 10, b: 62 + c * 38 } };
  let h = Po(m(0), p.L, o),
    v = Po(m(1), p.R, o);
  Wh[i].cane && ((h = { a: 22, b: 2 }), (v = Po(m(1), { a: 28 + s * 8, b: 70 + c * 30 }, o)));
  for (const b of t.items ?? [])
    if (r >= b.f0 && r < b.f1) {
      const x = Rl(r, b.f0, b.f0 + 10) * (1 - Rl(r, b.f1 - 10, b.f1)),
        S =
          b.item === "bag" || b.item === "tools"
            ? { a: 14, b: 4 }
            : b.item === "paper"
              ? qu.read(r)
              : qu.hold(r);
      b.hand === "L" ? (h = Po(h, S, x)) : (v = Po(v, S, x));
    }
  for (const b of t.pose ?? []) {
    if (r < b.f0 - 1 || r > b.f1 + 1) continue;
    const x = Rl(r, b.f0, b.f0 + 10) * (1 - Rl(r, b.f1 - 10, b.f1));
    (b.L && (h = Po(h, qu[b.L](r), x)), b.R && (v = Po(v, qu[b.R](r), x)));
  }
  return { L: h, R: v };
}
function qj(t, r, o) {
  const i = Qh(r, o),
    s = $y(r, o),
    c = zj(r.id, o),
    m = {},
    arms = Hj(r, o, c);
  if (i.climb) {
    const sw = Math.sin(i.climb * 0.36) * 22;
    arms.L = { a: 136 + sw, b: 14 };
    arms.R = { a: 136 - sw, b: 14 };
  }
  for (const p of r.items ?? []) o >= p.f0 && o < p.f1 && (m[p.hand] = p.item);
  return {
    x: i.x,
    y: i.y,
    scale: i.scale,
    rot: i.rot,
    sit: i.sit,
    visible: i.visible,
    walk: i.walk,
    climb: i.climb,
    lean: i.lean,
    arms,
    items: m,
    em: _j(r, o),
    emotion: s,
    rest: _y[s].mouth,
    gaze: Pj(t, r, o),
    mouth: Dj(r.id, o),
    env: c,
    blink: Vj(r.id, o),
  };
}
function Uj(t, r) {
  if (r <= t[0].f) return t[0];
  const o = t[t.length - 1];
  if (r >= o.f) return o;
  let i = 0;
  for (; i < t.length - 2 && r >= t[i + 1].f;) i++;
  const s = t[i],
    c = t[i + 1],
    m = Qt(r, [s.f, c.f], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Ht.inOut(Ht.cubic),
    });
  return { f: r, cx: Hr(s.cx, c.cx, m), cy: Hr(s.cy, c.cy, m), z: Hr(s.z, c.z, m) };
}
function Bj(t, r) {
  const o = t / 30,
    i = r,
    s = (bn("hx", o * 0.55, 0) * 11 + bn("hx2", o * 1.9, 5) * 4.5) * i,
    c = (bn("hy", o * 0.6, 1) * 9 + bn("hy2", o * 2.3, 7) * 3.5) * i,
    m = (bn("hr", o * 0.45, 2) * 0.55 + bn("hr2", o * 1.7, 9) * 0.18) * i,
    p = 1 + (bn("hz", o * 0.35, 3) * 0.006 + Math.sin(o * 1.3) * 0.0025) * i;
  return { dx: s, dy: c, rot: m, zoom: p };
}
const { fontFamily: dn } = loadFont("normal", { weights: ["500", "600", "700"], subsets: ["bengali", "latin"] }),
  tr = (t, r, o) => Math.max(r, Math.min(o, t));
function tR(t, r = 84) {
  const o = t.match(/[^।?!,]+[।?!,]*\s*/g) ?? [t],
    i = [];
  let s = "";
  for (const c of o) (s + c).length > r && s ? (i.push(s.trim()), (s = c)) : (s += c);
  return (s.trim() && i.push(s.trim()), i);
}
function Vy(t, r, o = 84) {
  const i = An[t],
    s = tR(i.text, o),
    c = s.reduce((v, b) => v + b.length, 0),
    m = Math.max(1, i.e - i.s + 6),
    p = tr((r - i.s) / m, 0, 0.9999);
  let h = 0;
  for (let v = 0; v < s.length; v++) {
    const b = h / c;
    h += s[v].length;
    const x = h / c;
    if (p < x || v === s.length - 1)
      return {
        text: s[v],
        i: v,
        n: s.length,
        local: tr((p - b) / (x - b), 0, 1),
        from: i.s + b * m,
        to: i.s + x * m,
      };
  }
  return { text: s[0], i: 0, n: 1, local: 0, from: i.s, to: i.e };
}
const SPEAKER_BN = {
    ma: "মা",
    rehana: "রেহানা",
    jalal: "জালাল",
    narrator: "ছোট ভাই",
    sohel: "সোহেল",
    doctor: "ডাক্তার",
    clerk: "ব্যাংক কর্মকর্তা",
    nani: "রেহানার মা",
    woman1: "পাশের ভাবি",
    girl: "খুকি",
    man1: "পথচারী",
    man2: "পথচারী",
  },
  Cc = {
    position: "relative",
    boxSizing: "border-box",
    background: Oe.paper,
    border: `5px solid ${Oe.ink}`,
    boxShadow: "7px 9px 0 rgba(43,29,51,0.22)",
    fontFamily: dn,
    fontWeight: 600,
    color: Oe.ink,
  },
  nR = ({ f: t, u: r, head: o, who: wId, accent: i }) => {
    const s = An[r],
      c = Vy(r, t, 96),
      m = c.from - 3,
      p = r === 0 ? s.e + 12 : s.e + 14;
    if (t < s.s - 4 || t > p) return null;
    const h = [...c.text].length,
      $ = h > 56 ? 34 : 39,
      v = tr(h * 23 + 128, 320, 820),
      lines = Math.max(1, Math.ceil((h * ($ * 0.68)) / (v - 68))),
      x = Math.round(lines * ($ * 1.44) + 56),
      minTop = 84,
      S = v / 2,
      aboveOk = o.y - 24 - x >= minTop,
      sideMode =
        !aboveOk && o.x < $n * 0.52 && o.x + 110 + v <= $n - 36
          ? "right"
          : !aboveOk && o.x >= $n * 0.48 && o.x - 110 - v >= 36
            ? "left"
            : "above",
      C =
        sideMode === "right"
          ? Math.round(o.x + 110) + S
          : sideMode === "left"
            ? Math.round(o.x - 110 - v) + S
            : tr(o.x, 36 + S, $n - 36 - S),
      E =
        sideMode === "above"
          ? tr(o.y - 24, x + minTop, Pn - 180)
          : tr(Math.round(o.y + 8) + x, x + minTop, Pn - 160),
      k = tr(o.x - (C - S), 54, v - 54),
      tailOff = tr((o.x - (C - S + k)) * 0.28, -22, 22),
      tailY = tr(Math.round(o.y + 42 - (E - x)), 28, Math.max(32, x - 28)),
      j = ii({
        frame: t - Math.max(m, s.s - 3),
        fps: li,
        config: { damping: 11, stiffness: 190, mass: 0.6 },
      }),
      A = Qt(t, [s.e + 2, p], [1, 0], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Ht.in(Ht.quad),
      }),
      T =
        c.i > 0 ? ii({ frame: t - c.from, fps: li, config: { damping: 14, stiffness: 220, mass: 0.5 } }) : 1,
      R = (0.45 + j * 0.55) * (0.92 + A * 0.08) * (0.96 + T * 0.04),
      N = bn("bub" + r, t / 22, 0) * 0.75,
      D = c.text.split(" "),
      F = tr(c.local / 0.8, 0, 1),
      _ = Math.ceil(F * D.length),
      spName = SPEAKER_BN[wId];
    return u.jsx("div", {
      style: {
        position: "absolute",
        left: C - S,
        bottom: Pn - E,
        width: v,
        opacity: A,
        transform: `rotate(${N}deg) scale(${R})`,
        transformOrigin:
          sideMode === "right"
            ? `-30px ${tailY}px`
            : sideMode === "left"
              ? `calc(100% + 30px) ${tailY}px`
              : `${k}px calc(100% + 36px)`,
      },
      children: u.jsxs("div", {
        style: {
          ...Cc,
          padding: "20px 30px 18px",
          borderRadius: 34,
          fontSize: $,
          lineHeight: 1.38,
        },
        children: [
          spName &&
            u.jsx("div", {
              style: {
                position: "absolute",
                left: 24,
                top: -22,
                background: i || "#3f6a56",
                color: "#fffaf0",
                border: `3.5px solid ${Oe.ink}`,
                borderRadius: 999,
                padding: "2px 18px 3px",
                fontSize: 22,
                lineHeight: 1.25,
                fontWeight: 700,
                boxShadow: "2px 3px 0 rgba(43,29,51,0.2)",
              },
              children: spName,
            }),
          D.map((Q, Y) =>
            u.jsxs("span", { style: { opacity: Y < _ ? 1 : 0, transition: "none" }, children: [Q, " "] }, Y),
          ),
          sideMode === "above"
            ? u.jsxs("svg", {
                width: 72,
                height: 42,
                style: { position: "absolute", left: k - 36, top: "100%", marginTop: -3, overflow: "visible" },
                children: [
                  u.jsx("path", {
                    d: `M 12,0 L ${36 + tailOff},36 L 60,0 Z`,
                    fill: Oe.paper,
                    stroke: Oe.ink,
                    strokeWidth: 5,
                    strokeLinejoin: "round",
                  }),
                  u.jsx("rect", { x: 14, y: -6, width: 44, height: 9, fill: Oe.paper }),
                ],
              })
            : sideMode === "right"
              ? u.jsxs("svg", {
                  width: 38,
                  height: 52,
                  style: { position: "absolute", left: -35, top: tailY - 26, overflow: "visible" },
                  children: [
                    u.jsx("path", {
                      d: "M 36,8 L 2,26 L 36,44 Z",
                      fill: Oe.paper,
                      stroke: Oe.ink,
                      strokeWidth: 5,
                      strokeLinejoin: "round",
                    }),
                    u.jsx("rect", { x: 33, y: 11, width: 9, height: 30, fill: Oe.paper }),
                  ],
                })
              : u.jsxs("svg", {
                  width: 38,
                  height: 52,
                  style: { position: "absolute", left: "100%", marginLeft: -3, top: tailY - 26, overflow: "visible" },
                  children: [
                    u.jsx("path", {
                      d: "M 2,8 L 36,26 L 2,44 Z",
                      fill: Oe.paper,
                      stroke: Oe.ink,
                      strokeWidth: 5,
                      strokeLinejoin: "round",
                    }),
                    u.jsx("rect", { x: -6, y: 11, width: 9, height: 30, fill: Oe.paper }),
                  ],
                }),
        ],
      }),
    });
  },
  d6 = ({ f: t, u: r }) => {
    const o = An[r];
    if (t < o.s - 2 || t > o.e + 10) return null;
    const i = Vy(r, t, 84),
      s = [...i.text].length,
      c = tr(s * 27 + 120, 520, 1560),
      m = ii({
        frame: t - Math.max(o.s - 2, i.from - 2),
        fps: li,
        config: { damping: 16, stiffness: 200, mass: 0.6 },
      }),
      p = Qt(t, [o.e + 2, o.e + 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      h = i.i > 0 ? tr((t - i.from) / 6, 0, 1) : 1,
      v = i.text.split(" "),
      b = Math.ceil(tr(i.local / 0.85, 0, 1) * v.length);
    return u.jsx("div", {
      style: {
        position: "absolute",
        left: ($n - c) / 2,
        bottom: 46,
        width: c,
        opacity: p * (0.4 + 0.6 * h),
        transform: `translateY(${(1 - m) * 24}px) rotate(${bn("cap", t / 60, 0) * 0.25}deg)`,
      },
      children: u.jsx("div", {
        style: {
          ...Cc,
          padding: "16px 36px 18px",
          borderRadius: 30,
          fontSize: 42,
          lineHeight: 1.36,
          textAlign: "center",
          background: "rgba(255,250,240,0.96)",
        },
        children: v.map((x, S) =>
          u.jsxs("span", { style: { opacity: S < b ? 1 : 0.28 }, children: [x, " "] }, S),
        ),
      }),
    });
  },
  rR = ({ f: t, head: r, accent: o, hideCap: hc }) => {
    if (hc) return null;
    const i = df(t);
    if (i < 0) return null;
    const s = An[i];
    if (t > s.e + 16) return null;
    const c = Gh[i];
    if (s.kind === "dialogue" && c && !c.letter && !c.none) {
      const m = r(c.who);
      return m ? u.jsx(nR, { f: t, u: i, head: m, who: c.who, accent: o(c.who) }) : u.jsx(d6, { f: t, u: i });
    }
    return c?.letter ? null : u.jsx(d6, { f: t, u: i });
  },
  aR = ({ hi: t, f: r }) =>
    u.jsxs("svg", {
      width: 1060,
      height: 640,
      viewBox: "0 0 1060 640",
      children: [
        u.jsx("rect", {
          x: 20,
          y: 20,
          width: 1020,
          height: 600,
          rx: 26,
          fill: "#2f6fb5",
          stroke: Oe.ink,
          strokeWidth: 8,
        }),
        u.jsx("rect", {
          x: 44,
          y: 44,
          width: 472,
          height: 552,
          rx: 10,
          fill: "#fffaf0",
          stroke: Oe.ink,
          strokeWidth: 5,
        }),
        u.jsx("rect", {
          x: 544,
          y: 44,
          width: 472,
          height: 552,
          rx: 10,
          fill: "#fffaf0",
          stroke: Oe.ink,
          strokeWidth: 5,
        }),
        u.jsx("text", {
          x: 280,
          y: 110,
          textAnchor: "middle",
          fontFamily: dn,
          fontWeight: 700,
          fontSize: 40,
          fill: "#1f5c4d",
          children: "জনতা সঞ্চয় ব্যাংক",
        }),
        u.jsx("text", {
          x: 280,
          y: 160,
          textAnchor: "middle",
          fontFamily: dn,
          fontWeight: 600,
          fontSize: 30,
          fill: Oe.ink,
          children: "সঞ্চয়ী হিসাব",
        }),
        u.jsx("path", { d: "M 80,190 H 480", stroke: Oe.ink, strokeWidth: 3, opacity: 0.5 }),
        u.jsx("text", {
          x: 80,
          y: 250,
          fontFamily: dn,
          fontWeight: 500,
          fontSize: 28,
          fill: Oe.ink,
          children: "হিসাবের মালিক",
        }),
        (t === "name" || t === "both") &&
          u.jsx("rect", {
            x: 64,
            y: 268,
            width: 440,
            height: 86,
            rx: 12,
            fill: "#ffe08a",
            opacity: 0.75 + 0.2 * Math.sin(r / 5),
          }),
        u.jsx("text", {
          x: 80,
          y: 326,
          fontFamily: dn,
          fontWeight: 700,
          fontSize: 54,
          fill: "#a2271f",
          transform: "rotate(-2 80 326)",
          children: "রেহানা বেগম",
        }),
        u.jsx("text", {
          x: 80,
          y: 420,
          fontFamily: dn,
          fontWeight: 500,
          fontSize: 26,
          fill: Oe.ink,
          opacity: 0.7,
          children: "হিসাব নং ০১৭৩-৪৫২৮৯১",
        }),
        u.jsx("circle", {
          cx: 400,
          cy: 500,
          r: 56,
          fill: "none",
          stroke: "#a2271f",
          strokeWidth: 5,
          opacity: 0.5,
        }),
        u.jsx("text", {
          x: 400,
          y: 510,
          textAnchor: "middle",
          fontFamily: dn,
          fontWeight: 700,
          fontSize: 24,
          fill: "#a2271f",
          opacity: 0.55,
          children: "অনুমোদিত",
        }),
        Array.from({ length: 9 }).map((o, i) =>
          u.jsxs(
            "g",
            {
              children: [
                u.jsx("path", {
                  d: `M 570,${100 + i * 42} H 990`,
                  stroke: Oe.ink,
                  strokeWidth: 2,
                  opacity: 0.3,
                }),
                u.jsx("text", {
                  x: 580,
                  y: 92 + i * 42,
                  fontFamily: dn,
                  fontSize: 24,
                  fill: Oe.ink,
                  opacity: 0.7,
                  children: ["০৩/১৯", "০৯/১৯", "০২/২০", "০৭/২০", "১১/২১", "০৪/২২", "০৮/২৩", "০১/২৪", "০৬/২৪"][
                    i
                  ],
                }),
                u.jsx("text", {
                  x: 980,
                  y: 92 + i * 42,
                  textAnchor: "end",
                  fontFamily: dn,
                  fontSize: 24,
                  fill: Oe.ink,
                  opacity: 0.7,
                  children: ["৫০০", "১,০০০", "৩,০০০", "২,৫০০", "৫,০০০", "১,২০০", "১০,০০০", "৮,০০০", "২০,০০০"][
                    i
                  ],
                }),
              ],
            },
            i,
          ),
        ),
        (t === "amount" || t === "both") &&
          u.jsx("rect", {
            x: 564,
            y: 500,
            width: 430,
            height: 80,
            rx: 12,
            fill: "#ffe08a",
            opacity: 0.75 + 0.2 * Math.sin(r / 5),
          }),
        u.jsx("text", {
          x: 780,
          y: 560,
          textAnchor: "middle",
          fontFamily: dn,
          fontWeight: 700,
          fontSize: 56,
          fill: "#1f5c4d",
          children: "২,৮০,০০০ ৳",
        }),
      ],
    }),
  oR = ({ f: t, f0: r }) =>
    u.jsxs("svg", {
      width: 1e3,
      height: 620,
      viewBox: "0 0 1000 620",
      children: [
        u.jsx("rect", {
          x: 14,
          y: 30,
          width: 972,
          height: 570,
          rx: 22,
          fill: "#7a4b32",
          stroke: Oe.ink,
          strokeWidth: 8,
        }),
        u.jsx("rect", {
          x: 40,
          y: 52,
          width: 440,
          height: 520,
          rx: 8,
          fill: "#f6ecd2",
          stroke: Oe.ink,
          strokeWidth: 5,
        }),
        u.jsx("rect", {
          x: 520,
          y: 52,
          width: 440,
          height: 520,
          rx: 8,
          fill: "#f6ecd2",
          stroke: Oe.ink,
          strokeWidth: 5,
        }),
        u.jsx("text", {
          x: 260,
          y: 110,
          textAnchor: "middle",
          fontFamily: dn,
          fontWeight: 700,
          fontSize: 40,
          fill: Oe.ink,
          children: "সংসারের হিসাব",
        }),
        Array.from({ length: 9 }).map((o, i) => {
          const s = tr((t - r - 8 - i * 7) / 12, 0, 1),
            c = [
              ["চাল", "৮৫০"],
              ["মাছ", "১৮০"],
              ["ওষুধ", "৪২০"],
              ["বিদ্যুৎ বিল", "৩৫০"],
              ["তেল", "২২০"],
              ["ডাল", "১৪০"],
              ["সবজি", "১২০"],
              ["স্কুল বেতন", "৩০০"],
              ["গ্যাস", "৪৫০"],
            ];
          return u.jsxs(
            "g",
            {
              opacity: s,
              children: [
                u.jsx("path", {
                  d: `M 64,${160 + i * 48} H 456`,
                  stroke: Oe.ink,
                  strokeWidth: 2,
                  opacity: 0.35,
                }),
                u.jsx("text", {
                  x: 72,
                  y: 150 + i * 48,
                  fontFamily: dn,
                  fontWeight: 600,
                  fontSize: 28,
                  fill: Oe.ink,
                  children: c[i][0],
                }),
                u.jsx("text", {
                  x: 448,
                  y: 150 + i * 48,
                  textAnchor: "end",
                  fontFamily: dn,
                  fontWeight: 600,
                  fontSize: 28,
                  fill: "#7a3b2a",
                  children: c[i][1],
                }),
              ],
            },
            i,
          );
        }),
        Array.from({ length: 8 }).map((o, i) =>
          u.jsx(
            "path",
            {
              d: `M 548,${110 + i * 56} q 40,-10 80,2 t 90,-2 t 90,2 t 80,-2`,
              stroke: Oe.ink,
              strokeWidth: 4,
              fill: "none",
              opacity: 0.4,
              strokeLinecap: "round",
            },
            i,
          ),
        ),
      ],
    }),
  iR = () =>
    u.jsxs("svg", {
      width: 760,
      height: 420,
      viewBox: "0 0 760 420",
      children: [
        u.jsx("ellipse", { cx: 380, cy: 350, rx: 300, ry: 26, fill: Oe.shadow }),
        u.jsx("path", {
          d: "M 80,270 Q 70,170 190,150 L 600,130 Q 700,170 670,280 Q 600,330 400,332 L 140,330 Q 90,320 80,270 Z",
          fill: "#c98b4b",
          stroke: Oe.ink,
          strokeWidth: 9,
          strokeLinejoin: "round",
        }),
        u.jsx("path", {
          d: "M 240,160 Q 330,40 450,150",
          stroke: Oe.ink,
          strokeWidth: 22,
          fill: "none",
          strokeLinecap: "round",
        }),
        u.jsx("path", {
          d: "M 240,160 Q 330,40 450,150",
          stroke: "#e9d3a2",
          strokeWidth: 10,
          fill: "none",
          strokeLinecap: "round",
        }),
        u.jsx("path", {
          d: "M 450,150 l 60,34 l -30,26 l 24,24",
          stroke: "#e9d3a2",
          strokeWidth: 8,
          fill: "none",
          strokeLinecap: "round",
        }),
        u.jsx("path", {
          d: "M 120,250 Q 300,300 620,250",
          stroke: "#fff3df",
          strokeWidth: 5,
          fill: "none",
          opacity: 0.5,
        }),
        u.jsx("path", {
          d: "M 506,186 l 18,40 l -14,22",
          stroke: Oe.ink,
          strokeWidth: 4,
          fill: "none",
          strokeDasharray: "6 8",
        }),
      ],
    }),
  lR = ({ text: t }) =>
    u.jsxs("svg", {
      width: 700,
      height: 420,
      viewBox: "0 0 700 420",
      children: [
        [0, 1, 2].map((r) =>
          u.jsxs(
            "g",
            {
              transform: `translate(${100 + r * 26},${70 + r * 30}) rotate(${-6 + r * 5} 250 120)`,
              children: [
                u.jsx("rect", {
                  width: 500,
                  height: 230,
                  rx: 14,
                  fill: ["#9fcf9a", "#b6df9f", "#d4eab0"][r],
                  stroke: Oe.ink,
                  strokeWidth: 7,
                }),
                u.jsx("circle", {
                  cx: 250,
                  cy: 115,
                  r: 66,
                  fill: "none",
                  stroke: Oe.ink,
                  strokeWidth: 5,
                  opacity: 0.35,
                }),
                u.jsx("rect", {
                  x: 20,
                  y: 20,
                  width: 460,
                  height: 190,
                  rx: 8,
                  fill: "none",
                  stroke: Oe.ink,
                  strokeWidth: 3,
                  opacity: 0.3,
                }),
              ],
            },
            r,
          ),
        ),
        u.jsx("text", {
          x: 350,
          y: 370,
          textAnchor: "middle",
          fontFamily: dn,
          fontWeight: 700,
          fontSize: 64,
          fill: Oe.ink,
          children: t,
        }),
      ],
    }),
  sR = ({ f: t, ins: r, letterUnit: o }) => {
    const i = r.f1 - r.f0,
      s = t - r.f0;
    if (s < 0 || s > i) return null;
    const c = ii({ frame: s, fps: li, config: { damping: 12, stiffness: 150, mass: 0.7 } }),
      m = Qt(s, [i - 12, i], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      p = bn("ins" + r.kind, t / 50, 0) * 1.2,
      h = Qt(s, [0, 12, i - 12, i], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      v = (b, x = -2, S = 0) =>
        u.jsxs(u.Fragment, {
          children: [
            u.jsx("div", {
              style: { position: "absolute", inset: 0, background: "rgba(24,14,34,0.55)", opacity: h },
            }),
            u.jsx("div", {
              style: {
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: `translate(-50%,-52%) translateY(${S + (1 - c) * 120}px) rotate(${x + p}deg) scale(${(0.5 + 0.5 * c) * (0.96 + 0.04 * m)})`,
                opacity: m,
                filter: "drop-shadow(10px 14px 0 rgba(20,10,30,0.35))",
              },
              children: b,
            }),
          ],
        });
    switch (r.kind) {
      case "passbook":
        return v(u.jsx(aR, { hi: r.sub ?? "both", f: t }), -3);
      case "ledger":
        return v(u.jsx(oR, { f: t, f0: r.f0 }), 2);
      case "sandal":
        return v(u.jsx(iR, {}), -6);
      case "notes":
      case "amount":
        return v(u.jsx(lR, { text: r.text ?? "৭০০ টাকা" }), 3);
      case "letter": {
        const b = [];
        for (let x = 151; x <= o; x++) b.push(x);
        return v(
          u.jsxs("div", {
            style: {
              ...Cc,
              width: 1060,
              padding: "34px 50px 40px",
              borderRadius: 14,
              background: "#fff7e1",
              fontSize: 36,
              lineHeight: 1.5,
            },
            children: [
              u.jsx("div", {
                style: {
                  position: "absolute",
                  left: 0,
                  right: 0,
                  top: 0,
                  height: 10,
                  background:
                    "repeating-linear-gradient(90deg,#d9503f 0 24px,#fff7e1 24px 36px,#4b79a8 36px 60px,#fff7e1 60px 72px)",
                },
              }),
              b.map((x, S) => {
                const C = An[x],
                  E = tr((t - C.s) / Math.max(1, C.e - C.s) / 0.9, 0, 1),
                  k = C.text.split(" "),
                  j = x < o ? k.length : Math.ceil(E * k.length);
                return u.jsx(
                  "div",
                  {
                    style: { marginTop: S === 0 ? 0 : 8, fontWeight: S === 0 ? 700 : 600 },
                    children: k.map((A, T) =>
                      u.jsxs("span", { style: { opacity: T < j ? 1 : 0 }, children: [A, " "] }, T),
                    ),
                  },
                  x,
                );
              }),
            ],
          }),
          -1.5,
          -10,
        );
      }
      case "title":
        return u.jsxs(u.Fragment, {
          children: [
            u.jsx("div", {
              style: { position: "absolute", inset: 0, background: "rgba(18,10,28,0.72)", opacity: h },
            }),
            u.jsxs("div", {
              style: {
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                opacity: m,
                transform: `scale(${0.85 + 0.15 * c})`,
              },
              children: [
                u.jsx("div", {
                  style: {
                    fontFamily: dn,
                    fontWeight: 700,
                    fontSize: 190,
                    color: "#fff4d6",
                    textShadow: `10px 12px 0 ${Oe.blush}, 0 0 0 ${Oe.ink}`,
                    WebkitTextStroke: `6px ${Oe.ink}`,
                    paintOrder: "stroke fill",
                    letterSpacing: 2,
                  },
                  children: r.text,
                }),
                u.jsx("div", {
                  style: {
                    fontFamily: dn,
                    fontWeight: 600,
                    fontSize: 52,
                    color: "#ffe6b5",
                    marginTop: 26,
                    opacity: tr((s - 18) / 14, 0, 1),
                  },
                  children: r.sub,
                }),
              ],
            }),
          ],
        });
      case "end":
        return u.jsxs(u.Fragment, {
          children: [
            u.jsx("div", {
              style: { position: "absolute", inset: 0, background: "rgba(18,10,28,0.78)", opacity: h },
            }),
            u.jsx("div", {
              style: {
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                opacity: m,
                transform: `scale(${0.9 + 0.1 * c})`,
              },
              children: u.jsx("div", {
                style: {
                  ...Cc,
                  width: 1380,
                  padding: "44px 64px 50px",
                  borderRadius: 42,
                  fontSize: 56,
                  lineHeight: 1.45,
                  textAlign: "center",
                  fontWeight: 700,
                },
                children: r.text,
              }),
            }),
          ],
        });
      default:
        return null;
    }
  },
  te = Oe.ink,
  Mn = { x: 1650, y: 772 },
  je = (t) => u.jsx("rect", { stroke: te, strokeWidth: 5, ...t }),
  oo = ({
    x: t,
    y: r,
    size: o,
    children: i,
    fill: s = te,
    anchor: c = "middle",
    weight: m = 700,
    op: p = 1,
  }) =>
    u.jsx("text", {
      x: t,
      y: r,
      fontFamily: dn,
      fontSize: o,
      fontWeight: m,
      fill: s,
      textAnchor: c,
      opacity: p,
      children: i,
    }),
  ps = ({ x: t, y: r, w: o, h: i, seed: s, color: c = "#000", n: m = 26 }) =>
    u.jsx("g", {
      opacity: 0.06,
      fill: c,
      children: Array.from({ length: m }).map((p, h) =>
        u.jsx(
          "ellipse",
          {
            cx: t + mn(s + "x" + h) * o,
            cy: r + mn(s + "y" + h) * i,
            rx: 30 + mn(s + "r" + h) * 70,
            ry: 10 + mn(s + "q" + h) * 26,
          },
          h,
        ),
      ),
    }),
  o0 = ({ y: t, top: r, bottom: o, id: i, lines: s = !0 }) =>
    u.jsxs("g", {
      children: [
        u.jsx("defs", {
          children: u.jsxs("linearGradient", {
            id: i,
            x1: "0",
            y1: "0",
            x2: "0",
            y2: "1",
            children: [
              u.jsx("stop", { offset: "0", stopColor: r }),
              u.jsx("stop", { offset: "1", stopColor: o }),
            ],
          }),
        }),
        u.jsx("rect", { x: -400, y: t, width: 2720, height: 800, fill: `url(#${i})` }),
        s &&
          u.jsxs("g", {
            stroke: te,
            strokeOpacity: 0.12,
            strokeWidth: 3,
            children: [
              [t + 60, t + 130, t + 220, t + 330, t + 460].map((c) =>
                u.jsx("line", { x1: -400, x2: 2320, y1: c, y2: c }, c),
              ),
              [-300, 100, 480, 800, 1100, 1400, 1760, 2200].map((c, m) =>
                u.jsx(
                  "line",
                  {
                    x1: 960 + (c - 960) * 0.55,
                    y1: t,
                    x2: c * 1.1 - 100,
                    y2: t + 680,
                    opacity: m % 2 ? 0.7 : 1,
                  },
                  c,
                ),
              ),
            ],
          }),
        u.jsx("line", { x1: -400, x2: 2320, y1: t, y2: t, stroke: te, strokeWidth: 6 }),
      ],
    }),
  ql = ({ cx: t, cy: r, r: o, color: i = Oe.lamp, id: s, k: c = 1 }) =>
    u.jsxs("g", {
      children: [
        u.jsx("defs", {
          children: u.jsxs("radialGradient", {
            id: s,
            children: [
              u.jsx("stop", { offset: "0", stopColor: i, stopOpacity: 0.55 * c }),
              u.jsx("stop", { offset: "0.5", stopColor: i, stopOpacity: 0.16 * c }),
              u.jsx("stop", { offset: "1", stopColor: i, stopOpacity: 0 }),
            ],
          }),
        }),
        u.jsx("circle", { cx: t, cy: r, r: o, fill: `url(#${s})` }),
      ],
    }),
  U1 = ({ x: t, y: r, f: o, seed: i, s = 1, color: c = "#c76a3a" }) => {
    const m = Math.max(0, Math.sin((o + i * 23) / 7)) > 0.7 ? 1 : 0,
      p = Math.abs(Math.sin((o + i * 11) / 19)) * 3,
      h = Math.sin((o + i * 90) / 120) * 60,
      v = Math.cos((o + i * 90) / 120) > 0 ? 1 : -1;
    return u.jsxs("g", {
      transform: `translate(${t + h},${r - p}) scale(${s * v},${s})`,
      children: [
        u.jsx("ellipse", { cy: p + 2, rx: 36, ry: 7, fill: Oe.shadow }),
        u.jsx("path", {
          d: "M -34,-36 Q -50,-60 -30,-70 Q -20,-50 -14,-40 Z",
          fill: "#8f3f22",
          stroke: te,
          strokeWidth: 4,
          strokeLinejoin: "round",
        }),
        u.jsx("ellipse", { cx: 0, cy: -30, rx: 34, ry: 26, fill: c, stroke: te, strokeWidth: 4.5 }),
        u.jsx("path", {
          d: "M -10,-30 Q 6,-18 24,-32",
          stroke: te,
          strokeWidth: 3,
          fill: "none",
          opacity: 0.5,
        }),
        u.jsxs("g", {
          transform: `rotate(${m * 38},26,-46)`,
          children: [
            u.jsx("ellipse", { cx: 30, cy: -56, rx: 14, ry: 15, fill: c, stroke: te, strokeWidth: 4.5 }),
            u.jsx("path", {
              d: "M 42,-56 L 56,-52 L 42,-48 Z",
              fill: "#f2b84b",
              stroke: te,
              strokeWidth: 3,
              strokeLinejoin: "round",
            }),
            u.jsx("circle", { cx: 34, cy: -60, r: 2.8, fill: te }),
            u.jsx("path", {
              d: "M 24,-70 q 4,-12 10,-2 q 4,-10 8,0",
              fill: "#d9503f",
              stroke: te,
              strokeWidth: 3,
            }),
          ],
        }),
        u.jsx("path", {
          d: "M -10,-6 V 6 M 8,-6 V 6",
          stroke: "#d9a441",
          strokeWidth: 4,
          strokeLinecap: "round",
        }),
      ],
    });
  },
  X0 = ({ x: t, y: r, s: o = 1, f: i, kind: s = "round" }) => {
    const c = Math.sin(i / 50 + t) * 2;
    return s === "coconut"
      ? u.jsxs("g", {
          transform: `translate(${t},${r}) scale(${o})`,
          children: [
            u.jsx("path", {
              d: "M -10,0 Q 10,-150 -6,-300 L 12,-300 Q 28,-150 18,0 Z",
              fill: "#8a6a4a",
              stroke: te,
              strokeWidth: 5,
            }),
            u.jsxs("g", {
              transform: `translate(0,-300) rotate(${c})`,
              children: [
                [-70, -35, 0, 35, 70].map((m) =>
                  u.jsx(
                    "path",
                    {
                      transform: `rotate(${m})`,
                      d: "M 0,0 Q 10,-90 0,-150 Q -10,-90 0,0 Z",
                      fill: "#5f8a4a",
                      stroke: te,
                      strokeWidth: 4,
                    },
                    m,
                  ),
                ),
                u.jsx("circle", { cx: -8, cy: 10, r: 9, fill: "#6f5a2a", stroke: te, strokeWidth: 3 }),
                u.jsx("circle", { cx: 10, cy: 12, r: 9, fill: "#6f5a2a", stroke: te, strokeWidth: 3 }),
              ],
            }),
          ],
        })
      : s === "banana"
        ? u.jsxs("g", {
            transform: `translate(${t},${r}) scale(${o})`,
            children: [
              u.jsx("rect", {
                x: -9,
                y: -150,
                width: 18,
                height: 150,
                rx: 8,
                fill: "#8fae60",
                stroke: te,
                strokeWidth: 5,
              }),
              u.jsx("g", {
                transform: `translate(0,-150) rotate(${c})`,
                children: [-62, -28, 8, 42, 74].map((m, p) =>
                  u.jsx(
                    "path",
                    {
                      transform: `rotate(${m - 10})`,
                      d: "M 0,0 Q 40,-70 10,-150 Q -30,-80 0,0 Z",
                      fill: p % 2 ? "#6b9a4f" : "#7eb05a",
                      stroke: te,
                      strokeWidth: 4,
                    },
                    m,
                  ),
                ),
              }),
            ],
          })
        : u.jsxs("g", {
            transform: `translate(${t},${r}) scale(${o})`,
            children: [
              u.jsx("rect", {
                x: -12,
                y: -140,
                width: 24,
                height: 140,
                fill: "#7d5a3c",
                stroke: te,
                strokeWidth: 5,
              }),
              u.jsxs("g", {
                transform: `rotate(${c * 0.5},0,-140)`,
                children: [
                  u.jsx("circle", { cx: 0, cy: -200, r: 90, fill: "#5f8a4a", stroke: te, strokeWidth: 5 }),
                  u.jsx("circle", { cx: -60, cy: -160, r: 60, fill: "#6f9a56", stroke: te, strokeWidth: 5 }),
                  u.jsx("circle", { cx: 62, cy: -165, r: 58, fill: "#547d41", stroke: te, strokeWidth: 5 }),
                ],
              }),
            ],
          });
  },
  Mm = ({ x: t, y: r, s: o = 1, color: i = "#b9674a" }) =>
    u.jsxs("g", {
      transform: `translate(${t},${r}) scale(${o})`,
      children: [
        u.jsx("path", {
          d: "M -34,0 Q -50,-50 -20,-80 L -14,-98 H 14 L 20,-80 Q 50,-50 34,0 Z",
          fill: i,
          stroke: te,
          strokeWidth: 5,
          strokeLinejoin: "round",
        }),
        u.jsx("ellipse", { cy: -98, rx: 18, ry: 6, fill: "#6b3e3a", stroke: te, strokeWidth: 4 }),
        u.jsx("path", {
          d: "M -30,-40 Q 0,-30 30,-40",
          stroke: te,
          strokeWidth: 3,
          opacity: 0.4,
          fill: "none",
        }),
      ],
    }),
  Ec = ({ x: t, y: r, r: o = 46, f: i }) =>
    u.jsxs("g", {
      transform: `translate(${t},${r})`,
      children: [
        u.jsx("circle", { r: o, fill: "#fffaf0", stroke: te, strokeWidth: 6 }),
        Array.from({ length: 12 }).map((s, c) =>
          u.jsx(
            "line",
            {
              x1: 0,
              y1: -o + 6,
              x2: 0,
              y2: -o + 12,
              stroke: te,
              strokeWidth: 3,
              transform: `rotate(${c * 30})`,
            },
            c,
          ),
        ),
        u.jsx("line", {
          x1: 0,
          y1: 0,
          x2: 0,
          y2: -o * 0.55,
          stroke: te,
          strokeWidth: 5,
          strokeLinecap: "round",
          transform: `rotate(${(i / 30) * 0.6 + 40})`,
        }),
        u.jsx("line", {
          x1: 0,
          y1: 0,
          x2: 0,
          y2: -o * 0.8,
          stroke: te,
          strokeWidth: 3.5,
          strokeLinecap: "round",
          transform: `rotate(${(i / 30) * 7.2})`,
        }),
        u.jsx("circle", { r: 4, fill: te }),
      ],
    }),
  uR = ({ x: t, y: r, f: o, s: i = 1 }) =>
    u.jsxs("g", {
      transform: `translate(${t},${r}) scale(${i})`,
      children: [
        u.jsx("line", { x1: 0, y1: -200, x2: 0, y2: 0, stroke: te, strokeWidth: 5 }),
        u.jsx("g", {
          transform: `scale(1,0.22) rotate(${o * 22})`,
          children: [0, 120, 240].map((s) =>
            u.jsx(
              "path",
              {
                transform: `rotate(${s})`,
                d: "M 0,-8 L 20,-8 L 18,-170 Q 0,-180 -18,-170 L -20,-8 Z",
                fill: "#e8dcc6",
                stroke: te,
                strokeWidth: 5,
              },
              s,
            ),
          ),
        }),
        u.jsx("ellipse", { rx: 26, ry: 14, fill: "#c9a76a", stroke: te, strokeWidth: 5 }),
      ],
    }),
  m6 = ({ x1: t, x2: r, y: o, f: i }) => {
    const c = ["#d9503f", "#f2b84b", "#4a8f7a", "#e07aa0", "#5b8fc9"];
    return u.jsxs("g", {
      children: [
        u.jsx("path", {
          d: `M ${t},${o} Q ${(t + r) / 2},${o + 60} ${r},${o}`,
          fill: "none",
          stroke: te,
          strokeWidth: 4,
        }),
        Array.from({ length: 14 }).map((m, p) => {
          const h = (p + 0.5) / 14,
            v = t + (r - t) * h,
            b = o + 240 * h * (1 - h) * 0.5 * 2 * 0.5 + 0,
            x = Math.sin(i / 14 + p) * 4;
          return u.jsx(
            "path",
            {
              transform: `translate(${v},${b + 2}) rotate(${x})`,
              d: "M -16,0 L 16,0 L 0,36 Z",
              fill: c[p % c.length],
              stroke: te,
              strokeWidth: 3.5,
              strokeLinejoin: "round",
            },
            p,
          );
        }),
      ],
    });
  },
  Hy = ({ f: t, x: r, y: o, seed: i, color: s = "#fff6c8" }) => {
    const c = ((t + i * 17) % 60) / 60,
      m = Math.sin(c * Math.PI);
    return u.jsx("path", {
      transform: `translate(${r},${o}) scale(${m * 1.1}) rotate(${c * 90})`,
      d: "M 0,-14 Q 2,-2 14,0 Q 2,2 0,14 Q -2,2 -14,0 Q -2,-2 0,-14 Z",
      fill: s,
      opacity: 0.9,
    });
  },
  Yh = ({ id: t, top: r, bottom: o, h: i = 720 }) =>
    u.jsxs("g", {
      children: [
        u.jsx("defs", {
          children: u.jsxs("linearGradient", {
            id: t,
            x1: "0",
            y1: "0",
            x2: "0",
            y2: "1",
            children: [
              u.jsx("stop", { offset: "0", stopColor: r }),
              u.jsx("stop", { offset: "1", stopColor: o }),
            ],
          }),
        }),
        u.jsx("rect", { x: -400, y: -400, width: 2720, height: i + 400, fill: `url(#${t})` }),
      ],
    }),
  lo = ({ x: t, y: r, s: o = 1, f: i, sp: s = 0.15 }) => {
    const c = ((t + i * s + 600) % 3e3) - 600;
    return u.jsxs("g", {
      transform: `translate(${c},${r}) scale(${o})`,
      opacity: 0.92,
      children: [
        u.jsx("ellipse", { rx: 90, ry: 30, fill: "#fff" }),
        u.jsx("ellipse", { cx: -50, cy: -14, rx: 50, ry: 30, fill: "#fff" }),
        u.jsx("ellipse", { cx: 30, cy: -24, rx: 56, ry: 34, fill: "#fff" }),
      ],
    });
  },
  Tm = ({ x: t, y: r, w: o, h: i, wall: s = "#d8b690", roof: c = "#8f9aa3", door: m = !0 }) =>
    u.jsxs("g", {
      children: [
        u.jsx(je, { x: t, y: r, width: o, height: i, fill: s }),
        u.jsx("path", {
          d: `M ${t - 40},${r + 6} L ${t + 30},${r - 110} L ${t + o - 30},${r - 110} L ${t + o + 40},${r + 6} Z`,
          fill: c,
          stroke: te,
          strokeWidth: 5.5,
          strokeLinejoin: "round",
        }),
        u.jsx("g", {
          stroke: te,
          strokeOpacity: 0.3,
          strokeWidth: 3,
          children: Array.from({ length: Math.floor(o / 36) }).map((p, h) =>
            u.jsx("line", { x1: t - 20 + h * 38 + 12, y1: r - 108, x2: t - 36 + h * 40 + 14, y2: r + 4 }, h),
          ),
        }),
        m &&
          u.jsx(je, { x: t + o * 0.38, y: r + i * 0.28, width: o * 0.24, height: i * 0.72, fill: "#6b4a38" }),
        u.jsx(je, {
          x: t + o * 0.1,
          y: r + i * 0.3,
          width: o * 0.16,
          height: i * 0.26,
          fill: "#3b4a5a",
          strokeWidth: 4,
        }),
        u.jsx(je, {
          x: t + o * 0.74,
          y: r + i * 0.3,
          width: o * 0.16,
          height: i * 0.26,
          fill: "#3b4a5a",
          strokeWidth: 4,
        }),
      ],
    }),
  cR = ({ f: t, variant: r = "day" }) => {
    const o = r === "dusk",
      i = r === "eid",
      s = Math.sin(t / 30) * 6;
    return u.jsxs("g", {
      children: [
        u.jsx(Yh, {
          id: `ys-${r}`,
          top: o ? "#f2a77c" : "#8fcbe6",
          bottom: o ? "#fbe0b0" : "#f9ecc8",
          h: 720,
        }),
        u.jsx(lo, { x: 200, y: 120, f: t }),
        u.jsx(lo, { x: 1100, y: 200, s: 0.8, f: t, sp: 0.1 }),
        u.jsx(lo, { x: 1700, y: 90, s: 1.2, f: t, sp: 0.08 }),
        u.jsxs("g", {
          opacity: 0.9,
          children: [
            u.jsx(X0, { x: 1e3, y: 640, s: 0.9, f: t, kind: "coconut" }),
            u.jsx(X0, { x: 1250, y: 650, s: 1.1, f: t, kind: "round" }),
            u.jsx(X0, { x: 1480, y: 640, s: 0.8, f: t, kind: "coconut" }),
            u.jsx(X0, { x: 1780, y: 650, s: 1, f: t, kind: "banana" }),
            u.jsx(X0, { x: 1900, y: 650, s: 1.2, f: t, kind: "round" }),
          ],
        }),
        u.jsx("rect", {
          x: -400,
          y: 640,
          width: 2720,
          height: 70,
          fill: "#6f9a56",
          stroke: te,
          strokeWidth: 5,
        }),
        u.jsxs("g", {
          fill: "none",
          stroke: te,
          strokeWidth: 4,
          children: [
            Array.from({ length: 24 }).map((c, m) =>
              u.jsx(
                "g",
                { children: u.jsx("line", { x1: 880 + m * 52, y1: 600, x2: 880 + m * 52, y2: 680 }) },
                m,
              ),
            ),
            u.jsx("line", { x1: 880, y1: 620, x2: 2150, y2: 620 }),
            u.jsx("line", { x1: 880, y1: 660, x2: 2150, y2: 660 }),
          ],
        }),
        u.jsx(Tm, {
          x: 60,
          y: 300,
          w: 820,
          h: 400,
          wall: r === "poor" ? "#cfa987" : "#dcb996",
          roof: r === "poor" ? "#9b8f7e" : "#8f9aa3",
        }),
        u.jsx(ps, { x: 60, y: 300, w: 820, h: 400, seed: "yardwall", color: "#4a2d18", n: 14 }),
        u.jsx(je, { x: 20, y: 650, width: 920, height: 50, fill: "#a98466" }),
        u.jsx(je, { x: 430, y: 634, width: 180, height: 22, rx: 6, fill: "#8a5a38", strokeWidth: 4 }),
        u.jsx(je, { x: 442, y: 626, width: 156, height: 10, rx: 4, fill: "#d9b37c", strokeWidth: 3.5 }),
        [70, 300, 560, 840].map((c) =>
          u.jsx(je, { x: c, y: 300, width: 22, height: 360, fill: "#8a5a38" }, c),
        ),
        u.jsx(je, { x: 60, y: 300, width: 820, height: 16, fill: "#6b4a38" }),
        u.jsx(o0, { y: 700, top: "#d3a979", bottom: "#b78a5b", id: `yf-${r}`, lines: !1 }),
        u.jsx("g", {
          stroke: te,
          strokeOpacity: 0.12,
          strokeWidth: 4,
          fill: "none",
          children: u.jsx("path", {
            d: "M 100,760 Q 400,730 800,770 M 1000,800 Q 1300,770 1700,810 M 200,900 Q 600,860 1100,910 M 1100,980 Q 1500,940 1900,990",
          }),
        }),
        u.jsx("path", { d: "M 300,700 L 560,700 L 760,1100 L 120,1100 Z", fill: "#e0b98a", opacity: 0.35 }),
        u.jsxs("g", {
          children: [
            u.jsx(je, { x: 1120, y: 380, width: 16, height: 330, fill: "#8a5a38" }),
            u.jsx("path", { d: "M 880,400 Q 1000,440 1128,404", stroke: te, strokeWidth: 4, fill: "none" }),
            [930, 990, 1050].map((c, m) =>
              u.jsx(
                "g",
                {
                  transform: `translate(${c},${m === 0 ? 420 : m === 1 ? 430 : 424}) rotate(${s * 0.4 * (m + 1)} 0 0)`,
                  children: u.jsx("path", {
                    d: "M -22,0 L 22,0 L 26,80 L -26,80 Z",
                    fill: ["#d9a0b0", "#7fa8c9", "#f2d58a"][m],
                    stroke: te,
                    strokeWidth: 4,
                  }),
                },
                c,
              ),
            ),
          ],
        }),
        u.jsxs("g", {
          transform: "translate(1560,830)",
          children: [
            u.jsx("rect", {
              x: -50,
              y: -10,
              width: 100,
              height: 26,
              rx: 6,
              fill: "#a8a29a",
              stroke: te,
              strokeWidth: 5,
            }),
            u.jsx("rect", {
              x: -14,
              y: -210,
              width: 28,
              height: 200,
              fill: "#6f8f98",
              stroke: te,
              strokeWidth: 5,
            }),
            u.jsx("path", {
              d: "M -20,-210 H 50 L 70,-240",
              stroke: te,
              strokeWidth: 14,
              strokeLinecap: "round",
            }),
            u.jsx("path", {
              d: "M -20,-210 H 50 L 70,-240",
              stroke: "#6f8f98",
              strokeWidth: 7,
              strokeLinecap: "round",
            }),
            u.jsx("path", {
              d: "M 14,-150 L 54,-120 L 54,-100",
              stroke: te,
              strokeWidth: 9,
              fill: "none",
              strokeLinecap: "round",
            }),
          ],
        }),
        u.jsxs("g", {
          transform: "translate(980,900)",
          children: [
            u.jsx("path", {
              d: "M -34,-60 H 34 L 26,0 H -26 Z",
              fill: "#b9674a",
              stroke: te,
              strokeWidth: 5,
            }),
            u.jsx("path", {
              d: "M 0,-60 Q -30,-110 -10,-140 M 0,-60 Q 20,-100 30,-130 M 0,-60 Q 0,-110 0,-150",
              stroke: te,
              strokeWidth: 4,
              fill: "none",
            }),
            u.jsx("circle", { cx: -10, cy: -140, r: 16, fill: "#6f9a56", stroke: te, strokeWidth: 4 }),
            u.jsx("circle", { cx: 30, cy: -130, r: 16, fill: "#5f8a4a", stroke: te, strokeWidth: 4 }),
            u.jsx("circle", { cx: 0, cy: -150, r: 18, fill: "#7eb05a", stroke: te, strokeWidth: 4 }),
          ],
        }),
        u.jsx(U1, { x: 1320, y: 950, f: t, seed: 1 }),
        u.jsx(U1, { x: 1680, y: 1010, f: t, seed: 2, s: 0.9, color: "#e0b45a" }),
        u.jsx(U1, { x: 1100, y: 1040, f: t, seed: 3, s: 1.1, color: "#8f5a3a" }),
        i && u.jsx(m6, { x1: -100, x2: 1e3, y: 150, f: t }),
        i && u.jsx(m6, { x1: 900, x2: 2e3, y: 190, f: t }),
        o && u.jsx("rect", { x: -400, y: -400, width: 2720, height: 1600, fill: "#d9733a", opacity: 0.12 }),
      ],
    });
  },
  fR = ({ f: t, variant: r = "day" }) => {
    const o = r === "night",
      i = 1130;
    return u.jsxs("g", {
      children: [
        u.jsx(Yh, {
          id: `vs-${r}`,
          top: o ? Oe.nightDeep : "#78bde0",
          bottom: o ? "#2c3a66" : "#fbe9c0",
          h: 640,
        }),
        o &&
          Array.from({ length: 26 }).map((s, c) =>
            u.jsx(
              "circle",
              {
                cx: -300 + ((c * 197) % 2500),
                cy: -250 + ((c * 83) % 700),
                r: 2 + (c % 3),
                fill: "#fff",
                opacity: 0.4 + 0.5 * Math.abs(Math.sin(t / 20 + c)),
              },
              c,
            ),
          ),
        o && u.jsx("circle", { cx: 420, cy: 140, r: 56, fill: "#fff6d0" }),
        !o &&
          u.jsxs("g", {
            children: [
              u.jsx(lo, { x: 150, y: 140, f: t }),
              u.jsx(lo, { x: 900, y: 90, s: 1.3, f: t, sp: 0.08 }),
              u.jsx(lo, { x: 1600, y: 210, s: 0.9, f: t, sp: 0.12 }),
            ],
          }),
        u.jsxs("g", {
          opacity: o ? 0.75 : 1,
          children: [
            [-100, 200, 520, 760, 1500, 1800].map((s, c) =>
              u.jsx(
                X0,
                { x: s, y: 640, s: 0.8 + (c % 3) * 0.25, f: t, kind: c % 3 === 0 ? "coconut" : "round" },
                s,
              ),
            ),
            u.jsx(Tm, {
              x: 300,
              y: 520,
              w: 240,
              h: 130,
              roof: o ? "#4a5470" : "#8f9aa3",
              wall: o ? "#8a7a6a" : "#d8b690",
            }),
            u.jsx(Tm, {
              x: 1560,
              y: 510,
              w: 280,
              h: 140,
              wall: o ? "#8a7a6a" : "#cdaa86",
              roof: o ? "#4a5470" : "#9b8f7e",
            }),
            o && u.jsx(ql, { cx: 420, cy: 600, r: 160, id: "vh1", k: 0.7 }),
          ],
        }),
        u.jsx("rect", {
          x: -400,
          y: 640,
          width: 2720,
          height: 120,
          fill: o ? "#3d5a3a" : "#8fb05a",
          stroke: te,
          strokeWidth: 5,
        }),
        u.jsx("g", {
          stroke: te,
          strokeOpacity: 0.2,
          strokeWidth: 3,
          children: Array.from({ length: 40 }).map((s, c) =>
            u.jsx("line", { x1: -400 + c * 70, y1: 650, x2: -440 + c * 74, y2: 760 }, c),
          ),
        }),
        u.jsx(o0, {
          y: 760,
          top: o ? "#6b5a4c" : "#c9a070",
          bottom: o ? "#4a3c33" : "#a07848",
          id: `vf-${r}`,
          lines: !1,
        }),
        u.jsx("path", {
          d: "M -400,830 Q 500,800 1300,850 T 2320,820",
          stroke: te,
          strokeOpacity: 0.12,
          strokeWidth: 5,
          fill: "none",
        }),
        u.jsxs("g", {
          children: [
            u.jsx(je, { x: 470, y: 380, width: 14, height: 300, fill: "#8a8f95", strokeWidth: 4 }),
            u.jsx("line", { x1: 440, y1: 420, x2: 514, y2: 420, stroke: te, strokeWidth: 6 }),
          ],
        }),
        u.jsxs("g", {
          children: [
            u.jsx("path", {
              d: `M ${i - 22},760 L ${i - 14},60 L ${i + 14},60 L ${i + 22},760 Z`,
              fill: "#9a9086",
              stroke: te,
              strokeWidth: 6,
              strokeLinejoin: "round",
            }),
            u.jsx("g", {
              stroke: te,
              strokeOpacity: 0.3,
              strokeWidth: 3,
              children: [140, 260, 380, 500, 620].map((s) =>
                u.jsx("line", { x1: i - 20, y1: s, x2: i + 20, y2: s + 14 }, s),
              ),
            }),
            u.jsx("rect", {
              x: i - 160,
              y: 110,
              width: 320,
              height: 16,
              rx: 4,
              fill: "#7a4b2e",
              stroke: te,
              strokeWidth: 5,
            }),
            [-140, -70, 70, 140].map((s) =>
              u.jsx(
                "g",
                {
                  children: u.jsx("rect", {
                    x: i + s - 6,
                    y: 86,
                    width: 12,
                    height: 26,
                    rx: 4,
                    fill: "#d9d2c0",
                    stroke: te,
                    strokeWidth: 4,
                  }),
                },
                s,
              ),
            ),
            [-140, -70, 70, 140].map((s, c) =>
              u.jsx(
                "path",
                {
                  d: `M ${i + s},90 Q ${s < 0 ? i + s - 700 : i + s + 700},${210 + c * 8} ${s < 0 ? -420 : 2340},${160 + c * 10}`,
                  stroke: te,
                  strokeWidth: 4,
                  fill: "none",
                },
                c,
              ),
            ),
          ],
        }),
        u.jsxs("g", {
          transform: "translate(1000,0)",
          children: [
            u.jsx("path", { d: "M 40,780 L 126,130", stroke: te, strokeWidth: 14, strokeLinecap: "round" }),
            u.jsx("path", {
              d: "M 40,780 L 126,130",
              stroke: "#c9a65a",
              strokeWidth: 7,
              strokeLinecap: "round",
            }),
            u.jsx("path", { d: "M 112,780 L 150,130", stroke: te, strokeWidth: 14, strokeLinecap: "round" }),
            u.jsx("path", {
              d: "M 112,780 L 150,130",
              stroke: "#c9a65a",
              strokeWidth: 7,
              strokeLinecap: "round",
            }),
            Array.from({ length: 11 }).map((s, c) => {
              const m = 0.05 + c * 0.088,
                p = 780 - m * 650,
                h = 40 + 86 * m,
                v = 112 + 38 * m;
              return u.jsx(
                "line",
                { x1: h, y1: p, x2: v, y2: p, stroke: te, strokeWidth: 7, strokeLinecap: "round" },
                c,
              );
            }),
          ],
        }),
        o && u.jsx(ql, { cx: i, cy: 360, r: 560, id: "vtorch", k: 0.35, color: "#fff0b0" }),
      ],
    });
  },
  Sl = ({ x: t, w: r, label: o, awn: i, wall: s, f: c, i: m }) =>
    u.jsxs("g", {
      children: [
        u.jsx(je, { x: t, y: 250, width: r, height: 450, fill: s }),
        u.jsx(je, { x: t + 18, y: 400, width: r - 36, height: 300, fill: "#3b2e2a", strokeWidth: 4 }),
        u.jsxs("g", {
          children: [
            Array.from({ length: 4 }).map((p, h) =>
              u.jsx(
                "rect",
                {
                  x: t + 34 + h * ((r - 90) / 4),
                  y: 480 + (h % 2) * 40,
                  width: (r - 90) / 4 - 10,
                  height: 60,
                  rx: 6,
                  fill: ["#d9a441", "#d9503f", "#7aa387", "#e8d3a8"][(h + m) % 4],
                  stroke: te,
                  strokeWidth: 3.5,
                },
                h,
              ),
            ),
            u.jsx("rect", {
              x: t + 18,
              y: 600,
              width: r - 36,
              height: 22,
              fill: "#8a5a38",
              stroke: te,
              strokeWidth: 4,
            }),
          ],
        }),
        u.jsx("rect", { x: t - 6, y: 250, width: r + 12, height: 70, fill: i, stroke: te, strokeWidth: 5 }),
        Array.from({ length: Math.floor(r / 40) }).map((p, h) =>
          u.jsx(
            "path",
            {
              d: `M ${t - 6 + h * 40 + 6},320 q 14,${22 + Math.sin(c / 20 + h) * 2} 28,0`,
              fill: h % 2 ? "#fff" : i,
              stroke: te,
              strokeWidth: 3.5,
            },
            h,
          ),
        ),
        u.jsx("rect", {
          x: t + 16,
          y: 176,
          width: r - 32,
          height: 64,
          rx: 8,
          fill: "#fffaf0",
          stroke: te,
          strokeWidth: 5,
        }),
        u.jsx(oo, { x: t + r / 2, y: 222, size: 38, children: o }),
      ],
    }),
  qy = ({ f: t, variant: r = "day", noTraffic: nT = !1 }) => {
    const o = r === "dusk",
      i = ((t * 3.2 + 300) % 3e3) - 500;
    return u.jsxs("g", {
      children: [
        u.jsx(Yh, {
          id: `rs-${r}`,
          top: o ? "#ee9c78" : "#86c4e4",
          bottom: o ? "#fcdca6" : "#fbeccb",
          h: 300,
        }),
        u.jsx(lo, { x: 300, y: 60, f: t }),
        u.jsx(lo, { x: 1500, y: 110, s: 1.1, f: t, sp: 0.1 }),
        u.jsx(Sl, { x: -60, w: 420, label: "চায়ের দোকান", awn: "#d9503f", wall: "#d9b48c", f: t, i: 0 }),
        u.jsx(Sl, { x: 370, w: 420, label: "মুদি দোকান", awn: "#4a8f7a", wall: "#d6c19a", f: t, i: 1 }),
        u.jsx(Sl, { x: 800, w: 420, label: "ফার্মেসি", awn: "#4b79a8", wall: "#cdb8a0", f: t, i: 2 }),
        u.jsx(Sl, { x: 1230, w: 420, label: "সবজি বাজার", awn: "#e0a43f", wall: "#d9b48c", f: t, i: 3 }),
        u.jsx(Sl, { x: 1660, w: 420, label: "মোবাইল সার্ভিস", awn: "#a14f63", wall: "#d6c19a", f: t, i: 4 }),
        u.jsx("rect", {
          x: -400,
          y: 700,
          width: 2720,
          height: 50,
          fill: "#bda78a",
          stroke: te,
          strokeWidth: 5,
        }),
        u.jsx(o0, { y: 750, top: "#7a7a82", bottom: "#5a5a64", id: `rdf-${r}`, lines: !1 }),
        u.jsx("g", {
          stroke: "#f4eed8",
          strokeWidth: 10,
          strokeLinecap: "round",
          strokeDasharray: "90 70",
          opacity: 0.85,
          children: u.jsx("line", { x1: -400, y1: 930, x2: 2320, y2: 930 }),
        }),
        [260, 1100, 1900].map((s) =>
          u.jsxs(
            "g",
            {
              children: [
                u.jsx(je, { x: s, y: 90, width: 14, height: 640, fill: "#8a8f95", strokeWidth: 4 }),
                u.jsx("line", { x1: s - 60, y1: 130, x2: s + 74, y2: 130, stroke: te, strokeWidth: 6 }),
              ],
            },
            s,
          ),
        ),
        u.jsx("path", {
          d: "M 200,130 Q 680,200 1100,130 Q 1500,200 1960,130",
          stroke: te,
          strokeWidth: 4,
          fill: "none",
        }),
        !nT &&
          u.jsxs("g", {
            transform: `translate(${i},760)`,
            children: [
              u.jsx("ellipse", { cy: 80, rx: 120, ry: 10, fill: Oe.shadow }),
              [-60, 70].map((s) =>
                u.jsxs(
                  "g",
                  {
                    transform: `translate(${s},56) rotate(${t * 14})`,
                    children: [
                      u.jsx("circle", { r: 26, fill: "none", stroke: te, strokeWidth: 5 }),
                      u.jsx("line", { x1: -26, x2: 26, stroke: te, strokeWidth: 3 }),
                      u.jsx("line", { y1: -26, y2: 26, stroke: te, strokeWidth: 3 }),
                    ],
                  },
                  s,
                ),
              ),
              u.jsx("path", {
                d: "M -70,40 L -60,-10 H 60 L 80,40 Z",
                fill: "#d9503f",
                stroke: te,
                strokeWidth: 5,
                strokeLinejoin: "round",
              }),
              u.jsx("path", {
                d: "M -60,-10 Q -10,-110 70,-30 Z",
                fill: "#f2b84b",
                stroke: te,
                strokeWidth: 5,
                strokeLinejoin: "round",
              }),
              u.jsx("circle", { cx: -96, cy: -24, r: 14, fill: "#c28d62", stroke: te, strokeWidth: 4 }),
              u.jsx("path", {
                d: "M -100,-8 L -92,40 L -76,40 L -76,-8 Z",
                fill: "#6a8f7a",
                stroke: te,
                strokeWidth: 4,
              }),
            ],
          }),
        o && u.jsx("rect", { x: -400, y: -400, width: 2720, height: 1600, fill: "#d9733a", opacity: 0.14 }),
      ],
    });
  },
  Zh = () => {
    const t = y(109, 0.8),
      r = y(111) + Math.round(0.55 * (oe(111) - y(111))),
      o = r + 60,
      i = y(112, 1),
      s = y(113, 0.5),
      c = y(113, 0.9),
      m = y(114, -0.2);
    return { ride0: t, hit: r, vanIn: o, vanStop: i, load: s, vanGo: c, vanOut: m };
  },
  Ul = (t) => {
    const r = Zh();
    return t < r.vanStop
      ? Qt(t, [r.vanIn, r.vanStop], [-520, 1380], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Ht.out(Ht.cubic),
        })
      : Qt(t, [r.vanGo, r.vanOut], [1380, 2500], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Ht.in(Ht.cubic),
        });
  },
  si = ({ x: t, y: r, r: o, spin: i }) =>
    u.jsxs("g", {
      transform: `translate(${t},${r}) rotate(${i})`,
      children: [
        u.jsx("circle", { r: o, fill: "#2b2b33", stroke: te, strokeWidth: 5 }),
        u.jsx("circle", { r: o * 0.55, fill: "#b9bec4", stroke: te, strokeWidth: 3.5 }),
        u.jsx("line", { x1: -o * 0.55, x2: o * 0.55, stroke: te, strokeWidth: 3 }),
        u.jsx("line", { y1: -o * 0.55, y2: o * 0.55, stroke: te, strokeWidth: 3 }),
      ],
    }),
  dR = ({ spin: t }) =>
    u.jsxs("g", {
      children: [
        u.jsx(si, { x: -62, y: -30, r: 30, spin: t }),
        u.jsx(si, { x: 64, y: -30, r: 30, spin: t }),
        u.jsx("path", {
          d: "M -62,-30 L -20,-76 H 30 L 64,-30",
          fill: "none",
          stroke: te,
          strokeWidth: 7,
          strokeLinejoin: "round",
        }),
        u.jsx("path", {
          d: "M -30,-80 H 28 L 36,-110 H -40 Z",
          fill: "#c24b3a",
          stroke: te,
          strokeWidth: 5,
          strokeLinejoin: "round",
        }),
        u.jsx("path", { d: "M -50,-78 H -10 V -92 H -56 Z", fill: "#2b2b33", stroke: te, strokeWidth: 4 }),
        u.jsx("path", {
          d: "M 64,-30 L 58,-96 L 40,-104",
          fill: "none",
          stroke: te,
          strokeWidth: 6,
          strokeLinecap: "round",
        }),
        u.jsx("circle", { cx: 74, cy: -80, r: 11, fill: "#ffe29a", stroke: te, strokeWidth: 4 }),
      ],
    }),
  h6 = () =>
    u.jsxs("g", {
      children: [
        u.jsx("path", {
          d: "M -20,-96 L 12,-96 L 30,-150 L 4,-166 Z",
          fill: "#8aa0b5",
          stroke: te,
          strokeWidth: 5,
          strokeLinejoin: "round",
        }),
        u.jsx("path", {
          d: "M -10,-92 L 20,-70 L 34,-40",
          stroke: te,
          strokeWidth: 14,
          strokeLinecap: "round",
          fill: "none",
        }),
        u.jsx("path", {
          d: "M -10,-92 L 20,-70 L 34,-40",
          stroke: "#3f6a56",
          strokeWidth: 8,
          strokeLinecap: "round",
          fill: "none",
        }),
        u.jsx("path", {
          d: "M 14,-140 L 44,-122 L 56,-100",
          stroke: te,
          strokeWidth: 13,
          strokeLinecap: "round",
          fill: "none",
        }),
        u.jsx("path", {
          d: "M 14,-140 L 44,-122 L 56,-100",
          stroke: "#c99366",
          strokeWidth: 7,
          strokeLinecap: "round",
          fill: "none",
        }),
        u.jsx("circle", { cx: 12, cy: -186, r: 25, fill: "#c99366", stroke: te, strokeWidth: 5 }),
        u.jsx("path", {
          d: "M -12,-194 Q 8,-224 36,-196 Q 20,-204 -12,-194 Z",
          fill: "#2b1d33",
          stroke: te,
          strokeWidth: 4,
        }),
        u.jsx("circle", { cx: 22, cy: -186, r: 3.4, fill: te }),
      ],
    }),
  mR = ({ spin: t }) =>
    u.jsxs("g", {
      children: [
        u.jsx("path", {
          d: "M -150,-40 L -150,-100 L -90,-112 L -50,-170 H 70 L 120,-112 L 160,-100 L 160,-40 Z",
          fill: "#d9503f",
          stroke: te,
          strokeWidth: 6,
          strokeLinejoin: "round",
        }),
        u.jsx("path", {
          d: "M -40,-160 H 60 L 100,-112 H -80 Z",
          fill: "#bfe3f2",
          stroke: te,
          strokeWidth: 5,
          strokeLinejoin: "round",
        }),
        u.jsx("path", { d: "M 10,-160 V -112", stroke: te, strokeWidth: 5 }),
        u.jsx("rect", {
          x: 130,
          y: -92,
          width: 26,
          height: 16,
          rx: 4,
          fill: "#ffe29a",
          stroke: te,
          strokeWidth: 4,
        }),
        u.jsx(si, { x: -90, y: -36, r: 36, spin: t }),
        u.jsx(si, { x: 90, y: -36, r: 36, spin: t }),
      ],
    }),
  hR = ({ f: t }) => {
    const r = Zh(),
      o = Qt(t, [r.ride0, r.hit], [-340, 740], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
      i = Qt(t, [r.hit - 50, r.hit, r.hit + 36], [2500, 960, 520], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Ht.out(Ht.quad),
      }),
      s = t - r.hit,
      c = 940,
      m = Math.max(0, Math.min(1, s / 34)),
      p = o + m * 560,
      h = c - 6 - Math.sin(m * Math.PI) * 320 + (m > 0 ? 4 : 0),
      v = Math.max(0, Math.min(1, s / 30)),
      b = o + v * 150,
      x = v * 95,
      S = t < r.hit + 34,
      C = t > r.hit - 56,
      E = Ul(t),
      k = t > r.vanIn - 2 && t < r.vanOut + 2;
    return u.jsxs("g", {
      children: [
        u.jsx(qy, { f: t, variant: "dusk", s0: 0, noTraffic: !0 }),
        u.jsxs("g", {
          transform: `translate(${b},${c}) rotate(${x} 0 -30)`,
          children: [
            u.jsx("ellipse", { cy: 4, rx: 110, ry: 10, fill: Oe.shadow }),
            u.jsx(dR, { spin: t * 22 * (s > 0 ? 0.3 : 1) }),
            t < r.hit && u.jsx(h6, {}),
          ],
        }),
        S &&
          s > 0 &&
          u.jsx("g", {
            transform: `translate(${p},${h}) rotate(${-m * 700 + 20} 20 -100)`,
            children: u.jsx(h6, {}),
          }),
        C &&
          u.jsxs("g", {
            transform: `translate(${i},${c + 20}) scale(-1,1)`,
            children: [
              u.jsx("ellipse", { cy: 4, rx: 190, ry: 12, fill: Oe.shadow }),
              u.jsx(mR, { spin: -t * 30 * (s > 10 ? 0.2 : 1) }),
            ],
          }),
        s > 0 &&
          s < 22 &&
          u.jsxs("g", {
            transform: `translate(${o + 240},${c - 140})`,
            children: [
              u.jsx("path", {
                d: `M 0,-${30 + s * 4} L ${12 + s},-${10 + s * 2} L ${30 + s * 4},-20 L ${16 + s * 2},${4 + s} L ${30 + s * 3},${34 + s * 2} L 4,${20 + s} L -${20 + s * 2},${36 + s} L -${8 + s},6 L -${34 + s * 3},-10 L -${10 + s},-14 Z`,
                fill: "#ffe08a",
                stroke: te,
                strokeWidth: 5,
                opacity: 1 - s / 22,
              }),
              [0, 1, 2, 3, 4].map((j) =>
                u.jsx(Hy, { f: t, x: -80 + j * 40, y: -60 + (j % 2) * 90, seed: j }, j),
              ),
            ],
          }),
        k &&
          u.jsxs("g", {
            transform: `translate(${E},${c + 24})`,
            children: [
              u.jsx("ellipse", { cy: 4, rx: 230, ry: 12, fill: Oe.shadow }),
              u.jsx("rect", {
                x: -190,
                y: -110,
                width: 300,
                height: 34,
                rx: 5,
                fill: "#7a5a3a",
                stroke: te,
                strokeWidth: 5,
              }),
              u.jsx("path", {
                d: "M 110,-110 H 190 L 220,-56 V -34 H 110 Z",
                fill: "#4b79a8",
                stroke: te,
                strokeWidth: 5,
                strokeLinejoin: "round",
              }),
              u.jsx(si, { x: -120, y: -30, r: 30, spin: E * 0.7 }),
              u.jsx(si, { x: 150, y: -30, r: 30, spin: E * 0.7 }),
              u.jsx("circle", { cx: -170, cy: -130, r: 0 }),
            ],
          }),
      ],
    });
  },
  K = (t, r, o, i = {}) => ({ f: t, x: r, y: o, ...i }),
  ee = (t, r, o, i) => ({ f: t, cx: r, cy: o, z: i }),
  xe = (t, r, o, i) => ({ f0: t, f1: r, L: o, R: i }),
  ke = (t, r, o = {}) => ({ id: t, keys: r, ...o }),
  Tn = (t, r, o, i, s) => ({ f0: t, f1: r, kind: o, text: i, sub: s }),
  Ae = (t, r, o = 1, i) => ({ f: t, sfx: r, vol: o, dur: i }),
  rn = -420,
  Vn = 2340,
  Bl = 746,
  jc = 622,
  ro = (t, r, o = 0.85) => ({ x: t, y: r, rot: -90, scale: o }),
  wa = [],
  ct = (t) => wa.push(t);
ct({
  id: "open",
  name: "হাসপাতালের বারান্দা (কোল্ড ওপেন)",
  bg: "hospital",
  variant: "corridor",
  u0: 0,
  amb: "hospital",
  grade: "cold",
  cam: [
    ee(0, 920, 560, 0.96),
    ee(y(1, -0.5), 760, 600, 1.2),
    ee(y(2, 0), 1150, 600, 1.24),
    ee(y(3, 0), 920, 560, 0.98),
    ee(y(4, 0), 500, 630, 1.24),
    ee(y(6, 0), 1040, 600, 1.2),
    ee(y(8, 0), 1140, 620, 1.4),
    ee(y(9, 0), 1040, 600, 1.18),
  ],
  actors: [
    ke("jalal", [K(0, 1725, 790, { rot: -90, scale: 0.82 })], { emo: [[0, "asleep"]] }),
    ke(
      "ma",
      [
        K(0, 760, Bl, { sit: !0, scale: 0.88 }),
        K(y(1, -0.9), 760, Bl, { sit: !0, scale: 0.88 }),
        K(y(1, 0.3), 795, 905, { walk: !0, scale: 0.92 }),
        K(y(5), 795, 905, { scale: 0.92 }),
      ],
      {
        talk: "rehana",
        emo: [
          [0, "tired"],
          [y(1, -0.5), "grumpy"],
          [y(3), "surprised"],
          [y(5), "neutral"],
          [y(8), "worried"],
        ],
        pose: [xe(y(1, 0.6), oe(1), void 0, "point")],
      },
    ),
    ke("rehana", [K(0, 1065, 905, { scale: 0.9 })], {
      talk: "jalal",
      emo: [
        [0, "worried"],
        [y(2), "sad"],
        [y(8), "sad"],
      ],
      gaze: [
        { f0: y(2), f1: oe(2), at: "jalal" },
        { f0: y(1, 1), f1: y(2), at: "down" },
      ],
      pose: [xe(y(2, 1), oe(2), void 0, "wipe"), xe(y(4), y(5), void 0, "chest")],
    }),
    ke(
      "sohel",
      [
        K(0, rn, 905, { scale: 0.9 }),
        K(y(3, -0.6), rn, 905, { scale: 0.9 }),
        K(y(3, 2.4), 255, 905, { walk: !0, scale: 0.9 }),
        K(oe(9), 255, 905, { scale: 0.9 }),
      ],
      {
        talk: "ma",
        items: [
          { f0: y(3, -0.6), f1: y(4, 0.5), hand: "L", item: "bag" },
          { f0: y(4, 0.5), f1: oe(6), hand: "R", item: "passbook" },
        ],
        emo: [
          [0, "neutral"],
          [y(4), "surprised"],
          [y(7), "worried"],
        ],
        pose: [xe(y(4, 0.8), oe(5), void 0, "read")],
      },
    ),
    ke("narrator", [K(0, 525, 915, { scale: 0.88 })], { talk: "ma", emo: [[0, "worried"]] }),
  ],
  inserts: [
    Tn(y(4, 0.2), oe(4, 0.6), "passbook", void 0, "amount"),
    Tn(y(5, 0), oe(5, 0.8), "passbook", void 0, "name"),
    Tn(y(9, 0.9), y(10, -0.15), "title", "অপচয়কারী বউ", "একটি সংসারের হিসাব"),
  ],
  cues: [Ae(y(3, -0.4), "door", 0.9), Ae(y(4, 0.3), "paper", 0.8), Ae(y(1, 0.2), "cloth", 0.5)],
});
ct({
  id: "wedding",
  name: "বিয়ে (স্মৃতি)",
  bg: "yard",
  variant: "eid",
  u0: 10,
  amb: "day",
  grade: "memory",
  cam: [ee(y(10), 960, 560, 1.05), ee(oe(10), 960, 540, 1.26)],
  actors: [
    ke(
      "jalal",
      [
        K(y(10), rn, 900, { scale: 0.92 }),
        K(y(10, 1.6), 815, 905, { walk: !0, scale: 0.95 }),
        K(oe(10), 815, 905, { scale: 0.95 }),
      ],
      { talk: "rehana", emo: [[0, "happy"]], items: [] },
    ),
    ke(
      "rehana",
      [
        K(y(10), Vn, 905, { scale: 0.9 }),
        K(y(10, 1.6), 1105, 910, { walk: !0, scale: 0.93 }),
        K(oe(10), 1105, 910, { scale: 0.93 }),
      ],
      {
        talk: "jalal",
        emo: [[0, "happy"]],
        pose: [xe(y(10, 2.6), oe(10), "chest", "chest")],
        gaze: [{ f0: y(10, 2.6), f1: y(10, 3.6), at: "down" }],
      },
    ),
  ],
  cues: [Ae(y(10, 0), "hen", 0.5), Ae(y(10, 3), "hen", 0.35)],
});
const yn = (t) => ({ x: 1040 + 86 * t, y: 780 - 650 * t });
ct({
  id: "work",
  name: "ইলেকট্রিক মিস্ত্রির কাজ",
  bg: "village",
  variant: "day",
  u0: 11,
  amb: "day",
  grade: "warm",
  cam: [
    ee(y(11), 900, 560, 1),
    ee(y(11, 4.5), 1060, 520, 1.3),
    ee(y(11, 8.5), 1090, 380, 1.55),
    ee(y(12), 1050, 640, 1.1),
    ee(y(12, 3.2), 1e3, 700, 1.3),
  ],
  actors: [
    ke(
      "jalal",
      [
        K(y(11), rn, 880, { scale: 0.8 }),
        K(y(11, 3.4), 880, 880, { walk: !0, scale: 0.8 }),
        K(y(11, 4.4), yn(0.06).x, yn(0.06).y + 10, { walk: !0, scale: 0.75 }),
        K(y(11, 6.2), yn(0.3).x, yn(0.3).y, { climb: !0, scale: 0.6 }),
        K(y(11, 8.6), yn(0.5).x, yn(0.5).y, { climb: !0, scale: 0.55 }),
        K(y(12, 0.6), yn(0.5).x, yn(0.5).y, { scale: 0.55 }),
        K(y(12, 2), yn(0.06).x, yn(0.06).y + 10, { climb: !0, scale: 0.75 }),
        K(y(12, 2.9), 900, 890, { walk: !0, scale: 0.85 }),
        K(oe(12), 900, 890, { scale: 0.85 }),
      ],
      {
        talk: "rehana",
        emo: [
          [0, "neutral"],
          [y(12, 0.2), "tired"],
          [y(12, 3), "worried"],
        ],
        items: [{ f0: y(11), f1: y(11, 4), hand: "R", item: "tools" }],
        pose: [
          xe(y(11, 4.6), y(11, 8.4), "up", "up"),
          xe(y(11, 8.6), y(12, 0.6), "reach", "reach"),
          xe(y(12, 2.4), oe(12) + 8, void 0, "wipe"),
        ],
        gaze: [{ f0: y(11, 4.4), f1: y(12, 1.8), at: "up" }],
      },
    ),
  ],
  cues: [Ae(y(11, 5), "metal", 0.6), Ae(y(11, 7.5), "metal", 0.5), Ae(y(11, 9.5), "zap", 0.5)],
});
const pR = [
  ["ma", 300, 0.92],
  ["jalal", 565, 0.92],
  ["rehana", 835, 0.92],
  ["narrator", 1105, 0.92],
  ["woman1", 1375, 0.92],
  ["girl", 1630, 0.98],
];
ct({
  id: "family",
  name: "একান্নবর্তী পরিবার",
  bg: "yard",
  variant: "day",
  u0: 13,
  amb: "day",
  grade: "warm",
  cam: [
    ee(y(13), 960, 560, 0.98),
    ee(y(13, 5.6), 460, 560, 1.24),
    ee(y(13, 6.8), 680, 560, 1.24),
    ee(y(13, 7.7), 900, 560, 1.24),
    ee(y(13, 8.6), 1150, 560, 1.24),
    ee(y(13, 9.4), 1375, 560, 1.24),
    ee(y(13, 10.2), 1460, 600, 1.22),
  ],
  actors: pR.map(([t, r, o], i) =>
    ke(
      t,
      [
        K(y(13), t === "girl" ? 1960 : r + (i % 2 ? 40 : -40), 900 + (i % 3) * 16, { scale: o }),
        K(y(13, 1.2 + i * 0.28), r, 900 + (i % 3) * 16, { walk: !0, scale: o }),
      ],
      {
        talk: i % 2 ? "ma" : "rehana",
        emo: [
          [0, "neutral"],
          [y(13, 5.6 + i * 0.85), "happy"],
          [y(13, 6.8 + i * 0.85), "neutral"],
        ],
        pose: [xe(y(13, 5.6 + i * 0.85), y(13, 7 + i * 0.85), void 0, "wave")],
      },
    ),
  ),
  cues: [Ae(y(13, 0), "hen", 0.4), Ae(y(13, 6), "hen", 0.3), Ae(y(13, 9), "hen", 0.3)],
});
ct({
  id: "ledger-kitchen",
  name: "রান্নাঘর ও খাতা",
  bg: "kitchen",
  u0: 14,
  amb: "kitchen",
  grade: "warm",
  cam: [ee(y(14), 1e3, 560, 1.05), ee(y(14, 3.5), 1060, 560, 1.28), ee(oe(14), 1060, 540, 1.2)],
  actors: [
    ke("rehana", [K(y(14), Vn, 890), K(y(14, 1.6), 1130, 890, { walk: !0 }), K(oe(14), 1130, 890)], {
      talk: "jalal",
      emo: [
        [0, "neutral"],
        [y(14, 3.5), "happy"],
      ],
      items: [
        { f0: y(14), f1: y(14, 3.2), hand: "L", item: "bag" },
        { f0: y(14, 3.4), f1: oe(14), hand: "R", item: "ledger" },
      ],
      gaze: [{ f0: y(14, 3.6), f1: oe(14), at: "down" }],
    }),
  ],
  cues: [Ae(y(14, 0.5), "pot", 0.5), Ae(y(14, 4), "paper", 0.5)],
});
ct({
  id: "wages",
  name: "রোজগারের টাকা ও মায়ের কথা",
  bg: "room",
  variant: "day",
  u0: 15,
  amb: "room",
  grade: "warm",
  cam: [
    ee(y(15), 960, 560, 1),
    ee(y(15, 3), 900, 580, 1.28),
    ee(y(16), 1e3, 580, 1.28),
    ee(y(17), 1200, 580, 1.12),
    ee(y(18), 1220, 560, 1.22),
    ee(y(19), 1240, 530, 1.32),
  ],
  actors: [
    ke(
      "jalal",
      [
        K(y(15), rn, 890, { scale: 0.92 }),
        K(y(15, 2.4), 760, 890, { walk: !0, scale: 0.92 }),
        K(oe(19), 760, 890, { scale: 0.92 }),
      ],
      {
        talk: "rehana",
        emo: [
          [0, "tired"],
          [y(15, 3.6), "happy"],
          [y(17), "worried"],
        ],
        items: [
          { f0: y(15), f1: y(15, 3.4), hand: "L", item: "tools" },
          { f0: y(15, 3.4), f1: y(15, 6), hand: "R", item: "notes" },
        ],
        pose: [xe(y(15, 3.4), y(15, 6.2), void 0, "give")],
      },
    ),
    ke("rehana", [K(y(15), 1030, 900, { scale: 0.95 })], {
      talk: "jalal",
      emo: [
        [0, "neutral"],
        [y(15, 4), "happy"],
        [y(17), "neutral"],
      ],
      items: [
        { f0: y(15, 5.4), f1: y(16, 0.5), hand: "L", item: "notes" },
        { f0: y(16, 0.6), f1: oe(17), hand: "R", item: "ledger" },
      ],
      pose: [
        xe(y(15, 3.6), y(15, 5.8), "reach", void 0),
        xe(y(16, 0.6), y(16, 3), void 0, "read"),
        xe(y(17, 0.5), oe(17), void 0, "give"),
      ],
      gaze: [{ f0: y(16, 0.8), f1: y(17), at: "down" }],
    }),
    ke(
      "ma",
      [
        K(y(15), 1590, jc, { sit: !0, scale: 0.86 }),
        K(y(18, 0.2), 1590, jc, { sit: !0, scale: 0.86 }),
        K(y(18, 1.4), 1330, 900, { walk: !0, scale: 0.92 }),
        K(oe(19), 1330, 900, { scale: 0.92 }),
      ],
      {
        talk: "rehana",
        emo: [
          [0, "neutral"],
          [y(17), "grumpy"],
        ],
        gaze: [
          { f0: y(15), f1: y(18), at: "awayR" },
          { f0: y(17), f1: y(18), at: "up" },
        ],
        pose: [xe(y(19, 0.2), oe(19), void 0, "hip")],
      },
    ),
  ],
  inserts: [Tn(y(16, 0.4), oe(16, 0.5), "ledger")],
  cues: [Ae(y(15, 0.2), "door", 0.7), Ae(y(15, 3.6), "notes", 0.7), Ae(y(16, 1), "paper", 0.6)],
});
ct({
  id: "kitchen",
  name: "রান্নাঘরের জেরা",
  bg: "kitchen",
  u0: 20,
  amb: "kitchen",
  grade: "warm",
  cam: [
    ee(y(20), 1e3, 560, 1),
    ee(y(21), 1150, 570, 1.25),
    ee(y(22), 920, 570, 1.3),
    ee(y(24), 1250, 560, 1.3),
    ee(y(26), 900, 570, 1.3),
    ee(y(28), 1250, 560, 1.28),
    ee(y(29), 1e3, 580, 1.15),
    ee(y(30), 1400, 570, 1.1),
    ee(y(31), 1380, 520, 1.5),
    ee(y(32), 1150, 560, 1.15),
    ee(y(34), 1e3, 580, 1.35),
    ee(y(35), 1300, 560, 1.3),
    ee(y(37), 1e3, 580, 1.15),
  ],
  actors: [
    ke(
      "rehana",
      [
        K(y(20), rn, 900, { scale: 0.95 }),
        K(y(20, 2.8), 900, 900, { walk: !0, scale: 0.95 }),
        K(y(37, 0.6), 900, 900, { scale: 0.95 }),
        K(oe(37), 560, 900, { walk: !0, scale: 0.95 }),
      ],
      {
        talk: "ma",
        emo: [
          [0, "neutral"],
          [y(26), "worried"],
          [y(29), "sad"],
          [y(32), "neutral"],
          [y(34), "worried"],
          [y(37), "sad"],
        ],
        items: [
          { f0: y(20), f1: y(21, 1), hand: "L", item: "bag" },
          { f0: y(32, 0.6), f1: y(37, 0.8), hand: "R", item: "ledger" },
        ],
        pose: [
          xe(y(26, 0.3), oe(26), void 0, "chest"),
          xe(y(32, 0.8), y(34), void 0, "give"),
          xe(y(34), oe(36), void 0, "read"),
        ],
        gaze: [{ f0: y(29), f1: y(30), at: "down" }],
      },
    ),
    ke(
      "ma",
      [
        K(y(20), Vn, 905, { scale: 0.92 }),
        K(y(20, 3.4), 1320, 905, { walk: !0, scale: 0.92 }),
        K(y(30, 0.2), 1320, 905, { scale: 0.92 }),
        K(y(30, 1.4), 1420, 880, { walk: !0, scale: 0.9 }),
        K(oe(37), 1420, 880, { scale: 0.9 }),
      ],
      {
        talk: "rehana",
        emo: [
          [0, "neutral"],
          [y(21), "grumpy"],
          [y(24), "surprised"],
          [y(25), "grumpy"],
        ],
        pose: [
          xe(y(21), oe(21), void 0, "point"),
          xe(y(24), oe(24), "up", "up"),
          xe(y(27, 0.3), oe(28), void 0, "hip"),
          xe(y(31), oe(31), void 0, "point"),
          xe(y(36), oe(36), void 0, "hip"),
        ],
        gaze: [{ f0: y(35), f1: y(36, -0.2), at: "awayR" }],
      },
    ),
  ],
  inserts: [Tn(y(32, 0.6), oe(34, 0.2), "ledger")],
  cues: [
    Ae(y(20, 0.2), "door", 0.5),
    Ae(y(21, 0), "pot", 0.4),
    Ae(y(30, 0.3), "thud", 0.4),
    Ae(y(37, 0.2), "paper", 0.6),
  ],
});
ct({
  id: "remit-a",
  name: "ভাবির টাকা গোনা",
  bg: "room",
  variant: "evening",
  u0: 38,
  amb: "room",
  grade: "warm",
  cam: [ee(y(38), 1e3, 580, 1), ee(oe(38), 920, 600, 1.3)],
  actors: [
    ke("rehana", [K(y(38), 880, 900, { scale: 0.95 })], {
      talk: "ma",
      emo: [[0, "worried"]],
      items: [{ f0: y(38, 0.4), f1: oe(38) + 20, hand: "R", item: "notes" }],
      gaze: [{ f0: y(38, 0.4), f1: oe(38, -1), at: "down" }],
    }),
    ke(
      "ma",
      [
        K(y(38), Vn, 905, { scale: 0.92 }),
        K(y(38, 1.2), 1500, 905, { walk: !0, scale: 0.92 }),
        K(oe(38), 1500, 905, { scale: 0.92 }),
      ],
      { talk: "rehana", emo: [[0, "grumpy"]] },
    ),
  ],
  cues: [Ae(y(38, 0.4), "notes", 0.6)],
});
ct({
  id: "remit-b",
  name: "গ্রামে ভাবির মা",
  bg: "yard",
  variant: "poor",
  u0: 39,
  amb: "day",
  grade: "memory",
  cam: [ee(y(39), 760, 640, 1.1), ee(y(40), 640, 640, 1.4), ee(oe(40), 700, 640, 1.5)],
  actors: [
    ke("nani", [K(y(39), 520, 742, { sit: !0, scale: 0.94 })], {
      talk: "rehana",
      emo: [
        [0, "tired"],
        [y(40, 4), "sad"],
      ],
      pose: [xe(y(39, 2), oe(39), void 0, "chest"), xe(y(40, 5), oe(40), void 0, "chest")],
      items: [{ f0: y(40, 7), f1: oe(40), hand: "L", item: "phone" }],
      gaze: [{ f0: y(39, 2), f1: oe(39), at: "down" }],
    }),
  ],
  cues: [Ae(y(39, 1.5), "cough", 0.5), Ae(y(40, 3), "cough", 0.45), Ae(y(39, 0), "hen", 0.4)],
});
ct({
  id: "remit-c",
  name: "সাতশো টাকা ও মায়ের ক্ষোভ",
  bg: "room",
  variant: "evening",
  u0: 41,
  amb: "room",
  grade: "warm",
  cam: [
    ee(y(41), 960, 580, 1),
    ee(y(41, 0.5), 900, 600, 1.2),
    ee(y(42), 1200, 580, 1.15),
    ee(y(44), 1450, 560, 1.3),
    ee(y(46), 950, 580, 1.3),
    ee(y(48), 1400, 560, 1.3),
    ee(y(51), 950, 580, 1.4),
    ee(y(53), 1400, 560, 1.4),
    ee(y(54), 1e3, 600, 1.15),
  ],
  actors: [
    ke("rehana", [K(y(41), 860, 900, { scale: 0.95 })], {
      talk: "ma",
      emo: [
        [0, "neutral"],
        [y(46), "worried"],
        [y(49), "sad"],
        [y(50), "worried"],
        [y(54), "sad"],
      ],
      items: [{ f0: y(41), f1: y(41, 3.6), hand: "R", item: "notes" }],
      pose: [
        xe(y(46), oe(46), void 0, "chest"),
        xe(y(51, 0.5), oe(51), "chest", "chest"),
        xe(y(54), oe(54), void 0, "wipe"),
      ],
    }),
    ke(
      "ma",
      [
        K(y(41), Vn, 905, { scale: 0.92 }),
        K(y(42, 1), Vn, 905, { scale: 0.92 }),
        K(y(43, 0.4), 1450, 905, { walk: !0, scale: 0.92 }),
        K(oe(54), 1450, 905, { scale: 0.92 }),
      ],
      {
        talk: "rehana",
        emo: [
          [0, "grumpy"],
          [y(53), "grumpy"],
        ],
        pose: [
          xe(y(44), oe(44), void 0, "point"),
          xe(y(48), oe(48), "up", "up"),
          xe(y(53), oe(53), void 0, "hip"),
        ],
      },
    ),
  ],
  inserts: [Tn(y(41, 0.3), y(41, 3.2), "notes", "৭০০ টাকা")],
  cues: [Ae(y(41, 0.5), "notes", 0.5), Ae(y(43, 0.1), "door", 0.7)],
});
ct({
  id: "night-talk",
  name: "রাতের কথোপকথন",
  bg: "room",
  variant: "net",
  u0: 55,
  amb: "night",
  grade: "night",
  cam: [
    ee(y(55), 1100, 580, 1),
    ee(y(57), 1e3, 580, 1.3),
    ee(y(59), 1250, 580, 1.3),
    ee(y(61), 980, 580, 1.4),
    ee(y(62), 1250, 600, 1.35),
    ee(y(64), 980, 580, 1.4),
    ee(y(66), 1250, 600, 1.45),
    ee(y(67), 1076, 480, 1.7),
    ee(oe(68), 1076, 470, 1.9),
  ],
  actors: [
    ke(
      "jalal",
      [K(y(55), 1480, jc, { sit: !0, scale: 0.88 }), K(oe(68), 1480, jc, { sit: !0, scale: 0.88 })],
      {
        talk: "rehana",
        emo: [
          [0, "tired"],
          [y(62), "sad"],
          [y(66), "tired"],
        ],
        gaze: [
          { f0: y(62), f1: y(64), at: "down" },
          { f0: y(67), f1: oe(68), at: "down" },
        ],
        pose: [xe(y(66), oe(66), void 0, "chest")],
      },
    ),
    ke("rehana", [K(y(55), 820, 910, { scale: 0.95 })], {
      talk: "jalal",
      emo: [
        [0, "worried"],
        [y(61), "sad"],
        [y(64), "sad"],
        [y(67), "sad"],
      ],
      pose: [
        xe(y(57, 0.6), oe(57), void 0, "chest"),
        xe(y(61, 0.5), oe(61), void 0, "chest"),
        xe(y(64, 0.5), oe(64), "up", "up"),
        xe(y(67, 1), oe(68), void 0, "wipe"),
      ],
      gaze: [{ f0: y(67, 1), f1: oe(68), at: "awayL" }],
    }),
  ],
  cues: [Ae(y(55, 0.3), "door", 0.6), Ae(y(55, 1), "cloth", 0.4)],
});
ct({
  id: "eid",
  name: "ঈদ ও ছেঁড়া স্যান্ডেল",
  bg: "yard",
  variant: "eid",
  u0: 69,
  amb: "day",
  grade: "warm",
  cam: [
    ee(y(69), 980, 560, 0.98),
    ee(y(70), 1080, 580, 1.18),
    ee(y(70, 5), 1040, 600, 1.15),
    ee(y(71), 1110, 700, 1.4),
    ee(y(72), 980, 600, 1.2),
    ee(y(73), 980, 580, 1.32),
    ee(y(74), 1080, 600, 1.32),
    ee(y(76), 1280, 630, 1.3),
    ee(oe(76), 1240, 620, 1.18),
  ],
  actors: [
    ke("ma", [K(y(69), 270, 900, { scale: 0.92 })], {
      talk: "narrator",
      emo: [
        [0, "neutral"],
        [y(70), "happy"],
      ],
    }),
    ke("jalal", [K(y(69), 535, 905, { scale: 0.92 })], {
      talk: "rehana",
      emo: [
        [0, "neutral"],
        [y(70), "happy"],
      ],
    }),
    ke(
      "narrator",
      [
        K(y(69), 805, 905, { scale: 0.92 }),
        K(y(72), 805, 905, { scale: 0.92 }),
        K(y(72, 0.8), 845, 905, { walk: !0, scale: 0.92 }),
      ],
      {
        talk: "rehana",
        emo: [
          [0, "happy"],
          [y(71), "worried"],
          [y(72), "worried"],
        ],
        pose: [xe(y(73, 0.3), oe(73), void 0, "point")],
      },
    ),
    ke(
      "rehana",
      [
        K(y(69), 1110, 910, { scale: 0.93 }),
        K(y(75, 2), 1110, 910, { scale: 0.93 }),
        K(y(76, 0.5), 1160, 920, { walk: !0, scale: 0.94 }),
      ],
      {
        talk: "narrator",
        emo: [
          [0, "neutral"],
          [y(70, 4), "worried"],
          [y(71), "tired"],
          [y(74), "happy"],
          [y(76), "happy"],
        ],
        gaze: [
          { f0: y(70, 3.5), f1: y(71, 2), at: "awayR" },
          { f0: y(71, 2), f1: oe(71), at: "down" },
        ],
        pose: [xe(y(74, 0.3), oe(75), void 0, "wave"), xe(y(76, 1), oe(76), void 0, "give")],
        items: [{ f0: y(76, 0.8), f1: oe(76), hand: "R", item: "notes" }],
      },
    ),
    ke(
      "girl",
      [
        K(y(69), 1460, 935, { scale: 0.98 }),
        K(y(76, 0.2), 1460, 935, { scale: 0.98 }),
        K(y(76, 1.2), 1405, 935, { walk: !0, scale: 0.98 }),
      ],
      {
        talk: "rehana",
        emo: [[0, "happy"]],
        pose: [xe(y(70, 3), y(70, 6), "wave", "wave"), xe(y(76, 1.6), oe(76), "reach", void 0)],
      },
    ),
    ke("woman1", [K(y(69), 1715, 910, { scale: 0.92 })], {
      talk: "narrator",
      emo: [[0, "happy"]],
      pose: [xe(y(70, 2), y(70, 5), "chest", void 0)],
    }),
  ],
  inserts: [Tn(y(71, 0.4), oe(71, 1), "sandal")],
  cues: [Ae(y(69, 0), "hen", 0.4), Ae(y(76, 1.2), "notes", 0.6)],
});
ct({
  id: "bazaar",
  name: "বাজারে ভাবি",
  bg: "road",
  variant: "day",
  u0: 77,
  amb: "road",
  grade: "warm",
  cam: [ee(y(77), 760, 600, 1), ee(oe(77), 1100, 620, 1.12)],
  actors: [
    ke("rehana", [K(y(77), rn, 900, { scale: 0.95 }), K(oe(77, 0.2), 1180, 910, { walk: !0, scale: 0.95 })], {
      talk: "ma",
      items: [{ f0: y(77), f1: oe(77, 1), hand: "R", item: "bag" }],
      emo: [[0, "neutral"]],
    }),
  ],
});
ct({
  id: "vigil",
  name: "মায়ের অসুখে রাত জাগা",
  bg: "room",
  variant: "sick",
  u0: 78,
  amb: "night",
  grade: "night",
  cam: [ee(y(78), 1240, 560, 1.15), ee(oe(78), 1340, 540, 1.34)],
  actors: [
    ke("ma", [K(y(78), 1765, 504, { ...ro(1765, 504, 0.74) })], {
      emo: [[0, "tired"]],
      pose: [xe(y(78), oe(78), "rest", "chest")],
    }),
    ke("rehana", [K(y(78), 1190, 868, { sit: !0, scale: 0.9 })], {
      talk: "ma",
      emo: [
        [0, "tired"],
        [y(78, 1.5), "worried"],
      ],
      items: [{ f0: y(78), f1: oe(78) + 30, hand: "R", item: "towel" }],
      pose: [xe(y(78, 0.3), oe(78), void 0, "reach")],
      gaze: [{ f0: y(78), f1: oe(78), at: "ma" }],
    }),
  ],
  cues: [Ae(y(78, 0.5), "cough", 0.4)],
});
ct({
  id: "label",
  name: "অপচয়কারীর তকমা",
  bg: "room",
  variant: "day",
  u0: 79,
  amb: "room",
  grade: "warm",
  cam: [
    ee(y(79), 1050, 580, 1.05),
    ee(y(80), 640, 590, 1.16),
    ee(y(81), 640, 580, 1.24),
    ee(y(83), 640, 570, 1.28),
    ee(oe(84), 340, 560, 1.55),
  ],
  actors: [
    ke("ma", [K(y(79), 1380, 905, { scale: 0.92 })], {
      talk: "rehana",
      emo: [[0, "grumpy"]],
      pose: [xe(y(79, 0.6), oe(79), void 0, "point"), xe(y(80), oe(84), void 0, "hip")],
    }),
    ke("rehana", [K(y(79), 960, 910, { scale: 0.95 })], {
      talk: "ma",
      emo: [
        [0, "worried"],
        [y(80), "sad"],
      ],
      pose: [xe(y(80, 1), oe(84), void 0, "wipe")],
    }),
    ke("jalal", [K(y(79), rn, 900, { scale: 0.92 }), K(y(80, 0.4), 330, 900, { walk: !0, scale: 0.95 })], {
      talk: "rehana",
      emo: [
        [0, "neutral"],
        [y(81), "sad"],
        [y(83), "sad"],
      ],
      gaze: [
        { f0: y(81), f1: y(82, 1.5), at: "rehana" },
        { f0: y(82, 1.5), f1: y(83), at: "down" },
        { f0: y(83), f1: oe(84), at: "down" },
      ],
    }),
  ],
});
ct({
  id: "bank",
  name: "ব্যাংকে সঞ্চয়ী হিসাব",
  bg: "bank",
  u0: 85,
  amb: "bank",
  grade: "warm",
  cam: [
    ee(y(85), 900, 570, 1),
    ee(y(86), 1100, 560, 1.25),
    ee(y(88), 780, 600, 1.35),
    ee(y(90), 960, 600, 1.35),
    ee(y(93), 850, 600, 1.35),
    ee(oe(93), 900, 570, 1.1),
  ],
  actors: [
    ke("clerk", [K(y(85), 1330, 840, { scale: 0.9 })], {
      talk: "jalal",
      emo: [
        [0, "neutral"],
        [y(86), "happy"],
      ],
      pose: [xe(y(86, 0.5), y(86, 3), void 0, "give")],
      items: [{ f0: y(86, 0.8), f1: y(87), hand: "R", item: "passbook" }],
    }),
    ke(
      "jalal",
      [
        K(y(85), rn, 910, { scale: 0.95 }),
        K(y(85, 2), 1030, 920, { walk: !0, scale: 0.97 }),
        K(oe(93), 1030, 920, { scale: 0.97 }),
      ],
      {
        talk: "clerk",
        emo: [
          [0, "neutral"],
          [y(90), "happy"],
        ],
        gaze: [
          { f0: y(85, 2), f1: y(88), at: "clerk" },
          { f0: y(91), f1: oe(93), at: "rehana" },
        ],
        pose: [xe(y(90), oe(90), void 0, "chest")],
      },
    ),
    ke(
      "rehana",
      [
        K(y(85), rn, 920, { scale: 0.95 }),
        K(y(85, 2.6), 720, 925, { walk: !0, scale: 0.97 }),
        K(oe(93), 720, 925, { scale: 0.97 }),
      ],
      {
        talk: "jalal",
        emo: [
          [0, "neutral"],
          [y(88), "worried"],
          [y(91), "neutral"],
        ],
        pose: [xe(y(88, 0.4), oe(88), void 0, "chest"), xe(y(93, 0.2), oe(93), void 0, "give")],
        gaze: [{ f0: y(85, 2.6), f1: y(88), at: "clerk" }],
      },
    ),
  ],
  cues: [Ae(y(85, 2), "door", 0.5), Ae(y(86, 1.4), "stamp", 0.8), Ae(y(86, 3), "stamp", 0.7)],
});
ct({
  id: "passbook-keeper",
  name: "পাসবই ভাইয়ের কাছে",
  bg: "room",
  variant: "day",
  u0: 94,
  amb: "room",
  grade: "warm",
  cam: [
    ee(y(94), 960, 580, 1.1),
    ee(y(96), 1080, 580, 1.28),
    ee(y(98), 820, 580, 1.28),
    ee(y(99), 980, 580, 1.2),
    ee(y(101), 900, 580, 1.1),
  ],
  actors: [
    ke(
      "jalal",
      [
        K(y(94), 780, 900, { scale: 0.95 }),
        K(y(100, 1.8), 780, 900, { scale: 0.95 }),
        K(oe(101), rn, 900, { walk: !0, scale: 0.95 }),
      ],
      {
        talk: "rehana",
        emo: [
          [0, "neutral"],
          [y(97), "happy"],
          [y(99), "neutral"],
        ],
        items: [
          { f0: y(94), f1: y(94, 1.9), hand: "R", item: "passbook" },
          { f0: y(100, 1.8), f1: oe(101) + 60, hand: "L", item: "tools" },
        ],
        pose: [xe(y(94, 2), y(94, 2.7), void 0, "chest")],
      },
    ),
    ke("rehana", [K(y(94), 1140, 910, { scale: 0.95 })], {
      talk: "jalal",
      emo: [
        [0, "neutral"],
        [y(96), "happy"],
        [y(99), "tired"],
      ],
      pose: [xe(y(96), oe(96), void 0, "chest"), xe(y(99, 1), oe(100), void 0, "hold")],
      items: [{ f0: y(99, 1), f1: oe(100), hand: "R", item: "ledger" }],
    }),
  ],
  cues: [Ae(y(94, 1), "paper", 0.6)],
});
ct({
  id: "night-work",
  name: "রাতের কাজ, জমানো টাকা",
  bg: "village",
  variant: "night",
  u0: 102,
  amb: "night",
  grade: "night",
  cam: [
    ee(y(102), 1e3, 560, 1),
    ee(y(102, 5), 1070, 500, 1.35),
    ee(y(103), 960, 620, 1.2),
    ee(y(104), 1100, 640, 1.1),
    ee(oe(104), 1300, 640, 1.1),
  ],
  actors: [
    ke(
      "jalal",
      [
        K(y(102), rn, 880, { scale: 0.8 }),
        K(y(102, 2.4), 920, 885, { walk: !0, scale: 0.85 }),
        K(y(102, 3.6), yn(0.06).x, yn(0.06).y + 10, { walk: !0, scale: 0.75 }),
        K(y(102, 6.4), yn(0.42).x, yn(0.42).y, { climb: !0, scale: 0.56 }),
        K(y(102, 9.8), yn(0.42).x, yn(0.42).y, { scale: 0.56 }),
        K(y(102, 11.4), 920, 890, { climb: !0, scale: 0.85 }),
        K(y(104, 0.4), 920, 890, { scale: 0.85 }),
        K(oe(104), 1520, 890, { walk: !0, scale: 0.85 }),
      ],
      {
        talk: "rehana",
        emo: [
          [0, "tired"],
          [y(103), "happy"],
        ],
        items: [
          { f0: y(102), f1: y(102, 3.4), hand: "R", item: "tools" },
          { f0: y(103, 0.2), f1: y(104, 0.4), hand: "R", item: "notes" },
        ],
        pose: [xe(y(102, 3.8), y(102, 9.8), "up", "up")],
        gaze: [
          { f0: y(102, 3.8), f1: y(102, 10), at: "up" },
          { f0: y(103, 0.2), f1: oe(103), at: "down" },
        ],
      },
    ),
  ],
  inserts: [
    Tn(y(103, 0.1), y(103, 1.5), "amount", "৫০০ টাকা"),
    Tn(y(103, 1.6), y(103, 2.8), "amount", "১,০০০ টাকা"),
    Tn(y(103, 2.9), y(104, 0.2), "amount", "কয়েক হাজার টাকা"),
  ],
  cues: [
    Ae(y(102, 5), "metal", 0.5),
    Ae(y(103, 0.2), "notes", 0.6),
    Ae(y(103, 1.6), "notes", 0.6),
    Ae(y(103, 2.9), "notes", 0.6),
  ],
});
ct({
  id: "plan",
  name: "ভাইয়ের অব্যক্ত ইচ্ছা",
  bg: "room",
  variant: "sick",
  u0: 105,
  amb: "night",
  grade: "night",
  cam: [
    ee(y(105), 1150, 560, 1.05),
    ee(y(106), 1240, 560, 1.28),
    ee(y(107), 1300, 560, 1.42),
    ee(oe(108), 1440, 520, 1.48),
  ],
  actors: [
    ke("jalal", [K(y(105), 1190, 868, { sit: !0, scale: 0.9 })], {
      talk: "rehana",
      emo: [
        [0, "happy"],
        [y(107), "worried"],
        [y(108), "sad"],
      ],
      items: [{ f0: y(105), f1: oe(108) + 40, hand: "R", item: "passbook" }],
      gaze: [
        { f0: y(105), f1: y(106), at: "down" },
        { f0: y(106), f1: oe(108), at: "rehana" },
      ],
      pose: [xe(y(106, 0.5), y(106, 3), void 0, "give")],
    }),
    ke("rehana", [K(y(105), 1775, 504, { ...ro(1775, 504, 0.74) })], { emo: [[0, "asleep"]] }),
  ],
  cues: [Ae(y(105), "cloth", 0.3)],
});
const Je = Zh(),
  Uy = [];
for (let t = Je.vanGo; t <= Je.vanOut; t += 4)
  Uy.push(K(t, Ul(t) + 95, 792, { ...ro(Ul(t) + 95, 792, 0.6), visible: !0 }));
ct({
  id: "accident",
  name: "দুর্ঘটনা",
  bg: "accident",
  u0: 109,
  amb: "road",
  grade: "warm",
  cam: [
    ee(y(109), 800, 650, 1),
    ee(Je.ride0 + 40, 700, 650, 1),
    ee(Je.hit - 30, 950, 650, 1.12),
    ee(Je.hit + 10, 1080, 660, 1.32),
    ee(y(112), 1380, 700, 1.38),
    ee(Je.vanStop, 1360, 700, 1.22),
    ee(Je.vanGo, 1360, 700, 1.15),
    ee(Je.vanOut, 1480, 700, 1.1),
  ],
  actors: [
    ke(
      "jalal",
      [
        K(y(109), 1560, 948, { ...ro(1560, 948, 0.68), visible: !1 }),
        K(Je.hit + 33, 1560, 948, { ...ro(1560, 948, 0.68), visible: !1 }),
        K(Je.hit + 34, 1560, 948, { ...ro(1560, 948, 0.68), visible: !0 }),
        K(Je.vanStop, 1560, 948, { ...ro(1560, 948, 0.68), visible: !0 }),
        K(Je.load, Ul(Je.vanStop) + 95, 792, { ...ro(Ul(Je.vanStop) + 95, 792, 0.6), visible: !0 }),
        ...Uy,
      ],
      { emo: [[0, "asleep"]] },
    ),
    ke(
      "man1",
      [
        K(Je.hit + 28, rn, 1015, { scale: 0.84 }),
        K(Je.hit + 84, 1050, 1025, { walk: !0, scale: 0.86 }),
        K(oe(114), 1050, 1025, { scale: 0.86 }),
      ],
      {
        talk: "man2",
        emo: [
          [0, "surprised"],
          [Je.load, "worried"],
        ],
        pose: [
          xe(Je.hit + 84, Je.vanStop - 10, "up", void 0),
          xe(Je.vanStop - 10, Je.load + 10, "reach", "reach"),
        ],
      },
    ),
    ke(
      "man2",
      [
        K(Je.hit + 28, Vn, 1015, { scale: 0.84 }),
        K(Je.hit + 90, 1760, 1025, { walk: !0, scale: 0.86 }),
        K(oe(114), 1760, 1025, { scale: 0.86 }),
      ],
      {
        talk: "man1",
        emo: [
          [0, "surprised"],
          [Je.load, "worried"],
        ],
        pose: [
          xe(Je.hit + 90, Je.vanStop - 10, "up", "up"),
          xe(Je.vanStop - 10, Je.load + 10, "reach", "reach"),
        ],
      },
    ),
  ],
  cues: [
    Ae(Je.ride0, "bike", 0.9, 150),
    Ae(Je.hit - 52, "horn", 0.9),
    Ae(Je.hit - 16, "skid", 0.8),
    Ae(Je.hit, "crash", 1),
    Ae(Je.hit + 36, "thud", 0.8),
    Ae(Je.vanIn, "bike", 0.5, 100),
    Ae(Je.vanGo, "bike", 0.5, 80),
  ],
});
const gR = () => [
  ke("jalal", [K(y(114), 1725, 790, { rot: -90, scale: 0.82 })], { emo: [[0, "asleep"]] }),
  ke("doctor", [K(y(114), 780, 905, { scale: 0.92 }), K(oe(132), 780, 905, { scale: 0.92 })], {
    talk: "rehana",
    emo: [
      [0, "worried"],
      [y(119), "worried"],
    ],
    items: [{ f0: y(114, 0.4), f1: oe(119), hand: "L", item: "paper" }],
    pose: [xe(y(115, 1), y(115, 5), void 0, "point"), xe(y(119, 0.2), oe(119), void 0, "up")],
  }),
  ke("rehana", [K(y(114), 1060, 905, { scale: 0.9 })], {
    talk: "jalal",
    emo: [
      [0, "worried"],
      [y(119), "sad"],
      [y(123), "sad"],
      [y(127), "sad"],
    ],
    gaze: [{ f0: y(114), f1: y(121), at: "jalal" }],
    pose: [xe(y(123, 0.3), oe(123), void 0, "chest"), xe(y(126, 0.2), oe(127), void 0, "wipe")],
  }),
  ke("narrator", [K(y(114), 235, 915, { scale: 0.88 })], {
    talk: "ma",
    emo: [
      [0, "worried"],
      [y(128), "grumpy"],
    ],
    pose: [xe(y(130, 0.2), oe(130), void 0, "point")],
  }),
];
ct({
  id: "hospital",
  name: "হাসপাতাল – মায়ের অভিযোগ",
  bg: "hospital",
  variant: "corridor",
  u0: 114,
  amb: "hospital",
  grade: "cold",
  cam: [
    ee(y(114), 920, 580, 0.98),
    ee(y(115), 900, 600, 1.24),
    ee(y(117), 520, 610, 1.3),
    ee(y(118), 1120, 600, 1.3),
    ee(y(119), 860, 600, 1.2),
    ee(y(120), 680, 580, 1.32),
    ee(y(123), 1060, 580, 1.42),
    ee(y(124), 660, 580, 1.35),
    ee(y(126), 1060, 600, 1.42),
    ee(y(128), 420, 600, 1.32),
    ee(y(131), 660, 580, 1.34),
    ee(oe(132), 880, 580, 1.08),
  ],
  actors: [
    ...gR(),
    ke(
      "ma",
      [
        K(y(114), 500, Bl, { sit: !0, scale: 0.88 }),
        K(y(120, -0.8), 500, Bl, { sit: !0, scale: 0.88 }),
        K(y(120, 0.6), 510, 905, { walk: !0, scale: 0.92 }),
        K(oe(132), 510, 905, { scale: 0.92 }),
      ],
      {
        talk: "rehana",
        emo: [
          [0, "sad"],
          [y(120), "grumpy"],
          [y(124), "grumpy"],
          [y(129), "sad"],
          [y(131), "grumpy"],
        ],
        pose: [
          xe(y(117, 0.5), y(119), void 0, "wipe"),
          xe(y(120, 1.8), oe(120), void 0, "point"),
          xe(y(125), oe(125), "up", "up"),
          xe(y(132, 0.2), oe(132), void 0, "point"),
        ],
        gaze: [{ f0: y(114), f1: y(120, -0.6), at: "down" }],
      },
    ),
  ],
  cues: [Ae(y(114, 0.5), "door", 0.5), Ae(y(115, 0), "monitor", 0.4)],
});
ct({
  id: "discovery",
  name: "পাসবই ও চিঠি",
  bg: "hospital",
  variant: "corridor",
  u0: 133,
  amb: "hospital",
  grade: "cold",
  cam: [
    ee(y(133), 860, 600, 0.98),
    ee(y(134, 3), 460, 620, 1.28),
    ee(y(136), 480, 600, 1.38),
    ee(y(138), 640, 600, 1.32),
    ee(y(139), 780, 600, 1.28),
    ee(y(140), 800, 600, 1.15),
    ee(y(142), 920, 600, 1.28),
    ee(y(144), 1020, 600, 1.34),
    ee(y(147), 460, 610, 1.28),
    ee(y(150), 620, 600, 1.25),
    ee(y(158), 760, 600, 1.32),
    ee(y(161), 1040, 600, 1.36),
    ee(y(164), 1140, 630, 1.38),
    ee(oe(164), 1180, 660, 1.44),
  ],
  actors: [
    ke("jalal", [K(y(133), 1725, 790, { rot: -90, scale: 0.82 })], { emo: [[0, "asleep"]] }),
    ke(
      "ma",
      [
        K(y(133), 800, 905, { scale: 0.92 }),
        K(y(138, 2.4), 800, 905, { scale: 0.92 }),
        K(y(139, 0.4), 780, 905, { walk: !0, scale: 0.92 }),
        K(y(158), 780, 905, { scale: 0.92 }),
        K(y(159, 0.4), 760, Bl, { walk: !0, sit: !0, scale: 0.88 }),
        K(oe(164), 760, Bl, { sit: !0, scale: 0.88 }),
      ],
      {
        talk: "sohel",
        emo: [
          [0, "grumpy"],
          [y(138), "surprised"],
          [y(142), "surprised"],
          [y(158), "sad"],
          [y(160), "sad"],
        ],
        items: [{ f0: y(139, 0.8), f1: y(144, 0.2), hand: "R", item: "passbook" }],
        pose: [xe(y(139, 0.8), y(144), void 0, "read"), xe(y(158, 0.5), oe(160), "chest", "wipe")],
        gaze: [{ f0: y(158), f1: oe(160), at: "down" }],
      },
    ),
    ke(
      "rehana",
      [
        K(y(133), 1065, 905, { scale: 0.9 }),
        K(y(144, 0.4), 1065, 905, { scale: 0.9 }),
        K(y(144, 1.4), 1045, 905, { walk: !0, scale: 0.92 }),
        K(y(164, 0.2), 1045, 905, { scale: 0.92 }),
        K(y(164, 1.8), 1090, 900, { walk: !0, scale: 0.92 }),
      ],
      {
        talk: "ma",
        emo: [
          [0, "sad"],
          [y(144), "surprised"],
          [y(146), "sad"],
          [y(161), "sad"],
          [y(164), "sad"],
        ],
        items: [
          { f0: y(144, 1.4), f1: y(147), hand: "R", item: "passbook" },
          { f0: y(161, 0.4), f1: oe(164), hand: "R", item: "paper" },
        ],
        pose: [
          xe(y(144, 1.6), y(147), void 0, "read"),
          xe(y(161, 0.6), oe(163), void 0, "read"),
          xe(y(164, 0.2), oe(164), void 0, "reach"),
        ],
        gaze: [
          { f0: y(144, 1.6), f1: y(146), at: "down" },
          { f0: y(161, 0.6), f1: oe(163), at: "down" },
        ],
      },
    ),
    ke(
      "sohel",
      [
        K(y(133), rn, 905, { scale: 0.9 }),
        K(y(133, 1.4), 260, 905, { walk: !0, scale: 0.92 }),
        K(oe(164), 260, 905, { scale: 0.92 }),
      ],
      {
        talk: "ma",
        emo: [
          [0, "worried"],
          [y(134), "neutral"],
          [y(135), "surprised"],
          [y(137), "surprised"],
          [y(147), "worried"],
        ],
        items: [
          { f0: y(133, 1.2), f1: y(134, 4), hand: "L", item: "bag" },
          { f0: y(134, 4.4), f1: y(139, 0.8), hand: "R", item: "passbook" },
          { f0: y(147, 0.4), f1: y(150), hand: "R", item: "paper" },
        ],
        pose: [
          xe(y(135), y(137), void 0, "read"),
          xe(y(137, 0.2), oe(138), "up", "up"),
          xe(y(147, 0.6), y(150), void 0, "read"),
        ],
      },
    ),
    ke(
      "narrator",
      [
        K(y(133), 530, 915, { scale: 0.88 }),
        K(y(148), 530, 915, { scale: 0.88 }),
        K(y(149, 0.5), 510, 915, { walk: !0, scale: 0.88 }),
      ],
      {
        talk: "sohel",
        emo: [
          [0, "worried"],
          [y(149), "worried"],
        ],
        items: [{ f0: y(149, 1.8), f1: y(158), hand: "R", item: "paper" }],
        pose: [xe(y(150, 0.2), y(158), void 0, "read")],
        gaze: [{ f0: y(150), f1: y(158), at: "down" }],
      },
    ),
  ],
  inserts: [
    Tn(y(135, 1.5), oe(136, 0.7), "passbook", void 0, "name"),
    Tn(y(140, 0.6), oe(141, 1.1), "passbook", void 0, "amount"),
    Tn(y(150, 1), oe(157, 1), "letter"),
  ],
  cues: [
    Ae(y(133, 0.8), "door", 0.6),
    Ae(y(134, 3.8), "paper", 0.8),
    Ae(y(147, 0.8), "paper", 0.8),
    Ae(y(161, 0.4), "paper", 0.7),
  ],
});
ct({
  id: "bedside",
  name: "ভাইয়ের জ্ঞান ফেরা",
  bg: "hospital",
  variant: "ward",
  u0: 165,
  amb: "hospital",
  grade: "cold",
  cam: [
    ee(y(165), 1040, 640, 1.08),
    ee(y(166), 1240, 680, 1.42),
    ee(y(168), 1260, 650, 1.48),
    ee(y(170), 1160, 650, 1.48),
    ee(y(172), 1260, 650, 1.48),
    ee(y(175), 1180, 640, 1.52),
    ee(y(177), 1180, 640, 1.52),
    ee(y(179), 1280, 680, 1.52),
    ee(y(182), 1260, 670, 1.5),
    ee(y(183), 1180, 650, 1.5),
    ee(y(186), 1020, 600, 1.24),
  ],
  actors: [
    ke("jalal", [K(y(165), 1725, 790, { rot: -90, scale: 0.82 })], {
      emo: [
        [0, "asleep"],
        [y(165, 1.8), "tired"],
        [y(167), "tired"],
        [y(179), "sad"],
        [y(182), "sad"],
        [y(186), "sad"],
      ],
      pose: [xe(y(166, 0.4), oe(182), void 0, "reach")],
      gaze: [{ f0: y(165, 1.8), f1: oe(186), at: "rehana" }],
    }),
    ke("rehana", [K(y(165), 1075, 886, { sit: !0, scale: 0.9 })], {
      talk: "jalal",
      emo: [
        [0, "sad"],
        [y(170), "sad"],
        [y(173), "sad"],
        [y(175), "worried"],
        [y(177), "sad"],
        [y(183), "sad"],
        [y(185), "worried"],
      ],
      pose: [
        xe(y(166), oe(186), void 0, "reach"),
        xe(y(175, 1), oe(175), "chest", void 0),
        xe(y(183), oe(183), "wipe", void 0),
      ],
      gaze: [{ f0: y(165), f1: oe(186), at: "jalal" }],
    }),
    ke("ma", [K(y(165), 275, 905, { scale: 0.92 })], {
      talk: "jalal",
      emo: [
        [0, "sad"],
        [y(175), "sad"],
      ],
      pose: [xe(y(165, 1.6), y(166), void 0, "wipe")],
    }),
    ke("sohel", [K(y(165), 540, 910, { scale: 0.9 })], {
      talk: "jalal",
      emo: [
        [0, "worried"],
        [y(168), "happy"],
      ],
    }),
    ke("narrator", [K(y(165), 805, 915, { scale: 0.88 })], {
      talk: "jalal",
      emo: [
        [0, "worried"],
        [y(168), "neutral"],
      ],
    }),
  ],
  cues: [Ae(y(165, 0.2), "monitor", 0.4), Ae(y(180), "cloth", 0.4)],
});
ct({
  id: "bank-draw",
  name: "ব্যাংক থেকে টাকা তোলা",
  bg: "bank",
  u0: 187,
  amb: "bank",
  grade: "warm",
  cam: [ee(y(187), 1e3, 580, 1.05), ee(y(187, 5), 1100, 580, 1.35), ee(oe(187), 1100, 580, 1.4)],
  actors: [
    ke("clerk", [K(y(187), 1330, 840, { scale: 0.9 })], {
      talk: "rehana",
      emo: [
        [0, "neutral"],
        [y(187, 6), "happy"],
      ],
      items: [{ f0: y(187, 6.4), f1: oe(187) + 20, hand: "R", item: "notes" }],
      pose: [xe(y(187, 6.6), oe(187), void 0, "give")],
    }),
    ke("rehana", [K(y(187), rn, 925, { scale: 0.97 }), K(y(187, 2.6), 1e3, 925, { walk: !0, scale: 0.97 })], {
      talk: "clerk",
      emo: [
        [0, "sad"],
        [y(187, 6.6), "neutral"],
      ],
      items: [
        { f0: y(187, 2.8), f1: y(187, 6.2), hand: "R", item: "paper" },
        { f0: y(187, 6.9), f1: oe(187) + 20, hand: "L", item: "notes" },
      ],
      pose: [xe(y(187, 3), y(187, 6), void 0, "give"), xe(y(187, 7), oe(187), "reach", void 0)],
    }),
  ],
  inserts: [Tn(y(187, 6.4), oe(187, 0.4), "passbook", void 0, "amount")],
  cues: [Ae(y(187, 0.4), "door", 0.5), Ae(y(187, 5.8), "stamp", 0.8), Ae(y(187, 7), "notes", 0.7)],
});
ct({
  id: "treatment",
  name: "চিকিৎসা শুরু",
  bg: "hospital",
  variant: "ward",
  u0: 188,
  amb: "hospital",
  grade: "cold",
  cam: [ee(y(188), 1120, 640, 1.08), ee(oe(188), 1200, 660, 1.32)],
  actors: [
    ke("jalal", [K(y(188), 1725, 790, { rot: -90, scale: 0.82 })], { emo: [[0, "asleep"]] }),
    ke("doctor", [K(y(188), 1075, 905, { scale: 0.94 })], {
      talk: "jalal",
      emo: [[0, "neutral"]],
      pose: [xe(y(188, 0.5), oe(188), void 0, "reach")],
    }),
    ke("rehana", [K(y(188), 790, 905, { scale: 0.9 })], {
      talk: "jalal",
      emo: [
        [0, "worried"],
        [y(188, 1.5), "tired"],
      ],
      pose: [xe(y(188), oe(188), void 0, "chest")],
    }),
  ],
  cues: [Ae(y(188), "monitor", 0.4)],
});
ct({
  id: "ma-alone",
  name: "মা একা",
  bg: "hospital",
  variant: "corridor",
  u0: 189,
  amb: "hospital",
  grade: "cold",
  cam: [
    ee(y(189), 720, 640, 1.08),
    ee(y(190), 500, 660, 1.44),
    ee(y(191), 660, 640, 1.24),
    ee(y(192), 500, 670, 1.55),
    ee(oe(192), 500, 680, 1.6),
  ],
  actors: [
    ke("ma", [K(y(189), 460, Bl, { sit: !0, scale: 0.88 })], {
      talk: "rehana",
      emo: [
        [0, "sad"],
        [y(192), "sad"],
      ],
      gaze: [
        { f0: y(189), f1: y(191), at: "down" },
        { f0: y(191, 0.2), f1: y(192, 0.5), at: "rehana" },
        { f0: y(192, 0.6), f1: oe(192) + 40, at: "down" },
      ],
      pose: [xe(y(190, 1), y(190, 5), void 0, "wipe")],
    }),
    ke(
      "rehana",
      [
        K(y(189), 1580, 905, { scale: 0.92 }),
        K(y(191, -0.2), 1320, 905, { walk: !0, scale: 0.92 }),
        K(y(191, 1.6), 820, 905, { walk: !0, scale: 0.92 }),
        K(oe(192), 820, 905, { scale: 0.92 }),
      ],
      {
        talk: "ma",
        emo: [
          [0, "neutral"],
          [y(191), "neutral"],
        ],
        gaze: [
          { f0: y(191, 1.6), f1: y(192, 0.6), at: "ma" },
          { f0: y(192, 0.6), f1: oe(192), at: "awayR" },
        ],
      },
    ),
  ],
  cues: [Ae(y(189), "monitor", 0.3)],
});
ct({
  id: "home-again",
  name: "সবার সামনে ভাই",
  bg: "yard",
  variant: "dusk",
  u0: 193,
  amb: "day",
  grade: "warm",
  cam: [
    ee(y(193), 940, 580, 0.96),
    ee(y(194), 940, 580, 1.15),
    ee(y(195), 960, 560, 1.3),
    ee(y(196), 960, 550, 1.36),
    ee(y(199), 640, 600, 1.34),
    ee(y(200), 740, 590, 1.28),
    ee(y(201), 700, 560, 1.38),
    ee(y(203), 760, 560, 1.4),
    ee(y(204), 740, 580, 1.34),
    ee(oe(205), 880, 580, 1.16),
  ],
  actors: [
    ke(
      "jalal",
      [
        K(y(193), 840, 905, { scale: 0.95 }),
        K(y(193, 2.2), 1120, 905, { walk: !0, scale: 0.95 }),
        K(y(194, 2.2), 1120, 905, { scale: 0.95 }),
        K(y(194, 3), 1095, 905, { walk: !0, scale: 0.95 }),
        K(oe(205), 1095, 905, { scale: 0.95 }),
      ],
      {
        talk: "ma",
        emo: [
          [0, "tired"],
          [y(194), "happy"],
          [y(196), "neutral"],
          [y(198), "sad"],
        ],
        pose: [
          xe(y(194, 3.4), oe(195), "reach", void 0),
          xe(y(196, 0.4), oe(196), void 0, "chest"),
          xe(y(198), oe(198), void 0, "chest"),
        ],
        items: [{ f0: y(193), f1: y(193, 3), hand: "L", item: "bag" }],
      },
    ),
    ke(
      "rehana",
      [
        K(y(193), 550, 910, { scale: 0.93 }),
        K(y(193, 2.2), 825, 910, { walk: !0, scale: 0.93 }),
        K(oe(205), 825, 910, { scale: 0.93 }),
      ],
      {
        talk: "jalal",
        emo: [
          [0, "neutral"],
          [y(194), "happy"],
          [y(200), "worried"],
          [y(202), "sad"],
          [y(205), "sad"],
        ],
        pose: [
          xe(y(194, 4), oe(195), void 0, "reach"),
          xe(y(203, 0.5), oe(203), void 0, "chest"),
          xe(y(205, 0.4), oe(205), "reach", void 0),
        ],
      },
    ),
    ke(
      "ma",
      [
        K(y(193), 260, 905, { scale: 0.92 }),
        K(y(193, 2), 480, 905, { walk: !0, scale: 0.92 }),
        K(y(198, 2.3), 480, 905, { scale: 0.92, sit: !1 }),
        K(y(199, 0.3), 515, 742, { walk: !0, sit: !0, scale: 0.92 }),
        K(y(200, 0.2), 515, 742, { sit: !0, scale: 0.92 }),
        K(y(200, 1.5), 555, 905, { walk: !0, scale: 0.92 }),
        K(oe(205), 555, 905, { scale: 0.92 }),
      ],
      {
        talk: "rehana",
        emo: [
          [0, "neutral"],
          [y(196), "worried"],
          [y(199), "sad"],
          [y(204), "sad"],
        ],
        gaze: [{ f0: y(199), f1: y(200, 1.6), at: "down" }],
        pose: [xe(y(204, 0.4), y(204, 2.6), void 0, "wipe"), xe(y(205), oe(205), void 0, "reach")],
      },
    ),
    ke("girl", [K(y(193), 1410, 935, { scale: 0.98 }), K(y(194, 1), 1355, 935, { walk: !0, scale: 0.98 })], {
      talk: "jalal",
      emo: [[0, "happy"]],
      pose: [xe(y(194, 3), y(194, 6), "wave", void 0)],
    }),
    ke("narrator", [K(y(193), 1605, 915, { scale: 0.88 })], { talk: "jalal", emo: [[0, "happy"]] }),
    ke("sohel", [K(y(193), 1860, 910, { scale: 0.9 })], { talk: "jalal", emo: [[0, "happy"]] }),
    ke("woman1", [K(y(193), 2115, 915, { scale: 0.9 })], { talk: "jalal", emo: [[0, "happy"]] }),
  ],
  cues: [Ae(y(193), "hen", 0.4), Ae(y(193, 2), "door", 0.4)],
});
ct({
  id: "two-books",
  name: "খাতা ও পাসবই",
  bg: "room",
  variant: "shelf",
  u0: 206,
  amb: "room",
  grade: "warm",
  cam: [
    ee(y(206), 1120, 580, 1),
    ee(y(207), 1340, 580, 1.24),
    ee(y(208), 440, 560, 1.36),
    ee(y(210), 560, 580, 1.24),
    ee(y(212), 540, 570, 1.38),
    ee(y(214), 460, 560, 1.46),
    ee(oe(215), 520, 560, 1.34),
  ],
  actors: [
    ke("ma", [K(y(206), 1590, jc, { sit: !0, scale: 0.86 })], {
      talk: "jalal",
      emo: [
        [0, "sad"],
        [y(207), "tired"],
      ],
      gaze: [{ f0: y(206), f1: oe(207), at: "down" }],
    }),
    ke("jalal", [K(y(206), 1240, 900, { scale: 0.95 }), K(oe(215), 1240, 900, { scale: 0.95 })], {
      talk: "ma",
      emo: [
        [0, "tired"],
        [y(207), "worried"],
      ],
      gaze: [{ f0: y(206), f1: oe(207), at: "ma" }],
    }),
    ke(
      "rehana",
      [
        K(y(206), 490, 905, { scale: 0.95 }),
        K(y(208), 490, 905, { scale: 0.95 }),
        K(y(208, 1.2), 350, 905, { walk: !0, scale: 0.97 }),
        K(oe(215), 350, 905, { scale: 0.97 }),
      ],
      {
        talk: "narrator",
        emo: [
          [0, "tired"],
          [y(208), "neutral"],
          [y(213), "happy"],
        ],
        items: [
          { f0: y(208, 2.6), f1: y(209, 2), hand: "R", item: "passbook" },
          { f0: y(213, 1.2), f1: oe(215), hand: "L", item: "ledger" },
          { f0: y(213, 1.2), f1: oe(215), hand: "R", item: "passbook" },
        ],
        pose: [xe(y(208, 2.8), y(209, 2), void 0, "hold"), xe(y(214, 0.2), oe(214), "hold", "hold")],
        gaze: [{ f0: y(208, 2.8), f1: y(210), at: "down" }],
      },
    ),
    ke(
      "narrator",
      [
        K(y(206), 820, 915, { scale: 0.9 }),
        K(y(210), 820, 915, { scale: 0.9 }),
        K(y(210, 1.6), 700, 915, { walk: !0, scale: 0.9 }),
        K(oe(215), 700, 915, { scale: 0.9 }),
      ],
      {
        talk: "rehana",
        emo: [
          [0, "neutral"],
          [y(212), "worried"],
          [y(215), "sad"],
        ],
        gaze: [{ f0: y(215), f1: oe(215), at: "down" }],
      },
    ),
  ],
  cues: [Ae(y(208, 2.5), "paper", 0.6), Ae(y(210, 0.4), "cloth", 0.4)],
});
ct({
  id: "reflection",
  name: "শেষ ভাবনা",
  bg: "room",
  variant: "night",
  u0: 216,
  amb: "night",
  grade: "night",
  cam: [
    ee(y(216), 1320, 540, 1.05),
    ee(y(218), 1400, 500, 1.2),
    ee(y(220), 1450, 470, 1.34),
    ee(y(222), 1480, 450, 1.48),
    ee(y(224), 1495, 435, 1.6),
    ee(y(225), 1500, 425, 1.7),
    ee(Vr - 40, 1500, 420, 1.78),
  ],
  actors: [
    ke("rehana", [K(y(216), 1500, jc, { sit: !0, scale: 0.92 })], {
      talk: "narrator",
      emo: [
        [0, "tired"],
        [y(219), "sad"],
        [y(223), "neutral"],
        [y(225), "sad"],
      ],
      items: [
        { f0: y(216), f1: Vr, hand: "L", item: "ledger" },
        { f0: y(216), f1: Vr, hand: "R", item: "passbook" },
      ],
      gaze: [{ f0: y(216), f1: Vr, at: "down" }],
    }),
  ],
  inserts: [Tn(y(225, 0.1), Vr - 20, "end", An[225].text)],
  cues: [Ae(y(216), "cloth", 0.3)],
});
const Ho = (t) => (t === 0 ? 0 : y(wa[t].u0)),
  By = (t) => (t === wa.length - 1 ? Vr : Ho(t + 1));
function Wy(t) {
  let r = 0;
  for (; r < wa.length - 1 && t >= Ho(r + 1);) r++;
  return r;
}
const vR = ({ trolley: t }) => {
    const r = Mn.x;
    return u.jsxs("g", {
      children: [
        u.jsx("ellipse", { cx: r - 220, cy: Mn.y + 140, rx: 330, ry: 18, fill: Oe.shadow }),
        u.jsx(je, { x: r - 420, y: 850, width: 16, height: t ? 70 : 90, fill: "#aeb4ba", strokeWidth: 4 }),
        u.jsx(je, { x: r + 90, y: 850, width: 16, height: t ? 70 : 90, fill: "#aeb4ba", strokeWidth: 4 }),
        u.jsx("circle", { cx: r - 412, cy: 930, r: 16, fill: "#2b2b33", stroke: te, strokeWidth: 4 }),
        u.jsx("circle", { cx: r + 98, cy: 930, r: 16, fill: "#2b2b33", stroke: te, strokeWidth: 4 }),
        !t && u.jsx(je, { x: r - 440, y: 720, width: 22, height: 160, rx: 6, fill: "#cfd5da" }),
        !t && u.jsx(je, { x: r + 100, y: 770, width: 20, height: 110, rx: 6, fill: "#cfd5da" }),
        u.jsx(je, { x: r - 430, y: 824, width: 540, height: 42, rx: 12, fill: "#f4f1ea" }),
        u.jsx(je, { x: r - 436, y: 778, width: 172, height: 54, rx: 24, fill: "#fffaf0" }),
      ],
    });
  },
  yR = ({ f: t, variant: r = "corridor" }) => {
    const o = r === "ward",
      i = ((t * 1.2) % 40) / 40,
      s = (t % 36) / 36,
      c = (p) => {
        const h = (p / 120 + s) % 1;
        return h > 0.45 && h < 0.5 ? -34 : h >= 0.5 && h < 0.54 ? 26 : h >= 0.54 && h < 0.58 ? -10 : 0;
      },
      m = Array.from({ length: 41 })
        .map((p, h) => `${h === 0 ? "M" : "L"} ${h * 3},${c(h * 3)}`)
        .join(" ");
    return u.jsxs("g", {
      children: [
        u.jsx("rect", { x: -400, y: -300, width: 2720, height: 1e3, fill: o ? "#e1e8e3" : "#dce8e2" }),
        u.jsx(ps, { x: -400, y: -200, w: 2720, h: 850, seed: "hos" + r, color: "#2f5a52" }),
        u.jsx("rect", { x: -400, y: 430, width: 2720, height: 270, fill: "#8fc0b4" }),
        u.jsx("line", { x1: -400, x2: 2320, y1: 430, y2: 430, stroke: te, strokeWidth: 5 }),
        u.jsx("rect", {
          x: -400,
          y: 414,
          width: 2720,
          height: 16,
          fill: "#f6f7f2",
          stroke: te,
          strokeWidth: 4,
        }),
        u.jsx(o0, { y: 700, top: "#c8d4d0", bottom: "#97a8a4", id: `hf-${r}` }),
        u.jsx("g", {
          stroke: te,
          strokeOpacity: 0.08,
          strokeWidth: 3,
          children: [-100, 300, 700, 1100, 1500, 1900].map((p) =>
            u.jsx("rect", { x: p, y: 715, width: 200, height: 90, fill: "none" }, p),
          ),
        }),
        [240, 760, 1280, 1800].map((p, h) =>
          u.jsxs(
            "g",
            {
              children: [
                u.jsx("line", { x1: p, y1: -120, x2: p, y2: 20, stroke: te, strokeWidth: 4 }),
                u.jsx(je, { x: p - 130, y: 20, width: 260, height: 22, rx: 10, fill: "#f9fff6" }),
                u.jsx("rect", { x: p - 135, y: 42, width: 270, height: 10, fill: "#fff", opacity: 0 }),
                u.jsx("path", {
                  d: `M ${p - 130},44 L ${p - 330},700 L ${p + 330},700 L ${p + 130},44 Z`,
                  fill: "#fffde0",
                  opacity: 0.05 + (h % 2) * 0.01,
                }),
              ],
            },
            p,
          ),
        ),
        !o &&
          u.jsxs("g", {
            children: [
              u.jsx(je, { x: 150, y: 170, width: 210, height: 530, fill: "#8aa6a0" }),
              u.jsx(je, { x: 170, y: 260, width: 170, height: 200, fill: "#cde5ee", strokeWidth: 4 }),
              u.jsx(je, { x: 110, y: 100, width: 290, height: 52, rx: 6, fill: "#d9503f" }),
              u.jsx(oo, { x: 255, y: 140, size: 34, fill: "#fff", children: "অপারেশন থিয়েটার" }),
              u.jsx("circle", {
                cx: 255,
                cy: 72,
                r: 14 + Math.sin(t / 9) * 2,
                fill: "#ff6a5a",
                stroke: te,
                strokeWidth: 4,
              }),
              u.jsx(je, { x: 560, y: 190, width: 190, height: 510, fill: "#9ab5ae" }),
              u.jsx(je, { x: 578, y: 280, width: 154, height: 180, fill: "#cde5ee", strokeWidth: 4 }),
              u.jsx(je, { x: 560, y: 120, width: 190, height: 46, rx: 6, fill: "#4b79a8" }),
              u.jsx(oo, { x: 655, y: 156, size: 30, fill: "#fff", children: "আইসিইউ" }),
              u.jsx(je, { x: 880, y: 200, width: 220, height: 150, fill: "#c9b08a" }),
              [0, 1, 2].map((p) =>
                u.jsx(
                  "rect",
                  {
                    x: 900 + p * 66,
                    y: 220 + (p % 2) * 20,
                    width: 52,
                    height: 70,
                    fill: "#fffaf0",
                    stroke: te,
                    strokeWidth: 3.5,
                    transform: `rotate(${(p - 1) * 4} ${926 + p * 66} 260)`,
                  },
                  p,
                ),
              ),
              u.jsx(Ec, { x: 1e3, y: 120, r: 40, f: t }),
              u.jsx(je, { x: 1180, y: 170, width: 210, height: 230, fill: "#f6e2a8" }),
              u.jsx("path", { d: "M 1285,170 V 400 M 1180,285 H 1390", stroke: te, strokeWidth: 6 }),
              u.jsxs("g", {
                transform: "translate(1440,0)",
                children: [
                  u.jsx("path", { d: "M 0,260 V 700 M -26,700 H 26", stroke: te, strokeWidth: 8 }),
                  u.jsx("path", { d: "M -30,260 H 30", stroke: te, strokeWidth: 6 }),
                  u.jsx("rect", {
                    x: -18,
                    y: 270,
                    width: 36,
                    height: 60,
                    rx: 10,
                    fill: "#cfe9f5",
                    stroke: te,
                    strokeWidth: 4,
                  }),
                ],
              }),
              u.jsxs("g", {
                children: [
                  u.jsx(je, { x: 130, y: 640, width: 680, height: 30, rx: 6, fill: "#4b79a8" }),
                  u.jsx(je, {
                    x: 130,
                    y: 560,
                    width: 680,
                    height: 90,
                    rx: 8,
                    fill: "#5b89b8",
                    strokeWidth: 5,
                  }),
                  u.jsx(je, { x: 150, y: 670, width: 14, height: 90, fill: "#8a949c", strokeWidth: 4 }),
                  u.jsx(je, { x: 780, y: 670, width: 14, height: 90, fill: "#8a949c", strokeWidth: 4 }),
                ],
              }),
            ],
          }),
        o &&
          u.jsxs("g", {
            children: [
              u.jsx(je, { x: 190, y: 150, width: 300, height: 290, fill: "#f6c99a" }),
              u.jsx("path", { d: "M 340,150 V 440 M 190,295 H 490", stroke: te, strokeWidth: 7 }),
              u.jsx("path", {
                d: "M 190,440 L 90,700 L 590,700 L 490,440 Z",
                fill: "#ffd9a0",
                opacity: 0.12,
              }),
              u.jsx("path", {
                d: "M 720,-40 H 1100 V 560 Q 1060,520 1020,560 Q 980,520 940,560 Q 900,520 860,560 Q 820,520 780,560 Q 750,540 720,560 Z",
                fill: "#9fcbd8",
                stroke: te,
                strokeWidth: 5,
                strokeLinejoin: "round",
              }),
              [760, 820, 880, 940, 1e3, 1060].map((p) =>
                u.jsx(
                  "line",
                  { x1: p, y1: -30, x2: p, y2: 540, stroke: te, strokeWidth: 3, opacity: 0.25 },
                  p,
                ),
              ),
              u.jsxs("g", {
                transform: "translate(1000,0)",
                children: [
                  u.jsx("path", { d: "M 70,520 V 760 M 20,760 H 120", stroke: te, strokeWidth: 8 }),
                  u.jsx(je, { x: 0, y: 330, width: 140, height: 190, rx: 10, fill: "#33414a" }),
                  u.jsx("rect", { x: 14, y: 346, width: 112, height: 72, rx: 4, fill: "#0e1a1a" }),
                  u.jsx("path", {
                    d: m,
                    transform: "translate(20,386) scale(0.9,0.6)",
                    stroke: "#6bff9a",
                    strokeWidth: 3,
                    fill: "none",
                  }),
                  u.jsx("circle", { cx: 36, cy: 450, r: 8, fill: s < 0.5 ? "#6bff9a" : "#2d5a3d" }),
                  u.jsx("rect", { x: 60, y: 444, width: 60, height: 12, rx: 3, fill: "#5a6a72" }),
                ],
              }),
              u.jsxs("g", {
                transform: "translate(1120,0)",
                children: [
                  u.jsx("path", { d: "M 0,280 V 760 M -30,760 H 30", stroke: te, strokeWidth: 8 }),
                  u.jsx("path", { d: "M -30,280 H 30", stroke: te, strokeWidth: 6 }),
                  u.jsx("rect", {
                    x: -22,
                    y: 290,
                    width: 44,
                    height: 90,
                    rx: 14,
                    fill: "#d8f0fb",
                    stroke: te,
                    strokeWidth: 4,
                  }),
                  u.jsx("rect", { x: -18, y: 330, width: 36, height: 46, rx: 10, fill: "#b6e0f2" }),
                  u.jsx("path", { d: "M 0,380 V 410", stroke: te, strokeWidth: 4 }),
                  u.jsx("ellipse", {
                    cx: 0,
                    cy: 410 + i * 20,
                    rx: 5,
                    ry: 7,
                    fill: "#b6e0f2",
                    stroke: te,
                    strokeWidth: 3,
                    opacity: 1 - i * 0.6,
                  }),
                  u.jsx("path", { d: "M 0,430 Q 120,520 190,720", stroke: te, strokeWidth: 4, fill: "none" }),
                ],
              }),
              u.jsx(je, { x: 1660, y: 660, width: 150, height: 190, rx: 8, fill: "#c9d4d8" }),
              u.jsx(je, { x: 1672, y: 676, width: 126, height: 70, rx: 4, fill: "#b8c4c9", strokeWidth: 4 }),
              u.jsx("circle", { cx: 1735, cy: 712, r: 6, fill: "#6f7a80" }),
              u.jsx("path", {
                d: "M 1700,660 V 600 Q 1735,580 1770,600 V 660",
                fill: "#cfe9f5",
                stroke: te,
                strokeWidth: 5,
              }),
              u.jsx(Ec, { x: 1500, y: 170, r: 42, f: t }),
              u.jsx(je, { x: 880, y: 620, width: 240, height: 30, rx: 6, fill: "#4b79a8" }),
            ],
          }),
        o &&
          u.jsxs("g", {
            children: [
              u.jsx(je, { x: 1015, y: 806, width: 120, height: 22, rx: 8, fill: "#8a949c" }),
              u.jsx(je, { x: 1029, y: 828, width: 12, height: 84, fill: "#7a848c", strokeWidth: 4 }),
              u.jsx(je, { x: 1109, y: 828, width: 12, height: 84, fill: "#7a848c", strokeWidth: 4 }),
            ],
          }),
        u.jsx(vR, { f: t, trolley: !o }),
        u.jsx(ql, { cx: 960, cy: 60, r: 700, id: `hl-${r}`, color: "#f4ffe8", k: 0.35 }),
      ],
    });
  },
  bR = ({ variant: t = "corridor" }) => {
    const r = Mn.x,
      o = t === "ward";
    return u.jsxs("g", {
      children: [
        u.jsxs("g", {
          children: [
            u.jsx("path", {
              d: `M ${r - 250},${Mn.y - 42} Q ${r - 120},${Mn.y - 70} ${r + 70},${Mn.y - 34} L ${r + 96},${Mn.y + 60} L ${r - 260},${Mn.y + 60} Q ${r - 270},${Mn.y} ${r - 250},${Mn.y - 42} Z`,
              fill: o ? "#7fb0c9" : "#a9c3cf",
              stroke: te,
              strokeWidth: 5.5,
              strokeLinejoin: "round",
            }),
            u.jsx("path", {
              d: `M ${r - 240},${Mn.y - 6} H ${r + 90} M ${r - 244},${Mn.y + 24} H ${r + 92}`,
              stroke: "#fff",
              strokeWidth: 4,
              opacity: 0.4,
            }),
            u.jsx("path", {
              d: `M ${r - 250},${Mn.y - 42} Q ${r - 260},${Mn.y} ${r - 262},${Mn.y + 60}`,
              stroke: te,
              strokeWidth: 5,
              fill: "none",
            }),
          ],
        }),
        !o &&
          u.jsx("g", {
            children: u.jsx("rect", { x: 130, y: 670, width: 680, height: 8, fill: "#3d6592", opacity: 0 }),
          }),
      ],
    });
  },
  xR = ({ f: t }) =>
    u.jsxs("g", {
      children: [
        u.jsx("rect", { x: -400, y: -300, width: 2720, height: 1e3, fill: "#e6dcc6" }),
        u.jsx(ps, { x: -400, y: -200, w: 2720, h: 850, seed: "bank" }),
        u.jsx("rect", { x: -400, y: 450, width: 2720, height: 250, fill: "#c9b79a" }),
        u.jsx("line", { x1: -400, x2: 2320, y1: 450, y2: 450, stroke: te, strokeWidth: 5 }),
        u.jsx(o0, { y: 700, top: "#bfb6a6", bottom: "#8e8576", id: "bkf" }),
        u.jsx("g", {
          stroke: te,
          strokeOpacity: 0.1,
          strokeWidth: 3,
          children: Array.from({ length: 8 }).map((r, o) =>
            u.jsx(
              "rect",
              { x: -300 + o * 320, y: 720 + (o % 2) * 40, width: 160, height: 70, fill: "none" },
              o,
            ),
          ),
        }),
        u.jsx(je, { x: 720, y: 60, width: 480, height: 100, rx: 12, fill: "#1f5c4d" }),
        u.jsx(oo, { x: 960, y: 130, size: 60, fill: "#f6e7a8", children: "জনতা সঞ্চয় ব্যাংক" }),
        u.jsx(Ec, { x: 430, y: 130, r: 50, f: t }),
        u.jsx(uR, { x: 1500, y: -20, f: t, s: 1.4 }),
        u.jsx(je, { x: 1030, y: 250, width: 780, height: 450, fill: "#d9d2c0" }),
        [1060, 1300, 1540].map((r, o) =>
          u.jsxs(
            "g",
            {
              children: [
                u.jsx(je, { x: r, y: 300, width: 220, height: 250, fill: "#bfe0ea", strokeWidth: 5 }),
                u.jsx("path", {
                  d: `M ${r + 20},320 L ${r + 80},320 L ${r + 20},420 Z`,
                  fill: "#fff",
                  opacity: 0.35,
                }),
                u.jsx(je, {
                  x: r + 40,
                  y: 230,
                  width: 140,
                  height: 40,
                  rx: 6,
                  fill: o === 0 ? "#d9503f" : "#4b79a8",
                  strokeWidth: 4,
                }),
                u.jsx(oo, {
                  x: r + 110,
                  y: 260,
                  size: 26,
                  fill: "#fff",
                  children: o === 0 ? "জমা / উত্তোলন" : "হিসাব খোলা",
                }),
              ],
            },
            r,
          ),
        ),
        u.jsx(je, { x: 110, y: 250, width: 190, height: 250, fill: "#fffaf0" }),
        u.jsx(oo, { x: 205, y: 310, size: 32, children: "সঞ্চয়ী হিসাব" }),
        u.jsx(oo, { x: 205, y: 356, size: 26, weight: 500, children: "ভবিষ্যতের ভরসা" }),
        u.jsx("circle", { cx: 205, cy: 430, r: 36, fill: "#f2b84b", stroke: te, strokeWidth: 4 }),
        u.jsxs("g", {
          transform: "translate(560,700)",
          children: [
            u.jsx("path", {
              d: "M -40,-80 H 40 L 30,0 H -30 Z",
              fill: "#a8654a",
              stroke: te,
              strokeWidth: 5,
            }),
            [-40, -14, 14, 40].map((r, o) =>
              u.jsx(
                "ellipse",
                {
                  cx: r * 1.4,
                  cy: -170 - (o % 2) * 24,
                  rx: 24,
                  ry: 62,
                  transform: `rotate(${r} ${r * 1.4} -110)`,
                  fill: o % 2 ? "#4a6b45" : "#5f8352",
                  stroke: te,
                  strokeWidth: 5,
                },
                r,
              ),
            ),
          ],
        }),
        u.jsx(je, { x: 150, y: 660, width: 360, height: 28, rx: 6, fill: "#8a5a38" }),
        u.jsx(je, { x: 170, y: 688, width: 14, height: 80, fill: "#7a4b2e", strokeWidth: 4 }),
        u.jsx(je, { x: 480, y: 688, width: 14, height: 80, fill: "#7a4b2e", strokeWidth: 4 }),
      ],
    }),
  wR = ({ f: t }) =>
    u.jsxs("g", {
      children: [
        u.jsx(je, { x: 1e3, y: 690, width: 840, height: 400, fill: "#8a5a38" }),
        u.jsx(je, { x: 980, y: 668, width: 880, height: 36, rx: 6, fill: "#b98a5c" }),
        u.jsx("g", {
          stroke: te,
          strokeWidth: 4,
          opacity: 0.3,
          children: [1120, 1280, 1440, 1600, 1760].map((r) =>
            u.jsx("line", { x1: r, y1: 716, x2: r, y2: 1080 }, r),
          ),
        }),
        u.jsxs("g", {
          transform: "translate(1180,664)",
          children: [
            u.jsx("rect", {
              x: -34,
              y: -14,
              width: 68,
              height: 14,
              rx: 4,
              fill: "#fffaf0",
              stroke: te,
              strokeWidth: 4,
            }),
            u.jsx("rect", {
              x: 110,
              y: -30,
              width: 46,
              height: 30,
              rx: 4,
              fill: "#d9503f",
              stroke: te,
              strokeWidth: 4,
            }),
            u.jsx(Hy, { f: t, x: 130, y: -50, seed: 2 }),
          ],
        }),
      ],
    }),
  SR = ({ x: t, y: r, night: o, f: i, id: s }) =>
    u.jsxs("g", {
      children: [
        u.jsxs("defs", {
          children: [
            u.jsxs("linearGradient", {
              id: `${s}-sky`,
              x1: "0",
              y1: "0",
              x2: "0",
              y2: "1",
              children: [
                u.jsx("stop", { offset: "0", stopColor: o ? Oe.nightDeep : "#9fd0e8" }),
                u.jsx("stop", { offset: "1", stopColor: o ? Oe.night : "#f6e6bd" }),
              ],
            }),
            u.jsx("clipPath", {
              id: `${s}-clip`,
              children: u.jsx("rect", { x: t, y: r, width: 250, height: 290 }),
            }),
          ],
        }),
        u.jsx("rect", { x: t, y: r, width: 250, height: 290, fill: `url(#${s}-sky)` }),
        u.jsx("g", {
          clipPath: `url(#${s}-clip)`,
          children: o
            ? u.jsxs("g", {
                children: [
                  u.jsx("circle", { cx: t + 180, cy: r + 70, r: 30, fill: "#fff4c8" }),
                  u.jsx("circle", { cx: t + 192, cy: r + 62, r: 26, fill: Oe.night }),
                  [0, 1, 2, 3, 4].map((c) =>
                    u.jsx(
                      "circle",
                      {
                        cx: t + 30 + c * 46,
                        cy: r + 30 + ((c * 37) % 80),
                        r: 2.4 + (c % 2),
                        fill: "#fff",
                        opacity: 0.5 + 0.4 * Math.sin(i / 16 + c),
                      },
                      c,
                    ),
                  ),
                ],
              })
            : u.jsxs("g", {
                children: [
                  u.jsx("ellipse", {
                    cx: t + 70 + Math.sin(i / 200) * 20,
                    cy: r + 70,
                    rx: 50,
                    ry: 18,
                    fill: "#fff",
                    opacity: 0.8,
                  }),
                  u.jsx("path", {
                    d: `M ${t},${r + 290} L ${t + 60},${r + 200} L ${t + 130},${r + 290} Z`,
                    fill: "#6f9a56",
                  }),
                  u.jsx("path", {
                    d: `M ${t + 90},${r + 290} L ${t + 190},${r + 180} L ${t + 250},${r + 290} Z`,
                    fill: "#5f8a4a",
                  }),
                ],
              }),
        }),
        u.jsx(je, { x: t, y: r, width: 250, height: 290, fill: "none", strokeWidth: 9 }),
        u.jsx("path", {
          d: `M ${t + 125},${r} V ${r + 290} M ${t},${r + 145} H ${t + 250}`,
          stroke: te,
          strokeWidth: 7,
        }),
        [0, 1, 2, 3].map((c) =>
          u.jsx(
            "line",
            {
              x1: t + 36 + c * 60,
              y1: r,
              x2: t + 36 + c * 60,
              y2: r + 290,
              stroke: te,
              strokeWidth: 3,
              opacity: 0.35,
            },
            c,
          ),
        ),
        u.jsx("rect", {
          x: t - 14,
          y: r + 290,
          width: 278,
          height: 16,
          rx: 4,
          fill: "#a88259",
          stroke: te,
          strokeWidth: 5,
        }),
      ],
    }),
  kR = ({ f: t, variant: r = "day" }) => {
    const o = r === "night" || r === "net" || r === "sick",
      i = r === "evening",
      s = 1 + Math.sin(t / 5.5) * 0.04 + Math.sin(t / 2.3) * 0.02,
      c = o ? "#cdbba2" : i ? "#e3cdb0" : Oe.wall,
      m = r === "net" || r === "night" || r === "sick",
      p = r === "shelf";
    return u.jsxs("g", {
      children: [
        u.jsx("rect", { x: -400, y: -300, width: 2720, height: 1e3, fill: c }),
        u.jsx(ps, { x: -400, y: -200, w: 2720, h: 850, seed: "room" + r }),
        u.jsx("rect", { x: -400, y: -300, width: 2720, height: 60, fill: "#b98a5c", opacity: 0 }),
        u.jsx("rect", { x: -400, y: 610, width: 2720, height: 90, fill: o ? "#b9a389" : "#d9c4a3" }),
        u.jsx("line", { x1: -400, x2: 2320, y1: 610, y2: 610, stroke: te, strokeWidth: 4, opacity: 0.6 }),
        u.jsx(o0, { y: 700, top: o ? "#a97d52" : "#c19463", bottom: "#8f6540", id: `rf-${r}` }),
        u.jsxs("g", {
          children: [
            u.jsx("path", {
              d: "M 520,800 L 1400,800 L 1500,960 L 420,960 Z",
              fill: o ? "#b9916b" : "#d9b77e",
              stroke: te,
              strokeWidth: 5,
            }),
            u.jsx("g", {
              stroke: te,
              strokeOpacity: 0.18,
              strokeWidth: 3,
              children: [828, 856, 886, 918, 940].map((h) =>
                u.jsx("line", { x1: 500 - (h - 800) * 0.6, x2: 1420 + (h - 800) * 0.6, y1: h, y2: h }, h),
              ),
            }),
          ],
        }),
        u.jsx(SR, { x: 760, y: 140, night: o, f: t, id: `rw-${r}` }),
        !o &&
          u.jsx("path", { d: "M 770,436 L 640,700 L 1160,700 L 1030,436 Z", fill: "#fff2c4", opacity: 0.17 }),
        u.jsxs("g", {
          children: [
            u.jsx(je, { x: 90, y: 230, width: 250, height: 470, rx: 6, fill: "#6f8f98" }),
            u.jsx(je, { x: 106, y: 248, width: 100, height: 300, rx: 4, fill: "#a9c9d1" }),
            u.jsx("path", {
              d: "M 120,270 L 190,270 M 120,296 L 160,296",
              stroke: "#fff",
              strokeWidth: 6,
              opacity: 0.5,
              strokeLinecap: "round",
            }),
            u.jsx(je, { x: 220, y: 248, width: 104, height: 434, rx: 4, fill: "#628189" }),
            u.jsx("circle", { cx: 212, cy: 470, r: 7, fill: "#e6c36c", stroke: te, strokeWidth: 3 }),
            p &&
              u.jsxs("g", {
                children: [
                  u.jsx(je, { x: 106, y: 560, width: 100, height: 120, fill: "#3c5a62" }),
                  u.jsxs("g", {
                    transform: "translate(112,596)",
                    children: [
                      u.jsx("rect", {
                        width: 44,
                        height: 64,
                        rx: 4,
                        fill: "#7a4b32",
                        stroke: te,
                        strokeWidth: 4,
                      }),
                      u.jsx("rect", {
                        x: 50,
                        y: 8,
                        width: 40,
                        height: 56,
                        rx: 4,
                        fill: "#2f6fb5",
                        stroke: te,
                        strokeWidth: 4,
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
        u.jsxs("g", {
          children: [
            u.jsx(je, { x: 430, y: 170, width: 170, height: 140, rx: 6, fill: "#f6efe2" }),
            u.jsx(je, { x: 448, y: 188, width: 134, height: 104, fill: "#c9b99a", strokeWidth: 4 }),
            [480, 515, 552].map((h, v) =>
              u.jsxs(
                "g",
                {
                  children: [
                    u.jsx("circle", {
                      cx: h,
                      cy: 228,
                      r: 14,
                      fill: ["#d9a37f", "#c89873", "#e0b18b"][v],
                      stroke: te,
                      strokeWidth: 3,
                    }),
                    u.jsx("path", {
                      d: `M ${h - 18},270 Q ${h},238 ${h + 18},270 Z`,
                      fill: ["#2f7f7a", "#a14f63", "#4b79a8"][v],
                      stroke: te,
                      strokeWidth: 3,
                    }),
                  ],
                },
                h,
              ),
            ),
            u.jsx(Ec, { x: 1160, y: 200, f: t }),
            u.jsx(je, { x: 1330, y: 170, width: 120, height: 160, rx: 4, fill: "#fffaf0" }),
            u.jsx(je, { x: 1330, y: 170, width: 120, height: 36, fill: "#d9503f" }),
            u.jsx("g", {
              fill: te,
              opacity: 0.45,
              children: Array.from({ length: 12 }).map((h, v) =>
                u.jsx(
                  "rect",
                  { x: 1344 + (v % 4) * 26, y: 222 + Math.floor(v / 4) * 30, width: 14, height: 14, rx: 3 },
                  v,
                ),
              ),
            }),
            u.jsx("rect", {
              x: 1500,
              y: 190,
              width: 230,
              height: 14,
              rx: 5,
              fill: "#8a5a38",
              stroke: te,
              strokeWidth: 5,
            }),
            u.jsx("path", {
              d: "M 1540,204 L 1540,330 Q 1560,350 1580,330 L 1580,204 Z",
              fill: "#7aa3a0",
              stroke: te,
              strokeWidth: 4,
            }),
            u.jsx("path", {
              d: "M 1620,204 L 1612,360 L 1670,360 L 1666,204 Z",
              fill: "#c8794f",
              stroke: te,
              strokeWidth: 4,
            }),
          ],
        }),
        u.jsxs("g", {
          children: [
            u.jsx(je, { x: 1310, y: 560, width: 500, height: 40, rx: 6, fill: "#8a5a38" }),
            u.jsx(je, { x: 1322, y: 600, width: 26, height: 170, fill: "#7a4b2e" }),
            u.jsx(je, { x: 1774, y: 600, width: 26, height: 170, fill: "#7a4b2e" }),
            u.jsx(je, { x: 1310, y: 510, width: 500, height: 56, rx: 10, fill: "#e8b6b0" }),
            u.jsx("path", {
              d: "M 1330,530 H 1790 M 1330,548 H 1790",
              stroke: "#fff",
              strokeWidth: 4,
              opacity: 0.35,
              strokeDasharray: "22 14",
            }),
            u.jsx(je, { x: 1330, y: 470, width: 140, height: 50, rx: 22, fill: "#fffaf0" }),
            u.jsxs("g", {
              children: [
                u.jsx("path", {
                  d: "M 1146,796 L 1160,876 L 1220,876 L 1234,796 Z",
                  fill: "#c89b62",
                  stroke: te,
                  strokeWidth: 4.5,
                  strokeLinejoin: "round",
                }),
                u.jsx("path", {
                  d: "M 1152,824 L 1228,824 M 1156,850 L 1224,850 M 1166,798 L 1214,874 M 1214,798 L 1166,874",
                  stroke: te,
                  strokeWidth: 2.5,
                  opacity: 0.35,
                }),
                u.jsx(je, { x: 1138, y: 778, width: 104, height: 22, rx: 9, fill: "#d9b079", strokeWidth: 4.5 }),
              ],
            }),
            m &&
              u.jsxs("g", {
                children: [
                  u.jsx("path", {
                    d: "M 1300,150 L 1825,150 L 1845,560 L 1280,560 Z",
                    fill: "#f4f1ff",
                    opacity: 0.24,
                    stroke: te,
                    strokeWidth: 3,
                    strokeOpacity: 0.4,
                  }),
                  u.jsx("path", { d: "M 1300,150 H 1825", stroke: te, strokeWidth: 6 }),
                  [0, 1, 2, 3, 4, 5, 6].map((h) =>
                    u.jsx(
                      "line",
                      {
                        x1: 1300 + h * 86,
                        y1: 150,
                        x2: 1280 + h * 92,
                        y2: 560,
                        stroke: te,
                        strokeWidth: 2,
                        opacity: 0.16,
                      },
                      h,
                    ),
                  ),
                ],
              }),
          ],
        }),
        u.jsxs("g", {
          children: [
            u.jsx(je, { x: 1e3, y: 560, width: 150, height: 26, rx: 5, fill: "#8a5a38" }),
            u.jsx(je, { x: 1012, y: 586, width: 16, height: 112, fill: "#7a4b2e" }),
            u.jsx(je, { x: 1122, y: 586, width: 16, height: 112, fill: "#7a4b2e" }),
            o || i
              ? u.jsxs("g", {
                  children: [
                    u.jsx("path", {
                      d: "M 1060,560 V 520 H 1092 V 560",
                      stroke: te,
                      strokeWidth: 5,
                      fill: "none",
                    }),
                    u.jsx("path", {
                      d: "M 1056,520 H 1096 L 1102,444 H 1050 Z",
                      fill: "#ffe29a",
                      stroke: te,
                      strokeWidth: 5,
                    }),
                    u.jsx("circle", { cx: 1076, cy: 486, r: 26 * s, fill: "#fff3c4", opacity: 0.75 }),
                    u.jsx("rect", { x: 1048, y: 440, width: 56, height: 12, rx: 4, fill: te }),
                    u.jsx("path", {
                      d: "M 1062,440 Q 1076,420 1090,440",
                      stroke: te,
                      strokeWidth: 5,
                      fill: "none",
                    }),
                  ],
                })
              : u.jsx(Mm, { x: 1075, y: 560, s: 0.8 }),
          ],
        }),
        (o || i) && u.jsx(ql, { cx: 1076, cy: 480, r: 820 * s, id: `rl-${r}`, k: o ? 1.1 : 0.8 }),
        !o &&
          !i &&
          u.jsx("g", {
            children: u.jsx("rect", {
              x: 560,
              y: 52,
              width: 240,
              height: 14,
              rx: 7,
              fill: "#fffbe8",
              stroke: te,
              strokeWidth: 4,
            }),
          }),
      ],
    });
  },
  CR = ({ variant: t = "day" }) =>
    t !== "night" && t !== "net" && t !== "sick"
      ? null
      : u.jsxs("g", {
          children: [
            t === "sick" &&
              u.jsxs("g", {
                children: [
                  u.jsx("path", {
                    d: "M 1465,456 Q 1620,432 1796,462 L 1806,562 L 1455,562 Q 1450,510 1465,456 Z",
                    fill: "#c57657",
                    stroke: te,
                    strokeWidth: 5,
                    strokeLinejoin: "round",
                  }),
                  u.jsx("path", {
                    d: "M 1478,486 H 1792 M 1474,516 H 1798 M 1472,542 H 1800",
                    stroke: "#fbe7cc",
                    strokeWidth: 3,
                    opacity: 0.55,
                    strokeDasharray: "14 10",
                  }),
                  u.jsx("path", {
                    d: "M 1465,456 L 1492,456 L 1482,562 L 1455,562 Z",
                    fill: "#e6b88a",
                    stroke: te,
                    strokeWidth: 4,
                  }),
                ],
              }),
            u.jsx("path", {
              d: "M 1290,-20 L 1320,1100",
              stroke: "#f4f1ff",
              strokeWidth: 4,
              opacity: 0.2,
            }),
          ],
        }),
  ER = ({ f: t }) => {
    const r = 1 + Math.sin(t / 3.1) * 0.12 + Math.sin(t / 5.3) * 0.08;
    return u.jsxs("g", {
      children: [
        u.jsx("rect", { x: -400, y: -300, width: 2720, height: 1e3, fill: "#d6bd9b" }),
        u.jsx(ps, { x: -400, y: -200, w: 2720, h: 850, seed: "kit", color: "#4a2d18", n: 40 }),
        u.jsx("rect", { x: -400, y: -300, width: 2720, height: 150, fill: "#9c7a55" }),
        [-200, 100, 400, 700, 1e3, 1300, 1600, 1900].map((o) =>
          u.jsx("line", { x1: o, y1: -300, x2: o, y2: -150, stroke: te, strokeWidth: 5, opacity: 0.5 }, o),
        ),
        u.jsx(o0, { y: 700, top: "#a98466", bottom: "#7d5a43", id: "kf", lines: !1 }),
        u.jsx("g", {
          stroke: te,
          strokeOpacity: 0.12,
          strokeWidth: 3,
          children: [740, 800, 880, 980].map((o) => u.jsx("line", { x1: -400, x2: 2320, y1: o, y2: o }, o)),
        }),
        u.jsxs("g", {
          children: [
            u.jsx(je, { x: 1230, y: 170, width: 230, height: 250, fill: "#f4e2a6" }),
            u.jsx("path", { d: "M 1345,170 V 420 M 1230,295 H 1460", stroke: te, strokeWidth: 7 }),
            [1262, 1300, 1390, 1428].map((o) =>
              u.jsx("line", { x1: o, y1: 170, x2: o, y2: 420, stroke: te, strokeWidth: 4 }, o),
            ),
            u.jsx("path", {
              d: "M 1230,420 L 1100,700 L 1620,700 L 1460,420 Z",
              fill: "#fff2c4",
              opacity: 0.14,
            }),
          ],
        }),
        u.jsxs("g", {
          children: [
            u.jsx(je, { x: 150, y: 360, width: 420, height: 16, rx: 4, fill: "#8a5a38" }),
            [190, 260, 330, 400, 470].map((o, i) =>
              u.jsxs(
                "g",
                {
                  children: [
                    u.jsx(je, {
                      x: o,
                      y: 300 - (i % 2) * 8,
                      width: 50,
                      height: 60 + (i % 2) * 8,
                      rx: 8,
                      fill: ["#c98b4b", "#d9c07a", "#a06a4a", "#7aa387", "#c9a05a"][i],
                      strokeWidth: 4,
                    }),
                    u.jsx(je, {
                      x: o + 8,
                      y: 292 - (i % 2) * 8,
                      width: 34,
                      height: 12,
                      rx: 3,
                      fill: "#e8d3a8",
                      strokeWidth: 3,
                    }),
                  ],
                },
                o,
              ),
            ),
            u.jsx(je, { x: 150, y: 200, width: 420, height: 16, rx: 4, fill: "#8a5a38" }),
            [190, 250, 320, 400].map((o, i) =>
              u.jsx(
                je,
                {
                  x: o,
                  y: 160,
                  width: 44 + (i % 2) * 14,
                  height: 40,
                  rx: 6,
                  fill: ["#b0b6bd", "#c9a05a", "#9aa7b0", "#b9674a"][i],
                  strokeWidth: 4,
                },
                o,
              ),
            ),
          ],
        }),
        u.jsxs("g", {
          children: [
            u.jsx("line", { x1: 760, y1: -50, x2: 760, y2: 170, stroke: te, strokeWidth: 4 }),
            u.jsx("path", { d: "M 640,170 H 1000", stroke: te, strokeWidth: 6 }),
            [670, 740, 820, 900].map((o, i) =>
              u.jsxs(
                "g",
                {
                  transform: `translate(${o},170)`,
                  children: [
                    u.jsx("line", { y2: 26, stroke: te, strokeWidth: 4 }),
                    u.jsx("path", {
                      d: `M -${24 + (i % 2) * 8},26 H ${24 + (i % 2) * 8} L ${20 + (i % 2) * 8},${80 + i * 6} H -${20 + (i % 2) * 8} Z`,
                      fill: ["#b9bec4", "#c98b4b", "#a9aeb5", "#d1a35a"][i],
                      stroke: te,
                      strokeWidth: 4.5,
                      strokeLinejoin: "round",
                    }),
                  ],
                },
                o,
              ),
            ),
            u.jsx("path", { d: "M 960,170 V 270", stroke: te, strokeWidth: 5 }),
            u.jsx("ellipse", {
              cx: 960,
              cy: 290,
              rx: 22,
              ry: 28,
              fill: "#b9bec4",
              stroke: te,
              strokeWidth: 4,
            }),
          ],
        }),
        u.jsxs("g", {
          children: [
            u.jsx("path", {
              d: "M 640,700 Q 620,560 700,520 H 940 Q 1020,560 1000,700 Z",
              fill: "#b3774f",
              stroke: te,
              strokeWidth: 6,
              strokeLinejoin: "round",
            }),
            u.jsx("path", {
              d: "M 700,520 Q 820,500 940,520",
              stroke: te,
              strokeWidth: 4,
              fill: "none",
              opacity: 0.5,
            }),
            u.jsx("path", {
              d: "M 760,700 Q 760,630 820,630 Q 880,630 880,700 Z",
              fill: "#2b1810",
              stroke: te,
              strokeWidth: 5,
            }),
            u.jsxs("g", {
              transform: `translate(820,690) scale(${r})`,
              children: [
                u.jsx("path", {
                  d: "M -26,0 Q -34,-34 -8,-52 Q -4,-30 6,-44 Q 30,-24 24,0 Z",
                  fill: "#f2874b",
                  stroke: te,
                  strokeWidth: 3.5,
                }),
                u.jsx("path", { d: "M -12,0 Q -14,-20 0,-32 Q 14,-18 10,0 Z", fill: "#ffd45e" }),
              ],
            }),
            u.jsxs("g", {
              children: [
                u.jsx("path", {
                  d: "M 710,520 L 930,520 Q 960,440 900,420 H 740 Q 680,440 710,520 Z",
                  fill: "#8f949c",
                  stroke: te,
                  strokeWidth: 5.5,
                  strokeLinejoin: "round",
                }),
                u.jsx("ellipse", {
                  cx: 820,
                  cy: 420,
                  rx: 92,
                  ry: 20,
                  fill: "#6e737b",
                  stroke: te,
                  strokeWidth: 5,
                }),
                u.jsx("ellipse", { cx: 820, cy: 424, rx: 78, ry: 13, fill: "#d6b06b" }),
                u.jsx("path", {
                  d: "M 700,470 H 650 M 940,470 H 990",
                  stroke: te,
                  strokeWidth: 9,
                  strokeLinecap: "round",
                }),
              ],
            }),
            [0, 1, 2, 3].map((o) => {
              const i = ((t * 0.9 + o * 38) % 150) / 150;
              return u.jsx(
                "ellipse",
                {
                  cx: 780 + o * 22 + Math.sin(i * 6 + o) * 14,
                  cy: 400 - i * 220,
                  rx: 20 + i * 22,
                  ry: 14 + i * 14,
                  fill: "#fff",
                  opacity: 0.5 * (1 - i),
                },
                o,
              );
            }),
            u.jsxs("g", {
              children: [
                u.jsx("rect", {
                  x: 560,
                  y: 660,
                  width: 90,
                  height: 22,
                  rx: 10,
                  fill: "#8a5a38",
                  stroke: te,
                  strokeWidth: 4,
                  transform: "rotate(-8 600 670)",
                }),
                u.jsx("rect", {
                  x: 550,
                  y: 680,
                  width: 100,
                  height: 22,
                  rx: 10,
                  fill: "#7a4b2e",
                  stroke: te,
                  strokeWidth: 4,
                }),
              ],
            }),
          ],
        }),
        u.jsx(ql, { cx: 820, cy: 560, r: 520, id: "kfire", k: 0.55, color: "#ffb060" }),
        u.jsxs("g", {
          children: [
            u.jsx("path", {
              d: "M 1540,640 Q 1520,760 1550,860 H 1750 Q 1780,760 1760,640 Q 1650,610 1540,640 Z",
              fill: "#c9a66a",
              stroke: te,
              strokeWidth: 5.5,
              strokeLinejoin: "round",
            }),
            u.jsx("path", {
              d: "M 1548,660 Q 1650,690 1754,660",
              stroke: te,
              strokeWidth: 4,
              fill: "none",
              opacity: 0.6,
            }),
            u.jsx("path", {
              d: "M 1570,720 Q 1650,740 1740,720 M 1566,780 Q 1650,800 1746,780",
              stroke: te,
              strokeWidth: 3,
              opacity: 0.22,
              fill: "none",
            }),
            u.jsx(oo, { x: 1650, y: 810, size: 42, fill: "#7a3b2a", op: 0.7, children: "চাল" }),
            u.jsxs("g", {
              transform: "translate(1860,860)",
              children: [
                u.jsx("path", {
                  d: "M -70,-70 H 70 L 56,0 H -56 Z",
                  fill: "#d9b06b",
                  stroke: te,
                  strokeWidth: 5,
                }),
                u.jsx("path", {
                  d: "M -64,-46 H 64 M -60,-22 H 60",
                  stroke: te,
                  strokeWidth: 3,
                  opacity: 0.4,
                }),
                u.jsx("ellipse", { cy: -72, rx: 72, ry: 14, fill: "#c79b55", stroke: te, strokeWidth: 5 }),
                u.jsx("path", {
                  d: "M -30,-84 q 14,-22 38,-6 q 22,10 -4,16 Z",
                  fill: "#9db2c4",
                  stroke: te,
                  strokeWidth: 4,
                }),
              ],
            }),
            u.jsx(Mm, { x: 420, y: 760, s: 1.1 }),
            u.jsx(Mm, { x: 500, y: 780, s: 0.9, color: "#9a5d42" }),
          ],
        }),
      ],
    });
  },
  jR = () => u.jsx("g", {}),
  RR = { handheld: 1, boil: !0, grain: !0 },
  Uu = () => null,
  MR = {
    hospital: { back: yR, front: bR },
    village: { back: fR, front: Uu },
    yard: { back: cR, front: Uu },
    kitchen: { back: ER, front: jR },
    room: { back: kR, front: CR },
    bank: { back: xR, front: wR },
    road: { back: qy, front: Uu },
    accident: { back: hR, front: Uu },
  },
  TR = {
    ma: "#a14f63",
    rehana: "#c0503c",
    jalal: "#3f6a56",
    narrator: "#cf8b3f",
    sohel: "#4b79a8",
    doctor: "#6aa0b8",
    clerk: "#4d4a5c",
    girl: "#e39ab0",
    nani: "#93a47c",
    man1: "#b9573d",
    man2: "#6a8f7a",
    woman1: "#3f7fa6",
  },
  AR = {
    warm: {
      bg: "radial-gradient(ellipse at 45% 45%, rgba(255,214,150,0.12) 0%, rgba(0,0,0,0) 55%, rgba(43,24,52,0.42) 100%)",
      blend: "multiply",
    },
    memory: {
      bg: "radial-gradient(ellipse at 50% 50%, rgba(255,226,170,0.25) 0%, rgba(120,70,30,0.18) 60%, rgba(60,30,20,0.55) 100%)",
      blend: "multiply",
      filter: "sepia(0.55) saturate(0.85)",
    },
    night: {
      bg: "radial-gradient(ellipse at 52% 46%, rgba(255,210,140,0.20) 0%, rgba(70,80,150,0.42) 50%, rgba(20,20,60,0.72) 100%)",
      blend: "multiply",
    },
    cold: {
      bg: "radial-gradient(ellipse at 50% 45%, rgba(230,245,255,0.10) 0%, rgba(150,190,210,0.22) 55%, rgba(30,40,70,0.5) 100%)",
      blend: "multiply",
    },
    none: { bg: "none", blend: "normal" },
  },
  LR = ({ sc: t, si: r, f: o, p: i }) => {
    const s = Ho(r),
      c = Uj(t.cam, o),
      m = Bj(o, i.handheld);
    let p = 0,
      h = 0,
      v = 0;
    for (const _ of t.cues ?? []) {
      if (_.sfx !== "crash") continue;
      const $ = o - _.f;
      if ($ >= 0 && $ < 28) {
        const Q = Math.exp(-$ / 6) * Math.sin($ * 1.9);
        ((p = Q * 30), (h = Q * 22), (v = Q * 1.2));
      }
    }
    const b = c.z * m.zoom,
      x = m.dx + p,
      S = m.dy + h,
      C = m.rot + v,
      E = (_) => {
        const $ = 1 + (b - 1) * _,
          Q = $n / 2 + (c.cx - $n / 2) * _,
          Y = Pn / 2 + (c.cy - Pn / 2) * _;
        return `translate(${$n / 2 + x}px, ${Pn / 2 + S}px) rotate(${C}deg) scale(${$}) translate(${-Q}px, ${-Y}px)`;
      },
      k = (_) => {
        const $ = (C * Math.PI) / 180,
          Q = (_.x - c.cx) * b,
          Y = (_.y - c.cy) * b;
        return {
          x: $n / 2 + x + Q * Math.cos($) - Y * Math.sin($),
          y: Pn / 2 + S + Q * Math.sin($) + Y * Math.cos($),
        };
      },
      j = MR[t.bg],
      A = { f: o, variant: t.variant, s0: s },
      T = t.actors
        .map((_) => ({ a: _, st: qj(t, _, o) }))
        .filter(({ st: _ }) => _.x > -700 && _.x < 2600)
        .sort((_, $) => _.st.y - $.st.y),
      R = `boil-${Math.floor(o / 3) % 3}`,
      N = AR[t.grade ?? "warm"],
      D = (_) => {
        const $ = t.actors.find((Y) => Y.id === _);
        if (!$) return null;
        const Q = k(Nj($, o));
        return Q.x < 40 || Q.x > $n - 40 || Q.y < -200 || Q.y > Pn ? null : Q;
      },
      F = (_) =>
        u.jsx("svg", {
          width: $n,
          height: Pn,
          viewBox: `0 0 ${$n} ${Pn}`,
          style: { position: "absolute", left: 0, top: 0, overflow: "visible" },
          children: _,
        });
    return u.jsxs(u.Fragment, {
      children: [
        u.jsx("div", {
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            width: $n,
            height: Pn,
            transformOrigin: "0 0",
            transform: E(1),
            filter: N.filter,
          },
          children: F(
            u.jsxs(u.Fragment, {
              children: [
                u.jsx(j.back, { ...A }),
                u.jsx("g", {
                  filter: i.boil ? `url(#${R})` : void 0,
                  children: T.map(({ a: _, st: $ }) => u.jsx(Rj, { id: _.id, frame: o, st: $ }, _.id)),
                }),
                u.jsx(j.front, { ...A }),
              ],
            }),
          ),
        }),
        u.jsx("div", {
          style: {
            position: "absolute",
            left: 0,
            top: 0,
            width: $n,
            height: Pn,
            transformOrigin: "0 0",
            transform: E(1.32),
            pointerEvents: "none",
          },
          children: F(
            u.jsx("g", {
              opacity: 0.22,
              children: [0, 1, 2, 3, 4].map((_) => {
                const mx = (220 + _ * 390 + Math.sin((o + _ * 47) / 75) * 36) % 2020 - 50,
                  my = 140 + ((_ * 173) % 720) + Math.cos((o + _ * 31) / 64) * 24;
                return u.jsx(
                  "circle",
                  {
                    cx: mx,
                    cy: my,
                    r: 3 + (_ % 3) * 1.4,
                    fill: t.grade === "cold" ? "#e8f6ff" : "#fff4d2",
                  },
                  _,
                );
              }),
            }),
          ),
        }),
        u.jsx(yc, { style: { background: N.bg, mixBlendMode: N.blend, pointerEvents: "none" } }),
        (t.inserts ?? []).map((h, v) => u.jsx(sR, { f: o, ins: h, letterUnit: NR(o) }, v)),
        u.jsx(rR, {
          f: o,
          head: D,
          accent: (_) => TR[_],
          hideCap: (t.inserts ?? []).some((h) => h.kind === "end" && o >= h.f0 && o <= h.f1 + 16),
        }),
      ],
    });
  },
  OR = (t) => {
    const r = { ...RR, ...t },
      o = Br(),
      i = Wy(o),
      s = wa[i],
      c = Ho(i),
      m = By(i),
      p =
        Qt(o, [c, c + 9], [0, 1], { extrapolateRight: "clamp" }) *
        Qt(o, [m - 9, m], [1, 0], { extrapolateLeft: "clamp" }) *
        (i === wa.length - 1 ? Qt(o, [Vr - 36, Vr - 1], [1, 0], { extrapolateLeft: "clamp" }) : 1);
    return u.jsxs(yc, {
      style: { background: "#120d1c", overflow: "hidden" },
      children: [
        u.jsx("svg", {
          width: 0,
          height: 0,
          style: { position: "absolute" },
          children: u.jsxs("defs", {
            children: [
              [0, 1, 2].map((h) =>
                u.jsxs(
                  "filter",
                  {
                    id: `boil-${h}`,
                    x: "-5%",
                    y: "-5%",
                    width: "110%",
                    height: "110%",
                    children: [
                      u.jsx("feTurbulence", {
                        type: "fractalNoise",
                        baseFrequency: "0.018 0.022",
                        numOctaves: 2,
                        seed: h * 7 + 3,
                        result: "n",
                      }),
                      u.jsx("feDisplacementMap", {
                        in: "SourceGraphic",
                        in2: "n",
                        scale: 4.2,
                        xChannelSelector: "R",
                        yChannelSelector: "G",
                      }),
                    ],
                  },
                  h,
                ),
              ),
              u.jsxs("filter", {
                id: "grain-f",
                x: "0",
                y: "0",
                width: "100%",
                height: "100%",
                children: [
                  u.jsx("feTurbulence", {
                    type: "fractalNoise",
                    baseFrequency: "0.9",
                    numOctaves: 2,
                    seed: Math.floor(o / 2) % 9,
                  }),
                  u.jsx("feColorMatrix", { type: "saturate", values: "0" }),
                ],
              }),
            ],
          }),
        }),
        u.jsxs(yc, {
          style: { opacity: p },
          children: [
            u.jsx(LR, { sc: s, si: i, f: o, p: r }),
            r.grain &&
              u.jsx("svg", {
                width: $n,
                height: Pn,
                style: {
                  position: "absolute",
                  inset: 0,
                  opacity: 0.09,
                  mixBlendMode: "multiply",
                  pointerEvents: "none",
                },
                children: u.jsx("rect", { width: $n, height: Pn, filter: "url(#grain-f)" }),
              }),
          ],
        }),
      ],
    });
  };
function NR(t) {
  const r = df(t);
  return Math.max(151, Math.min(157, r));
}
const Bu = (t) => {
  const r = Math.floor(t / li);
  return `${Math.floor(r / 60)}:${String(r % 60).padStart(2, "0")}`;
};

export { OR as Episode, $n as WIDTH, Pn as HEIGHT, li as FPS, Vr as DURATION, wa as SCENES, Ho as sceneStart, By as sceneEnd, Wy as sceneIndexAt, Bu as fmtTime, An as UNITS, y as uStart, oe as uEnd };
