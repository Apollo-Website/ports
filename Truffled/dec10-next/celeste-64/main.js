import { dotnet } from "./_framework/dotnet.js";

const manifest = await fetch("./asset_manifest.csv");
const assets = manifest.ok
    ? (await manifest.text()).split("\n").map((entry) => entry.trim()).filter(Boolean)
    : [];

const { setModuleImports } = await dotnet
    .withModuleConfig({
        onConfigLoaded(config) {
            config.resources.vfs ??= {};

            for (const entry of assets) {
                const asset = entry.replace(/\\/g, "/").replace(/^\/?assets\//, "");
                config.resources.vfs[asset] = { [`../assets/${asset}`]: null };
            }
        }
    })
    .withDiagnosticTracing(false)
    .withApplicationArgumentsFromQuery()
    .create();

setModuleImports("main.js", {
    setMainLoop(callback) {
        const frameInterval = 1000 / 30;
        let nextFrame = 0;
        dotnet.instance.Module.setMainLoop(() => {
            const now = performance.now();
            if (now + 0.75 < nextFrame) return;
            nextFrame = Math.max(nextFrame + frameInterval, now + frameInterval / 2);
            callback();
            apolloPort.ready();
        });
    }
});

const canvas = document.querySelector("#canvas");
dotnet.instance.Module.canvas = canvas;
canvas.focus();
dotnet.run().catch(error => apolloPort.fail(error));
