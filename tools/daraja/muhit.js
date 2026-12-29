// Saytdagi savol dvigateli brauzer uchun yozilgan — serverda ishlashi uchun eng kerakli "window" nomlari.
const g = globalThis;
g.window = g; g.self = g.self || g;
g.document = g.document || { documentElement: { lang: "uz" }, head: { appendChild() {} }, createElement: () => ({}), addEventListener() {}, querySelector: () => null, currentScript: null };
g.localStorage = g.localStorage || { getItem: () => null, setItem() {} };
g.location = g.location || { search: "", hash: "", pathname: "/" };
