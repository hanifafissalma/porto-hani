"use client"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
export const Navbar = () => {
    const pathname = usePathname()
    const isHome = pathname === "/"

    return(
        <header className="fixed top-0 left-0 right-0 z-30 bg-white/90 backdrop-blur border-b hairline">
            <div className="max-w-6xl mx-auto px-6 md:px-10 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 group">
                    <span className="w-2 h-2 border border-black inline-block group-hover:bg-black transition-colors"></span>
                    <span className="text-md font-bold tracking-widest flex gap-1 items-center">
                        <Image
                            src="/logo.png"
                            alt="logo"
                            width={30}
                            height={30}
                        />  HanifaFissalma
                    </span>
                </Link>

                {isHome && (
                    <nav className="hidden md:flex items-center gap-8 mono text-md tracking-widest">
                        <a href="#about" className="underline-grow">ABOUT</a>
                        <a href="#experience" className="underline-grow">EXPERIENCE</a>
                        <a href="#skills" className="underline-grow">SKILLS</a>
                        <a href="#work" className="underline-grow">PROJECTS</a>
                    </nav>
                )}

                <Link
                    href={isHome ? "#contact" : "/"}
                    className="mono text-md border border-black px-4 py-2 hover:bg-black hover:text-white transition-colors"
                >
                    {isHome ? "CONTACT →" : "BACK TO PROFILE →"}
                </Link>
            </div>
        </header>
    )
}