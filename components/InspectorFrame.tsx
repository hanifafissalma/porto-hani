import { ReactNode } from "react"

interface InspectorFrameProps { 
    children: ReactNode
}

export const InspectorFrame = ({children}: InspectorFrameProps) => {
    return(
        <div className="relative border border-black">
            <span className="handle absolute -top-[4px] -left-[4px]" />
            <span className="handle absolute -top-[4px] -right-[4px]" />
            <span className="handle absolute -bottom-[4px] -left-[4px]" />
            <span className="handle absolute -bottom-[4px] -right-[4px]" />

            {children}
        </div>
    )
}