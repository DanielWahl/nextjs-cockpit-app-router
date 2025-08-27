"use client";
import React, { FC, useEffect, useState } from "react";
import { useCookieConsents } from "@/hooks/useCookieConsents";
import Link from "next/link";
import { NormalProps } from "@/types/types";
import { motion } from "framer-motion";
import {
    scrollChildVariant,
    scrollParentVariant,
    scrollViewVariant,
} from "@/helpers/scrollLib";

interface Props extends NormalProps {}

const VimeoVideo: FC<Props> = ({ data }) => {
    const [isInitialised, setIsInitialised] = useState(false);
    const { consents, updateConsent } = useCookieConsents();

    useEffect(() => {
        if (!isInitialised) {
            setIsInitialised(true);
        }
    }, []);

    if (!isInitialised) return null;

    if (!data || !data?.vimeoId) return null;

    if (consents?.["vimeo"])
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
                        src={
                            "https://player.vimeo.com/video/" +
                            data?.vimeoId +
                            "?badge=0&amp;autopause=0&amp;player_id=0&amp;app_id=58479"
                        }
                        frameBorder="0"
                        allow="autoplay; fullscreen; picture-in-picture; clipboard-write"
                        title={data?.videoTitle}
                        className={"video__iframe"}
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
                            updateConsent("vimeo", true);
                        }}
                    >
                        Accept and show video
                    </button>
                    <Link
                        target={"_blank"}
                        href={"https://www.vimeo.com/" + data?.vimeoId}
                        tabIndex={-1}
                    >
                        <button className="button primary mobileFullWidth">
                            Watch on Vimeo
                        </button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default VimeoVideo;
