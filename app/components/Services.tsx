import { Droplets, Sparkles, CarFront, Brush, Sun, Eye, Shield } from "lucide-react";

// Featured Ceramic Coating Section
function FeaturedService() {
    return (
        <div className="mb-16 md:mb-24 relative overflow-hidden rounded-2xl bg-[#111827] border border-[#1F2933] shadow-2xl group">
            <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6]/10 via-transparent to-transparent opacity-100 transition-opacity duration-700" />
            <div className="grid grid-cols-1 lg:grid-cols-2">
                <div className="h-64 lg:h-auto overflow-hidden relative">
                    <img
                        src="https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=1974"
                        alt="Ceramic Coating Processing"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#0B0B0F]/80 to-transparent lg:bg-gradient-to-t lg:from-[#0B0B0F]/50" />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-2 mb-4">
                        <Shield className="text-[#22D3EE] animate-pulse" size={20} />
                        <span className="text-[#22D3EE] font-bold uppercase tracking-widest text-xs md:text-sm">Premium Protection</span>
                    </div>
                    <h3 className="text-3xl lg:text-4xl font-bold text-white mb-6">System X Ceramic Coating</h3>
                    <p className="text-[#A1A1AA] mb-8 leading-relaxed text-sm md:text-base">
                        The ultimate protection for your vehicle. Our ceramic coating bonds with your paint at a molecular level, providing years of gloss, hydrophobicity, and resistance to environmental damage.
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4 mb-8 text-[#A1A1AA] text-sm md:text-base">
                        <li className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-[#1F2933] flex items-center justify-center text-[#22D3EE] text-xs">✓</span>
                            High Gloss Finish
                        </li>
                        <li className="flex items-center gap-3">
                            <span className="w-6 h-6 rounded-full bg-[#1F2933] flex items-center justify-center text-[#22D3EE] text-xs">✓</span>
                            9H Hardness
                        </li>
                    </ul>
                    <a href="#contact" className="inline-block px-8 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] text-white font-bold rounded-lg hover:shadow-glow-purple transition-all text-center">
                        Get Coating Estimate
                    </a>
                </div>
            </div>
        </div>
    );
}

const services = [
    { name: "Full Detail", icon: Sparkles, desc: "Complete interior & exterior restoration." },
    { name: "Interior Details", icon: CarFront, desc: "Deep cleaning, shampooing & leather care." },
    { name: "Exterior Details", icon: Droplets, desc: "Hand wash, clay bar & decontamination." },
    { name: "Paint Correction", icon: Brush, desc: "Remove swirls & scratches for mirror finish." },
    { name: "Waxing", icon: Sun, desc: "Premium carnauba wax for deep shine." },
    { name: "Headlight Restoration", icon: Eye, desc: "Restore clarity for safety & looks." },
    { name: "PPC (Paint Protection)", icon: Shield, desc: "Invisible film against rock chips." },
];

export default function Services() {
    return (
        <section id="services" className="py-20 md:py-32 bg-[#0B0B0F] relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 relative z-10">

                <div className="text-center mb-16">
                    <span className="text-[#22D3EE] font-bold uppercase tracking-widest text-xs md:text-sm">Our Expertise</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 tracking-tight">
                        Premium Auto <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]">Solutions</span>
                    </h2>
                </div>

                {/* Featured Section */}
                <FeaturedService />

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <div
                            key={index}
                            className="bg-[#111827] border border-[#1F2933] p-8 rounded-2xl hover:border-[#8B5CF6]/50 transition-all hover:-translate-y-1 group cursor-pointer"
                        >
                            <div className="w-14 h-14 rounded-xl bg-[#1F2933] flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg">
                                <service.icon size={28} className="text-[#A1A1AA] group-hover:text-[#22D3EE] transition-colors" />
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">
                                {service.name}
                            </h3>
                            <p className="text-[#A1A1AA] text-sm leading-relaxed">
                                {service.desc}
                            </p>
                            <div className="mt-6 flex items-center text-sm font-bold text-[#8B5CF6] opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0">
                                Book Now →
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
