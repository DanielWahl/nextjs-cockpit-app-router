import React, { FC } from "react";

import Content from "@/components/content/Content";
import { fetchPage } from "@/app/actions";

import type { Metadata, ResolvingMetadata } from "next";

type Props = {
    params: Promise<{ id: string }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(
    { params, searchParams }: Props,
    parent: ResolvingMetadata,
): Promise<Metadata> {
    /*const page = await fetchPage("/home");
    const { seo } = page;
    if (!seo) return {};
    return {
        title: seo?.title ?? "Wagener-Kox",
        description: seo?.description ?? "",
        keywords: seo?.keywords ?? "",
    };*/
    return {};
}

const HomePage: FC<Props> = async ({}) => {
    //const page = await fetchPage("/home");

    return (
        <main id={"mainContent"} tabIndex={-1}>
            {/*<Content data={page} />*/}
        </main>
    );
};

export default HomePage;
