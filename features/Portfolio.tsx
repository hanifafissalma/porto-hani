import { workList } from "@/configs/data"
import { WorkData } from "@/configs/typing"
import Link from "next/link"

export const Portfolio = () => {
    return(
        <section id="work" className="px-6 md:px-10 py-24 md:py-32 border-t hairline bg-[#F4F4F4]">
            <div className="max-w-6xl mx-auto">
                <div className="mb-14 reveal">
                    <span className="mono text-2xl tracking-widest text-[#6E6E6E]">PROJECTS</span>
                </div>
                <div className="grid md:grid-cols-3 gap-px bg-black reveal">
                    {workList.slice(0,3).map((data: WorkData, index: number) => (
                        <div className="bg-[#F4F4F4] p-8 flex flex-col justify-between min-h-[280px]" key={index}>
                            <div>
                                <span className="mono text-md text-[#6E6E6E]">CASE / {index+1}</span>
                                <h3 className="text-2xl font-medium mt-3 leading-snug">{data.title}</h3>
                                <p className="text-[#6E6E6E] mt-3 leading-relaxed">{data.desc}</p>
                            </div>
                            <div className="mono text-md mt-6 border-t border-black pt-3 flex md:flex-row flex-col justify-between">
                                <span className="font-bold">Role</span><span>{data.role}</span>
                            </div>
                            <div className="mono text-md pt-2 flex md:flex-row flex-col justify-between">
                                <span className="font-bold">Tools</span><span>{data.tools.join(", ")}</span>
                            </div>
                            {data.live && (
                                <div className="mono text-md pt-2 flex md:flex-row flex-col justify-between">
                                    <span className="font-bold">Live</span><span>{data.live}</span>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                <div className="mt-10 reveal">
                    <Link 
                        href="/projects" 
                        className="mono text-md border border-black px-6 py-3 inline-block hover:bg-black hover:text-white transition-colors"
                    >
                        ALL PROJECTS ({workList.length}) →
                    </Link>
                </div>
            </div>
            </section>
    )
}