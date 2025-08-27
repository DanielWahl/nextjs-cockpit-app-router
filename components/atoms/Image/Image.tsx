import React, { FC, useState, useEffect } from "react";
import s from "./Image.module.sass";
import NextImage, { ImageProps } from "next/image";

export interface Props {
    hasGif?: boolean;
}

export const Image: FC<ImageProps & Props> = (props) => {
    const { hasGif, ...imageProps } = props;

    return <NextImage loading={"eager"} {...imageProps} />;
};
