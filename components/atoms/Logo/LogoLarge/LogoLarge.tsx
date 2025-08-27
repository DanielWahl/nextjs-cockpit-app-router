import React, { FC, JSX, ReactNode } from "react";
import s from "./LogoLarge.module.sass";
import Image from "next/image";

export interface Props {
    children?: ReactNode;
    width?: number;
    height?: number;
}

export const LogoLarge: FC<Props> = ({
    children,
    width = 268,
    height = 67,
}) => {
    return (
        <div className={s.logo__wrapper}>
            <Image
                src={"/images/logo_small.png"}
                alt={"Logo"}
                width={500}
                height={106}
                className={s.logo__image}
            />
        </div>
    );
};
