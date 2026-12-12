import { WindowControls } from "#components";
import WindowWrapper from "#hoc/WindowWrapper";
import { Facebook } from "lucide-react";

const socialLinks = [
    { name: "GitHub", icon: "/icons/github.svg", color: "#f4656b", url: "" },
    { name: "LinkedIn", icon: "/icons/linkedin.svg", color: "#05b6d6", url: "" },
    { name: "Facebook", icon: null, color: "#1877f2", url: "" },
];

const Contact = () => (
    <>
        <div id="window-header">
            <WindowControls target="contact" />
            <h2>Contact Me</h2>
        </div>

        <div className="space-y-5 p-5">
            <span
                aria-hidden="true"
                className="grid size-20 place-items-center rounded-full bg-slate-100 text-xl font-semibold text-slate-700"
            >
                KP
            </span>

            <h3>Let's Connect</h3>
            <p>Kiet Pham · Software Engineer</p>

            <div className="flex flex-wrap gap-x-5 gap-y-2">
                <a className="hover:underline" href="mailto:phamkiet173@gmail.com">
                    phamkiet173@gmail.com
                </a>
                <a className="hover:underline" href="tel:+84859150559">
                    +84 859 150 559
                </a>
            </div>

            <ul className="grid grid-cols-3 gap-3">
                {socialLinks.map(({ name, icon, color, url }) => (
                    <li key={name}>
                        <a
                            href={url || undefined}
                            {...(url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                            className="flex min-h-21 flex-col items-start justify-between rounded-lg p-3 text-sm font-semibold text-white transition-transform [&:any-link:hover]:-translate-y-0.5"
                            style={{ backgroundColor: color }}
                        >
                            {icon ? <img src={icon} alt="" className="size-5" /> : <Facebook size={20} aria-hidden="true" />}
                            <span>{name}</span>
                        </a>
                    </li>
                ))}
            </ul>
        </div>
    </>
);

export default WindowWrapper(Contact, "contact");
