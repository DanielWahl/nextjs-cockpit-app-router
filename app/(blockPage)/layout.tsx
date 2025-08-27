import "@/styles/main.sass";
import Header from "@/components/global/Header";
import Footer from "@/components/global/Footer";
import { ReactNode } from "react";

export default async function RootLayout({
    children,
}: Readonly<{
    children: ReactNode;
}>) {
    return (
        <div className="global global__pageType--block">
            <Header />
            {children}
            <Footer pageType={"block"} />
        </div>
    );
}
