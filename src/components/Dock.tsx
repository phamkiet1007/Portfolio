import { dockApps } from "#constants/index";
import { useGSAP } from "@gsap/react";
import { useRef } from "react";
import { Tooltip } from "react-tooltip";
import gsap from "gsap";
import useWindowStore from "#store/window";

const windowShortcuts = [
    { id: "resume", name: "Resume", icon: "pdf.png", canOpen: true },
    { id: "txtfile", name: "Text window", icon: "txt.png", canOpen: true },
    { id: "imgfile", name: "Image window", icon: "image.png", canOpen: true },
] as const;

type DockItem = (typeof dockApps | typeof windowShortcuts)[number];

const Dock = () => {
    const { openWindow, closeWindow, windows } = useWindowStore();
    const visibleItems = [...dockApps, ...windowShortcuts.filter(({ id }) => windows[id].isMinimized)];

    const dockRef = useRef<HTMLDivElement>(null);

    useGSAP(() => {
        const dock = dockRef.current;
        if(!dock) return;

        const animateIcons = (mouseX: number) => {
            const {left} = dock.getBoundingClientRect();
            dock.querySelectorAll(".dock-icon").forEach((icon) => {
                const {left: iconLeft, width} = icon.getBoundingClientRect();
                const center = iconLeft - left + width / 2;
                const distance = Math.abs(mouseX - center);

                const intensity = Math.exp(-(distance ** 2.2) / 2000);

                gsap.to(icon, {
                    scale: 1 + 0.25 * intensity,
                    y: -15 * intensity,
                    duration: 0.2,
                    ease: "power1.out",
                });
            });
        };

        const handleMouseMove = (e: MouseEvent) => {
            const {left} = dock.getBoundingClientRect();
            animateIcons(e.clientX - left);
        };

        const resetIcons = () => 
            dock.querySelectorAll(".dock-icon").forEach((icon) =>
                gsap.to(icon, {
                    scale: 1,
                    y: 0,
                    duration: 0.3,
                    ease: "power1.out",
                }),
            );
        
        dock.addEventListener('mousemove', handleMouseMove);
        dock.addEventListener('mouseleave', resetIcons);

        return () => {
            dock.removeEventListener('mousemove', handleMouseMove);
            dock.removeEventListener('mouseleave', resetIcons);
        };
    }, []);


    const toggleApp = (app: DockItem) => {
        if(!app.canOpen) return;

        const window = windows[app.id];

        if (window.isOpen && !window.isMinimized) {
            closeWindow(app.id);
        } else {
            openWindow(app.id);
        }
    };

    return (
    <section id='dock'>
        <div ref={dockRef} className="dock-container">
            {visibleItems.map((app) => (
                <div key={app.id} className="relative flex justify-center">
                    <button 
                    type="button" 
                    className="dock-icon" 
                    aria-label={app.canOpen && windows[app.id].isMinimized ? `Restore ${app.name}` : app.name}
                    data-minimized={app.canOpen && windows[app.id].isMinimized ? "" : undefined}
                    data-tooltip-id="dock-tooltip"
                    data-tooltip-content={app.name}
                    data-tooltip-delay-show={150}
                    disabled={!app.canOpen}
                    onClick={() => toggleApp(app)}
                    >  
                    <img src={`/images/${app.icon}`}
                    alt={app.name}
                    loading="lazy"
                    className={app.canOpen ? "" : "opacity-60"}
                    />
                    </button>
                </div>
            ))}
            <Tooltip 
                id="dock-tooltip" 
                place="top" 
                className="tooltip"
            />
        </div>
    </section>
    );
};

export default Dock;
