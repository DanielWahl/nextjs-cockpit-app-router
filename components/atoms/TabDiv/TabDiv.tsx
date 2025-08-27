import React, { ElementType, FC, type JSX, useEffect, useState } from "react";

import * as cssStyles from "./TabDiv.module.scss";

const s = cssStyles as any;

export interface Props {
    children?: JSX.Element[] | JSX.Element;
    className?: string | any;
    id?: string;
    onClick?: (ev?: any) => void;
    style?: any;
    as?: ElementType;
    notClickable?: boolean;
    ariaLabel?: string;
}

type Ref = HTMLDivElement;

export const TabDiv = React.forwardRef<
    Ref,
    Props & Omit<React.HTMLAttributes<HTMLDivElement> & any, keyof Props>
>((props, ref) => {
    const {
        children,
        className,
        id,
        onClick = () => null,
        style,
        as: Component = "div",
        addVariant,
        notClickable,
        focusVisibleStyle = "outline",
        ariaLabel,
        ...restProps
    } = props;

    return (
        <Component
            {...restProps}
            className={
                "tabDiv cursor--pointer" + (className ? " " + className : "")
            }
            id={id ? id : ""}
            aria-label={ariaLabel}
            tabIndex={notClickable || !onClick ? -1 : 0}
            onClick={notClickable || !onClick ? undefined : onClick}
            onKeyDown={(ev: any) => {
                if (notClickable || !onClick) return;
                if (ev.key === "Enter") onClick();
            }}
            style={style}
            ref={ref}
        >
            {children}
        </Component>
    );
});

TabDiv.displayName = "TabDiv";
