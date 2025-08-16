import { useEffect, useState } from "react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => void;
  userChoice: Promise<{ outcome: string; platform: string }>;
}

const getBrowserType = () => {
  const userAgent = navigator.userAgent.toLowerCase();

  if (userAgent.includes("chrome") && !userAgent.includes("edg") && !userAgent.includes("opr")) {
    return "Chrome";
  }
  if (userAgent.includes("safari") && !userAgent.includes("chrome")) {
    return "Safari";
  }
  return "Others";
};

const UsePWAInstall = () => {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [canInstall, setCanInstall] = useState<boolean>(false);
  const [browser, setBrowser] = useState<"Chrome" | "Safari" | "Others">("Others");

  useEffect(() => {
    // Check session storage to see if user dismissed the install prompt
    if (sessionStorage.getItem("pwa-install-dismissed") === "true") {
      return;
    }

    const handleBeforeInstallPrompt = (event: Event) => {
      const installEvent = event as BeforeInstallPromptEvent;
      installEvent.preventDefault();
      setDeferredPrompt(installEvent);
      setCanInstall(true);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("beforeinstallprompt", handleBeforeInstallPrompt);
    };
  }, []);

  useEffect(() => {
    setBrowser(getBrowserType());
  }, []);

  const promptInstall = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult) => {
        if (choiceResult.outcome === "accepted") {
        } else {
          sessionStorage.setItem("pwa-install-dismissed", "true"); // Set flag so it doesn't show again in the same session
        }
        setDeferredPrompt(null);
        setCanInstall(false);
      });
    }
  };

  return { canInstall, promptInstall, browser };
};

export default UsePWAInstall;
