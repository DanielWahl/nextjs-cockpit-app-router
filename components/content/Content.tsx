import React from "react";
import { randomNumber } from "@/helpers/randomNumber";
import Heading from "../items/Heading";
import Text from "../items/Text";
import Html from "../items/Html";
import Image from "../items/Image";
import Divider from "../items/Divider";
import Grid from "./Grid";
import Button from "../items/Button";
import Section from "./Section";
import { ContentComponentData, IPageData } from "@/types/types";
import ResetCookieButton from "../items/ResetCookieButton";
import FlexBox from "./FlexBox";
import Spacer from "../items/Spacer";
import AnimatedDiv from "./AnimatedDiv";
import YoutubeVideo from "@/components/items/YoutubeVideo";
import VimeoVideo from "@/components/items/VimeoVideo";
import CustomSection from "@/components/content/CustomSection";

interface Props extends IPageData {
    data?: any;
    allPages?: any;
    footerContent?: any;
}

const Content = ({ data, allPages, siteSettings }: Props) => {
    let content = data?.data?.layout;
    // @ts-ignore
    let gridColumns = 0; //grid[content?.length];
    return (
        <div className={`page-content`}>
            {content?.map((component: ContentComponentData, j: any) => {
                const comp_name = component.component;
                const comp_data = {
                    ...component.data,
                    hidden: component.hidden,
                    id: component.id,
                    label: component.label,
                };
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
                        pageData={{
                            allPages,
                            siteSettings,
                        }}
                        key={`component__${j}__${randomNumber}`}
                    />
                );
            })}
        </div>
    );
};

const defaultComponents: any = {
    heading: Heading,
    richtext: Text,
    image: Image,
    divider: Divider,
    grid: Grid,
    button: Button,
    flexbox: FlexBox,
    section: Section,
    customSection: CustomSection,
    spacer: Spacer,
    resetcookiebutton: ResetCookieButton,
    animateddiv: AnimatedDiv,
    youtubeVideo: YoutubeVideo,
    vimeoVideo: VimeoVideo,
};
export default Content;
