import init, * as bindings from '/alaa-alali-hub-47bceeaada3a6f6c.js?v=2';

window.wasmBindings = bindings;

let wasm;
try {

    wasm = await init({ module_or_path: '/alaa-alali-hub-f38399aa55910d18_bg.wasm' });
} catch (error) {
    dispatchEvent(new CustomEvent("TrunkApplicationStartupFailed", {detail: {error}}));
    throw error;
}


dispatchEvent(new CustomEvent("TrunkApplicationStarted", {detail: {wasm}}));
