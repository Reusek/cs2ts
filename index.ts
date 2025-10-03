import path from "path";
import fs from "fs";

const outdir = path.resolve(process.cwd(), "dist");
const scriptPath = path.resolve(process.cwd(), "scripts");
const srcPath = path.resolve(process.cwd(), "src");

const watchMode = process.argv.includes("--watch") || process.argv.includes("-w");

async function build() {
    const files = fs.readdirSync(scriptPath);
    console.log("Building:", files);
    
    await Bun.build({
        entrypoints: files.map((file) => path.resolve(scriptPath, file)),
        outdir: outdir,
        format: "esm",
        external: ["cs_script/*"],
    });
    
    console.log("Build complete");
}

// Initial build
await build();

if (watchMode) {
    console.log("Watch mode enabled. Watching for changes in scripts/ and src/...");
    
    fs.watch(scriptPath, { recursive: true }, async (eventType, filename) => {
        if (filename) {
            console.log(`File changed in scripts/: ${filename}`);
            await build();
        }
    });
    
    fs.watch(srcPath, { recursive: true }, async (eventType, filename) => {
        if (filename) {
            console.log(`File changed in src/: ${filename}`);
            await build();
        }
    });
}
