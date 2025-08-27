import React, { FC, useState, useEffect } from "react";
import s from "./LoadingSpinner.module.sass";
interface Props {}

const LoadingSpinner: FC<Props> = ({}) => {
    return (
        <svg
            version="1.1"
            id="Layer_1"
            xmlns="http://www.w3.org/2000/svg"
            x="0px"
            y="0px"
            viewBox="0 0 686.6 686.6"
            className={s.loadingSpinner}
            //style={{ "enable-background": "new 0 0 686.6 686.6" }}
        >
            <circle
                cx="343.3"
                cy="343.3"
                r="288.3"
                fill="none"
                stroke="#000000"
                strokeWidth="110"
                strokeLinecap="round"
                strokeMiterlimit="10"
            />
            <path
                fill="none"
                stroke="#fff"
                strokeWidth="110"
                strokeLinecap="round"
                strokeMiterlimit="10"
                d="M225.1,80.2C261.2,64,301.2,55,343.3,55s82.1,9,118.2,25.2"
            />
        </svg>
    );
};

export default LoadingSpinner;
