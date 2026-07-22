export const Skills = () => {
    return(
        <section id="skills" className="px-6 md:px-10 py-24 md:py-32 border-t hairline">
            <div className="max-w-6xl mx-auto">
                <div className="mb-14 reveal">
                    <span className="mono text-2xl tracking-widest text-[#6E6E6E]">SKILLS</span>
                </div>

                <div className="reveal border border-black">
                    <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x hairline">
                        <div className="p-6 md:p-8 space-y-6">
                            <div>
                                <p className="mono text-md text-[#6E6E6E] mb-3">&quot;frontend&quot;: {"{"}</p>
                                <div className="flex gap-2 flex-wrap pl-4">
                                    <span className="tag">REACTJS</span>
                                    <span className="tag">NEXTJS</span>
                                    <span className="tag">TYPESCRIPT</span>
                                    <span className="tag">JAVASCRIPT</span>
                                    <span className="tag">VUEJS</span>
                                    <span className="tag">ELECTRONJS</span>
                                    <span className="tag">HTML5</span>
                                    <span className="tag">CSS3</span>
                                    <span className="tag">TAILWINDCSS</span>
                                    <span className="tag">ANT DESIGN</span>
                                </div>
                                <p className="mono text-md text-[#6E6E6E] mt-3">{"}"}</p>
                            </div>
                            <div>
                                <p className="mono text-md text-[#6E6E6E] mb-3">&quot;stateManagement&quot;: {"{"}</p>
                                <div className="flex gap-2 flex-wrap pl-4">
                                    <span className="tag">REDUX TOOLKIT</span>
                                    <span className="tag">ZUSTAND</span>
                                    <span className="tag">REACT QUERY</span>
                                </div>
                                <p className="mono text-md text-[#6E6E6E] mt-3">{"}"}</p>
                            </div>
                            <div>
                                <p className="mono text-md text-[#6E6E6E] mb-3">&quot;testing&quot;: {"{"}</p>
                                <div className="flex gap-2 flex-wrap pl-4">
                                    <span className="tag">JEST</span>
                                    <span className="tag">PLAYWRIGHT</span>
                                </div>
                                <p className="mono text-md text-[#6E6E6E] mt-3">{"}"}</p>
                            </div>
                        </div>
                        <div className="p-6 md:p-8 space-y-6">
                            <div>
                                <p className="mono text-md text-[#6E6E6E] mb-3">&quot;backend&quot;: {"{"}</p>
                                <div className="flex gap-2 flex-wrap pl-4">
                                    <span className="tag">LARAVEL</span>
                                    <span className="tag">Drizzle ORM</span>
                                    <span className="tag">POSTGRESQL</span>
                                    <span className="tag">REST API</span>
                                    <span className="tag">NEXTJS ROUTE HANDLERS</span>
                                </div>
                                <p className="mono text-md text-[#6E6E6E] mt-3">{"}"}</p>
                            </div>
                            <div>
                                <p className="mono text-md text-[#6E6E6E] mb-3">&quot;devops&quot;: {"{"}</p>
                                <div className="flex gap-2 flex-wrap pl-4">
                                    <span className="tag">GIT</span>
                                    <span className="tag">GITLAB CI/CD</span>
                                    <span className="tag">DOCKER</span>
                                </div>
                                <p className="mono text-md text-[#6E6E6E] mt-3">{"}"}</p>
                            </div>
                            <div>
                                <p className="mono text-md text-[#6E6E6E] mb-3">&quot;design&quot;: {"{"}</p>
                                <div className="flex gap-2 flex-wrap pl-4">
                                    <span className="tag">FIGMA</span>
                                    <span className="tag">PHOTOSHOP</span>
                                    <span className="tag">CANVA</span>
                                </div>
                                <p className="mono text-md text-[#6E6E6E] mt-3">{"}"}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}