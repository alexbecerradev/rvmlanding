import { useState, useEffect } from 'react'

export default function Navbar() {
    const [solid, setSolid] = useState(false)
    const [menuOpen, setMenuOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => setSolid(window.scrollY > 60)
        window.addEventListener('scroll', handleScroll)
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    const navLinks = [
        { label: 'Inicio', href: '#home' },
        { label: 'Modelos', href: '#models' },
        { label: 'Tecnología', href: '#technology' },
        { label: 'Servicio', href: '#service' },
        { label: 'Contacto', href: '#contact' },
    ]

    return (
        <nav className={`navbar ${solid ? 'solid' : 'transparent'}`}>
            {/* Inner row: section-container provides max-w + padding, flex is added alongside */}
            <div className="section-container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>

                {/* Logo */}
                <a href="#home" className="flex items-center gap-3 group shrink-0">
                    <span className="font-orbitron text-xl font-black text-white tracking-widest group-hover:text-red-500 transition-colors duration-300">
                        RVM
                    </span>
                    <span className="hidden sm:block w-px h-5 bg-red-600 opacity-60" />
                    <span className="hidden sm:block font-rajdhani text-xs tracking-[0.25em] text-gray-400 uppercase">
                        Motorcycles
                    </span>
                </a>

                {/* Desktop Nav */}
                <div className="hidden lg:flex items-center gap-6 xl:gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="font-rajdhani text-sm font-semibold tracking-widest uppercase text-gray-400 hover:text-white transition-colors duration-200 relative group whitespace-nowrap"
                        >
                            {link.label}
                            <span className="absolute -bottom-1 left-0 w-0 h-px bg-red-500 group-hover:w-full transition-all duration-300" />
                        </a>
                    ))}
                </div>

                {/* Desktop CTA */}
                <div className="hidden lg:flex items-center">
                    <a href="#contact" className="btn-primary text-sm py-2 px-6">
                        Contactar
                    </a>
                </div>

                {/* Hamburger */}
                <button
                    id="menu-toggle"
                    className="lg:hidden flex flex-col gap-1.5 p-2 ml-auto"
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                    aria-expanded={menuOpen}
                >
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0 scale-x-0' : ''}`} />
                    <span className={`block w-6 h-0.5 bg-white transition-all duration-300 origin-center ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                </button>
            </div>

            {/* Mobile Menu — slides down */}
            <div
                className={`lg:hidden overflow-hidden transition-all duration-300 ${menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}
            >
                <div className="section-container py-6 flex flex-col gap-4 bg-black/95 backdrop-blur-lg border-t border-red-900/30">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                            className="font-rajdhani text-base font-semibold tracking-widest uppercase text-gray-300 hover:text-red-500 transition-colors py-1 border-b border-white/5 last:border-0"
                        >
                            {link.label}
                        </a>
                    ))}
                    <a
                        href="#contact"
                        onClick={() => setMenuOpen(false)}
                        className="btn-primary text-sm py-3 mt-2 justify-center w-full"
                    >
                        Contactar
                    </a>
                </div>
            </div>
        </nav>
    )
}
