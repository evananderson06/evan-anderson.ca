import { cn } from "@utils/cn";
import { motion } from "framer-motion";

// proportions follow wide instant film: 108x86mm card, 99x62mm picture
export default function Film({
    src,
    caption,
    fadeIn,
    className,
    hoverEffect,
}: {
    src: string;
    caption: string;
    fadeIn: boolean;
    className?: string;
    hoverEffect?: boolean;
}) {
    return (
        // outer stays still so the hover hitbox doesn't move with the card
        <div className={cn("group h-fit w-fit", className)}>
            <div
                className={cn(
                    "flex h-[375px] w-[472px] flex-col rounded-[3px] bg-linear-to-b from-[#fdfcf8] to-[#f5f2e9] px-5 pt-7 shadow-[0_1px_2px_rgb(0_0_0/0.25),0_18px_40px_-12px_rgb(0_0_0/0.35),inset_0_0_0_1px_rgb(120_110_90/0.12)] transition-all",
                    hoverEffect && "group-hover:scale-105 group-hover:rotate-3"
                )}
            >
                <div className="relative h-[270px] w-[432px] shrink-0 overflow-hidden rounded-[2px] bg-[#20211f]">
                    <img
                        src={src}
                        alt={caption}
                        className="size-full object-cover contrast-[0.94] saturate-[0.9] sepia-[0.12]"
                    />
                    {fadeIn && (
                        <motion.div
                            initial={{ opacity: 1 }}
                            animate={{ opacity: 0 }}
                            transition={{
                                duration: 2,
                                ease: "easeInOut",
                                delay: 0.3,
                            }}
                            // blue-grey, like film that hasn't developed yet
                            className="absolute inset-0 bg-[#a9b3b1]"
                        />
                    )}
                    {/* picture sits slightly below the paper, under a soft gloss */}
                    <div className="absolute inset-0 rounded-[2px] bg-linear-to-br from-white/15 via-transparent via-40% to-transparent shadow-[inset_0_1px_4px_rgb(0_0_0/0.45)]" />
                </div>
                <div className="flex grow items-center justify-center text-center font-[DynaPuff] text-lg leading-6 text-gray-800">
                    {caption}
                </div>
            </div>
        </div>
    );
}
