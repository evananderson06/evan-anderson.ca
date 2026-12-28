import TitleLink from "@components/title-link";
import { FiArrowUpRight } from "react-icons/fi";
import posts from "virtual:posts";

export default function Writing() {
    return (
        <section id="writing" className="mx-auto max-w-3xl px-6 py-16">
            <h2 className="mb-10">
                <TitleLink
                    text="Writing"
                    href="https://evananderson06.substack.com/"
                    className="text-4xl text-emerald-700"
                />
            </h2>
            <ul className="flex flex-col gap-10">
                {posts.map(({ title, subtitle, href, date, image }) => (
                    <li key={href}>
                        <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            className="group flex items-start justify-between gap-6"
                        >
                            <div>
                                <h3 className="text-xl font-semibold transition-colors group-hover:text-emerald-700">
                                    {title}
                                    <FiArrowUpRight
                                        size={18}
                                        className="ml-1 inline text-gray-500 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-current"
                                    />
                                </h3>
                                <p className="mt-1 max-w-lg">{subtitle}</p>
                                <p className="mt-2 text-sm text-gray-600">
                                    {date}
                                </p>
                            </div>
                            {image && (
                                <img
                                    src={image}
                                    alt=""
                                    loading="lazy"
                                    className="aspect-3/2 w-24 shrink-0 rounded-[3px] object-cover shadow-md transition-transform group-hover:rotate-2 sm:w-40"
                                />
                            )}
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
