import Reveal from "./Reveal";

const weaknesses = [
    {
        title: "Perfeccionismo",
        description: "A veces dedico demasiado tiempo a pequeños detalles.",
        solution: "Mejorar la gestión del tiempo y priorizar tareas.",
    },
    {
        title: "Hablar en público",
        description: "A veces me cuesta expresar mis ideas con seguridad frente a grupos de personas.",
        solution: "Practicar la comunicación y expresar mis ideas con mayor confianza.",
    },
];

function Weaknesses() {
    return (
        <section id="debilidades" className="bg-slate-900/40 px-6 py-24">
            <div className="mx-auto max-w-7xl">
                <Reveal>
                    <h2 className="text-3xl font-bold">
                        Oportunidades de <span className="text-cyan-400">mejora</span>
                    </h2>
                </Reveal>

                <div className="mt-10 grid gap-6 md:grid-cols-2">
                    {weaknesses.map((item, index) => (
                        <Reveal key={item.title} delay={index * 0.1} className="h-full">
                        <div className="h-full rounded-xl border border-slate-800 p-6">
                            <h3 className="text-xl font-bold">{item.title}</h3>
                            <p className="mt-3 text-sm text-slate-400">{item.description}</p>
                            <p className="mt-4 text-sm text-cyan-400">
                                Plan de mejora: {item.solution}
                            </p>
                        </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Weaknesses;