export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-stone-900 border-b-2 border-white">
            {/* Background with slight overlay */}
            <div className="absolute inset-0 z-0 opacity-50 bg-[url('https://images.unsplash.com/photo-1601362840469-51e4d8d587b1?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale" />

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h1 className="text-5xl md:text-7xl font-black text-white uppercase mb-6 tracking-tighter drop-shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                    Mobile Car <span className="text-neon-green">Detailing</span>
                    <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                        In Dallas
                    </span>
                </h1>

                <p className="mt-4 text-xl md:text-2xl text-gray-200 font-bold max-w-2xl mx-auto mb-10 bg-black/50 p-2 border border-white/20 backdrop-blur-sm">
                    Professional detailing at your doorstep. Serving Dallas, McKinney, Frisco, and surrounding areas.
                </p>

                <a
                    href="#contact"
                    className="inline-block bg-neon-green text-black font-black text-xl py-4 px-10 border-2 border-white shadow-neo hover:shadow-neo-hover hover:translate-x-[2px] hover:translate-y-[2px] transition-all uppercase transform"
                >
                    Book Now
                </a>
            </div>
        </section>
    );
}
