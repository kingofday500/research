// hooks/useWidgetRenderer.ts
import { useCallback, useEffect, useRef } from "react";

export interface IUseChartRendererParams {
    config: Record<string, unknown>;
    scriptSrc: string;
    containerId: string;
    containerClassName?: string;
    widgetClassName?: string;
}

const useWidgetRenderer = ({
    config,
    scriptSrc,
    containerId,
}: IUseChartRendererParams): void => {
    const isRendering = useRef(false);

    const cleanupExistingIframe = useCallback((): void => {
        const existingIframes = document.querySelectorAll(`#${containerId} iframe`);
        existingIframes.forEach((iframe) => {
            iframe.parentNode?.removeChild(iframe);
        });
    }, [containerId]);

    const renderIframe = useCallback(() => {
        if (isRendering.current) return;
        isRendering.current = true;

        const container = document.getElementById(containerId);
        if (!container) {
            setTimeout(() => {
                isRendering.current = false;
                renderIframe();
            }, 100);
            return;
        }


        cleanupExistingIframe();
        const baseUrl = window.location.origin;

        const url = new URL(`${baseUrl}/widget/effectsOnIndexTab`);
        url.searchParams.set("config", encodeURIComponent(JSON.stringify(config)));


        const iframe = document.createElement("iframe");
        iframe.setAttribute("frameborder", "0");
        iframe.setAttribute("allowtransparency", "true");
        iframe.style.width = config.width as string || "100%";
        iframe.style.height = `${config.height || 400}px`;
        if (config.title) iframe.title = config.title as string;
        iframe.src = url.toString();


        container.appendChild(iframe);

        isRendering.current = false;
    }, [config, scriptSrc, containerId, cleanupExistingIframe]);

    useEffect(() => {
        renderIframe();

        return () => {
            cleanupExistingIframe();
        };
    }, [renderIframe, cleanupExistingIframe]);
};

export default useWidgetRenderer;