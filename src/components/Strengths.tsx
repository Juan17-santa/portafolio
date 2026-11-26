import Reveal from "./Reveal";
import {
    Code2,
    Server,
    Database,
    GitBranch,
    FlaskConical,
    Boxes,
    Rocket,
    Check,
} from "lucide-react";

const strengths = [
    {
        title: "Frontend",
        description: "Creación de interfaces modernas, responsivas y dinámicas.",
        technologies: [
            { name: "React", icon: Code2 },
            { name: "Vite", icon: Rocket },
            { name: "JavaScript", icon: Code2 },
            { name: "TypeScript", icon: Code2 },
            { name: "Tailwind CSS", icon: Code2 },
        ],
        icon: Code2,
    },
    {
        title: "Backend",
        description: "Desarrollo de APIs, lógica de negocio y servicios.",
        technologies: [
            { name: "Node.js", icon: Server },
            { name: "Express", icon: Server },
            { name: "Python", icon: Code2 },
            { name: ".NET", icon: Boxes },
            { name: "JWT", icon: Check },
        ],
        icon: Server,
    },
    {
        title: "Bases de datos",
        description: "Modelado, consultas, optimización y gestión de información.",
        technologies: [
            { name: "MongoDB", icon: Database },
            { name: "MySQL", icon: Database },
            { name: "SQL Server", icon: Database },
        ],
        icon: Database,
    },
    {
        title: "Control de versiones",
        description: "Gestión de código y colaboración en proyectos.",
        technologies: [
            { name: "Git", icon: GitBranch },
            { name: "GitHub", icon: GitBranch },
        ],
        icon: GitBranch,
    },
    {
        title: "Testing y calidad",
        description: "Pruebas y validación para garantizar aplicaciones confiables.",
        technologies: [
            { name: "Jest", icon: FlaskConical },
            { name: "Postman", icon: FlaskConical },
        ],
        icon: FlaskConical,
    },
    {
        title: "Arquitectura de software",
        description: "Diseño de aplicaciones modulares, escalables y mantenibles.",
        technologies: [
            { name: "Clean Architecture", icon: Boxes },
            { name: "MVC", icon: Boxes },
            { name: "Microservicios", icon: Boxes },
        ],
        icon: Boxes,
    },
    {
        title: "DevOps y despliegue",
        description: "Configuración, automatización y publicación de aplicaciones.",
        technologies: [
            { name: "Docker", icon: Boxes },
            { name: "Vercel", icon: Rocket },
            { name: "Render", icon: Rocket },
        ],
        icon: Rocket,
    },
];

function Strengths() {
    return (
        <section id="fortalezas" className="px-6 py-24">
            <div className="mx-auto max-w-7xl">
                <Reveal>
                    <h2 className="text-3xl font-bold">
                        Mis <span className="text-cyan-400">fortalezas</span>
                    </h2>

                    <p className="mt-3 text-slate-400">
                        Las habilidades que aporto en cada proyecto.
                    </p>
                </Reveal>

                <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {strengths.map((item, index) => (
                        <Reveal key={item.title} delay={(index % 4) * 0.07} className="h-full">
                            <div className="h-full rounded-xl border border-slate-800 bg-slate-900 p-6 transition hover:-translate-y-2 hover:border-cyan-500">

                                {/* ICONO PRINCIPAL */}
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                                    <item.icon size={26} strokeWidth={1.8} />
                                </div>

                                {/* TÍTULO */}
                                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>

                                {/* DESCRIPCIÓN */}
                                <p className="mt-3 text-sm leading-6 text-slate-400">
                                    {item.description}
                                </p>

                                {/* TECNOLOGÍAS CON ICONOS */}
                                <div className="mt-5 flex flex-wrap gap-2">
                                    {item.technologies.map((tech) => (
                                        <span
                                            key={tech.name}
                                            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-800/70 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-500/50 hover:text-cyan-400"
                                        >
                                            <tech.icon size={13} />
                                            {tech.name}
                                        </span>
                                    ))}
                                </div>

                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Strengths;