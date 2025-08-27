"use client";
import React, { FC, ChangeEvent, KeyboardEvent } from "react";
import s from "./TextField.module.sass";
import { TabDiv } from "@/components/atoms/TabDiv/TabDiv";

export interface Props {
    label: string;
    name: string;
    value?: any;
    onChange?: (ev: ChangeEvent<HTMLInputElement>) => void;
    required?: boolean;
    showRequiredStar?: boolean;
    useRef?: any;
    className?: string;
    onClick?: any;
    placeholder?: string;
    withState?: boolean;
    defaultValue?: string | number;
    tooltip?: React.ReactNode;
}

export const TextField: FC<Props> = ({
    value,
    label,
    name,
    required = false,
    showRequiredStar = true,
    useRef,
    className = "",
    onClick,
    placeholder = "Gib deine Antwort ein",
    withState,
    defaultValue,
    tooltip,
}) => {
    const [inputValue, setInputValue] = React.useState(defaultValue ?? "");
    const [showTooltip, setShowTooltip] = React.useState(false);

    const inputOnChange = (ev: any) => {
        if (withState) setInputValue(ev.target.value);
        else return;
    };

    return (
        <label
            className={s.inputGroup + " " + className}
            onClick={onClick ?? null}
        >
            <span>{label} </span>
            <textarea
                className="input--empty"
                name={name}
                required={required}
                onChange={inputOnChange}
                ref={useRef && useRef}
                placeholder={placeholder}
                rows={4}
                defaultValue={
                    withState
                        ? inputValue
                        : value
                          ? value
                          : defaultValue
                            ? defaultValue
                            : ""
                }
            />
        </label>
    );
};
