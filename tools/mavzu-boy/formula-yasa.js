/* 61–96-mavzular va A bo'limidagi oddiy matnli formulalarni chiroyli matematik yozuvga o'giradi.
 * Ishlatish:  npm i katex@0.16.11 && node tools/mavzu-boy/formula-yasa.js   →  ka-mavzu-formula.js
 * Har juftlik: [mashqlar.html dagi matn bo'lagi, LaTeX]. Matn topilmasa skript to'xtaydi. */
const fs = require("fs"), path = require("path"), R = path.join(__dirname, "..", "..");
const katex = require(process.env.KATEX || "katex"), s = String.raw;
const F = {
a5: [["a × b / 100", s`\dfrac{a\cdot b}{100}`], ["a × 100 / b", s`\dfrac{a\cdot 100}{b}`], ["(1 + x/100)", s`\left(1+\dfrac{x}{100}\right)`], ["(1 - x/100)", s`\left(1-\dfrac{x}{100}\right)`]],
t62: [["√a · √b = √(ab)", s`\sqrt a\cdot\sqrt b=\sqrt{ab}`], ["√a / √b = √(a/b)", s`\dfrac{\sqrt a}{\sqrt b}=\sqrt{\dfrac ab}`], ["aᵐ⁄ⁿ = ⁿ√(aᵐ) = (ⁿ√a)ᵐ", s`a^{\frac mn}=\sqrt[n]{a^m}=\left(\sqrt[n]{a}\right)^m`]],
t63: [["ax²+bx+c=0", s`ax^2+bx+c=0`], ["x₁+x₂ = -b/a", s`x_1+x_2=-\dfrac ba`], ["x₁·x₂ = c/a", s`x_1\cdot x_2=\dfrac ca`], ["x₁+x₂ = S", s`x_1+x_2=S`], ["x₁·x₂ = P", s`x_1\cdot x_2=P`], ["x² - Sx + P = 0", s`x^2-Sx+P=0`]],
t64: [["√f(x) = g(x) ⇔ g(x)≥0", s`\sqrt{f(x)}=g(x)\iff g(x)\ge 0`], ["f(x)=[g(x)]²", s`f(x)=g^2(x)`], ["√f(x) = √g(x) ⇔ f(x)=g(x)", s`\sqrt{f(x)}=\sqrt{g(x)}\iff f(x)=g(x)`]],
t65: [["y = f(x)/g(x)", s`y=\dfrac{f(x)}{g(x)}`], ["g(x) ≠ 0", s`g(x)\ne 0`], ["y = √f(x)", s`y=\sqrt{f(x)}`], ["f(x) ≥ 0", s`f(x)\ge 0`]],
t66: [["b₀=a₀", s`b_0=a_0`], ["bₖ=aₖ+a·bₖ₋₁", s`b_k=a_k+a\cdot b_{k-1}`]],
t67: [["logₐ(xy) = logₐ x + logₐ y", s`\log_a(xy)=\log_a x+\log_a y`], ["logₐ(x/y) = logₐ x - logₐ y", s`\log_a\dfrac xy=\log_a x-\log_a y`], ["logₐ(xᵏ) = k·logₐ x", s`\log_a x^k=k\log_a x`], ["logₐ x = b ⇔ x = aᵇ", s`\log_a x=b\iff x=a^b`]],
t68: [["sin²x + cos²x = 1", s`\sin^2x+\cos^2x=1`], ["tg x = sin x / cos x", s`\operatorname{tg}x=\dfrac{\sin x}{\cos x}`], ["1 + tg²x = 1/cos²x", s`1+\operatorname{tg}^2x=\dfrac1{\cos^2x}`], ["sin(180°-x) = sin x", s`\sin(180^\circ-x)=\sin x`], ["cos(180°-x) = -cos x", s`\cos(180^\circ-x)=-\cos x`], ["sin(90°-x) = cos x", s`\sin(90^\circ-x)=\cos x`]],
t69: [["x = (-1)ⁿ·arcsin a + πn, n∈Z", s`x=(-1)^n\arcsin a+\pi n,\ n\in\mathbb Z`], ["x = ±arccos a + 2πn, n∈Z", s`x=\pm\arccos a+2\pi n,\ n\in\mathbb Z`]],
t70: [["∫xⁿ dx = xⁿ⁺¹/(n+1) + C", s`\int x^n\,dx=\dfrac{x^{n+1}}{n+1}+C`], ["∫cos x dx = sin x + C", s`\int\cos x\,dx=\sin x+C`], ["∫sin x dx = -cos x + C", s`\int\sin x\,dx=-\cos x+C`], ["∫(u±v)dx = ∫u dx ± ∫v dx", s`\int(u\pm v)\,dx=\int u\,dx\pm\int v\,dx`], ["∫k·f(x)dx = k·∫f(x)dx", s`\int k f(x)\,dx=k\int f(x)\,dx`]],
t71: [["S = ½·a·h", s`S=\tfrac12ah`], ["S = √(p(p−a)(p−b)(p−c))", s`S=\sqrt{p(p-a)(p-b)(p-c)}`], ["p = (a+b+c)/2", s`p=\dfrac{a+b+c}2`], ["S = a²√3/4", s`S=\dfrac{a^2\sqrt3}4`], ["S = ½·a·b", s`S=\tfrac12ab`], ["r = (a+b−c)/2", s`r=\dfrac{a+b-c}2`], ["c² = a² + b²", s`c^2=a^2+b^2`]],
t72: [["S = d₁d₂/2", s`S=\dfrac{d_1d_2}2`], ["d = a√2", s`d=a\sqrt2`], ["d² = a² + b²", s`d^2=a^2+b^2`], ["m = (a+b)/2", s`m=\dfrac{a+b}2`], ["S = (a+b)/2·h", s`S=\dfrac{a+b}2\cdot h`]],
t73: [["l = πrα/180", s`l=\dfrac{\pi r\alpha}{180}`], ["S = πr²α/360", s`S=\dfrac{\pi r^2\alpha}{360}`]],
t74: [["(n−2)·180°/n", s`\dfrac{(n-2)\cdot180^\circ}n`], ["360°/n", s`\dfrac{360^\circ}n`], ["n(n−3)/2", s`\dfrac{n(n-3)}2`], ["S = 3√3·a²/2", s`S=\dfrac{3\sqrt3\,a^2}2`], ["r = a√3/6", s`r=\dfrac{a\sqrt3}6`], ["R = a√3/3", s`R=\dfrac{a\sqrt3}3`], ["r = a/2", s`r=\dfrac a2`], ["R = a√2/2", s`R=\dfrac{a\sqrt2}2`], ["S = ½·P·r", s`S=\tfrac12Pr`]],
t75: [["V = S_asos·H", s`V=S_{\text{asos}}\cdot H`], ["S_yon = P_asos·H", s`S_{\text{yon}}=P_{\text{asos}}\cdot H`], ["d² = a² + b² + c²", s`d^2=a^2+b^2+c^2`], ["a√3", s`a\sqrt3`], ["a√2", s`a\sqrt2`]],
t76: [["V = ⅓·S_asos·H", s`V=\tfrac13S_{\text{asos}}\cdot H`], ["S_yon = ½·P_asos·l", s`S_{\text{yon}}=\tfrac12P_{\text{asos}}\cdot l`], ["S = S_yon + S_asos", s`S=S_{\text{yon}}+S_{\text{asos}}`], ["V = h/3·(S₁ + S₂ + √(S₁S₂))", s`V=\dfrac h3\left(S_1+S_2+\sqrt{S_1S_2}\right)`]],
t77: [["S_yon = 2πrH", s`S_{\text{yon}}=2\pi rH`], ["S = 2πr(r + H)", s`S=2\pi r(r+H)`], ["V = πr²H", s`V=\pi r^2H`]],
t78: [["360°·r/l", s`\dfrac{360^\circ\cdot r}l`], ["S_yon = πrl", s`S_{\text{yon}}=\pi rl`], ["S = πr(r + l)", s`S=\pi r(r+l)`], ["V = ⅓πr²H", s`V=\tfrac13\pi r^2H`], ["V = πh/3·(R² + Rr + r²)", s`V=\dfrac{\pi h}3\left(R^2+Rr+r^2\right)`]],
t79: [["r² = R² − d²", s`r^2=R^2-d^2`], ["S = 4πR²", s`S=4\pi R^2`], ["V = (4/3)πR³", s`V=\dfrac43\pi R^3`]],
t80: [["S = abc/(4R)", s`S=\dfrac{abc}{4R}`], ["R = c/2", s`R=\dfrac c2`], ["r = (a + b − c)/2", s`r=\dfrac{a+b-c}2`]],
t81: [["r = a/2", s`r=\dfrac a2`], ["R = a√3/2", s`R=\dfrac{a\sqrt3}2`], ["a = 2R/√3", s`a=\dfrac{2R}{\sqrt3}`], ["r = S/p", s`r=\dfrac Sp`]],
t82: [["d = √((x₂ − x₁)² + (y₂ − y₁)²)", s`d=\sqrt{(x_2-x_1)^2+(y_2-y_1)^2}`], ["((x₁ + x₂)/2; (y₁ + y₂)/2)", s`\left(\dfrac{x_1+x_2}2;\ \dfrac{y_1+y_2}2\right)`], ["(x − a)² + (y − b)² = r²", s`(x-a)^2+(y-b)^2=r^2`], ["k₁·k₂ = −1", s`k_1\cdot k_2=-1`]],
t83: [["|a| = √(x² + y²)", s`|\vec a|=\sqrt{x^2+y^2}`], ["a·b = x₁x₂ + y₁y₂ = |a|·|b|·cos φ", s`\vec a\cdot\vec b=x_1x_2+y_1y_2=|\vec a|\cdot|\vec b|\cos\varphi`]],
t84: [["d = √(Δx² + Δy² + Δz²)", s`d=\sqrt{\Delta x^2+\Delta y^2+\Delta z^2}`], ["|a| = √(x² + y² + z²)", s`|\vec a|=\sqrt{x^2+y^2+z^2}`], ["a·b = x₁x₂ + y₁y₂ + z₁z₂", s`\vec a\cdot\vec b=x_1x_2+y_1y_2+z_1z_2`]],
t85: [["a/sin A = b/sin B = c/sin C = 2R", s`\dfrac a{\sin A}=\dfrac b{\sin B}=\dfrac c{\sin C}=2R`], ["a² = b² + c² − 2bc·cos A", s`a^2=b^2+c^2-2bc\cos A`], ["S = ½·bc·sin A", s`S=\tfrac12bc\sin A`]],
t89: [["n!/(n−k)! = n(n−1)…(n−k+1)", s`\dfrac{n!}{(n-k)!}=n(n-1)\ldots(n-k+1)`]],
t91: [["Pₙ = n!", s`P_n=n!`], ["Aₙᵏ = n!/(n−k)!", s`A_n^k=\dfrac{n!}{(n-k)!}`], ["Cₙᵏ = n!/(k!(n−k)!)", s`C_n^k=\dfrac{n!}{k!\,(n-k)!}`], ["Cₙᵏ = Cₙⁿ⁻ᵏ", s`C_n^k=C_n^{n-k}`], ["Cₙ⁰ = Cₙⁿ = 1", s`C_n^0=C_n^n=1`], ["Cₙᵏ = Aₙᵏ / k!", s`C_n^k=\dfrac{A_n^k}{k!}`]],
t92: [["P(A) = m/n", s`P(A)=\dfrac mn`]]
};
const htm = fs.readFileSync(path.join(R, "mashqlar.html"), "utf8"), E = { middot: "·", times: "×", divide: "÷", radic: "√", ne: "≠", ge: "≥", le: "≤", lt: "<", gt: ">", nbsp: " ", sup1: "¹", sup2: "²", deg: "°", pi: "π", plusmn: "±", int: "∫", hArr: "⇔", rArr: "⇒", isin: "∈", minus: "−", hellip: "…", amp: "&" };
const dec = t => t.replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&([a-z0-9]+);/gi, (m, n) => E[n] || m).replace(/\s+/g, " ");
const out = {}, yoq = []; let n = 0;
for (const id in F) {
  const a = htm.search(new RegExp('id="' + id + '"')), b = htm.indexOf("</section>", a), bl = [...htm.slice(a, b).matchAll(/<p class="formula">([\s\S]*?)<\/p>/g)].map(m => dec(m[1])).join("\n");
  if (a < 0) throw new Error("mavzu yo'q: " + id);
  out[id] = F[id].slice().sort((x, y) => y[0].length - x[0].length).map(([t, l]) => { if (bl.indexOf(t) < 0) { yoq.push(id + " — " + t); return null; } n++; return [t, katex.renderToString(l, { output: "html", throwOnError: true })]; }).filter(Boolean);
}
fs.writeFileSync(path.join(R, "ka-mavzu-formula.js"), "/* Avtomatik yasalgan (tools/mavzu-boy/formula-yasa.js) — qo'lda o'zgartirmang: mavzu -> [[matn, formula]] */\nwindow.KA_MAVZU_FORMULA=" + JSON.stringify(out) + ";\nif(window.kaMavzu102)kaMavzu102.formula();\n");
if (yoq.length) { console.error("Matn topilmadi:\n" + yoq.join("\n")); process.exitCode = 1; }
console.log(n, "ta formula");
