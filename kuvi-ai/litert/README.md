`litert-lm.js` — [@litert-lm/core](https://www.npmjs.com/package/@litert-lm/core) 0.21.0 (Google, Apache 2.0), bitta faylga yig'ilgan. O'zgartirilmagan.

Yangilash: `npm i @litert-lm/core@X esbuild`, `e.js`:

    export { Engine } from "@litert-lm/core";
    export { prefetchModel, importModel, getDefaultModelCache } from "@litert-lm/core/model-cache";

keyin `npx esbuild e.js --bundle --minify --format=esm --outfile=litert-lm.js` va `telefon.js` dagi `?v=` ni yangilang. WASM fayllari shu versiya bilan jsDelivr'dan keladi.
