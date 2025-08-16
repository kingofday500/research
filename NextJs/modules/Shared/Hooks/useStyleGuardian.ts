import { useEffect } from "react";

const useStyleGuardian = (ref: React.RefObject<HTMLDivElement>, defaultStyles: Record<string, string>) => {
    useEffect(() => {
        if (!ref.current) return;

        const element = ref.current;

        const originalParent = element.parentNode;
        const originalNextSibling = element.nextSibling;

        Object.assign(element.style, defaultStyles);

        new Proxy(element.style, {
            set(target, property, value) {
                if (property in defaultStyles) {
                    if (defaultStyles[property as keyof typeof defaultStyles] !== value) {
                    }
                    return true;
                }

                const descriptor = Object.getOwnPropertyDescriptor(CSSStyleDeclaration.prototype, property);
                if (descriptor && !descriptor.writable) {
                    return false;
                }

                return Reflect.set(target, property, value);
            }
        });

        const checkAndRestoreElement = () => {
            if (!element) return;

            if (originalParent && !originalParent.contains(element)) {
                originalParent.insertBefore(element, originalNextSibling);
            }

            Object.keys(defaultStyles).forEach((key) => {
                if (element.style[key as any] !== defaultStyles[key as keyof typeof defaultStyles]) {
                    element.style[key as any] = defaultStyles[key as keyof typeof defaultStyles];
                }
            });
        };

        const styleObserver = new MutationObserver(() => {
            checkAndRestoreElement();
        });

        styleObserver.observe(element, { attributes: true, attributeFilter: ["style"] });

        const domObserver = new MutationObserver(() => {
            checkAndRestoreElement();
        });

        domObserver.observe(document.body, { childList: true, subtree: true });

        return () => {
            styleObserver.disconnect();
            domObserver.disconnect();
        };
    }, [ref, defaultStyles]);
};

export default useStyleGuardian;
