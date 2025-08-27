import React, { useState, useEffect } from "react";
import Link from "next/link";
import { PageProps } from "@/types/types";
import { usePathname } from "next/navigation";

const Navigation = (props: PageProps) => {
    const [lastScrollTop, setLastScrollTop] = useState<number>(0);
    const slug = usePathname();

    return <nav id="mainNav"></nav>;
};
export default Navigation;
