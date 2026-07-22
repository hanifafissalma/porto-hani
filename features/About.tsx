export const About = () => {
    return(
        <section id="about" className="px-6 md:px-10 py-24 md:py-32 border-t hairline">
            <div className="max-w-6xl mx-auto grid md:grid-cols-12 gap-10">
                <div className="md:col-span-3 reveal">
                    <span className="mono text-2xl tracking-widest text-[#6E6E6E]">ABOUT</span>
                </div>
                <div className="md:col-span-9 reveal">
                    <p className="text-2xl md:text-4xl leading-snug tracking-tight max-w-3xl">
                        8+ years building web applications for public services, logistics, 
                        and higher education, from designing components to ensuring different systems 
                        can communicate with each other.
                    </p>
                    <div className="mt-12 grid sm:grid-cols-2 gap-8 max-w-2xl mono text-sm text-[#6E6E6E] leading-relaxed">
                        <div className="border-l hairline pl-5">
                            <span className="text-black block mb-1 font-bold">EDUCATION</span>
                            <div className="mb-3">Master of Information Technology, Universitas Indonesia (2022–2024).</div>
                            <div className="mb-3">Bachelor of Information Technology and Computer Education, Universitas Negeri Jakarta (2012–2016).</div>
                        </div>
                        <div className="border-l hairline pl-5">
                        <span className="text-black block mb-1 font-bold">LANGUAGE</span>
                            Indonesia — mother tongue.<br/>
                            Inggris — Intermediate (B1), continue to be upgraded to B2.
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}