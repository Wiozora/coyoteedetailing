import { Phone, Instagram, MapPin, Mail, Send } from "lucide-react";

export default function Contact() {
    return (
        <section id="contact" className="py-20 md:py-32 bg-[#0B0B0F] relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#8B5CF6]/5 rounded-full blur-[100px]" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">

                    {/* Contact Info */}
                    <div className="flex flex-col justify-center">
                        <span className="text-[#22D3EE] font-bold uppercase tracking-widest text-xs md:text-sm mb-4 block">Ready To Book?</span>
                        <h2 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter leading-none">
                            Let's Make It <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]">Shine.</span>
                        </h2>
                        <p className="text-lg md:text-xl text-[#A1A1AA] font-light mb-12 max-w-lg">
                            Call us directly or fill out the form for a fast quote. We serve the entire DFW metroplex.
                        </p>

                        <div className="space-y-10">
                            <div className="group">
                                <p className="text-[#A1A1AA] text-xs font-bold uppercase tracking-widest mb-3">Call or Text Us</p>
                                <a href="tel:4699993453" className="flex items-center gap-4 text-3xl sm:text-4xl md:text-5xl font-bold text-white hover:text-[#22D3EE] transition-colors">
                                    <Phone className="w-8 h-8 md:w-12 md:h-12 text-[#22D3EE]" />
                                    469-999-3453
                                </a>
                            </div>

                            <div className="flex gap-4">
                                <a href="https://instagram.com/coyote_detailing18" target="_blank" className="p-4 rounded-xl bg-[#111827] border border-[#1F2933] hover:border-[#8B5CF6]/50 hover:bg-[#111827]/80 transition-all flex items-center justify-center">
                                    <Instagram size={24} className="text-white" />
                                </a>
                                <a href="mailto:info@coyoteedetailing.com" className="p-4 rounded-xl bg-[#111827] border border-[#1F2933] hover:border-[#22D3EE]/50 hover:bg-[#111827]/80 transition-all flex items-center justify-center">
                                    <Mail size={24} className="text-white" />
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-[#111827]/80 backdrop-blur-xl border border-[#1F2933] p-8 md:p-12 rounded-2xl shadow-2xl relative">
                        <div className="absolute top-0 right-12 w-24 h-[2px] bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent" />

                        <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-3">
                            <Send size={24} className="text-[#22D3EE]" />
                            Get a Quote
                        </h3>
                        <form className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-[#A1A1AA] text-[10px] font-bold uppercase tracking-widest">Full Name</label>
                                    <input type="text" className="w-full bg-[#0B0B0F]/50 border border-[#1F2933] rounded-lg p-4 text-white focus:outline-none focus:border-[#8B5CF6]/50 transition-all placeholder:text-[#374151]" placeholder="John Doe" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-[#A1A1AA] text-[10px] font-bold uppercase tracking-widest">Phone Number</label>
                                    <input type="tel" className="w-full bg-[#0B0B0F]/50 border border-[#1F2933] rounded-lg p-4 text-white focus:outline-none focus:border-[#8B5CF6]/50 transition-all placeholder:text-[#374151]" placeholder="(469) 999-3453" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[#A1A1AA] text-[10px] font-bold uppercase tracking-widest">Service</label>
                                <select className="w-full bg-[#0B0B0F]/50 border border-[#1F2933] rounded-lg p-4 text-white focus:outline-none focus:border-[#8B5CF6]/50 transition-all appearance-none cursor-pointer">
                                    <option className="bg-[#111827]">Ceramic Coating</option>
                                    <option className="bg-[#111827]">Full Detail Package</option>
                                    <option className="bg-[#111827]">Paint Correction</option>
                                    <option className="bg-[#111827]">Interior Only</option>
                                </select>
                            </div>

                            <div className="space-y-2">
                                <label className="text-[#A1A1AA] text-[10px] font-bold uppercase tracking-widest">Notes</label>
                                <textarea rows={4} className="w-full bg-[#0B0B0F]/50 border border-[#1F2933] rounded-lg p-4 text-white focus:outline-none focus:border-[#8B5CF6]/50 transition-all placeholder:text-[#374151] resize-none" placeholder="Car model, year, and specific needs..."></textarea>
                            </div>

                            <button className="w-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] text-white font-bold text-lg py-5 rounded-lg hover:shadow-glow-purple hover:scale-[1.01] active:scale-[0.98] transition-all uppercase tracking-widest">
                                Submit Request
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}
