import { ShieldCheck, Leaf, Truck } from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-20 md:py-32 bg-[#0B0B0F] relative overflow-hidden">
            {/* Decorative Glow */}
            <div className="absolute top-0 left-0 w-[300px] h-[300px] md:w-[600px] md:h-[600px] bg-[#8B5CF6]/5 rounded-full blur-[80px] md:blur-[120px] -translate-x-1/2 -translate-y-1/2" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="text-center mb-16 md:mb-24">
                    <span className="text-[#22D3EE] font-bold uppercase tracking-[0.2em] text-xs md:text-sm">About Us</span>
                    <h2 className="text-4xl md:text-6xl font-bold text-white mt-4 tracking-tight">
                        Excellence in Every <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]">Detail</span>
                    </h2>
                    <p className="text-[#A1A1AA] mt-6 text-lg max-w-2xl mx-auto">We are Built on Trust & Honor</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    {/* Left: Image with Glow */}
                    <div className="relative order-2 lg:order-1">
                        <div className="absolute -inset-4 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] rounded-[2rem] opacity-10 blur-2xl" />
                        <div className="relative rounded-2xl overflow-hidden border border-[#1F2933] shadow-2xl">
                            <img
                                src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=1000&auto=format&fit=crop"
                                alt="Detailing Process"
                                className="w-full h-[350px] md:h-[500px] object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0F]/60 via-transparent to-transparent" />
                        </div>
                    </div>

                    {/* Right: Content */}
                    <div className="order-1 lg:order-2">
                        <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-tight">
                            Bringing <span className="text-[#22D3EE]">Peace Of Mind</span> <br className="hidden md:block" /> To You
                        </h3>

                        <p className="text-[#A1A1AA] text-lg leading-relaxed mb-10">
                            At Coyotee Detailing, peace of mind drives everything we do. From eco-safe products to careful craftsmanship, we ensure your vehicle — and your day — stays calm, clean, and worry-free.
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-8">
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-[#111827] border border-[#1F2933] flex items-center justify-center group-hover:border-[#8B5CF6]/50 transition-colors">
                                    <Leaf className="text-[#8B5CF6]" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold">Eco-Friendly</h4>
                                    <p className="text-[#A1A1AA] text-sm">Safe for you and the car</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-[#111827] border border-[#1F2933] flex items-center justify-center group-hover:border-[#22D3EE]/50 transition-colors">
                                    <ShieldCheck className="text-[#22D3EE]" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold">Fully Insured</h4>
                                    <p className="text-[#A1A1AA] text-sm">Your vehicle is protected</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 flex-shrink-0 rounded-xl bg-[#111827] border border-[#1F2933] flex items-center justify-center group-hover:border-[#8B5CF6]/50 transition-colors">
                                    <Truck className="text-[#8B5CF6]" size={24} />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold">Mobile Service</h4>
                                    <p className="text-[#A1A1AA] text-sm">We come to your location</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
