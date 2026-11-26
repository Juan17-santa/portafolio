
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const menuItems = [
    { name: "Inicio", id: "inicio" },
    { name: "Sobre mí", id: "sobre-mi" },
    { name: "Fortalezas", id: "fortalezas" },
    { name: "Debilidades", id: "debilidades" },
    { name: "Formación", id: "formacion" },
    { name: "Proyectos", id: "proyectos" },
    { name: "Contacto", id: "contacto" },
];

function Navbar() {
    const [activeSection, setActiveSection] = useState("inicio");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const sections = menuItems
            .map((item) => document.getElementById(item.id))
            .filter((section): section is HTMLElement => section !== null);

        const observer = new IntersectionObserver(
            (entries) => {
                const currentSection = entries.find(
                    (entry) => entry.isIntersecting
                );

                if (currentSection) {
                    setActiveSection(currentSection.target.id);
                }
            },
            { rootMargin: "-45% 0px -45% 0px" },
        );

        sections.forEach((section) => observer.observe(section));

        return () => observer.disconnect();
    }, []);

    const handleMenuClick = () => {
        setIsMenuOpen(false);
    };

    return (
        <nav className="fixed top-0 z-50 w-full border-b border-slate-800 bg-[#0b1120]/90 backdrop-blur-lg">
            <div className="mx-auto flex items-center justify-center px-6 py-4">

                <div className="hidden items-center gap-5 lg:flex">
                    {menuItems.map((item) => {
                        const isActive = activeSection === item.id;

                        return (
                            <a
                                key={item.id}
                                href={`#${item.id}`}
                                aria-current={isActive ? "location" : undefined}
                                className={`relative py-1 text-sm transition-colors duration-300 ${isActive
                                    ? "text-cyan-300"
                                    : "text-slate-400 hover:text-cyan-400"
                                    }`}
                            >
                                {item.name}

                                <span
                                    aria-hidden="true"
                                    className={`absolute inset-x-0 -bottom-0.5 h-0.5 origin-center rounded-full bg-cyan-400 transition-transform duration-300 ease-out ${isActive ? "scale-x-100" : "scale-x-0"
                                        }`}
                                />
                            </a>
                        );
                    })}
                    <a
                        href={`${import.meta.env.BASE_URL}CV-Juan-Manuel-Santa.pdf`}
                        download="CV-Juan-Manuel-Santa.pdf"
                        className="bg-cyan-500 hover:bg-cyan-600 text-white ml-20 py-2 px-4 text-sm rounded-md transition-colors duration-300 cursor-pointer"
                    >
                        Descargar CV
                    </a>
                </div>

                <div className="flex w-full justify-end lg:hidden">
                    <button
                        type="button"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
                        aria-expanded={isMenuOpen}
                        aria-controls="mobile-menu"
                        className="text-cyan-300 transition-colors duration-300 hover:text-cyan-400"
                    >
                        {isMenuOpen ? (
                            <X size={28} />
                        ) : (
                            <Menu size={28} />
                        )}
                    </button>
                </div>
            </div>

            <div
                id="mobile-menu"
                className={`overflow-hidden border-t border-slate-800 transition-all duration-300 ease-in-out lg:hidden ${isMenuOpen
                    ? "max-h-96 opacity-100"
                    : "max-h-0 opacity-0 border-transparent"
                    }`}
            >
                <div className="flex flex-col px-6 py-3">
                    {menuItems.map((item) => {
                        const isActive = activeSection === item.id;

                        return (
                            <a
                                key={item.id}
                                href={`#${item.id}`}
                                onClick={handleMenuClick}
                                aria-current={isActive ? "location" : undefined}
                                className={`border-b border-slate-800/60 py-3 text-sm transition-colors duration-300 last:border-b-0 ${isActive
                                    ? "text-cyan-300"
                                    : "text-slate-400 hover:text-cyan-400"
                                    }`}
                            >
                                {item.name}
                                {isActive && (
                                    <span className="ml-2 text-cyan-400">
                                        ●
                                    </span>
                                )}
                            </a>
                        );
                    })}
                    <a
                        href={`${import.meta.env.BASE_URL}CV-Juan-Manuel-Santa.pdf`}
                        download="CV-Juan-Manuel-Santa.pdf"
                        onClick={handleMenuClick}
                        className="mt-2 flex items-center justify-center rounded-md bg-cyan-500 px-3 py-2 text-sm font-medium text-white transition-colors duration-300 hover:bg-cyan-600"
                    >
                        Descargar mi CV
                    </a>
                </div>
            </div>
        </nav>
    );
}

export default Navbar;