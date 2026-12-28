import { cn } from "@utils/cn";

// per-letter hover poses, cycled for words longer than the list
const WIGGLES = [
    "group-hover:-translate-y-1 group-hover:rotate-12",
    "group-hover:translate-y-0.5 group-hover:-rotate-12",
    "group-hover:-translate-y-0.5 group-hover:rotate-6",
    "group-hover:-rotate-12",
    "group-hover:translate-y-1.5 group-hover:rotate-12",
    "group-hover:-rotate-6",
    "group-hover:-translate-y-1 group-hover:rotate-12",
    "group-hover:rotate-12",
];

export default function WiggleText({
    text,
    className,
}: {
    text: string;
    className: string;
}) {
    return (
        <div
            className={cn(
                "group mb-2 flex text-2xl font-semibold transition-colors hover:cursor-pointer",
                className
            )}
        >
            {[...text].map((letter, i) => (
                <div
                    key={i}
                    className={cn(
                        "transition-all group-hover:mr-1",
                        WIGGLES[i % WIGGLES.length]
                    )}
                >
                    {letter}
                </div>
            ))}
        </div>
    );
}
