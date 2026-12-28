import WiggleText from "@components/wiggle-text";
import { cn } from "@utils/cn";
import { FiArrowUpRight } from "react-icons/fi";

export default function TitleLink({
    text,
    href,
    className,
}: {
    text: string;
    href: string;
    className?: string;
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={text}
            className={cn(
                "group flex w-fit items-center gap-1.5 text-2xl font-semibold transition-colors",
                className
            )}
        >
            <WiggleText text={text} className="mb-0 text-[length:inherit]" />
            <FiArrowUpRight
                size={20}
                className="shrink-0 text-gray-500 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-current"
            />
        </a>
    );
}
