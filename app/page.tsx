"use client";

import { useMemo, useState } from "react";

type ProjectType =
    | "UI Concept"
    | "Dashboard"
    | "Interactive App"
    | "Recruitment Tool"
    | "Productivity Tool"
    | "Text Generator";

type ProjectStatus = "Closed" | "Ready" | "In progress";

type Project = {
    id: number;
    number: string;
    title: string;
    type: ProjectType;
    status: ProjectStatus;
    tech: string[];
    value: string;
    description: string;
    cvLine: string;
    screenshots: string[];
};

const projects: Project[] = [
    {
        id: 1,
        number: "001",
        title: "Kontinuum HUD App",
        type: "UI Concept",
        status: "Closed",
        tech: ["Next.js", "React", "TypeScript", "CSS", "Documentation"],
        value:
            "Large concept UI, worldbuilding interface, documentation package and portfolio presentation.",
        description:
            "A fictional HUD-style interface project built around the Kontinuum world. It demonstrates visual direction, interface structure, documentation and project packaging.",
        cvLine:
            "Built a concept-driven HUD portfolio app with structured documentation, screenshots and release materials.",
        screenshots: ["dashboard", "showcase", "documentation"],
    },
    {
        id: 2,
        number: "002",
        title: "Research Desk",
        type: "Dashboard",
        status: "Closed",
        tech: ["Next.js", "React", "TypeScript", "CSS"],
        value:
            "Information architecture, research workflow, notes, sources, decisions and next steps.",
        description:
            "A compact dashboard for organizing research projects, sources, notes, decisions and next steps in a clear portfolio-ready layout.",
        cvLine:
            "Created a research dashboard focused on information architecture, workflow clarity and portfolio documentation.",
        screenshots: ["dashboard", "roadmap"],
    },
    {
        id: 3,
        number: "003",
        title: "Kontinuum Kitchen",
        type: "Interactive App",
        status: "Closed",
        tech: ["Next.js", "React", "TypeScript", "CSS", "Local Logic"],
        value:
            "User input, parsing, recipe matching, scoring, sorting and dynamic results.",
        description:
            "An interactive recipe matcher. The user enters ingredients and the app suggests dishes using local matching logic, scoring and missing ingredient analysis.",
        cvLine:
            "Built an interactive recipe matcher with React state, TypeScript data models, scoring logic and dynamic result rendering.",
        screenshots: ["dashboard", "results", "custom input"],
    },
    {
        id: 4,
        number: "004",
        title: "Job Application Tracker",
        type: "Recruitment Tool",
        status: "Closed",
        tech: ["Next.js", "React", "TypeScript", "CSS", "Filtering"],
        value:
            "Recruitment dashboard, status filtering, pipeline data, statistics, next steps and notes.",
        description:
            "A job search dashboard for tracking applications, statuses, priorities, next steps and recruitment notes.",
        cvLine:
            "Developed a job application tracker with status filtering, dashboard statistics and typed recruitment data.",
        screenshots: ["dashboard", "filter", "cards"],
    },
    {
        id: 5,
        number: "005",
        title: "Portfolio Project Index",
        type: "Dashboard",
        status: "Closed",
        tech: ["Next.js", "React", "TypeScript", "CSS", "Filtering"],
        value:
            "Central portfolio dashboard collecting projects, technologies, screenshots and CV-ready summaries.",
        description:
            "A portfolio index that connects all projects in one dashboard. It shows project types, technologies, portfolio value, screenshots and CV-ready lines.",
        cvLine:
            "Created a portfolio index dashboard to organize projects, technologies, screenshots and CV-ready summaries.",
        screenshots: ["dashboard", "filter", "cards"],
    },
    {
        id: 6,
        number: "006",
        title: "Decision Log App",
        type: "Productivity Tool",
        status: "Closed",
        tech: [
            "Next.js",
            "React",
            "TypeScript",
            "CSS",
            "Forms",
            "Validation",
            "localStorage",
        ],
        value:
            "Controlled form, validation, status filtering, deletion and persistent local data.",
        description:
            "A productivity tool for saving project decisions with context, selected options, rejected options, consequences, tags and statuses. Data is persisted in localStorage.",
        cvLine:
            "Built a decision log app with controlled forms, validation, status filtering, deletion and localStorage persistence.",
        screenshots: ["dashboard", "validation", "filter", "custom entry"],
    },
    {
        id: 7,
        number: "007",
        title: "CV Snippet Builder",
        type: "Text Generator",
        status: "Closed",
        tech: [
            "Next.js",
            "React",
            "TypeScript",
            "CSS",
            "Clipboard API",
            "Generator Logic",
        ],
        value:
            "Recruitment text generator that turns portfolio project data into CV, GitHub, LinkedIn and interview snippets.",
        description:
            "A recruitment-focused generator. The user selects a project and a text format, then the app generates a ready-to-use description for CV, GitHub, LinkedIn or interviews.",
        cvLine:
            "Created a CV snippet builder that generates project descriptions for CV, GitHub, LinkedIn and interview answers from structured portfolio data.",
        screenshots: ["dashboard", "cv format", "linkedin", "interview", "copy"],
    },
];

const projectTypes: Array<ProjectType | "All"> = [
    "All",
    "UI Concept",
    "Dashboard",
    "Interactive App",
    "Recruitment Tool",
    "Productivity Tool",
    "Text Generator",
];

function getStatusClass(status: ProjectStatus) {
    const classes = {
        Closed: "statusClosed",
        Ready: "statusReady",
        "In progress": "statusProgress",
    };

    return classes[status];
}

function getTypeClass(type: ProjectType) {
    const classes = {
        "UI Concept": "typeConcept",
        Dashboard: "typeDashboard",
        "Interactive App": "typeInteractive",
        "Recruitment Tool": "typeRecruitment",
        "Productivity Tool": "typeInteractive",
        "Text Generator": "typeConcept",
    };

    return classes[type];
}

function countByType(type: ProjectType) {
    return projects.filter((project) => project.type === type).length;
}

export default function Home() {
    const [activeType, setActiveType] = useState<ProjectType | "All">("All");

    const filteredProjects = useMemo(() => {
        if (activeType === "All") {
            return projects;
        }

        return projects.filter((project) => project.type === activeType);
    }, [activeType]);

    const uniqueTech = Array.from(
        new Set(projects.flatMap((project) => project.tech)),
    );

    const interactiveCount = projects.filter((project) =>
        ["Interactive App", "Recruitment Tool", "Productivity Tool", "Text Generator"].includes(
            project.type,
        ),
    ).length;

    return (
        <main className="pageShell">
            <section className="hero">
                <div>
                    <p className="eyebrow">Project 005 / Portfolio System v0.2</p>
                    <h1>Portfolio Project Index</h1>
                    <p className="heroText">
                        A single portfolio dashboard collecting projects 001-007, their
                        value, technologies, screenshots and CV-ready summaries. Built as a
                        bridge between project work and the future job application package.
                    </p>
                </div>

                <aside className="heroPanel">
                    <p className="panelLabel">Current savepoint</p>
                    <strong>PPI_v0.2_ADD_PROJECTS_006_007</strong>
                    <span>
                        Updated portfolio index with Decision Log App and CV Snippet
                        Builder.
                    </span>
                </aside>
            </section>

            <section className="statsGrid">
                <article className="statCard">
                    <span>Total projects</span>
                    <strong>{projects.length}</strong>
                </article>

                <article className="statCard">
                    <span>Closed projects</span>
                    <strong>
                        {projects.filter((project) => project.status === "Closed").length}
                    </strong>
                </article>

                <article className="statCard">
                    <span>Interactive tools</span>
                    <strong>{interactiveCount}</strong>
                </article>

                <article className="statCard">
                    <span>Technologies</span>
                    <strong>{uniqueTech.length}</strong>
                </article>
            </section>

            <section className="dashboardGrid">
                <aside className="filterPanel">
                    <p className="eyebrow">Project type</p>
                    <h2>Filter index</h2>

                    <div className="filterList">
                        {projectTypes.map((type) => (
                            <button
                                type="button"
                                key={type}
                                className={activeType === type ? "filterActive" : ""}
                                onClick={() => setActiveType(type)}
                            >
                                <span>{type}</span>
                                <strong>{type === "All" ? projects.length : countByType(type)}</strong>
                            </button>
                        ))}
                    </div>

                    <div className="techBox">
                        <p className="eyebrow">Tech stack</p>
                        <div className="techList">
                            {uniqueTech.map((tech) => (
                                <span key={tech}>{tech}</span>
                            ))}
                        </div>
                    </div>
                </aside>

                <section className="projectsPanel">
                    <div className="sectionHeader">
                        <div>
                            <p className="eyebrow">Portfolio projects</p>
                            <h2>
                                {activeType === "All"
                                    ? "All portfolio projects"
                                    : `${activeType} projects`}
                            </h2>
                        </div>

                        <span className="softTag">{filteredProjects.length} shown</span>
                    </div>

                    <div className="projectList">
                        {filteredProjects.map((project) => (
                            <article className="projectCard" key={project.id}>
                                <div className="cardTopline">
                                    <div>
                                        <p className="projectNumber">Project {project.number}</p>
                                        <h3>{project.title}</h3>
                                    </div>

                                    <div className="badgeColumn">
                                        <span className={`typeBadge ${getTypeClass(project.type)}`}>
                                            {project.type}
                                        </span>
                                        <span
                                            className={`statusBadge ${getStatusClass(
                                                project.status,
                                            )}`}
                                        >
                                            {project.status}
                                        </span>
                                    </div>
                                </div>

                                <p className="description">{project.description}</p>

                                <div className="valueBox">
                                    <strong>Portfolio value</strong>
                                    <p>{project.value}</p>
                                </div>

                                <div className="cvBox">
                                    <strong>CV-ready line</strong>
                                    <p>{project.cvLine}</p>
                                </div>

                                <div className="metaGrid">
                                    <div>
                                        <strong>Technologies</strong>
                                        <div className="chipList">
                                            {project.tech.map((tech) => (
                                                <span key={tech}>{tech}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <strong>Screenshots</strong>
                                        <div className="chipList">
                                            {project.screenshots.map((screenshot) => (
                                                <span key={screenshot}>{screenshot}</span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </section>
        </main>
    );
}