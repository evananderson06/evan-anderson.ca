import EntryList, { type Entry } from "@components/entry-list";

const PROJECTS: Entry[] = [
    {
        name: "Huntr",
        href: "https://www.huntrapp.ca",
        date: "2024 – now",
        description:
            "Manhunt for hundreds of people at once. Hunters scan your QR code to tag you, then you're hunting too, all while the border on the map keeps shrinking. Hosts run the game from a live web dashboard. More than 1,500 people have played at events across Canada. I lead a team of two developers and two designers, build the app and dashboard, and got our game server running on AWS.",
        tech: "TypeScript, React Native, Expo, Next.js, Supabase, WebSockets, Docker, AWS",
        hover: "hover:text-rose-700",
    },
    {
        name: "Donut",
        href: "https://github.com/donut-cpen321/donut",
        date: "Sep – Dec 2026",
        description:
            "Finds you a tennis match without joining a weekly league. It pairs nearby players with similar ratings, picks a court, and updates everyone's rating after the game. A team project for CPEN 321.",
        tech: "Kotlin, TypeScript, Express, PostgreSQL",
        hover: "hover:text-amber-700",
    },
    {
        name: "MustDance",
        href: "https://github.com/boydhamilton/mustdance",
        date: "Nov 2025",
        description:
            "Just Dance for any song. Upload a track and it stitches together a dance that matches the beat, then grades a video of you doing it. Made with two teammates at HackCamp 2025.",
        tech: "Python, OpenCV, MediaPipe, Librosa, React",
        hover: "hover:text-violet-700",
    },
];

export default function Projects() {
    return (
        <section id="projects" className="mx-auto max-w-3xl px-6 py-16">
            <h2 className="mb-10 text-4xl font-semibold text-blue-800">
                Projects
            </h2>
            <EntryList entries={PROJECTS} />
        </section>
    );
}
