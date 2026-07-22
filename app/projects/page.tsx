import { Container } from "@/components/Container";
import { workList } from "@/configs/data";
import { WorkData } from "@/configs/typing";
import Link from "next/link";

export default function Projects() {
    return (
        <Container>
            <section className="relative pt-32 md:pt-40 pb-16 md:pb-20 px-6 md:px-10 grid-bg">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-[12vw] md:text-[5.4vw] leading-[0.95] tracking-tight mt-4">
                      Projects
                    </h1>
                    <p className="mt-6 text-lg md:text-xl text-[#6E6E6E] max-w-2xl leading-relaxed">
                        Eleven shipped and in-progress systems spanning national-scale government platforms,
                        university admissions, e-commerce marketplaces, and corporate web presence —
                        built across ReactJS, NextJS, ElectronJS, and Laravel.
                    </p>
                </div>
            </section>
            <section className="px-6 md:px-10 pb-24 md:pb-32 border-t hairline">
                <div className="max-w-6xl mx-auto">
                    <div className="grid md:grid-cols-2 gap-px mt-12">
                        {workList.map((data: WorkData, index: number) => (
                            <div className="bg-white p-8 md:p-10 flex flex-col justify-between min-h-[320px]" key={index}>
                                <div>
                                    <span className="mono text-sm text-[#6E6E6E]">CASE / {index+1}</span>
                                    <h3 className="text-2xl font-medium mt-3 leading-snug">{data.title}</h3>
                                    <p className="text-[#6E6E6E] mt-3 leading-relaxed">{data.desc}</p>
                                </div>
                                <div>
                                    <div className="flex gap-2 flex-wrap mt-6">
                                        {data.tools.map((data: string, index: number) => (
                                            <span className="tag" key={index}>{data}</span>
                                        ))}
                                    </div>
                                    <div className="mono text-sm mt-4 border-t border-black pt-3 flex md:flex-row flex-col justify-between">
                                        <span>ROLE</span><span>{data.role}</span>
                                    </div>
                                    {data.live && (
                                        <div className="mono text-sm pt-3 flex md:flex-row flex-col justify-between">
                                            <span>LIVE</span><span>{data.live}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
            <section className="px-6 md:px-10 py-24 md:py-32 border-t hairline bg-[#F4F4F4]">
                <div className="max-w-6xl mx-auto">
                    <h2 className="text-[10vw] md:text-[4.4vw] leading-[0.95] tracking-tight max-w-3xl">
                        Have a system that needs a builder like this?
                    </h2>
                    <div className="mt-10 flex flex-wrap gap-4">
                        <a href="mailto:fissalmahanifa@gmail.com" className="mono text-xs border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors">EMAIL ME →</a>
                        <Link href="/#contact" className="mono text-xs border border-black px-6 py-3 hover:bg-black hover:text-white transition-colors">BACK TO CONTACT →</Link>
                    </div>
                </div>
            </section>
        </Container>
    );
}
