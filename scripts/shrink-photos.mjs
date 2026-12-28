// replaces every photo in public/gallery and public/photography with a
// web-sized webp. the original file is deleted, so keep your own copy
import { existsSync, readdirSync, statSync, unlinkSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";

const FOLDERS = ["public/gallery", "public/photography"];
const LONGEST_SIDE = 2400;
const mb = (bytes) => `${(bytes / 1024 / 1024).toFixed(1)} MB`;

for (const folder of FOLDERS) {
    for (const name of readdirSync(folder)) {
        if (name.startsWith(".") || !/\.(jpe?g|png)$/i.test(name)) continue;
        const from = path.join(folder, name);
        const to = from.replace(/\.[^.]+$/, ".webp");
        if (existsSync(to)) {
            console.warn(
                `Skipped ${name}: ${path.basename(to)} already exists`
            );
            continue;
        }
        const written = await sharp(from)
            .rotate() // apply the camera's orientation
            .resize(LONGEST_SIDE, LONGEST_SIDE, {
                fit: "inside",
                withoutEnlargement: true,
            })
            .webp({ quality: 85 })
            .toFile(to);
        // read it all the way through before deleting the original
        const { info } = await sharp(to).raw().toBuffer({
            resolveWithObject: true,
        });
        if (info.width !== written.width || info.height !== written.height)
            throw new Error(`${to} didn't save properly, kept ${name}`);
        const before = statSync(from).size;
        unlinkSync(from);
        console.log(`${name}: ${mb(before)} -> ${mb(written.size)}`);
    }
}
