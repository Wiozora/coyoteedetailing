const services = [
    { name: "Full Detail", icon: "✨" },
    { name: "Interior Details", icon: "💺" },
    { name: "Exterior Details", icon: "🚗" },
    { name: "Ceramic Coating", icon: "🛡️" },
    { name: "Paint Correction", icon: "🔧" },
    { name: "Waxing", icon: "🧼" },
    { name: "Headlight Restoration", icon: "💡" },
    { name: "PPC (Paint Protection)", icon: "🛡️" },
];

export default function Services() {
    return (
        <section id="services" className="py-20 bg-black border-b-2 border-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-black text-white uppercase text-center mb-16 tracking-tight">
                    Our <span className="text-neon-blue">Services</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-stone-900 border-2 border-white p-6 shadow-neo hover:shadow-neo-green transition-all hover:-translate-y-1 flex flex-col items-center text-center group"
                        >
                            <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                {service.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white uppercase tracking-wide">
                                {service.name}
                            </h3>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
