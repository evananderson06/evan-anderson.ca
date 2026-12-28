import { createHash } from "node:crypto";
import {
    existsSync,
    mkdirSync,
    readdirSync,
    readFileSync,
    writeFileSync,
} from "node:fs";
import path from "node:path";
import sharp from "sharp";
import type { Plugin } from "vite";

const PREFIX = "virtual:photos/";
const RESOLVED_PREFIX = "\0" + PREFIX;
// folders in public/, each imported as "virtual:photos/<folder>"
const FOLDERS = ["gallery", "photography"];
const IMAGE = /\.(jpe?g|png|webp|avif|gif)$/i;
// longest side in pixels: thumbnails for the page, large for full screen
const THUMB = 1000;
const LARGE = 2400;
const URL_BASE = "/photos/";
const CACHE = path.resolve("node_modules/.cache/photos");

// makes a web-sized copy, or reuses the one from an earlier run
async function resize(original: Buffer, hash: string, size: number) {
    const name = `${hash}-${size}.webp`;
    const file = path.join(CACHE, name);
    if (!existsSync(file)) {
        const { format, width, height } = await sharp(original).metadata();
        // already web-sized by `npm run photos`, so don't compress it twice
        if (format === "webp" && Math.max(width, height) <= size) {
            writeFileSync(file, original);
            return { name, file };
        }
        await sharp(original)
            .rotate() // apply the camera's orientation
            .resize(size, size, { fit: "inside", withoutEnlargement: true })
            .webp({ quality: 80 })
            .toFile(file);
    }
    return { name, file };
}

// lists every image in each folder, using the filename as the caption.
// a number prefix like "01 - " sets the order and isn't shown
export default function gallery(): Plugin {
    let publicDir = "";
    let isBuild = false;

    return {
        name: "gallery",
        configResolved(config) {
            publicDir = config.publicDir;
            isBuild = config.command === "build";
            mkdirSync(CACHE, { recursive: true });
            for (const folder of FOLDERS)
                mkdirSync(path.join(publicDir, folder), { recursive: true });
        },
        resolveId(id) {
            if (FOLDERS.some((folder) => id === PREFIX + folder))
                return "\0" + id;
        },
        async load(id) {
            if (!id.startsWith(RESOLVED_PREFIX)) return;
            const dir = path.join(publicDir, id.slice(RESOLVED_PREFIX.length));
            const files = readdirSync(dir)
                .filter((file) => IMAGE.test(file) && !file.startsWith("."))
                .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

            const photos = [];
            for (const file of files) {
                try {
                    const original = readFileSync(path.join(dir, file));
                    const hash = createHash("sha256")
                        .update(original)
                        .digest("hex")
                        .slice(0, 12);
                    const thumb = await resize(original, hash, THUMB);
                    const large = await resize(original, hash, LARGE);
                    if (isBuild) {
                        for (const { name, file } of [thumb, large])
                            this.emitFile({
                                type: "asset",
                                fileName: URL_BASE.slice(1) + name,
                                source: readFileSync(file),
                            });
                    }
                    const { width, height } = await sharp(
                        large.file
                    ).metadata();
                    photos.push({
                        src: URL_BASE + thumb.name,
                        large: URL_BASE + large.name,
                        width,
                        height,
                        caption: file
                            .replace(IMAGE, "")
                            .replace(/^\d{1,3}\s*[-_.]\s*/, ""),
                    });
                } catch (error) {
                    this.warn(`Skipped ${file}: ${error}`);
                }
            }
            return `export default ${JSON.stringify(photos)}`;
        },
        configureServer(server) {
            server.middlewares.use((req, res, next) => {
                const name = req.url?.match(
                    /^\/photos\/([0-9a-f]+-\d+\.webp)$/
                )?.[1];
                const file = name && path.join(CACHE, name);
                if (!file || !existsSync(file)) return next();
                res.setHeader("Content-Type", "image/webp");
                res.end(readFileSync(file));
            });

            const refresh = (file: string) => {
                const folder = path.relative(
                    publicDir,
                    path.dirname(path.resolve(file))
                );
                if (!FOLDERS.includes(folder)) return;
                const mod = server.moduleGraph.getModuleById(
                    RESOLVED_PREFIX + folder
                );
                if (mod) server.moduleGraph.invalidateModule(mod);
                server.ws.send({ type: "full-reload" });
            };
            server.watcher.on("add", refresh);
            server.watcher.on("change", refresh);
            server.watcher.on("unlink", refresh);
        },
    };
}
