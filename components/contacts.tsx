import { cn } from "@utils/cn";
import { FaEnvelope, FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";

const CONTACTS = [
    {
        href: "mailto:me@evan-anderson.ca",
        label: "Email",
        Icon: FaEnvelope,
        hover: "hover:text-black",
    },
    {
        href: "https://linkedin.com/in/evan-e-anderson",
        label: "LinkedIn",
        Icon: FaLinkedin,
        hover: "hover:text-[#0072b1]",
    },
    {
        href: "https://github.com/evananderson06",
        label: "GitHub",
        Icon: FaGithub,
        hover: "hover:text-black",
    },
    {
        href: "https://www.instagram.com/evan_anderson06/",
        label: "Instagram",
        Icon: FaInstagram,
        hover: "hover:text-[#e1306c]",
    },
];

export default function Contacts({ className }: { className?: string }) {
    return (
        <div className={cn("flex gap-4 text-gray-600", className)}>
            {CONTACTS.map(({ href, label, Icon, hover }, i) => (
                <a
                    key={label}
                    href={href}
                    aria-label={label}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className={cn("group transition-colors", hover)}
                >
                    <span
                        className={cn(
                            "block transition-all group-hover:-translate-y-1",
                            i % 2
                                ? "group-hover:rotate-12"
                                : "group-hover:-rotate-12"
                        )}
                    >
                        <Icon size={24} />
                    </span>
                </a>
            ))}
        </div>
    );
}
