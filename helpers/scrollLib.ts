import { Variants } from "framer-motion";

export const scrollToTop = () => {
    const c = document.documentElement.scrollTop || document.body.scrollTop;
    if (c > 0) {
        window.requestAnimationFrame(scrollToTop);
        window.scrollTo(0, c - c / 8);
    }
};

export const scrollViewVariant: Variants = {
    offscreen: {
        opacity: 0,
        y: 20,
    },
    onscreen: {
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.3,
        },
    },
};

export const scrollViewVariantHeaderIntroImage: Variants = {
    offscreen: {
        opacity: 1,
        x: 60,
    },
    onscreen: {
        opacity: 1,
        x: 0,
        transition: {
            delay: 0,
        },
    },
};

export const scrollViewVariantIllustrations: Variants = {
    offscreen: {
        opacity: 0,
        y: 20,
    },
    onscreen: {
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.6,
        },
    },
};
export const scrollViewVariantLongerDelay: Variants = {
    offscreen: {
        opacity: 0,
        y: 20,
    },
    onscreen: {
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.5,
        },
    },
};

export const scrollParentVariant: Variants = {
    offscreen: { opacity: 0 },
    onscreen: {
        opacity: 1,
        transition: {
            delay: 0.3,
            staggerChildren: 0.1,
            delayChildren: 0.3,
        },
    },
};

export const scrollChildVariant: Variants = {
    offscreen: { opacity: 0, y: 20 },
    onscreen: {
        opacity: 1,
        y: 0,
    },
};
