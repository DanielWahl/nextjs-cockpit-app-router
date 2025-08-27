import React from "react";
import Heading from "../items/Heading";
import Text from "../items/Text";
import Image from "../items/Image";
import Divider from "../items/Divider";
import Grid from "./Grid";
import Button from "../items/Button";
import FlexBox from "./FlexBox";

import { ContentComponentData, NormalProps } from "@/types/types";
import { randomNumber } from "@/helpers/randomNumber";
import AnimatedDiv from "@/components/content/AnimatedDiv";
import Spacer from "@/components/items/Spacer";
import YoutubeVideo from "@/components/items/YoutubeVideo";
import VimeoVideo from "@/components/items/VimeoVideo";

const CustomSection = (props: NormalProps) => {
    let { childrenData, data, instagramPosts } = props;

    if (data?.hidden) return null;
    return (
        <section
            className={
                `customSection` +
                (data?.className ? " " + data?.className : "") +
                (data?.backgroundColor
                    ? " background-color--" + data?.backgroundColor
                    : "")
            }
            id={data?.sectionId}
        >
            <div className="content">
                {childrenData &&
                    childrenData.map(
                        (component: ContentComponentData, j: number) => {
                            const comp_name = component.component;
                            const comp_settings = component.data;
                            const comp_children = component.children || [];
                            const comp_columns = component.columns || [];

                            if (defaultComponents[comp_name] === undefined) {
                                return null;
                            }

                            const NewComponent = defaultComponents[comp_name];

                            return (
                                <div
                                    className="frame"
                                    key={`component__${j}__${randomNumber}`}
                                >
                                    <NewComponent
                                        {...props}
                                        name={comp_name}
                                        settings={comp_settings}
                                        childrenData={comp_children}
                                        columns={comp_columns}
                                        data={comp_settings}
                                        instagramPosts={instagramPosts}
                                    />
                                </div>
                            );
                        },
                    )}
            </div>
        </section>
    );
};

const defaultComponents: any = {
    heading: Heading,
    richtext: Text,
    image: Image,
    divider: Divider,
    button: Button,
    flexbox: FlexBox,
    grid: Grid,
    animateddiv: AnimatedDiv,
    spacer: Spacer,
    youtubeVideo: YoutubeVideo,
    vimeoVideo: VimeoVideo,
};

export default CustomSection;
