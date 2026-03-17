export default function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center w-full bg-grid overflow-hidden"
        >
            {/* Scan line */}
            <div className="scan-line" />

            {/* Full-bleed red radial glow */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse 70% 50% at 50% 60%, rgba(229,9,20,0.12) 0%, transparent 70%)',
                }}
            />

            {/* Top-left HUD bracket */}
            <div className="absolute top-24 left-6 md:left-16 opacity-40">
                <div className="w-12 h-12 md:w-16 md:h-16 border-t-2 border-l-2 border-red-600" />
            </div>

            {/* Bottom-right bracket */}
            <div className="absolute bottom-16 right-6 md:right-16 opacity-40">
                <div className="w-12 h-12 md:w-16 md:h-16 border-b-2 border-r-2 border-red-600" />
            </div>

            {/* HUD label top-right */}
            <div className="absolute top-20 right-6 md:right-16 flex flex-col items-end gap-1 opacity-50">
                <span className="font-orbitron text-[10px] text-red-500 tracking-[0.3em]">SYS.ACTIVE</span>
                <span className="font-rajdhani text-[10px] text-gray-500 tracking-widest">VER 2.4.1</span>
            </div>

            {/* ── Centered content container ── */}
            <div className="relative z-10 w-full pt-32 pb-24">
                <div className="section-container">
                    {/* Constrain hero text to ~half the container on large screens */}
                    <div className="max-w-3xl flex flex-col gap-6 md:gap-8">

                        {/* Eyebrow */}
                        <div className="section-label fade-in-up">
                            Sistema de Movilidad Avanzada
                        </div>

                        {/* Title */}
                        <h1
                            className="hero-title text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl text-white fade-in-up"
                            style={{ transitionDelay: '0.1s' }}
                        >
                            Potencia
                            <br />
                            <span className="text-red-500 text-glow">diseñada</span>
                            <br />
                            por motociclistas
                        </h1>

                        {/* Subtitle */}
                        <p
                            className="font-rajdhani text-base md:text-lg lg:text-xl text-gray-400 max-w-xl leading-relaxed fade-in-up"
                            style={{ transitionDelay: '0.2s' }}
                        >
                            Diseño, potencia y tecnología para dominar cualquier camino.
                            <br />
                            <span className="text-gray-500 text-sm">Design, power and technology to dominate any road.</span>
                        </p>

                        {/* HUD separator */}
                        <div className="hud-sep max-w-xs fade-in-up" style={{ transitionDelay: '0.3s' }} />

                        {/* CTA Buttons */}
                        <div
                            className="flex flex-col sm:flex-row gap-3 sm:gap-4 fade-in-up"
                            style={{ transitionDelay: '0.4s' }}
                        >
                            <a href="#models" className="btn-primary justify-center sm:justify-start w-full sm:w-auto">
                                <span>Ver Línea Completa</span>
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M5 12h14M12 5l7 7-7 7" />
                                </svg>
                            </a>
                            <a href="#contact" className="btn-ghost justify-center sm:justify-start w-full sm:w-auto">
                                Cotizar Ahora
                            </a>
                        </div>

                        {/* Stats */}
                        <div
                            className="flex flex-wrap gap-6 md:gap-10 pt-2 fade-in-up"
                            style={{ transitionDelay: '0.5s' }}
                        >
                            {[
                                { value: '20+', label: 'Años de experiencia' },
                                { value: '50k+', label: 'Unidades vendidas' },
                                { value: '120+', label: 'Concesionarios' },
                            ].map(({ value, label }) => (
                                <div key={label} className="flex flex-col gap-1">
                                    <span className="font-orbitron text-xl md:text-2xl font-bold text-red-500">{value}</span>
                                    <span className="font-rajdhani text-xs tracking-widest text-gray-500 uppercase">{label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom gradient fade */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0a0a0a] to-transparent pointer-events-none" />

            {/* Scroll indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
                <span className="font-rajdhani text-[10px] tracking-widest text-gray-500 uppercase">Scroll</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#E50914" strokeWidth="2">
                    <path d="M12 5v14M5 12l7 7 7-7" />
                </svg>
            </div>
        </section>
    )
}
