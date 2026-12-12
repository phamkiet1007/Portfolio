import { useLayoutEffect, useRef, type ComponentType } from "react";
import useWindowStore, { type WindowKey } from "#store/window";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/all";

const WindowWrapper = (Component: ComponentType, windowKey: WindowKey) => {
    const Wrapped = (props: any) => {
        const {focusWindow, windows} = useWindowStore();
        const { isOpen, isMinimized, isMaximized, zIndex } = windows[windowKey];
        const isVisible = isOpen && !isMinimized;
        const ref = useRef<HTMLDivElement>(null);
        const draggable = useRef<{ instance: Draggable; trigger: Element } | null>(null);

        useGSAP(() => {
            const el = ref.current;
            if (!el || !isVisible) return;

            gsap.fromTo(el, { opacity: 0 }, { opacity: 1, duration: 0.2, ease: "power3.out" });
        }, { dependencies: [isVisible], revertOnUpdate: true });

        useGSAP(() => {
            const el = ref.current;
            const trigger = el?.querySelector("#window-header");
            if (!el || !trigger || !isVisible || draggable.current?.trigger === trigger) return;

            draggable.current?.instance.kill();
            const [instance] = Draggable.create(el, {
                trigger,
                dragClickables: false,
                suppressClickOnDrag: false,
                zIndexBoost: false,
            });
            draggable.current = { instance, trigger };

            return () => {
                instance.kill();
                if (draggable.current?.instance === instance) draggable.current = null;
            };
        }, { dependencies: [isVisible] });

        useLayoutEffect(() => {
            if (isVisible && !isMaximized) {
                draggable.current?.instance.enable();
            } else {
                draggable.current?.instance.disable();
            }
        }, [isMaximized, isVisible]);

        return <section 
            id={windowKey} 
            ref={ref} 
            style={{ zIndex }}
            hidden={!isVisible}
            data-maximized={isMaximized || undefined}
            onPointerDown={() => focusWindow(windowKey)}
        >
            <Component {...props} />
        </section>
    };

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || 'Component'})`;
    return Wrapped;
}

export default WindowWrapper;
