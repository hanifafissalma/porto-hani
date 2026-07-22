import Script from "next/script"
import { ReactNode } from "react"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"

interface ContainerProps {
    children: ReactNode
}
export const Container = ({children}: ContainerProps) => {
    return(
        <div>
            <div className="crop crop-tl hidden md:block"></div>
            <div className="crop crop-tr hidden md:block"></div>
            <div className="crop crop-bl hidden md:block"></div>
            <div className="crop crop-br hidden md:block"></div>
            <Navbar/>
            {children}
            <Footer/>
            <Script id="reveal" strategy="afterInteractive">
                {`
                const io = new IntersectionObserver((entries)=>{
                entries.forEach(entry=>{
                    if(entry.isIntersecting){
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                    }
                });
                },{threshold:0.15});

                document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
                `}
            </Script>
        </div>
    )
}