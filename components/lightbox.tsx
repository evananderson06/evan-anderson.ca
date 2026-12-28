import { useEffect, useRef } from "react";
import { FiChevronLeft, FiChevronRight, FiX } from "react-icons/fi";

type Photo = {
    src: string;
    large: string;
    width: number;
    height: number;
    caption: string;
};

const BUTTON =
    "cursor-pointer rounded-full p-3 text-white/70 transition-colors hover:bg-white/10 hover:text-white";
// how far a finger has to travel to count as a swipe
const SWIPE = 50;

export default function Lightbox({
    photos,
    index,
    onChange,
    onClose,
}: {
    photos: Photo[];
    index: number;
    onChange: (index: number) => void;
    onClose: () => void;
}) {
    const dialog = useRef<HTMLDialogElement>(null);
    const touchX = useRef<number | null>(null);
    const { src, large, width, height, caption } = photos[index];
    const many = photos.length > 1;

    const step = (by: number) =>
        onChange((index + by + photos.length) % photos.length);

    useEffect(() => {
        if (!dialog.current?.open) dialog.current?.showModal();
    }, []);

    // have the photos on either side ready
    useEffect(() => {
        for (const by of [1, -1])
            new Image().src =
                photos[(index + by + photos.length) % photos.length].large;
    }, [index, photos]);

    return (
        <dialog
            ref={dialog}
            aria-label="Photo viewer"
            onClose={onClose}
            onKeyDown={(e) => {
                if (e.key === "ArrowRight") step(1);
                if (e.key === "ArrowLeft") step(-1);
            }}
            onTouchStart={(e) => {
                touchX.current =
                    e.touches.length === 1 ? e.touches[0].clientX : null;
            }}
            onTouchEnd={(e) => {
                if (touchX.current === null) return;
                const moved = e.changedTouches[0].clientX - touchX.current;
                touchX.current = null;
                if (Math.abs(moved) > SWIPE) step(moved < 0 ? 1 : -1);
            }}
            className="m-0 h-dvh max-h-none w-screen max-w-none bg-neutral-950 text-white open:flex open:flex-col"
        >
            <div className="flex h-16 shrink-0 items-center justify-between px-4">
                <span className="pl-2 text-sm text-white/70">
                    {index + 1} / {photos.length}
                </span>
                <button
                    type="button"
                    aria-label="Close"
                    onClick={() => dialog.current?.close()}
                    className={BUTTON}
                >
                    <FiX size={24} />
                </button>
            </div>
            {/* clicking the empty space around the photo closes the viewer */}
            <div
                onClick={(e) => {
                    if (e.target === e.currentTarget) dialog.current?.close();
                }}
                className="flex min-h-0 grow items-center justify-center"
            >
                <img
                    key={large}
                    src={large}
                    alt={caption}
                    // the thumbnail fills in until the large photo arrives
                    style={{
                        width: `min(100vw, calc((100dvh - 8rem) * ${width / height}))`,
                        aspectRatio: `${width} / ${height}`,
                        backgroundImage: `url("${src}")`,
                    }}
                    className="bg-size-[100%_100%]"
                />
            </div>
            <div className="flex h-16 shrink-0 items-center justify-center gap-4 px-4">
                {many && (
                    <button
                        type="button"
                        aria-label="Previous photo"
                        onClick={() => step(-1)}
                        className={BUTTON}
                    >
                        <FiChevronLeft size={24} />
                    </button>
                )}
                <p aria-live="polite" className="min-w-40 text-center">
                    {caption}
                </p>
                {many && (
                    <button
                        type="button"
                        aria-label="Next photo"
                        onClick={() => step(1)}
                        className={BUTTON}
                    >
                        <FiChevronRight size={24} />
                    </button>
                )}
            </div>
        </dialog>
    );
}
