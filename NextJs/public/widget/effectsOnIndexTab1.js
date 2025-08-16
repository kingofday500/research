(() => {
  const script = document.currentScript;
  const configText = script.dataset.config?.trim(); // Read from data-config attribute
  let config;
  if (!configText) {
    console.error("No configuration found in data-config attribute");
    return;
  }
  try {
    config = JSON.parse(configText);
  } catch (e) {
    console.error("Error parsing effects config:", e);
    return;
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initEffects);
  } else {
    initEffects();
  }

  function initEffects() {
    const containerClass = config.containerClass || "my-widget-container__widget";
    const container = script.parentElement.querySelector(`.${containerClass}`);
    if (!container) {
      console.error(`Effects container with class "${containerClass}" not found`);
      return;
    }

    const scriptUrl = new URL(script.src);
    const baseUrl = scriptUrl.origin;
    const url = new URL(`${baseUrl}/widget/effectsOnIndexTab`);
    url.searchParams.set("config", encodeURIComponent(JSON.stringify(config)));

    const iframe = document.createElement("iframe");
    iframe.setAttribute("frameborder", "0");
    iframe.setAttribute("allowtransparency", "true");
    iframe.style.width = config.width || "100%"; // Use config width or fallback
    iframe.style.height = config.height +"px" || "500px"; // Use config height or fallback
    if (config.title) iframe.title = config.title;
    iframe.src = url.toString();

    container.appendChild(iframe);
  }
})();