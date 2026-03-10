import motoTekken500 from '../assets/moto_tekken500.png'
import motoTekken250 from '../assets/moto_tekken250.png'
import motoV400 from '../assets/moto_v400.png'
import motoRally450 from '../assets/moto_rally450.png'

const models = [
    {
        id: 'tekken-500',
        name: 'Tekken 500',
        tag: 'SPORT • 500cc',
        desc: 'El máximo exponente de potencia y precisión. Motor bicilíndrico, suspensión de competición y estética agresiva.',
        img: motoTekken500,
    },
    {
        id: 'tekken-250',
        name: 'Tekken 250',
        tag: 'SPORT • 250cc',
        desc: 'Linaje deportivo en formato más ágil. Ideal para dominar la ciudad y el asfalto con estilo.',
        img: motoTekken250,
    },
    {
        id: 'v400',
        name: 'V400',
        tag: 'ADVENTURE • 400cc',
        desc: 'Versatilidad extrema para todo terreno. Tracción precisa y confort avanzado para la ruta y la aventura.',
        img: motoV400,
    },
    {
        id: 'rally-450',
        name: 'Rally 450',
        tag: 'OFF-ROAD • 450cc',
        desc: 'Nacida para la tierra. Suspensión de carrera, motor de alta compresión y diseño inspirado en el rally raid.',
        img: motoRally450,
    },
]

export default function Models() {
    return (
        <section id="models" className="relative w-full py-24 bg-[#0a0a0a] overflow-hidden">

            {/* Full-bleed top accent line */}
            <div
                className="absolute top-0 left-0 right-0 h-px"
                style={{ background: 'linear-gradient(90deg, transparent, #E50914, transparent)' }}
            />

            {/* ── Centered container ── */}
            <div className="section-container">

                {/* Section header */}
                <div className="mb-12 flex flex-col gap-3">
                    <div className="section-label fade-in-up">// Catálogo</div>
                    <h2
                        className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-white fade-in-up"
                        style={{ transitionDelay: '0.1s' }}
                    >
                        Nuestros Modelos
                    </h2>
                    <p
                        className="font-rajdhani text-sm md:text-base text-gray-400 max-w-xl fade-in-up"
                        style={{ transitionDelay: '0.2s' }}
                    >
                        Cada modelo es una declaración de intención. Elige la tuya.
                    </p>
                </div>

                {/* Cards grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
                    {models.map((model, i) => (
                        <div
                            key={model.id}
                            className="model-card fade-in-up group flex flex-col h-full"
                            style={{ transitionDelay: `${0.1 + i * 0.1}s` }}
                        >
                            {/* Image */}
                            <div className="card-img relative overflow-hidden bg-black">
                                <img
                                    src={model.img}
                                    alt={model.name}
                                    className="w-full h-48 object-cover"
                                    loading="lazy"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#0e0e0e] via-transparent to-transparent" />
                                <span className="absolute top-3 left-3 font-rajdhani text-[10px] tracking-widest font-semibold text-red-500 bg-black/80 px-2 py-1 uppercase">
                                    {model.tag}
                                </span>
                            </div>

                            {/* Content — p-5 ensures text has proper inner spacing */}
                            <div className="p-5 flex flex-col gap-3 flex-1 justify-between">
                                <div className="flex flex-col gap-2">
                                    <h3 className="font-orbitron text-base lg:text-lg font-bold text-white group-hover:text-red-400 transition-colors">
                                        {model.name}
                                    </h3>
                                    <p className="font-inter text-sm text-gray-400 leading-relaxed">
                                        {model.desc}
                                    </p>
                                </div>
                                <a
                                    href="#contact"
                                    className="inline-flex items-center gap-2 font-rajdhani text-sm font-semibold tracking-wider uppercase text-red-500 hover:text-white transition-colors group/link mt-2"
                                >
                                    Ver más
                                    <svg
                                        className="w-3.5 h-3.5 group-hover/link:translate-x-1 transition-transform"
                                        viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
                                    >
                                        <path d="M5 12h14M12 5l7 7-7 7" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
