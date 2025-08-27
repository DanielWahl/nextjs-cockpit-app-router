"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

interface CookieConsentContextType {
    consents: Record<string, boolean>;
    updateConsent: (id: string, value: boolean) => void;
    setConsents: React.Dispatch<React.SetStateAction<Record<string, boolean>>>;
}

const CookieConsentContext = createContext<
    CookieConsentContextType | undefined
>(undefined);

export const CookieConsentProvider: React.FC<{ children: React.ReactNode }> = ({
    children,
}) => {
    const [consents, setConsents] = useState<Record<string, boolean>>(() => {
        if (typeof window !== "undefined") {
            const storedConsents = localStorage.getItem("CookieConsents");
            if (storedConsents) {
                try {
                    return JSON.parse(storedConsents);
                } catch (error) {
                    console.error("Error parsing stored consents", error);
                }
            }
        }
        return {};
    });

    const updateConsent = (id: string, value: boolean) => {
        const newConsents = { ...consents, [id]: value };
        setConsents(newConsents);
    };

    useEffect(() => {
        localStorage.setItem("CookieConsents", JSON.stringify(consents));
    }, [consents]);

    return (
        <CookieConsentContext.Provider
            value={{ consents, updateConsent, setConsents }}
        >
            {children}
        </CookieConsentContext.Provider>
    );
};

// Hook to use the CookieConsent context
export const useCookieConsents = () => {
    const context = useContext(CookieConsentContext);
    if (!context) {
        throw new Error(
            "useCookieConsents must be used within a CookieConsentProvider",
        );
    }
    return context;
};
