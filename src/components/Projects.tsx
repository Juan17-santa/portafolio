import { ExternalLinkIcon } from "lucide-react";
import Reveal from "./Reveal";

const project = {
    name: "ElectroSoft",
    type: "Proyecto formativo",
    category: "Sistema de gestión",
    description:
        "Aplicación web para la gestión de compras y ventas de productos eléctricos, como bombillos, luminarias y otros artículos. Permite administrar productos y facilitar el control de las operaciones comerciales.",
    technologies: [
        "React",
        "Vite",
        "JavaScript",
        "Lucide React",
        "React Router",
        "Node.js",
        "Express",
        "JWT",
        "Socket.IO",
        "MongoDB",
    ],
    github: "https://github.com/Juan17-santa/ElectroSoft",
    projectUrl: "https://electrosoft.vercel.app/",
};

function Projects() {
    return (
        <section id="proyectos" className="px-6 py-24">
            <div className="mx-auto max-w-7xl">
                <Reveal>
                    <h2 className="text-3xl font-bold">
                        Mis <span className="text-cyan-400">proyectos</span>
                    </h2>
                </Reveal>

                <Reveal delay={0.1} className="mt-10">
                    <article className="rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-500">

                        {/* Cabecera */}
                        <div className="mb-6 flex min-h-40 items-center justify-between gap-4 rounded-lg bg-gradient-to-br from-cyan-950 to-slate-800 p-6">

                            <div>
                                <h3 className="text-3xl font-bold text-white md:text-4xl">
                                    {project.name}
                                </h3>

                                <div className="mt-4 flex flex-wrap gap-2">
                                    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3 py-1 text-xs font-semibold text-cyan-400">
                                        🎓 {project.type}
                                    </span>

                                    <span className="rounded-full border border-slate-600 bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-300">
                                        {project.category}
                                    </span>
                                </div>
                            </div>

                            <div className="flex shrink-0 items-center justify-center">
                                <span className="text-5xl md:text-6xl">
                                    💡
                                </span>
                            </div>
                        </div>

                        {/* Descripción */}
                        <h4 className="text-lg font-semibold text-white">
                            Sobre el proyecto
                        </h4>

                        <p className="mt-3 text-sm leading-7 text-slate-400">
                            {project.description}
                        </p>

                        {/* Tecnologías */}
                        <h4 className="mt-6 text-sm font-semibold text-white">
                            Tecnologías utilizadas
                        </h4>

                        <div className="mt-3 flex flex-wrap gap-2">
                            {project.technologies.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-md border border-slate-700 bg-slate-800 px-3 py-1.5 text-xs font-medium text-cyan-300 hover:border-cyan-400 hover:text-cyan-400 transition hover:-translate-y-1"
                                >
                                    {tech}
                                </span>
                            ))}
                        </div>

                        {/* Botones */}
                        <div className="flex mt-7 border-t border-slate-800 pt-5 gap-6">

                            {/* Repositorio Github */}
                            <a
                                href={project.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                            >
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="19"
                                    height="19"
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                >
                                    <path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.05c-3.34.73-4.04-1.42-4.04-1.42-.55-1.39-1.33-1.76-1.33-1.76-1.09-.75.08-.74.08-.74 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.49.99.11-.78.42-1.3.76-1.6-2.67-.3-5.47-1.34-5.47-5.95 0-1.31.47-2.38 1.23-3.22-.12-.3-.54-1.52.12-3.18 0 0 1-.32 3.3 1.23a11.5 11.5 0 0 1 6 0c2.29-1.55 3.29-1.23 3.29-1.23.66 1.66.25 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.62-2.8 5.64-5.48 5.94.43.37.81 1.1.81 2.22v3.3c0 .32.22.7.83.58A12 12 0 0 0 12 .5Z" />
                                </svg>

                                Ver repositorio en GitHub
                            </a>

                            {/* Ver proyecto */}
                            <a
                                href={project.projectUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
                            >
                                <ExternalLinkIcon size={18} />
                                Ver proyecto
                            </a>
                        </div>
                    </article>
                </Reveal>
            </div>
        </section>
    );
}

export default Projects;