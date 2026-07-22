import { ReactNode } from "react"

export interface ExperienceData {
    year: string
    title: string
    place: string
    desc: string
    skillset: string[]
}

export interface WorkData {
    title: string
    desc: string
    role: string
    tools: string[]
    live?: ReactNode
}