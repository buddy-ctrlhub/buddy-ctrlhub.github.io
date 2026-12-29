import init, * as bindings from '/alaa-alali-hub-7124fc6a3cfd78c8.js';

window.wasmBindings = bindings;

let wasm;
try {

    wasm = await init({ module_or_path: '/alaa-alali-hub-74ca4630be3566d9_bg.wasm' });
} catch (error) {
    dispatchEvent(new CustomEvent("TrunkApplicationStartupFailed", {detail: {error}}));
    throw error;
}


dispatchEvent(new CustomEvent("TrunkApplicationStarted", {detail: {wasm}}));
