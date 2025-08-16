import config from "config";

const detectingIsMobile = () => {
    if (typeof window === "undefined") return false;
    return window.innerWidth < config.breakpoints.xl
}

export default detectingIsMobile 
