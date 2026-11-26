import { useState, type ReactNode } from "react";
import Reveal from "./Reveal";

const contact = {
    email: "juanmasanta2007@gmail.com",
    phoneDisplay: "+57 3045767403",
    phoneRaw: "+573045767403",
    whatsapp: "573045767403",
    github: "https://github.com/Juan17-santa",
    linkedin: "https://www.linkedin.com/in/juan-manuel-santa-morales-61188018a",
};

const whatsappMessage = encodeURIComponent(
    "Hola Juan Manuel, vi tu portafolio y me gustaría hablar contigo.",
);

type Channel = {
    key: string;
    label: string;
    value: string;
    href?: string;
    copyValue?: string;
    icon: ReactNode;
};

const iconProps = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
};

const channels: Channel[] = [
    {
        key: "email",
        label: "Correo",
        value: contact.email,
        href: `mailto:${contact.email}`,
        copyValue: contact.email,
        icon: (
            <svg {...iconProps}>
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
            </svg>
        ),
    },
    {
        key: "phone",
        label: "Teléfono",
        value: contact.phoneDisplay,
        href: `tel:${contact.phoneRaw}`,
        copyValue: contact.phoneDisplay,
        icon: (
            <svg {...iconProps}>
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
            </svg>
        ),
    },
    {
        key: "linkedin",
        label: "LinkedIn",
        value: "juan-manuel-santa-morales",
        href: contact.linkedin,
        icon: (
            <svg {...iconProps}>
                <path
                    d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"
                    fill="currentColor"
                    stroke="none"
                />
                <rect
                    x="2"
                    y="9"
                    width="4"
                    height="12"
                    fill="currentColor"
                    stroke="none"
                />
                <circle
                    cx="4"
                    cy="4"
                    r="2"
                    fill="currentColor"
                    stroke="none"
                />
            </svg>
        ),
    },
];

function Contact() {
    const [copiedKey, setCopiedKey] = useState<string | null>(null);

    const copy = async (key: string, value: string) => {
        try {
            await navigator.clipboard.writeText(value);
            setCopiedKey(key);
            window.setTimeout(() => setCopiedKey(null), 1800);
        } catch {
        }
    };

    return (
        <section id="contacto" className="bg-slate-900/40 px-6 py-24">
            <div className="mx-auto max-w-4xl">

                <div className="mx-auto max-w-3xl text-center">
                    <Reveal>
                        <p className="font-semibold text-cyan-400">¿Trabajamos juntos?</p>
                        <h2 className="mt-4 text-4xl font-bold md:text-5xl">
                            Construyamos algo <span className="text-cyan-400">increíble</span>
                        </h2>
                        <p className="mt-5 text-lg leading-8 text-slate-400">
                            Estoy abierto a nuevos retos, oportunidades laborales y proyectos
                            tecnológicos. Escríbeme por el canal que prefieras y te respondo lo
                            antes posible.
                        </p>
                    </Reveal>
                </div>

                <div className="mt-14 grid gap-5 md:grid-cols-3">
                    {channels.map((channel, index) => {
                        const isCopied = copiedKey === channel.key;
                        const { copyValue } = channel;

                        return (
                            <Reveal key={channel.key} delay={index * 0.08} className="h-full">
                                <div className="flex h-full flex-col rounded-2xl border border-slate-800 bg-slate-900 p-6 transition hover:border-cyan-500/60">
                                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-500/10 text-cyan-400">
                                        {channel.icon}
                                    </span>

                                    <p className="mt-5 text-sm text-slate-500">{channel.label}</p>

                                    {channel.href ? (
                                        <a
                                            href={channel.href}
                                            target={channel.key === "linkedin" ? "_blank" : undefined}
                                            rel={channel.key === "linkedin" ? "noopener noreferrer" : undefined}
                                            className="mt-1 break-all font-semibold text-slate-100 transition hover:text-cyan-400"
                                        >
                                            {channel.value}
                                        </a>
                                    ) : (
                                        <p className="mt-1 font-semibold text-slate-100">
                                            {channel.value}
                                        </p>
                                    )}

                                    {copyValue && (
                                        <button
                                            type="button"
                                            onClick={() => copy(channel.key, copyValue)}
                                            className="mt-5 self-start rounded-md border border-slate-700 px-3 py-1.5 text-xs font-medium text-slate-300 transition hover:border-cyan-400 hover:text-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                                        >
                                            {isCopied ? "¡Copiado!" : "Copiar"}
                                        </button>
                                    )}
                                </div>
                            </Reveal>
                        );
                    })}
                </div>

                <p className="sr-only" role="status" aria-live="polite">
                    {copiedKey ? "Copiado al portapapeles" : ""}
                </p>

                <Reveal delay={0.1}>
                    <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
                        <a
                            href={`https://wa.me/${contact.whatsapp}?text=${whatsappMessage}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg bg-cyan-500 px-8 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400"
                        >
                            Escribirme por WhatsApp
                        </a>

                        <a
                            href={`mailto:${contact.email}`}
                            className="rounded-lg border border-slate-700 px-8 py-3 font-semibold transition hover:border-cyan-400"
                        >
                            Enviar un correo
                        </a>
                    </div>

                    <div className="mt-8 flex items-center justify-center gap-6">
                        <a
                            href={contact.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-slate-400 transition hover:text-cyan-400"
                        >
                            GitHub
                        </a>
                    </div>
                </Reveal>

            </div>
        </section>
    );
}

export default Contact;