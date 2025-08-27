import React, { FC, ReactNode } from "react";
import s from "./LogoSmall.module.sass";

export interface Props {
    children?: ReactNode;
}

export const LogoSmall: FC<Props> = ({ children }) => {
    return (
        <div className={s.logo__wrapper}>
            <svg
                width="18.3"
                height="41"
                viewBox="0 0 30 66"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className={s.logo}
            >
                <path
                    d="M12.4307 66H-4.95177e-05L17.2384 34.7563L-4.95177e-05 0H12.4307L30 34.7563L12.4307 66Z"
                    fill="black"
                />
            </svg>
        </div>
    );
};
