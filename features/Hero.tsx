export const Hero = () => {
    return(
        <section id="top" className="relative pt-32 md:pt-40 pb-24 px-6 md:px-10 grid-bg">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center gap-3 mono text-md tracking-widest text-[#6E6E6E] mb-8">
                    <span>JAKARTA, ID</span>
                    <span>—</span>
                    <span>8+ YEARS OF EXPERIENCE</span>
                </div>
                <h1 className="text-[13vw] md:text-[6.2vw] leading-[0.92] font-bold tracking-tight">
                    Hanifa<br/>Fissalma
                </h1>
                <div className="mt-8 md:mt-10 grid md:grid-cols-12 gap-6 md:gap-10 items-end">
                    <p className="md:col-span-7 text-2xl md:text-2xl leading-snug text-[#6E6E6E]">
                        Frontend engineer specializing in national-scale web applications — building education finance platforms 
                        serving over <span className="text-black font-bold">1 million++ users</span>, as well as integrating government services and logistics systems.
                    </p>
                    <div className="md:col-span-5 flex md:justify-end gap-2 flex-wrap">
                        <span className="tag">REACTJS</span>
                        <span className="tag">VUEJS</span>
                        <span className="tag">NEXTJS</span>
                        <span className="tag">TYPESCRIPT</span>
                        <span className="tag">ELECTRONJS</span>
                    </div>
                </div>
            </div>
        </section>
    )
}