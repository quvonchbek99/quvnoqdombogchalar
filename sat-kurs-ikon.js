/*!
 * Kuvonch Academy — SAT Math kursi: bo'lim va mavzu ikonkalari (o'zimiz chizgan SVG).
 * Har bir ikonka mavzu mazmunini ko'rsatadi; rang — bo'lim rangi (currentColor).
 * API: window.SAT_IKON.skill(id) / .unit(id) -> "<svg…>"
 */
(function () {
  "use strict";
  // f — och bo'yoq (fill-opacity), s — chiziq
  var F = 'fill="currentColor" fill-opacity=".18"', FS = 'fill="currentColor"', T = 'font-family="system-ui,Segoe UI,Arial" font-weight="800" fill="currentColor"';
  var AX = '<path d="M10 54H56M10 54V8" stroke-width="2.5" opacity=".45"/>';
  var I = {
    /* --- Algebra --- */
    lin1: '<path d="M32 12V50M22 52H42M10 20H54"/><circle cx="32" cy="12" r="2.5" ' + FS + '/>' +
      '<path d="M10 20 5 34M10 20l5 14M54 20l-5 14M54 20l5 14"/><path d="M3 34h14a7 5 0 0 1-14 0z" ' + F + '/><path d="M47 34h14a7 5 0 0 1-14 0z" ' + F + '/>' +
      '<text x="10" y="31" font-size="11" text-anchor="middle" ' + T + ' stroke="none">x</text><text x="54" y="31" font-size="11" text-anchor="middle" ' + T + ' stroke="none">7</text>',
    linfun: AX + '<path d="M12 46 54 14" stroke-width="3.2"/><circle cx="12" cy="46" r="3.5" ' + FS + '/><circle cx="33" cy="30" r="3.5" ' + FS + '/>' +
      '<text x="58" y="51" font-size="10" text-anchor="end" ' + T + ' stroke="none">mx+b</text>',
    lin2: AX + '<path d="M12 48 52 12" stroke-width="3"/><path d="M20 41H40V23" stroke-dasharray="3 3"/><circle cx="20" cy="41" r="3.5" ' + FS + '/><circle cx="40" cy="23" r="3.5" ' + FS + '/>' +
      '<text x="25" y="51" font-size="8" ' + T + ' stroke="none">run</text><text x="43" y="36" font-size="8" ' + T + ' stroke="none">rise</text>',
    sys: AX + '<path d="M12 48 54 14" stroke-width="3"/><path d="M12 14 54 46" stroke-width="3" opacity=".55"/><circle cx="33" cy="31" r="5" ' + FS + ' stroke="#fff" stroke-width="2"/>',
    ineq: AX + '<path d="M12 50 54 14V8H12z" ' + F + ' stroke="none"/><path d="M12 50 54 14" stroke-width="3" stroke-dasharray="5 4"/>' +
      '<text x="18" y="26" font-size="15" ' + T + ' stroke="none">y&gt;</text>',
    /* --- Advanced Math --- */
    equiv: '<rect x="8" y="8" width="48" height="48" rx="3"/><path d="M38 8V56M8 38H56"/><rect x="8" y="8" width="30" height="30" ' + F + ' stroke="none"/>' +
      '<text x="23" y="27" font-size="11" text-anchor="middle" ' + T + ' stroke="none">a²</text><text x="47" y="51" font-size="10" text-anchor="middle" ' + T + ' stroke="none">b²</text>' +
      '<text x="47" y="27" font-size="9" text-anchor="middle" ' + T + ' stroke="none">ab</text><text x="23" y="51" font-size="9" text-anchor="middle" ' + T + ' stroke="none">ab</text>',
    nonlin: '<path d="M6 40H58" stroke-width="2.5" opacity=".45"/><path d="M12 12Q32 76 52 12" stroke-width="3.2"/><circle cx="20" cy="40" r="3.8" ' + FS + '/><circle cx="44" cy="40" r="3.8" ' + FS + '/>' +
      '<text x="32" y="58" font-size="9" text-anchor="middle" ' + T + ' stroke="none">x₁  x₂</text>',
    nlfun: AX + '<path d="M12 50C30 49 40 44 46 32S52 12 54 8" stroke-width="3.2"/><circle cx="12" cy="50" r="3" ' + FS + '/>' +
      '<text x="18" y="22" font-size="11" ' + T + ' stroke="none">2ˣ</text>',
    /* --- Problem-Solving & Data --- */
    ratio: '<rect x="6" y="14" width="30" height="12" rx="3" ' + F + '/><path d="M16 14V26M26 14V26"/>' +
      '<rect x="6" y="36" width="50" height="12" rx="3" ' + F + '/><path d="M16 36V48M26 36V48M36 36V48M46 36V48"/>' +
      '<text x="48" y="26" font-size="12" text-anchor="middle" ' + T + ' stroke="none">3:5</text>',
    pct: '<circle cx="22" cy="32" r="16"/><path d="M22 32V16A16 16 0 0 1 38 32z" ' + FS + ' fill-opacity=".55"/>' +
      '<text x="51" y="40" font-size="17" text-anchor="middle" ' + T + ' stroke="none">%</text>',
    data1: '<path d="M6 52H58" stroke-width="2.5" opacity=".45"/><rect x="9" y="38" width="8" height="14" ' + F + '/><rect x="19" y="24" width="8" height="28" ' + F + '/>' +
      '<rect x="29" y="14" width="8" height="38" ' + F + '/><rect x="39" y="28" width="8" height="24" ' + F + '/><rect x="49" y="42" width="8" height="10" ' + F + '/>' +
      '<path d="M32 58l-4 5h8z" ' + FS + ' stroke="none"/><text x="10" y="12" font-size="9" ' + T + ' stroke="none">x̄</text>',
    data2: AX + '<path d="M12 48 54 14" stroke-width="2.5" stroke-dasharray="5 3"/>' +
      [[16, 42], [20, 46], [24, 36], [29, 38], [32, 30], [36, 33], [40, 24], [45, 26], [48, 18], [52, 20]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.8" ' + FS + ' stroke="none"/>'; }).join(""),
    prob: '<rect x="10" y="10" width="44" height="44" rx="9" ' + F + '/>' +
      [[21, 21], [43, 21], [32, 32], [21, 43], [43, 43]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4" ' + FS + ' stroke="none"/>'; }).join(""),
    infer: '<circle cx="28" cy="30" r="22" ' + F + '/>' +
      [[16, 20], [22, 40], [34, 16], [38, 38], [14, 32], [28, 46], [42, 26]].map(function (p) { return '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.2" ' + FS + ' stroke="none" opacity=".6"/>'; }).join("") +
      '<circle cx="30" cy="28" r="9" stroke-width="3" fill="#fff" fill-opacity=".7"/><circle cx="28" cy="27" r="2.4" ' + FS + ' stroke="none"/><circle cx="33" cy="31" r="2.4" ' + FS + ' stroke="none"/><path d="M37 35 50 48" stroke-width="5"/>',
    claims: '<path d="M24 8H40M27 8V24L12 50Q10 56 16 56H48Q54 56 52 50L37 24V8"/><path d="M19 40H45L51 51Q52 54 48 54H16Q12 54 13 51z" ' + F + ' stroke="none"/>' +
      '<circle cx="28" cy="46" r="2.5" ' + FS + ' stroke="none"/><circle cx="36" cy="49" r="2" ' + FS + ' stroke="none"/><circle cx="33" cy="42" r="1.6" ' + FS + ' stroke="none"/>',
    /* --- Geometry & Trig --- */
    area: '<path d="M10 22 30 12 54 20 34 30z" ' + F + '/><path d="M10 22V46L34 56V30M34 56 54 46V20"/><path d="M10 46 30 36 54 46M30 12V36" stroke-dasharray="3 3" opacity=".5"/>',
    lines: '<path d="M8 52 32 10 56 52z" ' + F + '/><path d="M16 52A8 8 0 0 0 12 45" stroke-width="2.5"/><path d="M48 52A8 8 0 0 1 52 45" stroke-width="2.5"/>' +
      '<path d="M28 17A7 7 0 0 0 36 17" stroke-width="2.5"/><text x="32" y="46" font-size="9" text-anchor="middle" ' + T + ' stroke="none">180°</text>',
    trig: '<path d="M10 52H52V14z" ' + F + '/><path d="M44 52V44H52" stroke-width="2"/><path d="M22 52A12 12 0 0 0 20 45" stroke-width="2.5"/>' +
      '<text x="26" y="48" font-size="10" ' + T + ' stroke="none">θ</text><text x="22" y="28" font-size="9" ' + T + ' stroke="none">sin</text>',
    circ: '<circle cx="32" cy="32" r="22"/><path d="M32 32H54A22 22 0 0 0 43 13z" ' + FS + ' fill-opacity=".45"/><circle cx="32" cy="32" r="2.8" ' + FS + ' stroke="none"/>' +
      '<text x="18" y="44" font-size="11" ' + T + ' stroke="none">πr²</text>'
  };
  var U = {
    alg: '<text x="32" y="30" font-size="17" text-anchor="middle" ' + T + ' stroke="none">x+y</text><path d="M12 40H52M12 48H52" stroke-width="3.2"/>',
    adv: '<path d="M8 50H56" stroke-width="2.5" opacity=".45"/><path d="M10 14Q32 80 54 14" stroke-width="3.2"/><text x="32" y="22" font-size="13" text-anchor="middle" ' + T + ' stroke="none">f(x)</text>',
    psda: '<path d="M6 54H58" stroke-width="2.5" opacity=".45"/><rect x="10" y="34" width="10" height="20" ' + F + '/><rect x="27" y="22" width="10" height="32" ' + F + '/><rect x="44" y="10" width="10" height="44" ' + F + '/><path d="M12 30 31 18 49 6" stroke-width="2.5"/>',
    geo: '<path d="M8 54 32 10 56 54z" ' + F + '/><circle cx="32" cy="38" r="11"/><circle cx="32" cy="38" r="2.5" ' + FS + ' stroke="none"/>'
  };
  function wrap(inner) { return '<svg viewBox="0 0 64 64" width="100%" height="100%" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + "</svg>"; }
  window.SAT_IKON = {
    skill: function (id) { return wrap(I[id] || ""); },
    unit: function (id) { return wrap(U[id] || ""); },
    rang: { alg: "#5b3fd6", adv: "#2f7bf6", psda: "#f07a12", geo: "#12a06a" }
  };
})();
