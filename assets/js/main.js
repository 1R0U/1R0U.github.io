(() => {
  "use strict";

  const WORKS = window.WORKS || [];
  const SKILLS = window.SKILLS || [];
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));

  /* ---------- seeded random (同じ作品は毎回同じ絵になる) ---------- */
  const rng = (seedStr) => {
    let h = 1779033703 ^ seedStr.length;
    for (let i = 0; i < seedStr.length; i++) {
      h = Math.imul(h ^ seedStr.charCodeAt(i), 3432918353);
      h = (h << 13) | (h >>> 19);
    }
    return () => {
      h = Math.imul(h ^ (h >>> 16), 2246822507);
      h = Math.imul(h ^ (h >>> 13), 3266489909);
      return ((h ^= h >>> 16) >>> 0) / 4294967296;
    };
  };

  /* ---------- cover art (SVG, 800x500) ---------- */
  const W = 800, H = 500;
  const svg = (id, c, body, bg = "#101216") => `
    <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <radialGradient id="g-${id}" cx="70%" cy="30%" r="80%">
          <stop offset="0" stop-color="${c}" stop-opacity=".28"/>
          <stop offset="1" stop-color="${c}" stop-opacity="0"/>
        </radialGradient>
        <filter id="glow-${id}" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>
      <rect width="${W}" height="${H}" fill="${bg}"/>
      <rect width="${W}" height="${H}" fill="url(#g-${id})"/>
      ${body}
    </svg>`;

  const ART = {
    // 見下ろし2Dグリッドのダンジョン
    dungeon(id, c) {
      const r = rng(id), s = 40, cols = 20, rows = 13;
      let g = "";
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const wall = x === 2 || x === 17 || y === 1 || y === 11;
          const inside = x >= 2 && x <= 17 && y >= 1 && y <= 11;
          if (!inside) continue;
          g += `<rect x="${x * s + 1}" y="${y * s + 1}" width="${s - 2}" height="${s - 2}" rx="3" fill="${wall ? c : "#ffffff"}" fill-opacity="${wall ? 0.22 : 0.03 + r() * 0.03}"/>`;
        }
      // 家具 = 地形
      const furn = [[4, 3, 3, 2], [13, 3, 3, 1], [11, 7, 2, 3], [5, 8, 2, 2]];
      furn.forEach(([x, y, w, h]) => (g += `<rect x="${x * s + 4}" y="${y * s + 4}" width="${w * s - 8}" height="${h * s - 8}" rx="6" fill="#0b0d10" stroke="${c}" stroke-opacity=".5" stroke-width="2"/>`));
      // 経路
      g += `<path d="M ${9.5 * s} ${11.5 * s} V ${6.5 * s} H ${15.5 * s} V ${5.5 * s}" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="2 12" stroke-linecap="round" opacity=".9"/>`;
      // モンスター（ピクセル）
      const sprite = ["01110", "11011", "11111", "10101"];
      [[15, 5], [8, 4], [14, 9], [4, 6]].forEach(([mx, my], i) => {
        const p = 6, ox = mx * s + 5, oy = my * s + 8;
        sprite.forEach((row, yy) => [...row].forEach((v, xx) => {
          if (v === "1") g += `<rect x="${ox + xx * p}" y="${oy + yy * p}" width="${p}" height="${p}" fill="${i === 0 ? c : "#f1eee6"}"/>`;
        }));
      });
      g += `<g filter="url(#glow-${id})"><circle cx="${9.5 * s}" cy="${11.5 * s}" r="9" fill="${c}"/></g>`;
      return svg(id, c, g, "#0c1210");
    },

    // 家とコイン
    guild(id, c) {
      let g = "";
      const houses = [[90, 330, 1], [250, 300, 1.25], [440, 320, 1.05], [600, 290, 1.3]];
      houses.forEach(([x, y, k], i) => {
        const w = 110 * k, h = 90 * k;
        g += `<g transform="translate(${x} ${y})">
          <polygon points="${-10} ${0} ${w / 2} ${-h * 0.75} ${w + 10} 0" fill="${i % 2 ? c : "#ffffff"}" fill-opacity="${i % 2 ? 0.9 : 0.12}"/>
          <rect x="0" y="0" width="${w}" height="${h}" fill="#ffffff" fill-opacity=".07" stroke="#ffffff" stroke-opacity=".18"/>
          <rect x="${w * 0.4}" y="${h * 0.45}" width="${w * 0.2}" height="${h * 0.55}" fill="${c}" fill-opacity=".55"/>
          <rect x="${w * 0.12}" y="${h * 0.2}" width="${w * 0.18}" height="${w * 0.18}" fill="${c}" fill-opacity=".3"/>
        </g>`;
      });
      g += `<rect x="0" y="420" width="${W}" height="80" fill="#ffffff" fill-opacity=".04"/>`;
      const coins = [[170, 140, 34], [330, 90, 26], [520, 130, 40], [690, 80, 24], [410, 200, 18]];
      coins.forEach(([x, y, rr]) => {
        g += `<g filter="url(#glow-${id})"><circle cx="${x}" cy="${y}" r="${rr}" fill="${c}"/></g>
          <circle cx="${x}" cy="${y}" r="${rr * 0.72}" fill="none" stroke="#3a2a00" stroke-opacity=".5" stroke-width="2"/>
          <text x="${x}" y="${y + rr * 0.32}" text-anchor="middle" font-family="DotGothic16, monospace" font-size="${rr * 0.95}" fill="#3a2a00">G</text>`;
      });
      return svg(id, c, g, "#15120a");
    },

    // 欲望5軸レーダー + 新聞
    nation(id, c) {
      const cx = 500, cy = 255, R = 150, axes = 5;
      const vals = [0.9, 0.55, 0.75, 0.4, 0.95];
      const labels = ["支配", "我欲", "変革", "威信", "狂気"];
      const pt = (i, k) => {
        const a = -Math.PI / 2 + (i * 2 * Math.PI) / axes;
        return [cx + Math.cos(a) * R * k, cy + Math.sin(a) * R * k];
      };
      let g = "";
      [0.25, 0.5, 0.75, 1].forEach((k) => (g += `<polygon points="${[...Array(axes)].map((_, i) => pt(i, k).join(",")).join(" ")}" fill="none" stroke="#ffffff" stroke-opacity=".12"/>`));
      for (let i = 0; i < axes; i++) {
        const [x, y] = pt(i, 1), [lx, ly] = pt(i, 1.17);
        g += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="#ffffff" stroke-opacity=".12"/>`;
        g += `<text x="${lx}" y="${ly + 6}" text-anchor="middle" font-family="Zen Kaku Gothic New, sans-serif" font-weight="700" font-size="18" fill="#ffffff" fill-opacity=".6">${labels[i]}</text>`;
      }
      g += `<g filter="url(#glow-${id})"><polygon points="${vals.map((v, i) => pt(i, v).join(",")).join(" ")}" fill="${c}" fill-opacity=".35" stroke="${c}" stroke-width="3"/></g>`;
      vals.forEach((v, i) => { const [x, y] = pt(i, v); g += `<circle cx="${x}" cy="${y}" r="5" fill="${c}"/>`; });
      // 新聞の見出し
      g += `<rect x="120" y="80" width="220" height="340" fill="#f1eee6" fill-opacity=".06" stroke="#f1eee6" stroke-opacity=".15"/>`;
      g += `<text x="140" y="135" font-family="Zen Kaku Gothic New, sans-serif" font-weight="900" font-size="34" fill="#f1eee6">号外</text>`;
      g += `<rect x="140" y="155" width="180" height="16" fill="${c}"/>`;
      [195, 220, 245, 270, 310, 335, 360, 385].forEach((y, i) => (g += `<rect x="140" y="${y}" width="${i % 4 === 3 ? 100 : 180}" height="7" fill="#f1eee6" fill-opacity=".18"/>`));
      return svg(id, c, g, "#140c0c");
    },

    // ピクセルハート + 家計簿の棒グラフ
    heart(id, c) {
      const map = ["0110110", "1111111", "1111111", "0111110", "0011100", "0001000"];
      const p = 34, ox = 470, oy = 120;
      let g = "";
      const bars = [0.4, 0.62, 0.35, 0.78, 0.55, 0.9];
      bars.forEach((v, i) => {
        const h = v * 250, x = 70 + i * 52;
        g += `<rect x="${x}" y="${420 - h}" width="34" height="${h}" rx="5" fill="${i === bars.length - 1 ? c : "#ffffff"}" fill-opacity="${i === bars.length - 1 ? 0.9 : 0.12}"/>`;
      });
      g += `<line x1="56" y1="421" x2="380" y2="421" stroke="#ffffff" stroke-opacity=".2"/>`;
      g += `<text x="70" y="140" font-family="JetBrains Mono, monospace" font-size="20" fill="#ffffff" fill-opacity=".45">¥ SAVED</text>`;
      let hh = "";
      map.forEach((row, y) => [...row].forEach((v, x) => { if (v === "1") hh += `<rect x="${ox + x * p}" y="${oy + y * p}" width="${p - 3}" height="${p - 3}" rx="4" fill="${c}"/>`; }));
      g += `<g filter="url(#glow-${id})">${hh}</g>`;
      g += `<rect x="${ox + p}" y="${oy + p * 0.9}" width="${p * 0.6}" height="${p * 0.6}" fill="#ffffff" fill-opacity=".8"/>`;
      return svg(id, c, g, "#140c12");
    },

    // 振動の ● ━ パターン
    vibe(id, c) {
      const bits = "1001011001110100";
      let g = "", x = 70;
      const y = 250;
      g += `<rect x="70" y="140" width="660" height="1" fill="#ffffff" fill-opacity=".15"/><rect x="70" y="360" width="660" height="1" fill="#ffffff" fill-opacity=".15"/>`;
      let marks = "";
      [...bits].forEach((b) => {
        if (b === "1") { marks += `<rect x="${x}" y="${y - 9}" width="58" height="18" rx="9" fill="${c}"/>`; x += 78; }
        else { marks += `<circle cx="${x + 9}" cy="${y}" r="10" fill="${c}"/>`; x += 38; }
      });
      g += `<g filter="url(#glow-${id})">${marks}</g>`;
      // 振動波形
      let d = "M 70 420";
      for (let i = 0; i <= 660; i += 4) {
        const amp = 22 * Math.abs(Math.sin(i / 48)) * (0.4 + 0.6 * Math.abs(Math.sin(i / 130)));
        d += ` L ${70 + i} ${420 + Math.sin(i / 3) * amp}`;
      }
      g += `<path d="${d}" fill="none" stroke="${c}" stroke-opacity=".55" stroke-width="2"/>`;
      g += `<text x="70" y="110" font-family="JetBrains Mono, monospace" font-size="20" fill="#ffffff" fill-opacity=".45">ID 42 → ● ━ ━ ● ━ ●</text>`;
      return svg(id, c, g, "#0a1216");
    },

    // スワイプするカード
    swipe(id, c) {
      let g = "";
      const card = (x, y, rot, op, label, col) => `
        <g transform="translate(${x} ${y}) rotate(${rot})">
          <rect x="-120" y="-160" width="240" height="320" rx="22" fill="#1e1a2a" stroke="${col}" stroke-opacity="${op}" stroke-width="2"/>
          <rect x="-90" y="-120" width="180" height="110" rx="12" fill="${col}" fill-opacity="${op * 0.25}"/>
          <rect x="-90" y="10" width="150" height="12" rx="6" fill="#ffffff" fill-opacity="${op * 0.3}"/>
          <rect x="-90" y="36" width="110" height="12" rx="6" fill="#ffffff" fill-opacity="${op * 0.2}"/>
          ${label ? `<text x="0" y="118" text-anchor="middle" font-family="DotGothic16, monospace" font-size="30" fill="${col}">${label}</text>` : ""}
        </g>`;
      g += card(400, 260, -4, 0.3, "", "#ffffff");
      g += card(400, 255, 3, 0.45, "", "#ffffff");
      g += `<g filter="url(#glow-${id})">${card(520, 240, 14, 1, "ADOPT →", c)}</g>`;
      g += `<text x="120" y="270" font-family="JetBrains Mono, monospace" font-size="54" fill="#ffffff" fill-opacity=".18">←</text>`;
      g += `<text x="640" y="450" font-family="JetBrains Mono, monospace" font-size="18" fill="${c}" fill-opacity=".8">PR #1 opened</text>`;
      return svg(id, c, g, "#100d18");
    },

    // 写真のグリッド
    photos(id, c) {
      const r = rng(id);
      let g = "";
      const cols = [[60, 4], [230, 3], [400, 4], [570, 3]];
      cols.forEach(([x, n], ci) => {
        let y = ci % 2 ? 40 : 10;
        for (let i = 0; i < n; i++) {
          const h = 90 + r() * 90;
          const hue = r() > 0.6;
          g += `<rect x="${x}" y="${y}" width="150" height="${h}" rx="14" fill="${hue ? c : "#ffffff"}" fill-opacity="${hue ? 0.25 + r() * 0.4 : 0.05 + r() * 0.07}"/>`;
          if (hue) g += `<circle cx="${x + 40}" cy="${y + 34}" r="12" fill="#ffffff" fill-opacity=".5"/><path d="M ${x + 14} ${y + h - 14} l 44 -40 l 30 26 l 22 -18 l 26 32 z" fill="#ffffff" fill-opacity=".35"/>`;
          y += h + 14;
        }
      });
      g += `<g filter="url(#glow-${id})"><rect x="520" y="400" width="210" height="44" rx="22" fill="${c}"/></g>`;
      g += `<text x="625" y="429" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="17" fill="#2a1406">#AI-tagged</text>`;
      return svg(id, c, g, "#140f0b");
    },

    // 青海波 + 月
    wind(id, c) {
      let g = "";
      const R = 46;
      for (let row = 0; row < 9; row++) {
        for (let col = -1; col < 11; col++) {
          const cx = col * R * 2 + (row % 2 ? R : 0), cy = 140 + row * (R * 0.55);
          if (cy < 250) continue;
          for (let k = 4; k >= 1; k--)
            g += `<circle cx="${cx}" cy="${cy}" r="${(R * k) / 4}" fill="${k % 2 ? "#0f1120" : "#121733"}" stroke="${c}" stroke-opacity="${0.15 + k * 0.08}" stroke-width="2"/>`;
        }
      }
      g = `<g filter="url(#glow-${id})"><circle cx="590" cy="130" r="64" fill="${c}" fill-opacity=".9"/></g>` + g;
      // 声の波紋
      [80, 120, 160].forEach((rr, i) => (g += `<circle cx="590" cy="130" r="${rr}" fill="none" stroke="${c}" stroke-opacity="${0.3 - i * 0.08}" stroke-width="2"/>`));
      g += `<text x="150" y="170" font-family="Zen Kaku Gothic New, serif" font-weight="900" font-size="64" fill="#ffffff" fill-opacity=".85">風流</text>`;
      return svg(id, c, g, "#0c0e1a");
    },

    // 神経衰弱
    cards(id, c) {
      const r = rng(id);
      let g = "";
      const suits = ["♠", "♥", "♦", "♣", "★"];
      for (let y = 0; y < 3; y++)
        for (let x = 0; x < 6; x++) {
          const px = 70 + x * 112, py = 60 + y * 132;
          const open = (x === 1 && y === 1) || (x === 4 && y === 0) || r() > 0.82;
          const pair = (x === 1 && y === 1) || (x === 4 && y === 0);
          if (open) {
            g += `<g ${pair ? `filter="url(#glow-${id})"` : ""}><rect x="${px}" y="${py}" width="92" height="118" rx="10" fill="${pair ? c : "#f1eee6"}"/></g>`;
            g += `<text x="${px + 46}" y="${py + 76}" text-anchor="middle" font-size="44" fill="${pair ? "#2a2200" : "#1a1a1a"}">${pair ? "★" : suits[Math.floor(r() * 4)]}</text>`;
          } else {
            g += `<rect x="${px}" y="${py}" width="92" height="118" rx="10" fill="#1d1f26" stroke="#ffffff" stroke-opacity=".14"/>`;
            g += `<rect x="${px + 10}" y="${py + 10}" width="72" height="98" rx="6" fill="none" stroke="${c}" stroke-opacity=".25" stroke-dasharray="4 5"/>`;
          }
        }
      return svg(id, c, g, "#121108");
    },

    // 骨格推定のスティックフィギュア
    pose(id, c) {
      const P = { head: [330, 130], neck: [330, 185], sh_l: [290, 195], sh_r: [370, 195], el_l: [255, 255], wr_l: [290, 300], el_r: [450, 200], wr_r: [540, 195], hip: [330, 310], hip_l: [305, 315], hip_r: [355, 315], kn_l: [280, 395], an_l: [270, 470], kn_r: [400, 380], an_r: [430, 455] };
      const bones = [["neck", "sh_l"], ["neck", "sh_r"], ["sh_l", "el_l"], ["el_l", "wr_l"], ["sh_r", "el_r"], ["el_r", "wr_r"], ["neck", "hip"], ["hip", "hip_l"], ["hip", "hip_r"], ["hip_l", "kn_l"], ["kn_l", "an_l"], ["hip_r", "kn_r"], ["kn_r", "an_r"]];
      let g = "";
      g += `<rect x="190" y="70" width="420" height="420" fill="none" stroke="#ffffff" stroke-opacity=".12" stroke-dasharray="6 8"/>`;
      let sk = bones.map(([a, b]) => `<line x1="${P[a][0]}" y1="${P[a][1]}" x2="${P[b][0]}" y2="${P[b][1]}" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`).join("");
      sk += Object.entries(P).filter(([k]) => k !== "head").map(([, [x, y]]) => `<circle cx="${x}" cy="${y}" r="7" fill="#ffffff"/>`).join("");
      sk += `<circle cx="${P.head[0]}" cy="${P.head[1]}" r="34" fill="none" stroke="${c}" stroke-width="5"/>`;
      g += `<g filter="url(#glow-${id})">${sk}</g>`;
      [0, 1, 2].forEach((i) => (g += `<line x1="${560 + i * 18}" y1="${170 + i * 22}" x2="${640 + i * 26}" y2="${165 + i * 24}" stroke="${c}" stroke-opacity="${0.8 - i * 0.2}" stroke-width="4" stroke-linecap="round"/>`));
      g += `<text x="600" y="300" font-family="DotGothic16, monospace" font-size="52" fill="${c}">PUNCH!</text>`;
      g += `<text x="210" y="100" font-family="JetBrains Mono, monospace" font-size="15" fill="#ffffff" fill-opacity=".45">pose: PUNCH  conf 0.94</text>`;
      return svg(id, c, g, "#0a1412");
    }
  };

  const cover = (w, label = true) => `
    <div class="cover" style="--c:${w.color}">
      ${(ART[w.art] || ART.cards)(w.id, w.color)}
      ${w.image ? `<img src="${esc(w.image)}" alt="${esc(w.title)} の画面" loading="lazy" onerror="this.remove()">` : ""}
      ${label ? `<span class="cover__label">${esc(w.period)}</span>` : ""}
    </div>`;

  const KIND = { game: "ゲーム", app: "アプリ", hackathon: "ハッカソン" };
  const teamLabel = (w) => (w.team === "solo" ? "個人開発" : "チーム開発");
  const tags = (arr, n = 99) => `<ul class="tags">${arr.slice(0, n).map((t) => `<li>${esc(t)}</li>`).join("")}${arr.length > n ? `<li>+${arr.length - n}</li>` : ""}</ul>`;

  /* ---------- profile ---------- */
  const P = window.PROFILE || {};
  const setText = (sel, v) => { const el = $(sel); if (!el) return; el.textContent = v || ""; el.hidden = !v; };
  setText("#navName", P.name);
  setText("#heroOrg", P.org);
  setText("#heroRole", P.role);
  setText("#heroName", P.name);
  setText("#heroNameEn", P.nameEn);
  setText("#heroLead", P.lead);
  setText("#contactText", P.contact);
  setText("#footOrg", P.name);
  setText("#footName", [P.name, P.nameEn && `(${P.nameEn})`].filter(Boolean).join(" "));
  setText("#year", String(new Date().getFullYear()));

  $("#avatar").innerHTML = P.avatar
    ? `<img src="${esc(P.avatar)}" alt="${esc(P.name || "")}">`
    : `<span>${esc((P.nameEn || P.name || "?").slice(0, 2))}</span>`;
  // 学年（4月始まり）を入学年から計算
  const now = new Date();
  const schoolYear = now.getMonth() >= 3 ? now.getFullYear() : now.getFullYear() - 1;
  const g = P.enrollYear ? schoolYear - P.enrollYear + 1 : 0;
  const grade = g >= 1 && g <= 4 ? `${g}年` : g > 4 ? "卒業" : "";
  $("#facts").innerHTML = (P.facts || []).filter((f) => f.value)
    .map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value.replace("{grade}", grade).trim())}</dd></div>`).join("");
  $("#aboutMain").innerHTML = (P.about || []).filter((a) => a.body)
    .map((a) => `<div class="about__block">${a.heading ? `<h3>${esc(a.heading)}</h3>` : ""}<p>${esc(a.body)}</p></div>`).join("");

  const ICON = {
    github: '<path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/>',
    x: '<path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.67l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z"/>',
    instagram: '<path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16ZM12 0C8.74 0 8.33.01 7.05.07 5.78.13 4.9.33 4.14.63c-.79.3-1.46.72-2.13 1.38A5.9 5.9 0 0 0 .63 4.14C.33 4.9.13 5.78.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.27.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13a5.9 5.9 0 0 0 2.13 1.38c.76.3 1.64.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.27-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.64.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.27-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63C19.1.33 18.22.13 16.95.07 15.67.01 15.26 0 12 0Zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32ZM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm6.4-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88Z"/>',
    mail: '<path d="M2 4h20a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1Zm1.6 2L12 12.3 20.4 6H3.6ZM21 7.25l-8.4 6.3a1 1 0 0 1-1.2 0L3 7.25V18h18V7.25Z"/>',
    web: '<path d="M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22Zm7.9 10h-3.95a17 17 0 0 0-1.4-6.3A9 9 0 0 1 19.9 11ZM12 3.04c.9 1.1 1.8 3.5 1.95 7.96h-3.9C10.2 6.54 11.1 4.14 12 3.04ZM9.45 4.7A17 17 0 0 0 8.05 11H4.1a9 9 0 0 1 5.35-6.3ZM4.1 13h3.95a17 17 0 0 0 1.4 6.3A9 9 0 0 1 4.1 13Zm7.9 7.96c-.9-1.1-1.8-3.5-1.95-7.96h3.9c-.15 4.46-1.05 6.86-1.95 7.96Zm2.55-1.66a17 17 0 0 0 1.4-6.3h3.95a9 9 0 0 1-5.35 6.3Z"/>'
  };
  const linkItems = (P.links || []).filter((l) => l.url);
  const linkHTML = (l) => `<li><a class="link" href="${esc(l.url)}" ${l.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'}>
      <svg viewBox="0 0 24 24" aria-hidden="true">${ICON[l.icon] || ICON.web}</svg>
      <span><b>${esc(l.label)}</b>${l.handle ? `<small>${esc(l.handle)}</small>` : ""}</span></a></li>`;
  $("#links").innerHTML = linkItems.map(linkHTML).join("");
  $("#footLinks").innerHTML = linkItems.map((l) => `<li><a href="${esc(l.url)}" aria-label="${esc(l.label)}" ${l.url.startsWith("mailto:") ? "" : 'target="_blank" rel="noopener"'}><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[l.icon] || ICON.web}</svg></a></li>`).join("");

  /* ---------- works ---------- */
  const sorted = WORKS; // works.js の並び順のまま表示
  $("#grid").innerHTML = sorted.map((w) => `
    <button class="card" style="--c:${w.color}" data-id="${w.id}"
      data-kind="${w.kind.join(" ")} ${w.team}" aria-label="${esc(w.title)} の詳細を開く">
      ${cover(w)}
      <div class="card__body">
        <div class="card__top">
          <span class="badge">${w.kind.map((k) => KIND[k]).join(" / ")}</span>
          <span>${teamLabel(w)}</span>
        </div>
        <h3 class="card__title">${esc(w.title)}</h3>
        <p class="card__tagline">${esc(w.tagline)}</p>
        ${tags(w.tech, 4)}
      </div>
    </button>`).join("");

  $$(".chip").forEach((chip) =>
    chip.addEventListener("click", () => {
      $$(".chip").forEach((c) => { c.classList.toggle("is-active", c === chip); c.setAttribute("aria-selected", c === chip); });
      const f = chip.dataset.filter;
      $$("#grid .card").forEach((card) => card.classList.toggle("is-hidden", !(f === "all" || card.dataset.kind.split(" ").includes(f))));
    })
  );

  /* ---------- skills ---------- */
  $("#skillList").innerHTML = SKILLS.map((s) => `
    <div class="skill">
      <p class="skill__group">${esc(s.group)}</p>
      <ul class="skill__items">${s.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>
    </div>`).join("");

  /* ---------- modal ---------- */
  const modal = $("#modal");
  const openWork = (id) => {
    const w = WORKS.find((x) => x.id === id);
    if (!w) return;
    $("#modalBody").innerHTML = `
      <button class="modal__close" aria-label="閉じる">✕</button>
      ${cover(w, false)}
      <div class="modal__content" style="--c:${w.color}">
        <p class="modal__meta">${esc(w.period)}・${w.kind.map((k) => KIND[k]).join(" / ")}・${teamLabel(w)}${w.status ? `・${esc(w.status)}` : ""}</p>
        <h2 class="modal__title" id="modalTitle">${esc(w.title)}</h2>
        ${w.kana ? `<p class="modal__kana">${esc(w.kana)}</p>` : ""}
        <p class="modal__summary">${esc(w.summary)}</p>
        <div class="modal__cols">
          <div>
            <h3>ポイント</h3>
            <ul class="modal__points">${w.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
          </div>
          <div>
            <dl>
              <div><dt>担当</dt><dd>${esc(w.role)}</dd></div>
              <div><dt>期間</dt><dd>${esc(w.period)}</dd></div>
              <div><dt>技術</dt><dd>${tags(w.tech)}</dd></div>
            </dl>
          </div>
        </div>
        <div class="modal__actions">
          ${w.repo ? `<a class="btn btn--primary" href="${esc(w.repo)}" target="_blank" rel="noopener">GitHub で見る ↗</a>` : `<span class="modal__private">リポジトリは非公開です</span>`}
        </div>
      </div>`;
    if (typeof modal.showModal === "function") modal.showModal(); else modal.setAttribute("open", "");
    $(".modal__close", modal).addEventListener("click", () => modal.close());
    $(".modal__body", modal).scrollTop = 0;
    history.replaceState(null, "", `#work-${id}`);
  };
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
  modal.addEventListener("close", () => history.replaceState(null, "", location.pathname + location.search));
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-id]");
    if (t) openWork(t.dataset.id);
  });
  if (location.hash.startsWith("#work-")) openWork(location.hash.slice(6));

  /* ---------- nav ---------- */
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();
