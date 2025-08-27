import React, { FC, ReactNode } from "react";
import Link from "next/link";
import { NormalProps } from "@/types/types";

interface Props extends NormalProps {
    color?: "primary" | "secondary" | "secondaryLight" | "accent";
    style?: "full" | "empty" | "empty-light";
    onClick?: (event?: React.MouseEvent<HTMLButtonElement>) => void;
    href?: string;
    text?: string;
    className?: string;
    data?: any;
    content?: ReactNode;
    disabled?: boolean;
    target?: string;
}

const Button: FC<Props> = ({
    className = "white",
    color = "primary",
    style = "full",
    onClick = () => null,
    href = "",
    text = "",
    data,
    content,
    disabled = false,
    target = "_self",
}) => {
    if ((href && href !== "") || (data?.url && data?.url !== ""))
        return (
            <Link
                href={href !== "" ? href : (data?.url ?? "/")}
                target={data?.target ?? target ?? "_self"}
                tabIndex={-1}
            >
                <button className={`button ${color} ${style} ${className}`}>
                    {text !== "" ? text : (data?.caption ?? data?.text ?? "")}
                    {content && content}
                </button>
            </Link>
        );

    return (
        <button
            className={`button ${color} ${style} ${className}`}
            onClick={onClick}
            disabled={disabled}
            aria-label={text}
        >
            {text !== "" ? text : (data?.caption ?? data?.text ?? "")}
            {content && content}
        </button>
    );
};

export default Button;
