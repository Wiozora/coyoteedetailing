import Link from "next/link";
import { Instagram, Send, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-[#0B0B0F] pt-20 pb-10 border-t border-[#1F2933]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">

                    {/* Brand Info */}
                    <div className="space-y-6">
                        <Link href="#home" className="flex items-center gap-3">
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] rounded-full opacity-50 blur-[2px] group-hover:blur-[8px] transition-all" />
                                <img src="/logo.jpg" alt="Coyotee Detailing" className="relative h-20 w-20 rounded-full object-cover border border-white/20" />
                            </div>

                        </Link>
                        <p className="text-[#A1A1AA] text-sm leading-relaxed max-w-xs">
                            Providing the DFW metroplex with premium mobile detailing, ceramic coatings, and car care services that reflect our faith and commitment to excellence.
                        </p>
                        <div className="flex gap-4">
                            <a href="https://instagram.com/coyote_detailing18" target="_blank" className="w-10 h-10 rounded-lg bg-[#111827] border border-[#1F2933] flex items-center justify-center text-white hover:border-[#8B5CF6]/50 transition-colors">
                                <Instagram size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><a href="#home" className="text-[#A1A1AA] hover:text-[#22D3EE] transition-colors text-sm">Home</a></li>
                            <li><a href="#about" className="text-[#A1A1AA] hover:text-[#22D3EE] transition-colors text-sm">About Us</a></li>
                            <li><a href="#services" className="text-[#A1A1AA] hover:text-[#22D3EE] transition-colors text-sm">Our Services</a></li>
                            <li><a href="#gallery" className="text-[#A1A1AA] hover:text-[#22D3EE] transition-colors text-sm">Masterpiece Gallery</a></li>
                            <li><a href="#pricing" className="text-[#A1A1AA] hover:text-[#22D3EE] transition-colors text-sm">Pricing Plans</a></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Phone size={18} className="text-[#22D3EE] flex-shrink-0 mt-1" />
                                <a href="tel:4699993453" className="text-[#A1A1AA] hover:text-white transition-colors text-sm italic">469-999-3453</a>
                            </li>
                            <li className="flex items-start gap-3">
                                <Mail size={18} className="text-[#8B5CF6] flex-shrink-0 mt-1" />
                                <a href="mailto:info@coyoteedetailing.com" className="text-[#A1A1AA] hover:text-white transition-colors text-sm">info@coyoteedetailing.com</a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin size={18} className="text-[#22D3EE] flex-shrink-0 mt-1" />
                                <span className="text-[#A1A1AA] text-sm">Serving DFW & Surrounding Areas</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter/Quote CTA */}
                    <div>
                        <h3 className="text-white font-bold mb-6 uppercase tracking-widest text-xs">Stay Updated</h3>
                        <p className="text-[#A1A1AA] text-sm mb-6 font-light">
                            Get car care tips and exclusive offers delivered to your inbox.
                        </p>
                        <form className="relative group">
                            <input
                                type="email"
                                placeholder="Your Email"
                                className="w-full bg-[#111827] border border-[#1F2933] rounded-lg p-3 text-sm text-white focus:outline-none focus:border-[#8B5CF6]/50 transition-all placeholder:text-[#374151]"
                            />
                            <button className="absolute right-2 top-2 h-8 w-8 rounded-md bg-[#22D3EE] flex items-center justify-center text-[#0B0B0F] hover:bg-[#8B5CF6] hover:text-white transition-all">
                                <Send size={14} />
                            </button>
                        </form>
                    </div>

                </div>

                <div className="pt-10 border-t border-[#1F2933] flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-[#374151] text-xs">
                        © {new Date().getFullYear()} Coyotee Detailing. All rights reserved.
                    </p>
                    <div className="flex gap-8">
                        <a href="#" className="text-[#374151] hover:text-[#A1A1AA] transition-colors text-[10px] uppercase font-bold tracking-widest">Privacy Policy</a>
                        <a href="#" className="text-[#374151] hover:text-[#A1A1AA] transition-colors text-[10px] uppercase font-bold tracking-widest">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
