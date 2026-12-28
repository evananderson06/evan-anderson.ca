import Lightbox from "@components/lightbox";
import { cn } from "@utils/cn";
import { useState, useSyncExternalStore } from "react";
import numbered from "virtual:photos/photography";

// things to play with
const COLUMNS = 2; // on phones it's always 1
const PER_PAGE = 8; // photos shown at first, and added by "Load more"
const GAP = "gap-4"; // try gap-8
const PHOTO = "rounded-[3px] shadow-md"; // try rounded-xl or grayscale

// highest number first, so a new photo just needs the next number up
const photos = [...numbered].reverse();

const wideScreen = window.matchMedia("(min-width: 40rem)");
function onWideScreenChange(callback: () => void) {
    wideScreen.addEventListener("change", callback);
    return () => wideScreen.removeEventListener("change", callback);
}

// puts each photo in the shortest column so far. earlier photos never move
// when more are loaded
function intoColumns(shown: number, count: number) {
    const columns = Array.from({ length: count }, () => ({
        height: 0,
        indexes: [] as number[],
    }));
    photos.slice(0, shown).forEach(({ width, height }, index) => {
        const shortest = columns.reduce((a, b) =>
            b.height < a.height ? b : a
        );
        shortest.height += height / width;
        shortest.indexes.push(index);
    });
    return columns.map(({ indexes }) => indexes);
}

export default function Photography() {
    const [shown, setShown] = useState(PER_PAGE);
    const [open, setOpen] = useState<number | null>(null);
    const isWide = useSyncExternalStore(
        onWideScreenChange,
        () => wideScreen.matches
    );

    return (
        <section id="photography" className="mx-auto max-w-3xl px-6 py-16">
            <h2 className="mb-10 text-4xl font-semibold text-rose-700">
                Photography
            </h2>
            <div className={cn("flex items-start", GAP)}>
                {intoColumns(shown, isWide ? COLUMNS : 1).map(
                    (indexes, column) => (
                        <div
                            key={column}
                            className={cn("flex min-w-0 flex-1 flex-col", GAP)}
                        >
                            {indexes.map((index) => {
                                const { src, caption, width, height } =
                                    photos[index];
                                return (
                                    <button
                                        key={src}
                                        type="button"
                                        aria-label={`View ${caption} full screen`}
                                        onClick={() => setOpen(index)}
                                        className="cursor-pointer transition-opacity hover:opacity-90"
                                    >
                                        <img
                                            src={src}
                                            alt=""
                                            width={width}
                                            height={height}
                                            loading="lazy"
                                            className={cn(
                                                "h-auto w-full",
                                                PHOTO
                                            )}
                                        />
                                    </button>
                                );
                            })}
                        </div>
                    )
                )}
            </div>
            {shown < photos.length && (
                <button
                    type="button"
                    onClick={() => setShown((prev) => prev + PER_PAGE)}
                    className="mx-auto mt-8 block cursor-pointer text-base font-medium transition-colors hover:text-rose-700"
                >
                    Load more
                </button>
            )}
            {open !== null && (
                <Lightbox
                    photos={photos}
                    index={open}
                    onChange={setOpen}
                    onClose={() => setOpen(null)}
                />
            )}
        </section>
    );
}
