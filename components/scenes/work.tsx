import EntryList, { type Entry } from "@components/entry-list";

const JOBS: Entry[] = [
    {
        name: "Wygo",
        href: "https://wygo.world",
        hover: "hover:text-sky-700",
        role: "Software Engineering Intern",
        date: "May – Aug 2026",
        description:
            "Worked across the stack on an events platform in Toronto. I rebuilt the overview page, built the Stripe checkout for event bundles, and made a chart that shows hosts where they lose people during registration. I also helped run a CN Tower lookalike competition.",
        tech: "TypeScript, Next.js, React, Supabase, Stripe, PostHog",
    },
    {
        name: "UBC",
        role: "Undergraduate Teaching Assistant",
        date: "Jan – Dec 2026",
        description:
            "Gave weekly lectures on C and embedded systems to more than 50 students, and marked weekly labs on FPGAs, SystemVerilog and digital circuits. I also answered questions on the class forum.",
    },
];

export default function Work() {
    return (
        <section id="work" className="mx-auto max-w-3xl px-6 py-16">
            <h2 className="mb-10 text-4xl font-semibold text-orange-700">
                Work
            </h2>
            <EntryList entries={JOBS} />
        </section>
    );
}
