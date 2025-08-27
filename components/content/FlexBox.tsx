"use client";
import React, { FC } from "react";
import Text from "../items/Text";
import Image from "../items/Image";
import Divider from "../items/Divider";
import Heading from "../items/Heading";
import Button from "../items/Button";
import { randomNumber } from "@/helpers/randomNumber";
import Spacer from "../items/Spacer";
import { NormalProps } from "@/types/types";
import { motion } from "framer-motion";
import { scrollChildVariant, scrollParentVariant } from "@/helpers/scrollLib";

const defaultComponents: any = {
    heading: Heading,
    richtext: Text,
    image: Image,
    divider: Divider,
    button: Button,
    //animateddiv: AnimatedDiv,
    spacer: Spacer,
};

interface Props extends NormalProps {}

const FlexBox: FC<Props> = ({ childrenData, data, instagramPosts }) => {
    return (
        <motion.div
            variants={scrollParentVariant}
            initial="offscreen"
            whileInView="onscreen"
            viewport={{ once: true }}
            className={`flex flex--gap paddingTop ${
                data?.addClass && data?.addClass !== "" ? data?.addClass : ""
            }`}
        >
            {childrenData &&
                childrenData.map((component: any, j: number) => {
                    const comp_name = component.component;
                    const comp_settings = component.data;
                    const comp_children = component.children || [];

                    if (defaultComponents[comp_name] === undefined) {
                        return null;
                    }

                    const NewComponent = defaultComponents[comp_name];

                    return (
                        <motion.div
                            variants={scrollChildVariant}
                            key={`component__${j}__${randomNumber}`}
                        >
                            <NewComponent
                                name={comp_name}
                                data={comp_settings}
                                childrenData={comp_children}
                                instagramPosts={instagramPosts}
                            />
                        </motion.div>
                    );
                })}
        </motion.div>
    );
};
export default FlexBox;
