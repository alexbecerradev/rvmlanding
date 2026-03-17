export default function SocialProof() {
    const partners = [
        { name: 'YPF', alt: 'YPF' },
        { name: 'Shell', alt: 'Shell' },
        { name: 'Michelin', alt: 'Michelin' },
        { name: 'Brembo', alt: 'Brembo' },
        { name: 'Bosch', alt: 'Bosch' },
    ]

    return (
        <section className="relative w-full py-12 bg-[#0a0a0a] border-y border-white/5">
            <div className="section-container">
                <p className="text-center font-rajdhani text-xs tracking-[0.3em] text-gray-500 uppercase mb-8">
                    Red de concesionarios y socios estratégicos
                </p>
                <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
                    {partners.map((partner) => (
                        <div
                            key={partner.name}
                            className="flex items-center gap-2 grayscale opacity-40 hover:grayscale-0 hover:opacity-80 transition-all duration-300"
                        >
                            <div className="w-10 h-10 flex items-center justify-center border border-red-600/30 rounded">
                                <span className="font-orbitron text-xs font-bold text-red-500">{partner.name.charAt(0)}</span>
                            </div>
                            <span className="font-orbitron text-sm font-bold text-gray-400">{partner.name}</span>
                        </div>
                    ))}
                </div>
                <div className="text-center mt-10">
                    <div className="inline-flex items-center gap-3 px-4 py-2 bg-red-900/10 border border-red-600/20 rounded">
                        <span className="font-orbitron text-lg font-bold text-red-500">120+</span>
                        <span className="font-rajdhani text-sm text-gray-400">Concesionarios en todo el país</span>
                    </div>
                </div>
            </div>
        </section>
    )
}
