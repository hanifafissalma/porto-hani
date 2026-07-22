import { ExperienceData, WorkData } from "./typing";

export const experienceList: ExperienceData[] = [
    {
        year: "2022 — now",
        title: "Software Development Engineer II, Frontend",
        place: "INA Digital Edu, Peruri — Jakarta",
        desc: "Building Indonesia&apos;s national digital education ecosystem. Becoming the Frontend for the integration of the aid budgeting system professionally, transparently, and in accordance with government regulations with the online platform for procurement of goods and services in Indonesian schools, as well as a system for monitoring and reporting incidents in schools such as bullying, brawls, etc., designing a cross-application component library, and leading the frontend architecture used by more than 1 million users throughout Indonesia.",
        skillset: ["REACTJS", "NEXTJS", "ELECTRONJS", "REDUX TOOLKIT", "REACT QUERY"]
    }, {
        year: "2019 — 2022",
        title: "Frontend Engineer",
        place: "Logisly (PT. Logistik Pintar Indonesia) — Jakarta",
        desc: "Developed a logistics management platform feature that connects businesses with trusted trucking partners. Designed a component library documented in Storybook, integrated backend APIs, and drove performance optimization and SEO initiatives.",
        skillset: ["REACTJS", "NEXTJS", "STORYBOOK", "SCSS"]
    }, {
        year: "2016 - 2019",
        title: "System Analyst, UI/UX Designer, Frontend Engineer",
        place: "Universitas Negeri Jakarta — Jakarta",
        desc: "Analyze the needs of university stakeholders, design accessible flows and interfaces for students, lecturers, and administrative staff, then build frontend components and integrations with APIs.",
        skillset: ["REACTJS", "FIGMA", "MIRO"]
    }   
]

export const workList: WorkData[] = [
    {
        title: "School Grant Budgeting System",
        desc: "Served as Frontend Engineer bridging real-world spending with approved school budgets. Built with Electron.js to run fully offline — essential for schools in Indonesia's most remote and underserved regions (3T areas). Owned end-to-end testing with Playwright to keep the platform reliable at national scale.",
        role: "Frontend Engineer",
        tools: ["ElectronJS", "Playwright"]
    }, {
        title: "School Spending Mapping System",
        desc: "Led frontend development from zero — from selecting the technology stack to writing unit tests. The platform reconciles items purchased on designated marketplaces against each school's approved budget, closing the loop between planning and actual spend.",
        role: "Frontend Engineer in Charge",
        tools: ["NextJS"]
    }, {
        title: "Procurement Search Platform & Landing Page",
        desc: "Rebuilt the landing page from the ground up for full responsiveness across devices while elevating the brand's visual identity. Implemented Elastics earch to power fast, reliable search across multiple government-appointed marketplaces.",
        role: "Frontend Engineer",
        tools:["ReactJS", "Elastic search"]
    }, {
        title: "Spending Monitoring App for Government School Grants",
        desc: "Shipped a steady stream of features tailored to the needs of government supervisors overseeing school spending. Led the team through a full migration from legacy React to React + Vite, introducing unit testing to modernize the codebase.",
        role: "Frontend Engineer, Migration Lead",
        tools: ["ReactJS", "Vite"]
    }, {
        title: "Incident Monitoring App for Schools",
        desc: "Building a reporting and monitoring platform for serious incidents in schools — including harassment, bullying, and physical altercations — giving authorities visibility to respond faster and safeguard students.",
        role: "Frontend Engineer",
        tools: ["ReactJS"]
    }, {
        title: "Corporate Website — Construction & Architecture Firm",
        desc: "Built with Next.js with SEO as the top priority, helping the company rank at the top of search results. Owned the deployment pipeline end-to-end, taking the site from local build to a fully public, production-ready website.",
        role: "UI/UX Designer, Frontend Engineer, Deployer",
        tools: ["NextJS"],
        live: (
            <a
                href="https://www.ciptaindahcitra.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="underline-grow"
            >
                ciptaindahcitra.com
            </a>
        ),
    }, {
        title: "Independent Admission Portal, Public University in Jakarta",
        desc: "Worked solo across the full stack — frontend and backend — to build the admission and re-registration system for prospective students applying through the university's independent entry pathway. Designed the entire UI in Figma before writing a line of code.",
        role: "Solo Full-Stack Engineer",
        tools: ["Figma", "NextJS", "DrizzleORM"]
    }, {
        title: "Training Marketplace, University-Owned Enterprise (Bogor)",
        desc: "Rebuilt the platform with Next.js and Drizzle ORM, covering the full user journey — from browsing training programs to registration to automated certificate generation upon completion.",
        role: "Fullstack Engineer",
        tools: ["NextJS", "DrizzleORM"],
    }, {
        title: "Admin Dashboard for Training Marketplace (Bogor)",
        desc: "Built the internal admin system for managing transactions, financial reporting, employee KPIs, and day-to-day training administration — giving the operations team full control from a single dashboard.",
        role: "Fullstack Engineer",
        tools: ["ReactJS", "InertiaJS", "Laravel"]
    }, {
        title: "Landing Page, Logistics Company (Jakarta)",
        desc: "Delivered a fully responsive landing page across all breakpoints, engineered with SEO best practices to strengthen the company's organic search presence.",
        role: "Frontend Engineer",
        tools: ["NextJS"]
    }, {
        title: "Multi-Role Trucking Logistics Platform",
        desc: "Built a three-sided logistics platform connecting admins, companies seeking trucks, and trucking companies supplying them — designing and shipping features tailored to each role's distinct workflow, from posting freight needs to matching and managing fleet availability, Apart from that, I also created a component library with storybook",
        role: "Frontend Engineer",
        tools: ["ReactJS", "Storybook"]
    }
]