"use client";
import React, { FC, useEffect, useState } from "react";
import { NormalProps } from "@/types/types";
import { useCookieConsents } from "@/hooks/useCookieConsents";
import Link from "next/link";
import {
    scrollChildVariant,
    scrollParentVariant,
    scrollViewVariant,
} from "@/helpers/scrollLib";
import { motion } from "framer-motion";

interface Props extends NormalProps {
    video: any;
}

const YoutubeVideo: FC<Props> = ({ data }) => {
    const [isInitialised, setIsInitialised] = useState(false);
    const { consents, updateConsent } = useCookieConsents();

    useEffect(() => {
        if (!isInitialised) {
            setIsInitialised(true);
        }
    }, []);

    if (!isInitialised) return null;

    if (!data || !data?.youtubeId) return null;

    if (consents?.["youtube"])
        return (
            <motion.div
                variants={scrollParentVariant}
                initial="offscreen"
                whileInView="onscreen"
                viewport={{ once: true }}
                className="video__wrapper"
            >
                {data?.videoTitle && data?.videoTitle !== "" && (
                    <motion.div variants={scrollChildVariant}>
                        <h3 className="video__title">{data?.videoTitle}</h3>
                    </motion.div>
                )}
                <motion.div className="video" variants={scrollChildVariant}>
                    <iframe
                        width="100%"
                        src={"https://www.youtube.com/embed/" + data?.youtubeId}
                        style={{ border: "none" }}
                        allow="autoplay; encrypted-media"
                        allowFullScreen
                        className={"video__iframe"}
                        title={data?.videoTitle}
                    />
                </motion.div>
            </motion.div>
        );

    return (
        <div className="video__wrapper">
            {data?.videoTitle && data?.videoTitle !== "" && (
                <motion.div
                    variants={scrollViewVariant}
                    initial="offscreen"
                    whileInView="onscreen"
                    viewport={{ once: true }}
                >
                    <h3 className="video__title">{data?.videoTitle}</h3>
                </motion.div>
            )}
            <div className="noCookieConsentBox noCookieConsentBox__video">
                <p className={"paddingBottom"}>
                    This video can&apos;t be shown due to your current cookie
                    consent settings.
                </p>

                <div className="flex flex--gap flex-direction--column--mobile flex-center--vertical">
                    <button
                        className="button primary mobileFullWidth"
                        onClick={() => {
                            updateConsent("youtube", true);
                        }}
                    >
                        Accept and show video
                    </button>
                    <Link
                        target={"_blank"}
                        href={
                            "https://www.youtube.com/watch?v=" + data?.youtubeId
                        }
                        tabIndex={-1}
                    >
                        <button className="button primary mobileFullWidth">
                            Watch on YouTube
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default YoutubeVideo;
