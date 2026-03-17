import { useState } from 'react'

const faqs = [
    {
        question: '¿Cuáles son los métodos de pago disponibles?',
        answer: 'Aceptamos efectivo, transferencia bancaria, tarjetas de crédito y débito, y financing a través de nuestros concesionarios oficiales.',
    },
    {
        question: '¿Qué garantía incluyen las motos RVM?',
        answer: 'Todas nuestras motos incluyen garantía de 2 años o 20,000 km, lo que ocurra primero, con cobertura en todo el país.',
    },
    {
        question: '¿Dónde puedo realizar el service de mi moto?',
        answer: 'Contamos con más de 120 concesionarios oficiales en todo el país. También ofrecemos servicio a domicilio en zonas metropolitanas.',
    },
    {
        question: '¿Las motos vienen con kit de herramientas?',
        answer: 'Sí, todas las motos RVM incluyen un kit de herramientas básico, manual de usuario y todos los accesorios de fábrica.',
    },
    {
        question: '¿Ofrecen pruebas de manejo?',
        answer: 'Sí, puedes solicitar una prueba de manejo en cualquiera de nuestros concesionarios. Agenda tu cita contactándonos por WhatsApp.',
    },
]

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState(0)

    return (
        <section className="relative w-full py-24 bg-[#0a0a0a] overflow-hidden">
            <div className="section-container">
                <div className="text-center mb-12">
                    <div className="section-label fade-in-up">// Preguntas Frecuentes</div>
                    <h2
                        className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-3 fade-in-up"
                        style={{ transitionDelay: '0.1s' }}
                    >
                        ¿Tenés dudas?
                    </h2>
                </div>

                <div className="max-w-2xl mx-auto">
                    {faqs.map((faq, i) => (
                        <div
                            key={i}
                            className="border-b border-white/10 fade-in-up"
                            style={{ transitionDelay: `${0.1 + i * 0.05}s` }}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === i ? -1 : i)}
                                className="w-full py-5 flex items-center justify-between text-left group"
                            >
                                <span className="font-orbitron text-sm md:text-base font-semibold text-white group-hover:text-red-500 transition-colors">
                                    {faq.question}
                                </span>
                                <span className={`ml-4 text-red-500 transition-transform duration-300 ${openIndex === i ? 'rotate-180' : ''}`}>
                                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </span>
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-300 ${
                                    openIndex === i ? 'max-h-40 pb-5' : 'max-h-0'
                                }`}
                            >
                                <p className="font-inter text-sm text-gray-400 leading-relaxed">{faq.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
