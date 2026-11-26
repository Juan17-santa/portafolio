import type { ReactNode } from "react";
import HeroScene from "./HeroScene";
import Reveal from "./Reveal";

const frontend = [
    "React",
    "Vite",
    "JavaScript",
    "TypeScript",
    "Tailwind CSS",
    "React Router",
    "Axios",
];
const backend = ["Node.js", "Express", "Python", ".NET", "JWT"];

const hanging = { paddingLeft: "4ch", textIndent: "-2ch" } as const;

function Str({ children }: { children: string }) {
    return <span className="text-sky-300">{`"${children}"`}</span>;
}

function Prop({ name, children }: { name: string; children: ReactNode }) {
    return (
        <div style={hanging}>
            {name}: {children},
        </div>
    );
}

function ListProp({ name, items }: { name: string; items: string[] }) {
    return (
        <div style={hanging}>
            {name}: [
            {items.map((item, i) => (
                <span key={item}>
                    {i > 0 && " "}
                    <span className="whitespace-nowrap">
                        <Str>{item}</Str>
                        {i < items.length - 1 ? "," : ""}
                    </span>
                </span>
            ))}
            ],
        </div>
    );
}

function Hero() {
    return (
        <section
            id="inicio"
            className="flex min-h-svh items-center px-5 pb-12 pt-24 sm:px-6 lg:pb-16"
        >
            <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-20">

                <div className="min-w-0 text-center lg:text-left">
                    <Reveal delay={0.05}>
                        <p className="mb-4 text-base font-medium text-cyan-400 sm:text-lg">
                            Hola, soy Juan Manuel Santa 👋
                        </p>
                    </Reveal>

                    <Reveal delay={0.15} blur={12}>
                        <h1 className="text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl lg:text-[clamp(2.75rem,4.6vw,4.5rem)]">
                            Desarrollador
                            <span className="block text-cyan-400">Software</span>
                        </h1>
                    </Reveal>

                    <Reveal delay={0.3}>
                        <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg lg:mx-0">
                            Apasionado por la tecnología, la resolución de problemas
                            y la creación de experiencias digitales.
                            Transformo ideas en soluciones funcionales,
                            modernas y escalables.
                        </p>
                    </Reveal>

                    <Reveal delay={0.42}>
                        <div className="mt-8 flex flex-wrap justify-center gap-4 lg:justify-start">
                            <a
                                href="#proyectos"
                                className="rounded-lg bg-cyan-500 px-6 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                            >
                                Ver proyectos
                            </a>
                            <a
                                href="#sobre-mi"
                                className="rounded-lg border border-slate-700 px-6 py-3 font-semibold transition hover:border-cyan-400"
                            >
                                Conocer más
                            </a>
                        </div>
                    </Reveal>
                </div>

                <Reveal delay={0.25} y={0} blur={16} className="min-w-0">
                    <div className="mx-auto w-full max-w-[560px]">
                        <div className="relative h-[clamp(200px,34svh,340px)]">
                            <div
                                aria-hidden="true"
                                className="absolute inset-[18%] rounded-full bg-sky-400/15 blur-3xl"
                            />
                            <HeroScene />
                        </div>

                        <div className="relative z-10 -mt-3 overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-900/70 shadow-2xl shadow-cyan-950/40 backdrop-blur-md">
                            <div className="flex items-center gap-2 border-b border-slate-800 px-5 py-3">
                                <span className="h-3 w-3 rounded-full bg-red-500" />
                                <span className="h-3 w-3 rounded-full bg-yellow-500" />
                                <span className="h-3 w-3 rounded-full bg-green-500" />
                            </div>

                            <div className="px-4 py-4 font-mono text-xs leading-6 text-slate-300 sm:px-5 sm:text-sm sm:leading-7">
                                <div>
                                    <span className="text-indigo-300">const</span> developer = {"{"}
                                </div>
                                <Prop name="name"><Str>Juan Manuel Santa</Str></Prop>
                                <Prop name="role"><Str>Software Developer</Str></Prop>
                                <ListProp name="frontend" items={frontend} />
                                <ListProp name="backend" items={backend} />
                                <div>{"}"}</div>
                            </div>
                        </div>
                    </div>
                </Reveal>

            </div>
        </section>
    );
}

export default Hero;