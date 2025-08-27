"use client";
import React, { FC, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import useLocalStorage from "@/hooks/useLocalStorage";

interface Props {}

const ResetCookieButton: FC<Props> = ({}) => {
    const router = useRouter();
    const [cookieConsents, setCookieConsents] = useLocalStorage<
        Record<string, boolean>
    >("CookieConsents", {});
    const resetCookies = () => {
        setCookieConsents({});
        window.location.reload();
    };

    return (
        <div className="component-button paddingTop--l">
            <button className="button primary" onClick={resetCookies}>
                Change cookie consent
            </button>
        </div>
    );
};

export default ResetCookieButton;
