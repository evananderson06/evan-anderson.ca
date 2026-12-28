import {
    motion,
    useMotionValue,
    useReducedMotion,
    useScroll,
    useTransform,
    wrap,
    type MotionValue,
} from "framer-motion";
import { useEffect, useId, useRef } from "react";

// each cloud is a heap of puffs: [x, y, radius]
const SHAPES = [
    [
        [48, 96, 20],
        [70, 82, 25],
        [98, 66, 32],
        [130, 60, 34],
        [160, 78, 27],
        [186, 94, 21],
        [84, 98, 22],
        [116, 96, 26],
        [150, 98, 22],
    ],
    [
        [40, 98, 16],
        [62, 88, 22],
        [86, 74, 26],
        [112, 82, 25],
        [142, 68, 30],
        [170, 84, 24],
        [198, 98, 17],
        [94, 100, 20],
        [128, 100, 22],
        [158, 101, 18],
    ],
    [
        [56, 98, 18],
        [80, 86, 24],
        [110, 74, 29],
        [140, 86, 25],
        [168, 96, 20],
        [108, 100, 20],
        [136, 101, 18],
    ],
];

// how far the clouds fall behind as you scroll: 0 stays with you, 1 is left
// behind with the page
const FALL_BEHIND = 0.15;
// room above the screen for a cloud to disappear into, taller than any cloud
const MARGIN = 280;

type CloudProps = {
    top: number; // starting height on screen. keep these evenly spread, 0 to 1
    width: number;
    seconds: number; // time to cross the screen
    start: number; // how far across it is when the page loads, from 0 to 1
    opacity: number;
};

// small, faint clouds look further away, so they drift slower
const CLOUDS: CloudProps[] = [
    { top: 0.02, width: 180, seconds: 230, start: 0.55, opacity: 0.7 },
    { top: 0.19, width: 330, seconds: 150, start: 0.14, opacity: 1 },
    { top: 0.35, width: 260, seconds: 180, start: 0.87, opacity: 0.9 },
    { top: 0.52, width: 210, seconds: 200, start: 0.06, opacity: 0.75 },
    { top: 0.69, width: 380, seconds: 140, start: 0.36, opacity: 0.95 },
    { top: 0.85, width: 230, seconds: 210, start: 0.8, opacity: 0.8 },
];

function Cloud({
    top,
    width,
    seconds,
    start,
    opacity,
    index,
    skyHeight,
}: CloudProps & { index: number; skyHeight: MotionValue<number> }) {
    const id = useId();
    const { scrollY } = useScroll();
    const rate = useReducedMotion() ? 0 : FALL_BEHIND;
    // a cloud that leaves the top comes back in at the bottom, and the other
    // way around, so there are always the same number about
    const y = useTransform(() => {
        const height = skyHeight.get();
        const from = top * (height + MARGIN) - MARGIN;
        return wrap(-MARGIN, height, from - scrollY.get() * rate);
    });

    return (
        <motion.div
            className="absolute top-0 left-0"
            style={{ y, opacity, width: `min(${width}px, 60vw)` }}
        >
            <div
                className="animate-[drift_linear_infinite] motion-reduce:[animation-play-state:paused]"
                style={{
                    animationDuration: `${seconds}s`,
                    // a negative delay starts it partway across
                    animationDelay: `${-seconds * start}s`,
                }}
            >
                <svg
                    viewBox="0 0 240 140"
                    className="w-full animate-[bob_ease-in-out_infinite_alternate] motion-reduce:animate-none"
                    style={{
                        animationDuration: `${7 + (index % 4) * 2}s`,
                        animationDelay: `${-index * 3}s`,
                    }}
                >
                    <defs>
                        {/* roughs up the edges, then softens them */}
                        <filter id={`${id}fluff`}>
                            <feTurbulence
                                type="fractalNoise"
                                baseFrequency="0.035"
                                numOctaves="4"
                                seed={index + 1}
                            />
                            <feDisplacementMap
                                in="SourceGraphic"
                                scale="26"
                                xChannelSelector="R"
                                yChannelSelector="G"
                            />
                            <feGaussianBlur stdDeviation="2.4" />
                        </filter>
                        <radialGradient id={`${id}puff`} cy="0.35">
                            <stop offset="0.35" stopColor="white" />
                            <stop
                                offset="1"
                                stopColor="white"
                                stopOpacity="0.45"
                            />
                        </radialGradient>
                    </defs>
                    <g filter={`url(#${id}fluff)`} fill={`url(#${id}puff)`}>
                        {SHAPES[index % SHAPES.length].map(([cx, cy, r]) => (
                            <circle key={cx} cx={cx} cy={cy} r={r} />
                        ))}
                    </g>
                </svg>
            </div>
        </motion.div>
    );
}

// sits behind the page, so its parent needs `relative isolate`
export default function Clouds() {
    const sky = useRef<HTMLDivElement>(null);
    const skyHeight = useMotionValue(window.innerHeight);

    useEffect(() => {
        if (!sky.current) return;
        const observer = new ResizeObserver(([entry]) =>
            skyHeight.set(entry.contentRect.height)
        );
        observer.observe(sky.current);
        return () => observer.disconnect();
    }, [skyHeight]);

    return (
        // lvh doesn't change when a phone's address bar hides, so the clouds
        // don't jump
        <div
            ref={sky}
            aria-hidden
            className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-lvh overflow-hidden"
        >
            {CLOUDS.map((cloud, i) => (
                <Cloud key={i} {...cloud} index={i} skyHeight={skyHeight} />
            ))}
        </div>
    );
}
