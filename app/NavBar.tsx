'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import React from "react";
import { GiAlienBug } from "react-icons/gi";
import classNames from "classnames";

const NavBar = () => {
    const currentPath = usePathname();

    const links = [
        { label: "Dashboard", href: "/" },
        { label: "Issues", href: "/issues" },
    ];

    return ( 
        <nav className="flex space-x-6 border-b mb-5 px-5 h-14 items-center">
            <Link className="text-2xl font-bold text-orange-500" href="/"><GiAlienBug /></Link>
            <ul className="flex space-x-6">
                {links.map(link =>
                    <Link
                        key={link.href}
                        // className={`${link.href === currentPath ? "text-white" : "text-zinc-500"} hover:text-orange-500 transition-colors`}
                        className={classNames("hover:text-orange-500 transition-colors", {
                            "text-white": link.href === currentPath,
                            "text-zinc-500": link.href !== currentPath,
                        })}
                        href={link.href}>{link.label}
                    </Link>)}
            </ul>
        </nav>
    )
}

export default NavBar;