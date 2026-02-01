"use client";

import { X, Zap, CheckCircle } from "lucide-react";

export default function Hero() {
    return (
        <section id="home" className="relative min-h-screen w-full overflow-hidden bg-black font-sans flex flex-col">

            {/* Video Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-black/60 z-10" />
                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover opacity-80"
                >
                    <source src="/hero.mp4" type="video/mp4" />
                    Your browser does not support the video tag.
                </video>
            </div>

            <div className="relative z-20 flex-grow max-w-[1400px] mx-auto px-6 flex flex-col justify-center items-center text-center pt-32 pb-64 md:pb-48">

                {/* Main Heading */}
                <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold text-white tracking-tight leading-[1.1] drop-shadow-2xl">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]">The Foundation</span>
                    <br />
                    Of What We Do Is
                    <br />
                    Driven By <span className="text-white">Our Faith</span>
                </h1>

                <p className="mt-8 text-lg md:text-xl text-[#A1A1AA] italic font-medium px-4">
                    "We Treat Every Car Like It's Our Own." - <span className="not-italic font-bold text-white">Coyotee Detailing</span>
                </p>

                <p className="mt-4 text-[#A1A1AA] max-w-2xl text-base md:text-lg px-4">
                    From deep interior cleans to flawless finishes, we bring care, craftsmanship, and consistency to every detail.
                </p>

                <div className="mt-10 flex flex-col sm:flex-row gap-4 w-full sm:w-auto px-6">
                    <a href="#contact" className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] text-white font-bold text-lg rounded-md shadow-[0_0_20px_rgba(139,92,246,0.4)] hover:shadow-[0_0_30px_rgba(34,211,238,0.6)] hover:scale-105 transition-all text-center">
                        Get a Free Quote
                    </a>
                    <a href="#services" className="w-full sm:w-auto px-10 py-4 bg-transparent border-2 border-[#1F2933] hover:border-[#8B5CF6] text-white font-bold text-lg rounded-md transition-all text-center">
                        Explore Services
                    </a>
                </div>
            </div>

            {/* Bottom Stats Bar */}
            <div className="relative md:absolute bottom-0 w-full z-20 bg-gradient-to-t from-[#0B0B0F] via-[#0B0B0F]/90 to-transparent pb-12 pt-12 md:pt-20">
                <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                        { num: "2+", label: "Years Experience" },
                        { num: "50+", label: "Vehicles Serviced" },
                        { num: "50+", label: "Happy Customers" },
                        { num: "7+", label: "Service Areas" }
                    ].map((stat, i) => (
                        <div key={i} className="bg-[#111827]/80 backdrop-blur-sm border border-[#1F2933] rounded-xl p-4 md:p-6 text-center shadow-2xl hover:border-[#8B5CF6]/50 transition-colors">
                            <div className="text-2xl md:text-4xl font-bold text-[#22D3EE] mb-1">{stat.num}</div>
                            <div className="text-[#A1A1AA] text-[10px] md:text-sm font-medium uppercase tracking-wide">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
