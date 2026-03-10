export default function Experience() {
    return (
        <section id="experience" className="relative w-full py-24 overflow-hidden bg-[#0a0a0a]">

            {/* Full-bleed animated grid */}
            <div
                className="absolute inset-0 opacity-30"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(229,9,20,0.08) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(229,9,20,0.08) 1px, transparent 1px)
                    `,
                    backgroundSize: '80px 80px',
                }}
            />

            {/* Full-bleed watermark */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden select-none">
                <span className="font-orbitron text-[18vw] font-black text-white/[0.02] tracking-widest whitespace-nowrap uppercase">
                    RVM
                </span>
            </div>

            {/* Scan line */}
            <div className="scan-line opacity-40" />

            {/* ── Centered container ── */}
            <div className="relative z-10 section-container">
                <div className="max-w-4xl mx-auto text-center flex flex-col items-center gap-8">

                    <div className="section-label fade-in-up justify-center w-full md:w-auto">// Experiencia</div>

                    <blockquote className="fade-in-up" style={{ transitionDelay: '0.1s' }}>
                        <p className="font-orbitron text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                            Cada moto está diseñada para ofrecer{' '}
                            <span className="text-red-500 text-glow">potencia</span>,{' '}
                            <span className="text-red-500 text-glow">control</span>{' '}
                            y{' '}
                            <span className="text-white">libertad</span>{' '}
                            en cualquier camino.
                        </p>
                    </blockquote>

                    <p
                        className="font-rajdhani text-sm md:text-base lg:text-lg text-gray-500 italic fade-in-up"
                        style={{ transitionDelay: '0.2s' }}
                    >
                        "Every motorcycle is engineered for power, control and freedom on any road."
                    </p>

                    <div className="hud-sep w-48 fade-in-up" style={{ transitionDelay: '0.3s' }} />

                    <div
                        className="grid grid-cols-3 gap-6 md:gap-12 w-full max-w-lg mx-auto fade-in-up"
                        style={{ transitionDelay: '0.4s' }}
                    >
                        {[
                            { label: 'Potencia máx.', value: '70 HP', sub: 'Tekken 500' },
                            { label: 'Velocidad máx.', value: '195 km/h', sub: 'Tekken 500' },
                            { label: 'Par motor', value: '48 Nm', sub: 'Rally 450' },
                        ].map(({ label, value, sub }) => (
                            <div key={label} className="flex flex-col items-center gap-1">
                                <span className="font-rajdhani text-[9px] md:text-[10px] tracking-[0.2em] text-gray-500 uppercase text-center">{label}</span>
                                <span className="font-orbitron text-xl md:text-2xl lg:text-3xl font-bold text-white">{value}</span>
                                <span className="font-rajdhani text-[9px] tracking-widest text-red-500/70 uppercase">{sub}</span>
                            </div>
                        ))}
                    </div>

                    <a
                        href="#models"
                        className="btn-primary fade-in-up w-full sm:w-auto justify-center"
                        style={{ transitionDelay: '0.5s' }}
                    >
                        Descubrir modelos
                    </a>
                </div>
            </div>
        </section>
    )
}
