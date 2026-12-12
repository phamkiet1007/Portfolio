import { WindowControls } from "#components";
import WindowWrapper from "#hoc/WindowWrapper";
import { ArrowUpRight } from "lucide-react";

const Safari = () => (
    <>
        <div id="window-header">
            <WindowControls target="safari" />
            <h2 className="flex-1 text-center text-sm font-bold">Experience</h2>
        </div>

        <article className="max-h-[65vh] space-y-4 overflow-y-auto p-6">
            <header>
                <p className="text-sm text-gray-600">Sep 2025 – Jan 2026</p>
                <h3 className="text-xl font-semibold">Full-stack Developer Intern</h3>
                <p className="text-gray-700">VNEMEX Company Limited</p>
            </header>

            <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-gray-700">
                <li>Improved the user experience and fixed client-reported bugs on the Taiwan Professional Volleyball League platform.</li>
                <li>Built admin features for managing ticketing links and team websites.</li>
                <li>Implemented a workflow for admins to update live spectator counts, from the dashboard and backend to the public homepage.</li>
            </ul>

            <p className="text-sm text-gray-600">TypeScript, Express, Next.js, Tailwind CSS, Docker, Redis, and Prisma</p>
            <a
                href="https://www.tpvl.tw/en"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-sm font-medium text-blue-700 underline"
            >
                View the TPVL platform <ArrowUpRight size={16} aria-hidden="true" />
            </a>
        </article>
    </>
);

export default WindowWrapper(Safari, "safari");
