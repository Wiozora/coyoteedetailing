export default function About() {
    return (
        <section id="about" className="py-20 bg-neon-green border-b-2 border-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-4xl md:text-5xl font-black text-black uppercase mb-8 tracking-tight drop-shadow-[2px_2px_0px_rgba(255,255,255,1)]">
                    About <span className="text-white">Us</span>
                </h2>
                <div className="bg-black border-2 border-white p-8 shadow-neo text-left transform rotate-1 hover:rotate-0 transition-transform duration-300">
                    <p className="text-lg md:text-xl text-white font-bold leading-relaxed mb-4">
                        Coyotee Detailing is Dallas's premier mobile detailing service. We bring the shine to you, whether you're at home or work.
                    </p>
                    <p className="text-lg md:text-xl text-gray-300 font-medium leading-relaxed">
                        Serving the entire DFW metroplex including McKinney, Frisco, Plano, and Dallas. We specialize in transforming your vehicle with high-end techniques and premium products, ensuring it looks better than the day you bought it.
                    </p>
                </div>
            </div>
        </section>
    );
}
