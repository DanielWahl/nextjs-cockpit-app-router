"use client";
import React, { FC, ChangeEvent, KeyboardEvent, useEffect } from "react";
import s from "./Input.module.sass";
import { TabDiv } from "@/components/atoms/TabDiv/TabDiv";

export interface Props {
    label: string;
    name: string;
    value?: any;
    onChange?: (ev: ChangeEvent<HTMLInputElement>) => void;
    type?: string;
    required?: boolean;
    onKeyPress?: (ev: KeyboardEvent<HTMLInputElement>) => void;
    showRequiredStar?: boolean;
    accept?: string;
    useRef?: any;
    className?: string;
    onClick?: any;
    placeholder?: string;
    withState?: boolean;
    defaultValue?: string | number | boolean;
    minNumber?: number;
    maxNumber?: number;
    numberStep?: string;
    tooltip?: React.ReactNode;
    noMargin?: boolean;
    displayBlock?: boolean;
    shouldClear?: boolean;
}

export const Input: FC<Props> = ({
    value,
    label,
    name,
    type = "text",
    required = false,
    showRequiredStar = true,
    accept,
    onChange = null,
    useRef,
    className = "",
    onClick,
    placeholder = "Gib deine Antwort ein",
    withState = true,
    defaultValue,
    minNumber = 0,
    maxNumber = undefined,
    numberStep = "0.01",
    tooltip = null,
    noMargin = false,
    displayBlock = false,
    shouldClear = false,
}) => {
    const [inputValue, setInputValue] = React.useState(defaultValue ?? "");
    const [showTooltip, setShowTooltip] = React.useState(false);
    const inputOnChange = (ev: any) => {
        if (withState) {
            setInputValue(
                type === "checkbox" || type === "radio"
                    ? Boolean(ev.target.value)
                    : ev.target.value,
            );
            if (onChange) onChange(ev);
        } else return;
    };

    useEffect(() => {
        if (shouldClear) {
            setInputValue(defaultValue ?? "");
        }
    }, [shouldClear]);

    return (
        <label
            className={
                s.inputGroup +
                " " +
                className +
                (noMargin ? " " + s.noMargin : "") +
                (displayBlock ? " " + s.displayBlock : "")
            }
            onClick={onClick ?? null}
        >
            <span>
                {label} {required ? "* " : ""}
            </span>
            <div
                className={
                    s.inputWrapper +
                    (type === "zipCode" ? " " + s.inputWrapperZipCode : "")
                }
            >
                <input
                    className={
                        "input--empty" +
                        (type === "zipCode" ? " " + s.inputZipCode : "")
                    }
                    type={type === "zipCode" ? "number" : type}
                    name={name}
                    required={required}
                    value={
                        type === "file" ? "" : withState ? inputValue : value
                    }
                    onChange={inputOnChange}
                    accept={type === "file" && accept ? accept : undefined}
                    ref={useRef && useRef}
                    placeholder={placeholder}
                    min={type === "number" ? minNumber : undefined}
                    max={type === "number" ? maxNumber : undefined}
                    checked={
                        type === "checkbox" || type === "radio"
                            ? (inputValue as boolean)
                            : undefined
                    }
                    lang={"de-DE"}
                    step={numberStep}
                />
            </div>

            {tooltip && showTooltip && (
                <div className={s.tooltip}>{tooltip}</div>
            )}
        </label>
    );
};
