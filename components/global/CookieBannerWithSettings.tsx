"use client";
import React, { useState, useEffect, useMemo, useCallback } from "react";
import useLocalStorage from "@/hooks/useLocalStorage";
import Link from "next/link";
import { useCookieConsents } from "@/hooks/useCookieConsents";
import { underline } from "next/dist/lib/picocolors";

export type ICookieType =
    | "essential"
    | "functional"
    | "tracking"
    | "personalization";

interface LanguageOptions {
    message: string;
    confirmText: string;
    declineText?: string;
    settingsText?: string;
    saveText?: string;
    linkText: string;
    settingsChooseTitle?: string;
    link?: string;
}

export interface CookieOption {
    name: string;
    id: string;
    type: ICookieType;
    desc?: string;
}

interface CookieBannerOptions {
    cookies?: CookieOption[];
    buttonColor?: string;
    buttonBackground?: string;
    buttonHover?: string;
    linkColor?: string;
    type?: number;
    link?: string;
    message?: string;
    linkText?: string;
    confirmText?: string;
    saveText?: string;
    settingsText?: string;
    settingsChooseTitle?: string;
    declineText?: string;
    revokeButtonID?: string;
    position?: number;
    languages?: { [key: string]: LanguageOptions };
    onAccept?: (consents: Record<string, boolean>) => void;
    onDecline?: (consents: Record<string, boolean>) => void;
    onLoad?: (hasConsented: boolean, consents: Record<string, boolean>) => void;
    onRevoke?: () => void;
}

interface CookieBannerComponentProps {
    options: CookieBannerOptions;
    lang?: string;
}

interface CookieBannerComponentType
    extends React.FC<CookieBannerComponentProps> {
    DefaultOptions: CookieBannerOptions;
    Position: { [key: string]: number };
    Type: { [key: string]: number };
}

const CookieBannerComponent: CookieBannerComponentType = ({
    options,
    lang = "fr",
}) => {
    const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
    const [settingsConsents, setSettingsConsents] = useState<
        Record<string, boolean>
    >({});
    const { consents, updateConsent, setConsents } = useCookieConsents();

    const finalOptions = useMemo(() => {
        return {
            ...CookieBannerComponent.DefaultOptions,
            ...options,
            languages: {
                ...CookieBannerComponent.DefaultOptions.languages,
                ...(options.languages || {}),
            },
        };
    }, [options]);

    const currentLang: LanguageOptions =
        finalOptions.languages?.[lang] || finalOptions.languages?.en;

    const onLoad = finalOptions.onLoad;

    // Call onLoad when cookieConsents change
    useEffect(() => {
        const hasConsented = Object.keys(consents).length > 0;
        onLoad?.(hasConsented, consents);
        //console.log("CookieConsent onLoad");
    }, [consents, onLoad]);

    useEffect(() => {
        const handleEscape = (e: KeyboardEvent) => {
            if (e.key === "Escape") {
                setIsSettingsOpen(false);
            }
        };
        window.addEventListener("keydown", handleEscape);
        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    // Determine if banner should be visible
    const isBannerVisible = useMemo(() => {
        return !Object.keys(consents).length;
    }, [consents]);

    // Handler functions
    const handleAccept = useCallback(() => {
        const allAccepted =
            finalOptions.cookies?.reduce(
                (acc, cookie) => {
                    acc[cookie.id] = true;
                    return acc;
                },
                {} as Record<string, boolean>,
            ) || {};
        setConsents(allAccepted);
        finalOptions.onAccept?.(allAccepted);
    }, [finalOptions, updateConsent]);

    const handleDecline = useCallback(() => {
        const allDeclined =
            finalOptions.cookies?.reduce(
                (acc, cookie) => {
                    acc[cookie.id] = false;
                    return acc;
                },
                {} as Record<string, boolean>,
            ) || {};
        setConsents(allDeclined);
        finalOptions.onDecline?.(allDeclined);
    }, [finalOptions, updateConsent]);

    const handleSaveSettings = useCallback(() => {
        setConsents(settingsConsents);
        setIsSettingsOpen(false);
        finalOptions.onAccept?.(settingsConsents);
    }, [settingsConsents, finalOptions, updateConsent]);

    const handleRevoke = useCallback(() => {
        setConsents({});
        finalOptions.onRevoke?.();
        // No need to set isBannerVisible since it depends on cookieConsents
    }, [finalOptions, updateConsent]);

    const openSettings = useCallback(() => {
        setSettingsConsents(
            finalOptions.cookies?.reduce(
                (acc, cookie) => {
                    acc[cookie.id] = consents[cookie.id] ?? true;
                    return acc;
                },
                {} as Record<string, boolean>,
            ) || {},
        );
        setIsSettingsOpen((prev) => !prev);
    }, [finalOptions, consents]);

    if (!isBannerVisible) return null;

    return (
        <>
            <div className={`danielwahl_cookiebanner ${finalOptions.position}`}>
                <p>
                    {currentLang.message}{" "}
                    <Link href={currentLang.link || "/privacypolicy"}>
                        {currentLang.linkText}
                    </Link>
                </p>
                <div className={"flex flex--gap"}>
                    {finalOptions.type ===
                        CookieBannerComponent.Type.DECLINEABLE && (
                        <button onClick={handleDecline}>
                            {currentLang.declineText}
                        </button>
                    )}
                    <button onClick={openSettings}>
                        {currentLang.settingsText}
                    </button>
                    <button onClick={handleAccept}>
                        {currentLang.confirmText}
                    </button>
                </div>
            </div>
            {isSettingsOpen && (
                <div
                    className="danielwahl_cookiebanner__overlay"
                    onClick={(ev) => {
                        if (ev.target === ev.currentTarget) {
                            setIsSettingsOpen(false);
                        }
                    }}
                >
                    <div className="danielwahl_cookiebanner danielwahl_cookiebanner__settings">
                        <div className="danielwahl_cookiebanner__settings__inner">
                            <h3>{currentLang.settingsChooseTitle}</h3>
                            <div>
                                {finalOptions?.cookies?.map((cookie) => (
                                    <div key={cookie.id} className="flex">
                                        <div className="checkbox large">
                                            <input
                                                type="checkbox"
                                                className="checkbox__input"
                                                id={cookie.id}
                                                name={cookie.id}
                                                checked={
                                                    settingsConsents[cookie.id]
                                                }
                                                onChange={(e) => {
                                                    setSettingsConsents({
                                                        ...settingsConsents,
                                                        [cookie.id]:
                                                            e.target.checked,
                                                    });
                                                }}
                                            />
                                            <label
                                                htmlFor={cookie.id}
                                                className="checkbox__label"
                                            >
                                                {cookie.name}
                                            </label>
                                        </div>
                                        <p>{cookie.desc}</p>
                                    </div>
                                ))}
                            </div>
                            <div>
                                <button onClick={handleSaveSettings}>
                                    {currentLang.saveText}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

const Position = {
    TOP: 0,
    RIGHT: 1,
    BOTTOM: 2,
    LEFT: 3,
};

const Type = {
    NOTICE: 0,
    DECLINEABLE: 1,
};
// Define static properties
const DefaultOptions: CookieBannerOptions = {
    type: Type.DECLINEABLE,
    cookies: undefined,
    link: "/privacypolicy",
    revokeButtonID: "revokeConsent",
    position: Position.BOTTOM,
    languages: {
        en: {
            link: "/privacypolicy",
            message:
                "This website contains cookies and tracking technology – you can find further information on this topic in our",
            linkText: "privacy policy",
            confirmText: "Accept cookies",
            declineText: "Decline",
            settingsText: "Settings",
            saveText: "Save settings",
            settingsChooseTitle: "Choose your settings",
        },
        fr: {
            message:
                "Ce site web utilise des cookies et un tracking - pour plus d'informations à ce sujet et sur vos droits en tant qu'utilisateur, consultez notre",
            linkText: "Déclaration de confidentialité",
            confirmText: "Autoriser les cookies",
            settingsText: "Paramètres",
            saveText: "Enregistrer les paramètres",
            settingsChooseTitle: "Choisissez vos paramètres",
            declineText: "Refuser",
            link: "/privacypolicy",
        },
    },
};

// Attach static properties to the component
CookieBannerComponent.DefaultOptions = DefaultOptions;
CookieBannerComponent.Position = Position;
CookieBannerComponent.Type = Type;

export default CookieBannerComponent;
