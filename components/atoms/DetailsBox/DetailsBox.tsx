import React, { FC, useState, useEffect, ReactNode } from "react";
import s from "./DetailsBox.module.sass";

export interface Props {
    children?: ReactNode;
    title: string;
    openText: string;
    closeText: string;
    initialOpenState?: boolean;
}

export const DetailsBox: FC<Props> = ({
    children,
    title,
    openText,
    closeText,
    initialOpenState = false,
}) => {
    const [isOpen, setOpen] = useState(initialOpenState);
    return (
        <details className={s.detailsBox} open={isOpen}>
            <summary
                className={s.detailsBox__summary}
                onClick={(e) => {
                    e.preventDefault();
                    setOpen((prev) => !prev);
                }}
                tabIndex={0}
                onKeyDown={(ev) => {
                    if (ev.key === "Enter") {
                        ev.preventDefault();
                        setOpen((prev) => !prev);
                    }
                }}
            >
                <div className={s.detailsBox__title}>
                    <span>{title}</span>
                </div>
                <div className={s.detailsBox__opener}>
                    <span>{isOpen ? closeText : openText}</span>
                </div>
            </summary>
            <div className={s.detailsBox__content}>{children}</div>
        </details>
    );
};
