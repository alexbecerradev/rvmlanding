export default function CTA() {
    const handleSubmit = (e) => {
        e.preventDefault()
        alert('Gracias por tu mensaje. Nuestro equipo te contactará pronto.')
    }

    return (
        <section id="contact" className="relative w-full py-24 overflow-hidden bg-[#0a0a0a]">

            {/* Full-bleed red radial glow */}
            <div
                className="absolute inset-0 pointer-events-none"
                style={{
                    background: 'radial-gradient(ellipse 80% 60% at 50% 50%, rgba(229,9,20,0.1) 0%, transparent 70%)',
                }}
            />

            {/* Full-bleed animated grid */}
            <div
                className="absolute inset-0 opacity-20"
                style={{
                    backgroundImage: `
                        linear-gradient(rgba(229,9,20,0.15) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(229,9,20,0.15) 1px, transparent 1px)
                    `,
                    backgroundSize: '50px 50px',
                    animation: 'gridMove 15s linear infinite',
                }}
            />

            {/* Scan line */}
            <div className="scan-line opacity-60" />

            {/* Corner decorations */}
            <div className="hidden sm:block absolute top-8 left-8 w-10 h-10 md:w-12 md:h-12 border-t-2 border-l-2 border-red-600/60" />
            <div className="hidden sm:block absolute top-8 right-8 w-10 h-10 md:w-12 md:h-12 border-t-2 border-r-2 border-red-600/60" />
            <div className="hidden sm:block absolute bottom-8 left-8 w-10 h-10 md:w-12 md:h-12 border-b-2 border-l-2 border-red-600/60" />
            <div className="hidden sm:block absolute bottom-8 right-8 w-10 h-10 md:w-12 md:h-12 border-b-2 border-r-2 border-red-600/60" />

            {/* ── Centered container ── */}
            <div className="relative z-10 section-container">
                {/* Inner content centred within the max-width column */}
                <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6 md:gap-8 w-full">

                    <div className="font-rajdhani text-xs tracking-[0.4em] text-red-500 uppercase fade-in-up flex items-center gap-3 w-full justify-center">
                        <span className="w-6 md:w-8 h-px bg-red-600" />
                        Iniciar contacto
                        <span className="w-6 md:w-8 h-px bg-red-600" />
                    </div>

                    <h2
                        className="font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-white leading-none fade-in-up"
                        style={{ transitionDelay: '0.1s' }}
                    >
                        Encontrá tu
                        <br />
                        <span className="text-red-500 text-glow">próxima moto.</span>
                    </h2>

                    <p
                        className="font-rajdhani text-base md:text-lg lg:text-xl text-gray-400 max-w-md fade-in-up"
                        style={{ transitionDelay: '0.2s' }}
                    >
                        Nuestro equipo de especialistas está listo para ayudarte a elegir la moto perfecta para vos.
                    </p>

                    <div className="hud-sep w-48 md:w-64 fade-in-up" style={{ transitionDelay: '0.3s' }} />

                    <div
                        className="flex flex-col sm:flex-row gap-3 sm:gap-4 fade-in-up w-full sm:w-auto"
                        style={{ transitionDelay: '0.4s' }}
                    >
                        <a
                            href="https://wa.me/549XXXXXXXXX"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-primary py-3 md:py-4 px-6 md:px-8 justify-center w-full sm:w-auto"
                        >
                            <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                            </svg>
                            Hablar por WhatsApp
                        </a>
                        <a
                            href="mailto:contacto@rvmmoto.com.ar"
                            className="btn-ghost py-3 md:py-4 px-6 md:px-8 justify-center w-full sm:w-auto"
                        >
                            Enviar Email
                        </a>
                    </div>

                    <div className="w-full max-w-md mt-8 fade-in-up" style={{ transitionDelay: '0.45s' }}>
                        <p className="font-rajdhani text-xs text-gray-500 mb-4 text-center">O dejanos tu mensaje:</p>
                        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                            <input
                                type="text"
                                placeholder="Tu nombre"
                                required
                                className="w-full bg-black/50 border border-white/10 px-4 py-3 font-inter text-sm text-white placeholder-gray-500 focus:border-red-600 focus:outline-none transition-colors"
                            />
                            <input
                                type="email"
                                placeholder="Tu email"
                                required
                                className="w-full bg-black/50 border border-white/10 px-4 py-3 font-inter text-sm text-white placeholder-gray-500 focus:border-red-600 focus:outline-none transition-colors"
                            />
                            <textarea
                                placeholder="¿Qué moto te interesa?"
                                rows={3}
                                className="w-full bg-black/50 border border-white/10 px-4 py-3 font-inter text-sm text-white placeholder-gray-500 focus:border-red-600 focus:outline-none transition-colors resize-none"
                            />
                            <button
                                type="submit"
                                className="w-full bg-red-600 hover:bg-red-700 text-white font-orbitron text-sm font-bold py-3 px-6 transition-colors"
                            >
                                Enviar Mensaje
                            </button>
                        </form>
                    </div>

                    <p
                        className="font-rajdhani text-xs tracking-widest text-gray-600 uppercase fade-in-up"
                        style={{ transitionDelay: '0.5s' }}
                    >
                        Find your next ride — contacto@rvmmoto.com.ar
                    </p>
                </div>
            </div>
        </section>
    )
}
