import Film from "@components/art/2d/film";
import {
    animate,
    AnimatePresence,
    easeInOut,
    motion,
    useMotionValue,
    usePresence,
    useReducedMotion,
    useTransform,
} from "framer-motion";
import { useEffect, useState } from "react";
import photos from "virtual:photos/gallery";

// one angle per visible card, random on each page load; a card keeps its angle
// as it moves up the pile. each angle comes from its own range so the cards
// always fan out a little, and never tilt more than 7 degrees
const ANGLES = [
    [-7, -4],
    [-3, -1],
    [1, 3],
    [4, 7],
]
    .map(([min, max]) => ({
        angle: min + Math.random() * (max - min),
        order: Math.random(),
    }))
    .sort((a, b) => a.order - b.order)
    .map(({ angle }) => angle);
// far enough right that a tilted card is clear of the pile
const CLEAR_X = 570;
const FLIP_SECONDS = 0.9;
// which photo starts on top, picked once per page load
const START = Math.floor(Math.random() * photos.length);

function Card({ card, isTop }: { card: number; isTop: boolean }) {
    const photo = photos[(START + card) % photos.length];
    const reducedMotion = useReducedMotion();
    const [isPresent, safeToRemove] = usePresence();

    // 0 = in the pile, 0.5 = fully clear of it, 1 = tucked in at the back.
    // position and layer share this value so they can't get out of step
    const flip = useMotionValue(0);
    const x = useTransform(flip, [0, 0.5, 1], [0, CLEAR_X, 0], {
        ease: easeInOut,
    });
    const opacity = useTransform(flip, [0.85, 1], [1, 0]);
    const zIndex = useTransform(flip, (progress) =>
        progress < 0.5 ? -card : -(card + ANGLES.length)
    );

    useEffect(() => {
        if (isPresent) return;
        const controls = animate(flip, 1, {
            duration: reducedMotion ? 0 : FLIP_SECONDS,
            ease: "linear",
            onComplete: safeToRemove,
        });
        return () => controls.stop();
    }, [isPresent, safeToRemove, flip, reducedMotion]);

    return (
        <motion.div
            className="col-start-1 row-start-1"
            style={{ x, opacity, zIndex, rotate: ANGLES[card % ANGLES.length] }}
        >
            <motion.div
                initial={card < ANGLES.length ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
            >
                <Film
                    src={photo.src}
                    caption={photo.caption}
                    fadeIn={card < ANGLES.length && !reducedMotion}
                    hoverEffect={isTop}
                />
            </motion.div>
        </motion.div>
    );
}

export default function PhotoPile() {
    // counts up forever; photos repeat once the count passes the last one
    const [top, setTop] = useState(0);

    if (photos.length === 0) return null;

    return (
        <button
            type="button"
            aria-label="Next photo"
            disabled={photos.length < 2}
            onClick={() => setTop((prev) => prev + 1)}
            className="relative isolate grid w-[472px] shrink-0 place-items-center enabled:cursor-pointer"
        >
            <AnimatePresence>
                {ANGLES.map((_, depth) => (
                    <Card
                        key={top + depth}
                        card={top + depth}
                        isTop={depth === 0}
                    />
                ))}
            </AnimatePresence>
        </button>
    );
}
