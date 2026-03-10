const features = [
    {
        id: 'engine',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-red-500">
                <path d="M9 3H5a2 2 0 00-2 2v4m6-6h10a2 2 0 012 2v4M9 3v18m0 0h10a2 2 0 002-2V9M9 21H5a2 2 0 01-2-2V9m0 0h18" />
            </svg>
        ),
        title: 'Motores de Alta Performance',
        titleEn: 'High Performance Engines',
        desc: 'Motores desarrollados bajo estrictos estándares de rendimiento y durabilidad. Máxima potencia en cada cilindrada.',
    },
    {
        id: 'suspension',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-red-500">
                <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
            </svg>
        ),
        title: 'Suspensión Avanzada',
        titleEn: 'Advanced Suspension',
        desc: 'Sistemas de suspensión ajustables que se adaptan a cada tipo de terreno, garantizando control y confort extremos.',
    },
    {
        id: 'led',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-red-500">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
            </svg>
        ),
        title: 'Iluminación Full LED',
        titleEn: 'Full LED Lighting',
        desc: 'Sistemas de iluminación LED de última generación con distribución lumínica optimizada para visibilidad nocturna perfecta.',
    },
    {
        id: 'safety',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-red-500">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
        ),
        title: 'Sistemas de Seguridad',
        titleEn: 'Safety Systems',
        desc: 'ABS de última generación, control de tracción y sistemas inteligentes de asistencia al piloto para máxima seguridad.',
    },
    {
        id: 'design',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-red-500">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
        ),
        title: 'Diseño Aerodinámico',
        titleEn: 'Aerodynamic Design',
        desc: 'Carenas diseñadas en túnel de viento para reducir la resistencia aerodinámica y mejorar la estabilidad a alta velocidad.',
    },
    {
        id: 'connect',
        icon: (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8 text-red-500">
                <rect x="2" y="3" width="20" height="14" rx="2" />
                <path d="M8 21h8M12 17v4" />
            </svg>
        ),
        title: 'Panel Digital',
        titleEn: 'Digital Dashboard',
        desc: 'Cuadros de instrumentos digitales con conectividad Bluetooth para navegación, métricas de rendimiento en tiempo real.',
    },
]

export default function Technology() {
    return (
        <section
            id="technology"
            className="relative w-full py-24 overflow-hidden"
            style={{ background: '#0d0d0d' }}
        >
            {/* Full-bleed decorative vertical line */}
            <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-red-900/40 to-transparent" />

            {/* ── Centered container ── */}
            <div className="section-container">

                {/* Header */}
                <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div className="flex flex-col gap-3">
                        <div className="section-label fade-in-up">// Ingeniería</div>
                        <h2
                            className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-white fade-in-up"
                            style={{ transitionDelay: '0.1s' }}
                        >
                            Tecnología Superior
                        </h2>
                    </div>
                    <p
                        className="font-rajdhani text-sm md:text-base text-gray-400 max-w-sm fade-in-up"
                        style={{ transitionDelay: '0.2s' }}
                    >
                        Cada componente diseñado para superar los límites del rendimiento.
                    </p>
                </div>

                {/* Feature Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {features.map((feat, i) => (
                        <div
                            key={feat.id}
                            className="feature-card fade-in-up p-6"
                            style={{ transitionDelay: `${0.05 + i * 0.08}s` }}
                        >
                            <div className="mb-5 w-14 h-14 flex items-center justify-center border border-red-900/40 bg-black/40 shrink-0">
                                {feat.icon}
                            </div>
                            <h3 className="font-orbitron text-sm lg:text-base font-semibold text-white mb-1">
                                {feat.title}
                            </h3>
                            <p className="font-rajdhani text-xs tracking-widest text-red-500/70 uppercase mb-4">
                                {feat.titleEn}
                            </p>
                            <p className="font-inter text-sm text-gray-400 leading-relaxed">
                                {feat.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
