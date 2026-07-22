import { ReactNode } from "react";
import { useReveal } from "@/hooks/useReveal";

interface RevealProps {
    children: ReactNode;
    className?: string;
}

export const Reveal = ({
    children,
    className = "",
}: RevealProps) => {
    const ref = useReveal<HTMLDivElement>();

    return (
        <div
            ref={ref}
            className={`reveal ${className}`}
        >
            {children}
        </div>
    );
};