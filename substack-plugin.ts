import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import type { Plugin } from "vite";

const ID = "virtual:posts";
const RESOLVED_ID = "\0" + ID;
const FEED = "https://evananderson06.substack.com/feed";
// last good copy of the feed, used when substack can't be reached
const SAVED = fileURLToPath(new URL("./src/posts.json", import.meta.url));

const ENTITIES: Record<string, string> = {
    amp: "&",
    lt: "<",
    gt: ">",
    quot: '"',
    apos: "'",
};

function field(item: string, tag: string) {
    const raw = item.match(new RegExp(`<${tag}>([\\s\\S]*?)</${tag}>`))?.[1];
    if (!raw) return "";
    const cdata = raw.match(/^\s*<!\[CDATA\[([\s\S]*?)\]\]>\s*$/)?.[1];
    return (cdata ?? raw)
        .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
        .replace(/&(amp|lt|gt|quot|apos);/g, (_, name) => ENTITIES[name])
        .trim();
}

// ask substack's image cdn for a small cropped copy of the cover
function thumbnail(item: string) {
    const url = item.match(/<enclosure url="([^"]+)"/)?.[1];
    if (!url) return null;
    const original = decodeURIComponent(
        url.replaceAll("&amp;", "&").match(/https?(?::|%3A)[^,]*$/i)?.[0] ?? url
    );
    const source = original.slice(original.lastIndexOf("https://"));
    return `https://substackcdn.com/image/fetch/w_480,h_320,c_fill,f_auto,q_auto:good/${encodeURIComponent(source)}`;
}

async function fetchPosts() {
    const res = await fetch(FEED, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const items = (await res.text()).match(/<item>[\s\S]*?<\/item>/g) ?? [];
    if (items.length === 0) throw new Error("no posts in the feed");
    return items.map((item) => ({
        title: field(item, "title"),
        subtitle: field(item, "description"),
        href: field(item, "link"),
        date: new Date(field(item, "pubDate")).toLocaleDateString("en-CA", {
            month: "short",
            year: "numeric",
            timeZone: "America/Vancouver",
        }),
        image: thumbnail(item),
    }));
}

// builds substack posts into the site, so new ones appear on the next deploy
export default function substack(): Plugin {
    return {
        name: "substack",
        resolveId(id) {
            if (id === ID) return RESOLVED_ID;
        },
        async load(id) {
            if (id !== RESOLVED_ID) return;
            const saved = existsSync(SAVED)
                ? readFileSync(SAVED, "utf8")
                : "[]";
            try {
                const latest =
                    JSON.stringify(await fetchPosts(), null, 4) + "\n";
                if (latest !== saved) writeFileSync(SAVED, latest);
                return `export default ${latest}`;
            } catch (error) {
                this.warn(`Substack unavailable, using saved posts: ${error}`);
                return `export default ${saved}`;
            }
        },
    };
}
