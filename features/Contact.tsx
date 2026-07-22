export const Contact = () => {
    return(
        <section id="contact" className="px-6 md:px-10 py-28 md:py-40 border-t hairline">
            <div className="max-w-6xl mx-auto">
                <div className="reveal">
                    <span className="mono text-2xl tracking-widest text-[#6E6E6E]">CONTACT</span>
                    <h2 className="text-[11vw] md:text-[5.2vw] leading-[0.95] tracking-tight mt-6 max-w-4xl">
                        Let&apos;s build something that lots of people use.
                    </h2>
                </div>

                <div className="mt-14 grid md:grid-cols-3 gap-8 reveal">
                <a href="mailto:fissalmahanifa@gmail.com" className="group block border-t hairline pt-4">
                    <div className="mono text-sm text-[#6E6E6E]">EMAIL</div>
                    <p className="text-2xl mt-1 underline-grow inline-block">fissalmahanifa@gmail.com</p>
                </a>
                <div className="border-t hairline pt-4">
                    <span className="mono text-sm text-[#6E6E6E]">OTHERS</span>
                    <div className="flex gap-6 mt-1">
                        <a href="https://linkedin.com/in/hanifa-fissalma-865b3211b" target="_blank" className="text-2xl underline-grow">LinkedIn</a>
                        <a href="https://github.com/hanifafissalma" target="_blank" className="text-2xl underline-grow">GitHub</a>
                    </div>
                </div>
                </div>
            </div>
        </section>
    )
}