import React from "react";
import Text from "../items/Text";
import Image from "../items/Image";
import Divider from "../items/Divider";
import Heading from "../items/Heading";
import Button from "../items/Button";
import Section from "./Section";
import { randomNumber } from "@/helpers/randomNumber";
import { ContentComponentData, ContentData } from "@/types/types";
import ResetCookieButton from "../items/ResetCookieButton";
import Grid from "./Grid";
import FlexBox from "./FlexBox";
import Spacer from "../items/Spacer";
import AnimatedDiv from "./AnimatedDiv";
import YoutubeVideo from "@/components/items/YoutubeVideo";

import VimeoVideo from "@/components/items/VimeoVideo";

const defaultComponents: any = {
    heading: Heading,
    richtext: Text,
    image: Image,
    divider: Divider,
    button: Button,
    flexbox: FlexBox,
    spacer: Spacer,
    resetcookiebutton: ResetCookieButton,
    animateddiv: AnimatedDiv,
    youtubeVideo: YoutubeVideo,
    vimeoVideo: VimeoVideo,
};

const GridColumn = ({ childrenData }: ContentData) => {
    return (
        <div className="frame">
            {childrenData &&
                childrenData.map((component: ContentComponentData, j: any) => {
                    const comp_name = component.component;
                    const comp_data = component.data;
                    const comp_children = component.children || [];
                    const comp_columns = component.columns || [];

                    if (defaultComponents[comp_name] === undefined) {
                        return null;
                    }

                    const NewComponent = defaultComponents[comp_name];

                    return (
                        <NewComponent
                            name={comp_name}
                            data={comp_data}
                            childrenData={comp_children}
                            columns={comp_columns}
                            key={`component__${j}__${randomNumber}`}
                        />
                    );
                })}
        </div>
    );
};
export default GridColumn;
