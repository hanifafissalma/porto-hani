import { experienceList } from "@/configs/data"
import { ExperienceData } from "@/configs/typing"

export const Experience = () => {
    return(
        <section id="experience" className="px-6 md:px-10 py-24 md:py-32 border-t hairline bg-[#F4F4F4]">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-baseline justify-between mb-14 reveal">
                    <span className="mono text-2xl tracking-widest text-[#6E6E6E]">EXPERIENCE</span>
                </div>
                <div className="space-y-0">
                    {experienceList.map((data: ExperienceData, index: number) => (
                        <div className="reveal row-hover border-t hairline py-8 grid md:grid-cols-12 gap-4 md:gap-8 px-2 -mx-2" key={index}>
                            <div className="md:col-span-2 mono text-md text-[#6E6E6E]">{data.year}</div>
                            <div className="md:col-span-4">
                                <h3 className="text-xl font-medium">{data.title}</h3>
                                <p className="mono text-sm text-[#6E6E6E] mt-1">{data.place}</p>
                            </div>
                            <div className="md:col-span-6">
                                <p className="text-[#6E6E6E] leading-relaxed">
                                    {data.desc}
                                </p>
                                <div className="flex gap-2 flex-wrap mt-4">
                                    {data.skillset.map((data: string, index: number) => (
                                        <span className="tag" key={index}>{data}</span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}