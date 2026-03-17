const testimonials = [
    {
        id: 1,
        name: 'Martín Rodriguez',
        role: 'Propietario Tekken 500',
        text: 'La potencia y el diseño de la Tekken 500 superaron mis expectativas. El servicio postventa es excelente.',
        rating: 5,
    },
    {
        id: 2,
        name: 'Carolina Sánchez',
        role: 'Propietaria V400',
        text: 'La mejor inversión que hice. La V400 me acompaña en todas mis aventuras. Calidad precio inigualable.',
        rating: 5,
    },
    {
        id: 3,
        name: 'Lucas Fernández',
        role: 'Concesionario Oficial',
        text: 'Representamos RVM hace 5 años y la satisfacción de nuestros clientes no para de crecer. Máquina.',
        rating: 5,
    },
]

export default function Testimonials() {
    return (
        <section id="testimonials" className="relative w-full py-24 bg-[#0a0a0a] overflow-hidden">
            <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, #E50914, transparent)' }}
            />

            <div className="section-container">
                <div className="text-center mb-12">
                    <div className="section-label fade-in-up">// Testimonios</div>
                    <h2
                        className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-3 fade-in-up"
                        style={{ transitionDelay: '0.1s' }}
                    >
                        Lo que dicen nuestros clientes
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {testimonials.map((t, i) => (
                        <div
                            key={t.id}
                            className="bg-black/50 border border-white/5 p-6 fade-in-up hover:border-red-600/30 transition-colors"
                            style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
                        >
                            <div className="flex gap-1 mb-4">
                                {[...Array(t.rating)].map((_, j) => (
                                    <svg key={j} className="w-4 h-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>
                            <p className="font-inter text-gray-300 mb-4 leading-relaxed">"{t.text}"</p>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-red-600/20 flex items-center justify-center">
                                    <span className="font-orbitron text-sm font-bold text-red-500">{t.name.charAt(0)}</span>
                                </div>
                                <div>
                                    <p className="font-orbitron text-sm font-bold text-white">{t.name}</p>
                                    <p className="font-rajdhani text-xs text-gray-500">{t.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
