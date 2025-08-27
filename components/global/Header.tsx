"use client";
import React from "react";

import { LogoLarge } from "@/components/atoms/Logo/LogoLarge/LogoLarge";
import Link from "next/link";
import { IFooterInfo } from "@/types/types";

interface Props {
    data?: any;
    allPages?: any;
    siteSettings?: IFooterInfo;
    slides?: any;
}

const Header = (props: Props) => {
    return (
        <header id="top" className={"topHeader"}>
            <a
                className={"skipToContent"}
                href={"#mainContent"}
                aria-label={"Skip to main content"}
            >
                Skip to content
            </a>
            <div className="topHeader__content">
                <div className="topHeader__inner">
                    <Link
                        href={"/"}
                        aria-label={
                            "Click on Logo -> Go to homepage / landing page"
                        }
                    >
                        <LogoLarge />
                    </Link>
                    <nav id={"mainNav"}>
                        <div className="nav__wrapper">
                            <input
                                type="checkbox"
                                className="mobileCheckbox"
                                aria-label={"Open / Close the navigation menu"}
                            />
                            <div className="mobileToggle__wrapper">
                                <span className="mobileToggle" />
                                <span className="mobileToggle" />
                                <span className="mobileToggle" />
                            </div>
                            <div className="nav__inner">
                                <ul className="mainNav__list">
                                    <li>
                                        <Link
                                            href={"/about"}
                                            className={"navLink"}
                                        >
                                            About
                                        </Link>
                                    </li>

                                    <li>
                                        <Link
                                            href={"/contact"}
                                            className={"navLink"}
                                        >
                                            Contact
                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </nav>
                </div>
            </div>
        </header>
    );
};
export default Header;
