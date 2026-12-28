import PhotoPile from "@components/art/2d/photo-pile";
import Contacts from "@components/contacts";
import WiggleText from "@components/wiggle-text";

export default function Home() {
    return (
        <div className="flex min-h-svh w-full flex-col items-center justify-center gap-14 overflow-hidden py-16 lg:flex-row lg:gap-20">
            <div>
                <h1 className="mb-1 text-[2.6rem] leading-tight font-semibold sm:text-5xl">
                    Evan Anderson
                </h1>
                <div className="mb-5">Computer Engineering Student @ UBC</div>
                <a href="#work">
                    <WiggleText text="Work" className="hover:text-orange-700" />
                </a>
                <a href="#projects">
                    <WiggleText
                        text="Projects"
                        className="hover:text-blue-800"
                    />
                </a>
                <a href="#photography">
                    <WiggleText
                        text="Photography"
                        className="hover:text-rose-700"
                    />
                </a>
                <a href="#writing">
                    <WiggleText
                        text="Writing"
                        className="hover:text-emerald-700"
                    />
                </a>

                <a href="#resume">
                    <WiggleText
                        text="Resume"
                        className="hover:text-purple-700"
                    />
                </a>
                <Contacts className="mt-5" />
            </div>
            {/* the pile has a fixed size, so shrink it to fit phones */}
            <div className="[zoom:0.68] sm:[zoom:1]">
                <PhotoPile />
            </div>
        </div>
    );
}
