import TitleLink from "@components/title-link";

const PDF = "/EvanAndersonResume.pdf";

export default function Resume() {
    return (
        <section id="resume" className="mx-auto max-w-3xl px-6 py-16">
            <h2 className="mb-10">
                <TitleLink
                    text="Resume"
                    href={PDF}
                    className="text-4xl text-purple-700"
                />
            </h2>
            <a href={PDF} target="_blank" rel="noreferrer" className="block">
                {/* made from the pdf by `npm run resume` */}
                <img
                    src="/resume.png"
                    alt="Evan Anderson's resume (opens the PDF)"
                    width={1545}
                    height={2000}
                    loading="lazy"
                    className="h-auto w-full rounded-[3px] shadow-[0_1px_2px_rgb(0_0_0/0.25),0_18px_40px_-12px_rgb(0_0_0/0.35)]"
                />
            </a>
        </section>
    );
}
