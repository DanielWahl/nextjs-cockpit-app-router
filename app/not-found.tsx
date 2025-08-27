import React, { FC } from "react";
import Header from "@/components/global/Header";
import Link from "next/link";

interface Props {
    children?: React.ReactNode;
}

const NotFoundPage: FC<Props> = async ({}) => {
    return (
        <div className="global global__pageType--block">
            <Header />
            <main id={"mainContent"} tabIndex={-1}>
                <div className="content">
                    <div className="flex flex-column-center paddingTop--xxl marginTop--xl">
                        <h1>404</h1>
                        <h2>Page not found</h2>
                        <Link href={"/"}>
                            <button className="button secondary">
                                Back to home
                            </button>
                        </Link>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default NotFoundPage;
