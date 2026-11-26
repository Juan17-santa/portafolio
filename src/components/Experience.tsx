import Reveal from "./Reveal";

const list = [
    {
        date: "2025 - Actualidad",
        role: "Tecnología en Análisis y Desarrollo de Software",
        description: "Formación enfocada en el análisis, diseño y desarrollo de soluciones de software, construcción de aplicaciones web, consumo de APIs y gestión de bases de datos.",
    },
    {
        date: "2023 - 2024",
        role: "Técnico en Desarrollo de Software",
        description: "Adquisición de conocimientos en programación, desarrollo de aplicaciones, creación de interfaces web y manejo de bases de datos.",
    },
    {
        date: "Hasta 2022",
        role: "Bachiller Técnico",
        description: "Formación académica con bases en tecnología, fundamentos informáticos y resolución de problemas.",
    },
];

function Experience() {
    return (
        <section
            id="formacion"
            className="bg-slate-900/40 px-6 py-24"
        >
            <div className="mx-auto max-w-5xl">
                <Reveal>
                    <h2 className="text-3xl font-bold">
                        Mi <span className="text-cyan-400">formación</span>
                    </h2>
                </Reveal>

                <div className="mt-12 space-y-10 border-l-2 border-cyan-500/40 pl-8">
                    {list.map((item, index) => (
                        <Reveal key={item.role} delay={index * 0.05} className="relative">
                            <span className="absolute -left-[41px] top-1 h-4 w-4 rounded-full border-4 border-slate-900 bg-cyan-400" />

                            <span className="text-sm font-semibold text-cyan-400">
                                {item.date}
                            </span>

                            <h3 className="mt-2 text-xl font-bold text-white">
                                {item.role}
                            </h3>

                            <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-400">
                                {item.description}
                            </p>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience;