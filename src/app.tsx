import Clouds from "@components/art/2d/clouds";
import Contacts from "@components/contacts";
import Home from "@components/scenes/home";
import Photography from "@components/scenes/photography";
import Projects from "@components/scenes/projects";
import Resume from "@components/scenes/resume";
import Work from "@components/scenes/work";
import Writing from "@components/scenes/writing";

function App() {
    return (
        <div className="relative isolate min-h-screen bg-linear-to-b from-[#e3f5ff] via-[#f3f8f8] via-55% to-[#ffe9d6]">
            <Clouds />
            <Home />
            <Work />
            <Projects />
            <Photography />
            <Writing />
            <Resume />
            <footer className="mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-4 px-6 pt-8 pb-16">
                <p className="font-[DynaPuff] text-xl">
                    Thanks for scrolling, come say hi!
                </p>
                <Contacts />
            </footer>
        </div>
    );
}

export default App;
