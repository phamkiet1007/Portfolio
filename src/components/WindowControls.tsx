import useWindowStore, { type WindowKey } from "#store/window";
import { Maximize2, Minus, Minimize2, X } from "lucide-react";

type WindowControlsProps = {
    target: WindowKey;
};

const WindowControls = ({target}: WindowControlsProps) => {
    const { closeWindow, minimizeWindow, toggleMaximizeWindow, windows } = useWindowStore();
    const { isMaximized } = windows[target];
    const resizeLabel = isMaximized ? "Restore window size" : "Maximize window";

    return (
        <div className="window-controls">
            <button type="button" className="close" aria-label="Close window" title="Close window" onClick={() => closeWindow(target)}>
                <X size={10} aria-hidden="true" />
            </button>
            <button type="button" className="minimize" aria-label="Minimize window" title="Minimize window" onClick={() => minimizeWindow(target)}>
                <Minus size={10} aria-hidden="true" />
            </button>
            <button type="button" className="maximize" aria-label={resizeLabel} title={resizeLabel} onClick={() => toggleMaximizeWindow(target)}>
                {isMaximized ? <Minimize2 size={9} aria-hidden="true" /> : <Maximize2 size={9} aria-hidden="true" />}
            </button>
        </div>
    );
};

export default WindowControls;
