const provinces = [
    'Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza',
    'Tucumán', 'Salta', 'Mar del Plata', 'La Plata',
    'Santa Fe', 'Neuquén', 'Bahía Blanca', 'Resistencia',
]

export default function ServiceNetwork() {
    return (
        <section
            id="service"
            className="relative w-full py-24 overflow-hidden"
            style={{ background: '#080808' }}
        >
            {/* Full-bleed top accent line */}
            <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, #E50914 50%, transparent)' }}
            />

            {/* ── Centered container ── */}
            <div className="section-container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start lg:items-center">

                    {/* ── Left column ── */}
                    <div className="flex flex-col gap-6">
                        <div className="section-label fade-in-up justify-center lg:justify-start">// Red de Servicio</div>

                        <h2
                            className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-white fade-in-up text-center lg:text-left"
                            style={{ transitionDelay: '0.1s' }}
                        >
                            Estamos cerca
                            <br />
                            <span className="text-red-500">donde vayas.</span>
                        </h2>

                        <p
                            className="font-rajdhani text-sm md:text-base text-gray-400 leading-relaxed max-w-md mx-auto lg:mx-0 fade-in-up text-center lg:text-left"
                            style={{ transitionDelay: '0.2s' }}
                        >
                            Contamos con más de 120 concesionarios oficiales y talleres de servicio técnico
                            especializados distribuidos en todo el territorio nacional.
                        </p>

                        <p
                            className="font-inter text-xs md:text-sm text-gray-500 mx-auto lg:mx-0 fade-in-up text-center lg:text-left"
                            style={{ transitionDelay: '0.25s' }}
                        >
                            We have over 120 official dealers and specialized service centers across the country.
                        </p>

                        <div
                            className="grid grid-cols-2 gap-3 fade-in-up"
                            style={{ transitionDelay: '0.3s' }}
                        >
                            {[
                                { icon: '⚙️', text: 'Técnicos certificados' },
                                { icon: '🔩', text: 'Repuestos oficiales' },
                                { icon: '📋', text: 'Garantía extendida' },
                                { icon: '🛡️', text: 'Servicio post-venta' },
                            ].map(({ icon, text }) => (
                                <div
                                    key={text}
                                    className="flex items-center gap-3 p-3 border border-white/5 bg-white/[0.02] hover:border-red-900/30 transition-colors"
                                >
                                    <span className="text-lg shrink-0">{icon}</span>
                                    <span className="font-rajdhani text-xs md:text-sm font-semibold tracking-wide text-gray-300">
                                        {text}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <a
                            href="#contact"
                            className="btn-primary mx-auto lg:mx-0 self-center lg:self-start w-full sm:w-auto justify-center sm:justify-start fade-in-up"
                            style={{ transitionDelay: '0.4s' }}
                        >
                            Encontrar concesionario
                        </a>
                    </div>

                    {/* ── Right column ── */}
                    <div className="flex flex-col gap-4 fade-in-up" style={{ transitionDelay: '0.2s' }}>

                        <div className="border border-red-900/30 bg-[#0e0e0e] p-5 lg:p-6 hud-corner">
                            <div className="flex items-center justify-between mb-4">
                                <span className="font-rajdhani text-xs tracking-[0.2em] text-red-500 uppercase">
                                    Cobertura Nacional
                                </span>
                                <span className="font-orbitron text-xs text-gray-500">120+ puntos</span>
                            </div>
                            <div className="hud-sep mb-5" />
                            <div className="flex flex-wrap gap-2">
                                {provinces.map((prov) => (
                                    <span
                                        key={prov}
                                        className="font-rajdhani text-xs tracking-wider text-gray-400 border border-white/10 px-3 py-1.5 hover:border-red-600 hover:text-white transition-colors duration-200 cursor-default"
                                    >
                                        {prov}
                                    </span>
                                ))}
                                <span className="font-rajdhani text-xs tracking-wider text-red-500/70 border border-red-900/30 px-3 py-1.5">
                                    + 108 más
                                </span>
                            </div>
                        </div>

                        <div className="border border-white/5 bg-white/[0.02] p-4 flex justify-between items-center">
                            <div>
                                <p className="font-rajdhani text-xs tracking-widest text-red-500 uppercase mb-1">Atención</p>
                                <p className="font-inter text-sm text-gray-300">Lun — Sáb · 08:00 – 18:00</p>
                            </div>
                            <div className="w-2.5 h-2.5 rounded-full bg-green-500 shadow-[0_0_8px_2px_rgba(34,197,94,0.5)] animate-pulse shrink-0" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
