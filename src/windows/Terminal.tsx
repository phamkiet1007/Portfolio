import { WindowControls } from "#components";
import { techStack } from "#constants";
import WindowWrapper from "#hoc/WindowWrapper";
import { Check } from "lucide-react";

const Terminal = () => {
    return <>
    <div id="window-header">
        <WindowControls target="terminal" />
        <h2>Tech stack</h2>
    </div>

    <div className="techstack">
        <p>
            <span className="font-bold">@KietPham %</span>
            show tech stack
        </p>

        <div className="label">
            <p className="w-32">Category</p>
            <p>Technologies</p>
        </div>

        <ul className="content">
            {techStack.map(({category, items}) => (
                <li key={category} className="flex items-start">
                    <Check className="check" size={20}/>
                    <h3>{category}</h3>
                    <p>{items.join(", ")}</p>
                </li>
            ))}
        </ul>

    </div>
    </>;
};

const TerminalWindow = WindowWrapper(Terminal, "terminal");

export default TerminalWindow;
