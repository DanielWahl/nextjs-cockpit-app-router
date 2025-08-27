"use client";
import React, { useCallback, useEffect, useMemo } from "react";
import { IFooterInfo, PageProps } from "@/types/types";
import dynamic from "next/dynamic";
import { CookieOption } from "@/components/global/CookieBannerWithSettings";
const CookieBannerWithSettings = dynamic(
    () => import("@/components/global/CookieBannerWithSettings"),
    { ssr: false },
);
interface Props {
    pageType?: "layouted" | "block" | "threedomaines";
    siteSettings?: IFooterInfo;
}

const Footer = ({ pageType = "block", siteSettings }: Props) => {
    //useMatomoTracking();

    const handleAccept = useCallback((consents: Record<string, boolean>) => {
        if (consents) {
            window._paq = window._paq || [];
            window._paq.push(["setConsentGiven"]);
            window._paq.push(["trackPageView"]);
            window._paq.push(["enableLinkTracking"]);
        }
        // Handle other consents if needed
    }, []);

    const handleDecline = useCallback((consents: Record<string, boolean>) => {
        if (!consents) {
            window._paq = window._paq || [];
            window._paq.push(["forgetConsentGiven"]);
            window._paq.push(["disableCookies"]);
        }
        // Handle other consents if needed
    }, []);

    const handleLoad = useCallback(
        (hasConsented: boolean, consents: Record<string, boolean>) => {
            if (consents) {
                handleAccept(consents);
            } else {
                handleDecline(consents);
            }
        },
        [],
    );

    useEffect(() => {
        console.log(
            "\n*******************************************************\n" +
                "* GM fren, \n" +
                "* it seems that you are looking for something 🧐\n*\n" +
                "* If you found a bug or want to collaborate on a project together,\n" +
                "* drop me a message via: contact@danielwahl.lu\n*\n" +
                "* Design by https://moskito.lu/\n" +
                "* Development by https://danielwahl.lu\n*\n" +
                "* Cheers,\n" +
                "* Daniel\n" +
                "*******************************************************\n\n",
        );
    }, []);

    const options = useMemo(
        () => ({
            onAccept: handleAccept,
            onDecline: handleDecline,
            onLoad: handleLoad,
            cookies: [
                {
                    name: "Vimeo",
                    id: "vimeo",
                    type: "personalization",
                    desc: "Used to embed and personalize video content hosted on Vimeo. May store your preferences, such as language or player settings, and load content from Vimeo servers. This can involve the transfer of data to the United States.",
                },
            ] as CookieOption[],
        }),
        [handleAccept, handleDecline, handleLoad],
    );

    return (
        <footer
            id="footer"
            className={"footer__main footer__type--" + pageType}
        >
            <CookieBannerWithSettings options={options} />
        </footer>
    );
};
export default Footer;
