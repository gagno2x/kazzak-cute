/* Персонажи: котик, зайка и моти. Рисуются SVG и вставляются в [data-char]. */
(() => {
  'use strict';
  const L = '#3b1631'; // цвет контура

  const eyes = (lx, rx, cy, rxE, ryE, hl) => `
    <g class="look"><g class="blink">
      <ellipse cx="${lx}" cy="${cy}" rx="${rxE}" ry="${ryE}" fill="${L}"/>
      <ellipse cx="${rx}" cy="${cy}" rx="${rxE}" ry="${ryE}" fill="${L}"/>
      <ellipse cx="${lx}" cy="${cy + ryE * 0.45}" rx="${rxE * 0.62}" ry="${ryE * 0.32}" fill="#8a3a6e"/>
      <ellipse cx="${rx}" cy="${cy + ryE * 0.45}" rx="${rxE * 0.62}" ry="${ryE * 0.32}" fill="#8a3a6e"/>
      <circle cx="${lx + rxE * 0.38}" cy="${cy - ryE * 0.38}" r="${hl}" fill="#fff"/>
      <circle cx="${rx + rxE * 0.38}" cy="${cy - ryE * 0.38}" r="${hl}" fill="#fff"/>
      <circle cx="${lx - rxE * 0.35}" cy="${cy + ryE * 0.3}" r="${hl * 0.5}" fill="#fff"/>
      <circle cx="${rx - rxE * 0.35}" cy="${cy + ryE * 0.3}" r="${hl * 0.5}" fill="#fff"/>
    </g></g>`;

  const happyEyes = (lx, rx, cy, w, sw) => `
    <g class="happy-eyes" fill="none" stroke="${L}" stroke-width="${sw}" stroke-linecap="round">
      <path d="M${lx - w} ${cy + 3} Q${lx} ${cy - w * 1.2} ${lx + w} ${cy + 3}"/>
      <path d="M${rx - w} ${cy + 3} Q${rx} ${cy - w * 1.2} ${rx + w} ${cy + 3}"/>
    </g>`;

  const blush = (lx, rx, cy, w, h) => `
    <g class="blush">
      <ellipse cx="${lx}" cy="${cy}" rx="${w}" ry="${h}"/>
      <ellipse cx="${rx}" cy="${cy}" rx="${w}" ry="${h}"/>
    </g>
    <g class="blush-lines" stroke="#ff6f9f" stroke-width="2.2" stroke-linecap="round">
      <path d="M${lx - 6} ${cy + 2} l3 -5 M${lx} ${cy + 2} l3 -5 M${lx + 6} ${cy + 2} l3 -5"/>
      <path d="M${rx - 8} ${cy + 2} l3 -5 M${rx - 2} ${cy + 2} l3 -5 M${rx + 4} ${cy + 2} l3 -5"/>
    </g>`;

  const svg = (cls, id, vb, inner) =>
    `<svg class="char ${cls}"${id ? ` id="${id}"` : ''} viewBox="${vb}" focusable="false" aria-hidden="true"><g class="char__body">${inner}</g></svg>`;

  const CHARS = {
    cat: (id) => svg('char--cat', id, '0 0 240 250', `
      <g class="tail">
        <path d="M166 222 C214 222 228 176 206 142" fill="none" stroke="${L}" stroke-width="23" stroke-linecap="round"/>
        <path d="M166 222 C214 222 228 176 206 142" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/>
        <path d="M214 166 C214 156 211 148 206 142" fill="none" stroke="#ffb3cf" stroke-width="15" stroke-linecap="round"/>
      </g>
      <path d="M64 230 C56 188 76 150 120 150 C164 150 184 188 176 230 Z" fill="#fff" stroke="${L}" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="120" cy="200" rx="30" ry="26" fill="#fff0f5"/>
      <ellipse cx="80" cy="232" rx="23" ry="11" fill="#fff" stroke="${L}" stroke-width="4.5"/>
      <ellipse cx="160" cy="232" rx="23" ry="11" fill="#fff" stroke="${L}" stroke-width="4.5"/>
      <g>
        <ellipse cx="101" cy="224" rx="14" ry="12" fill="#fff" stroke="${L}" stroke-width="4.5"/>
        <path d="M96 229 v-5 M106 229 v-5" stroke="${L}" stroke-width="2.5" stroke-linecap="round"/>
      </g>
      <path class="ear ear--l" d="M56 96 L60 24 Q62 16 70 20 L118 60 Z" fill="#fff" stroke="${L}" stroke-width="4.5" stroke-linejoin="round"/>
      <path class="ear ear--r" d="M184 96 L180 24 Q178 16 170 20 L122 60 Z" fill="#fff" stroke="${L}" stroke-width="4.5" stroke-linejoin="round"/>
      <path d="M68 74 L70 36 L100 60 Z" fill="#ffc2d9"/>
      <path d="M172 74 L170 36 L140 60 Z" fill="#ffc2d9"/>
      <ellipse cx="120" cy="112" rx="80" ry="60" fill="#fff" stroke="${L}" stroke-width="4.5"/>
      <g stroke="#ffb3cf" stroke-width="5" stroke-linecap="round">
        <path d="M120 58 v13"/><path d="M106 60 l3 10"/><path d="M134 60 l-3 10"/>
      </g>
      <g transform="translate(70 66)"><g class="bow">
        <path d="M0 0 L-17 -11 Q-21 0 -17 11 Z" fill="#e0306f" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M0 0 L17 -11 Q21 0 17 11 Z" fill="#e0306f" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>
        <circle r="5.5" fill="#ff7aa8" stroke="${L}" stroke-width="3"/>
      </g></g>
      ${blush(70, 170, 132, 15, 8)}
      ${eyes(88, 152, 110, 14, 16, 5)}
      ${happyEyes(88, 152, 112, 14, 5)}
      <path d="M113 124 h14 l-7 8 z" fill="#ff7aa8" stroke="${L}" stroke-width="2.5" stroke-linejoin="round"/>
      <path class="mouth--calm" d="M106 137 q7 8 14 0 q7 8 14 0" fill="none" stroke="${L}" stroke-width="4" stroke-linecap="round"/>
      <g class="mouth--open">
        <path d="M107 135 q13 24 26 0 z" fill="#c8245e" stroke="${L}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M113 145 q7 -5 14 0 q-7 6 -14 0" fill="#ff9cc0"/>
      </g>
      <g stroke="${L}" stroke-width="2.5" stroke-linecap="round" opacity=".55">
        <path d="M46 122 l-28 -6"/><path d="M46 132 l-28 4"/><path d="M194 122 l28 -6"/><path d="M194 132 l28 4"/>
      </g>
      <path d="M78 164 Q120 186 162 164" fill="none" stroke="#e0306f" stroke-width="9" stroke-linecap="round"/>
      <circle cx="120" cy="180" r="8" fill="#ffd36e" stroke="${L}" stroke-width="3"/>
      <path d="M116 182 h8" stroke="${L}" stroke-width="2" stroke-linecap="round"/>
      <g class="paw-wave">
        <path d="M150 172 Q154 204 140 218" fill="none" stroke="${L}" stroke-width="23" stroke-linecap="round"/>
        <path d="M150 172 Q154 204 140 218" fill="none" stroke="#fff" stroke-width="15" stroke-linecap="round"/>
        <ellipse cx="139" cy="224" rx="14" ry="12" fill="#fff" stroke="${L}" stroke-width="4.5"/>
        <path d="M134 229 v-5 M144 229 v-5" stroke="${L}" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="139" cy="219" r="3" fill="#ffb3cf"/>
      </g>`),

    bunny: (id) => svg('char--bunny', id, '0 0 200 270', `
      <circle cx="152" cy="226" r="15" fill="#fff" stroke="${L}" stroke-width="4"/>
      <g class="ear ear--l">
        <path d="M70 106 C50 72 48 24 64 12 C82 2 94 50 92 104 Z" fill="#fff" stroke="${L}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M73 96 C62 70 62 36 68 26 C77 22 84 56 83 96 Z" fill="#ffc2d9"/>
      </g>
      <g class="ear ear--r">
        <path d="M110 106 C108 66 116 32 136 26 C150 22 154 40 140 58 C131 72 130 90 132 106 Z" fill="#fff" stroke="${L}" stroke-width="4.5" stroke-linejoin="round"/>
        <path d="M118 96 C117 68 123 44 134 38 C141 36 140 48 132 58 C125 70 124 84 125 96 Z" fill="#ffc2d9"/>
        <path d="M140 58 C152 52 168 60 168 78 C154 80 143 72 140 58 Z" fill="#fff" stroke="${L}" stroke-width="4" stroke-linejoin="round"/>
      </g>
      <use href="#i-flower" x="52" y="70" width="26" height="26" style="color:#ffd36e"/>
      <path d="M56 250 C48 208 66 176 100 176 C134 176 152 208 144 250 Z" fill="#fff" stroke="${L}" stroke-width="4.5" stroke-linejoin="round"/>
      <ellipse cx="72" cy="252" rx="22" ry="11" fill="#fff" stroke="${L}" stroke-width="4.5"/>
      <ellipse cx="128" cy="252" rx="22" ry="11" fill="#fff" stroke="${L}" stroke-width="4.5"/>
      <circle cx="72" cy="252" r="4" fill="#ffb3cf"/><circle cx="128" cy="252" r="4" fill="#ffb3cf"/>
      <path d="M122 196 L134 232 L118 230 L110 198 Z" fill="#e0306f" stroke="${L}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M118 212 l11 -2 M121 222 l10 -2" stroke="#ffb3cf" stroke-width="3" stroke-linecap="round"/>
      <path d="M60 182 Q100 202 140 182 L140 194 Q100 214 60 194 Z" fill="#e0306f" stroke="${L}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M78 194 l4 -8 M96 199 l4 -9 M114 198 l4 -9" stroke="#ffb3cf" stroke-width="3" stroke-linecap="round"/>
      <path transform="translate(80 204) scale(1.65)" d="M12 21s-7.5-4.6-10-9.2C.3 8.4 2 4.5 5.8 4.1 8.1 3.8 10.2 5 12 7c1.8-2 3.9-3.2 6.2-2.9C22 4.5 23.7 8.4 22 11.8 19.5 16.4 12 21 12 21z" fill="#ff7aa8" stroke="${L}" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M88 214 q4 -4 8 -2" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity=".8"/>
      <ellipse cx="82" cy="220" rx="11" ry="9" fill="#fff" stroke="${L}" stroke-width="4"/>
      <ellipse cx="118" cy="220" rx="11" ry="9" fill="#fff" stroke="${L}" stroke-width="4"/>
      <ellipse cx="100" cy="132" rx="66" ry="54" fill="#fff" stroke="${L}" stroke-width="4.5"/>
      ${blush(62, 138, 150, 12, 7)}
      ${eyes(76, 124, 128, 11, 13, 4)}
      ${happyEyes(76, 124, 130, 11, 4.5)}
      <ellipse cx="100" cy="144" rx="6" ry="4" fill="#ff7aa8" stroke="${L}" stroke-width="2"/>
      <g class="mouth--calm">
        <path d="M92 151 q4 6 8 0 q4 6 8 0" fill="none" stroke="${L}" stroke-width="3.5" stroke-linecap="round"/>
        <rect x="96" y="154" width="8" height="7" rx="2" fill="#fff" stroke="${L}" stroke-width="2"/>
      </g>
      <g class="mouth--open">
        <path d="M89 150 q11 22 22 0 z" fill="#c8245e" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>
        <rect x="95" y="150" width="10" height="6" rx="1.5" fill="#fff" stroke="${L}" stroke-width="2"/>
      </g>`),

    mochi: (id) => svg('char--mochi', id, '0 0 200 200', `
      <ellipse cx="74" cy="188" rx="17" ry="9" fill="#ffd0e1" stroke="${L}" stroke-width="4"/>
      <ellipse cx="126" cy="188" rx="17" ry="9" fill="#ffd0e1" stroke="${L}" stroke-width="4"/>
      <ellipse class="arm arm--l" cx="32" cy="136" rx="13" ry="9" fill="#ffe1ec" stroke="${L}" stroke-width="4"/>
      <ellipse class="arm arm--r" cx="168" cy="136" rx="13" ry="9" fill="#ffe1ec" stroke="${L}" stroke-width="4"/>
      <path d="M100 60 q-3 -18 4 -30" fill="none" stroke="#4f9a72" stroke-width="4.5" stroke-linecap="round"/>
      <path class="leaf leaf--r" d="M104 32 q18 -14 30 2 q-16 10 -30 -2z" fill="#8fd3ad" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>
      <path class="leaf leaf--l" d="M102 36 q-18 -12 -28 4 q14 8 28 -4z" fill="#8fd3ad" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>
      <circle cx="105" cy="27" r="6.5" fill="#ff7aa8" stroke="${L}" stroke-width="3"/>
      <path d="M24 152 C16 98 52 58 100 58 C148 58 184 98 176 152 C172 180 140 190 100 190 C60 190 28 180 24 152 Z" fill="#ffe1ec" stroke="${L}" stroke-width="4.5"/>
      <ellipse cx="64" cy="90" rx="18" ry="9" transform="rotate(-32 64 90)" fill="#fff" opacity=".85"/>
      <circle cx="86" cy="76" r="4" fill="#fff" opacity=".9"/>
      <g fill="#ffb3cf" opacity=".65"><circle cx="152" cy="118" r="5"/><circle cx="162" cy="138" r="3"/><circle cx="42" cy="152" r="4"/><circle cx="140" cy="170" r="3.5"/></g>
      <use href="#i-sparkle" x="130" y="64" width="24" height="24" style="color:#ffd36e"/>
      ${blush(56, 144, 144, 14, 8)}
      ${eyes(76, 124, 124, 11, 13, 4)}
      ${happyEyes(76, 124, 126, 11, 4.5)}
      <path class="mouth--calm" d="M92 142 q8 8 16 0" fill="none" stroke="${L}" stroke-width="4" stroke-linecap="round"/>
      <g class="mouth--open">
        <path d="M89 140 q11 20 22 0 z" fill="#c8245e" stroke="${L}" stroke-width="3" stroke-linejoin="round"/>
        <path d="M94 149 q6 -4 12 0 q-6 5 -12 0" fill="#ff9cc0"/>
      </g>`)
  };

  document.querySelectorAll('[data-char]').forEach((slot) => {
    const make = CHARS[slot.dataset.char];
    if (make) slot.innerHTML = make(slot.dataset.charId || '');
  });
})();
