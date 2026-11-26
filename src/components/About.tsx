import CountUp from "./CountUp";
import Reveal from "./Reveal";
import RobotScene from "./RobotScene";

const profile = [
    { label: "Formación actual", value: "Tecnología en Análisis y Desarrollo de Software" },
    { label: "Enfoque", value: "Desarrollo web full stack" },
    { label: "Stack favorito", value: "React, TypeScript y Node.js" },
];

const stats = [
    { value: 2, suffix: "+", label: "años formándome en desarrollo de software" },
    { value: 15, suffix: "+", label: "tecnologías con las que he trabajado" },
    { value: 3, suffix: "", label: "niveles de formación: bachiller, técnico y tecnólogo" },
];

function About() {
    return (
        <section id="sobre-mi" className="bg-slate-900/40 px-6 py-24">
            <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">

                <div>
                    <Reveal>
                        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
                            <div
                                aria-hidden="true"
                                className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-cyan-500/30 via-transparent to-indigo-500/30 blur-2xl"
                            />

                            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-3xl border border-slate-700 bg-gradient-to-br from-slate-800 via-slate-900 to-cyan-950">
                                <RobotScene />
                            </div>
                        </div>
                    </Reveal>

                    <Reveal delay={0.1}>
                        <dl className="mx-auto mt-10 max-w-sm divide-y divide-slate-800 rounded-2xl border border-slate-800 bg-slate-900/60 px-5">
                            {profile.map((item) => (
                                <div key={item.label} className="py-3.5">
                                    <dt className="text-xs text-slate-500">{item.label}</dt>
                                    <dd className="mt-1 text-sm font-medium text-slate-200">
                                        {item.value}
                                    </dd>
                                </div>
                            ))}
                        </dl>
                    </Reveal>
                </div>

                {/* Columna derecha: historia + números */}
                <div className="flex flex-col justify-center">
                    <Reveal>
                        <h2 className="text-3xl font-bold md:text-4xl">
                            Sobre <span className="text-cyan-400">mí</span>
                        </h2>
                    </Reveal>

                    <div className="mt-8 space-y-5 text-lg leading-8 text-slate-400">
                        <Reveal delay={0.05}>
                            <p>
                                Soy <span className="font-medium text-slate-200">Juan Manuel Santa</span>,
                                desarrollador de software en formación. Me enganché con la
                                programación desde el colegio porque me dio satisfacción ver como mis ideas se convertían en algo que funcionaba.
                                Desde entonces, he seguido aprendiendo, practicando y disfrutando de mi aprendizaje día a día.
                            </p>
                        </Reveal>

                        <Reveal delay={0.1}>
                            <p>
                                Hoy dia se como crear aplicaciones web completas, desde el diseño de la interfaz hasta la implementación del backend
                                y la base de datos. Me gusta trabajar con tecnologías modernas e intento mantenerme actualizado con las últimas tendencias en 
                                desarrollo web para que los sitios web sean más funcionales y atractivos.
                            </p>
                        </Reveal>

                    </div>

                    <div className="mt-12 grid gap-8 border-t border-slate-800 pt-10 sm:grid-cols-3">
                        {stats.map((stat, index) => (
                            <Reveal key={stat.label} delay={0.1 * index}>
                                <p className="text-4xl font-bold text-cyan-400">
                                    <CountUp to={stat.value} suffix={stat.suffix} />
                                </p>
                                <p className="mt-2 text-sm leading-6 text-slate-400">
                                    {stat.label}
                                </p>
                            </Reveal>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}

export default About;
