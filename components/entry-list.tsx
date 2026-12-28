import TitleLink from "@components/title-link";
import { cn } from "@utils/cn";

export type Entry = {
    name: string;
    href?: string;
    hover?: string;
    role?: string;
    date: string;
    description: string;
    tech?: string;
};

export default function EntryList({ entries }: { entries: Entry[] }) {
    return (
        <ul className="flex flex-col gap-12">
            {entries.map(
                ({ name, href, hover, role, date, description, tech }) => (
                    <li key={name}>
                        <div className="mb-2 flex items-baseline justify-between gap-4">
                            <h3 className="text-2xl font-semibold">
                                {href ? (
                                    <TitleLink
                                        text={name}
                                        href={href}
                                        className={cn(hover)}
                                    />
                                ) : (
                                    name
                                )}
                            </h3>
                            <div className="shrink-0 text-gray-600">{date}</div>
                        </div>
                        {role && <p className="mb-1 font-medium">{role}</p>}
                        <p className="max-w-xl">{description}</p>
                        {tech && (
                            <p className="mt-2 text-sm text-gray-600">{tech}</p>
                        )}
                    </li>
                )
            )}
        </ul>
    );
}
