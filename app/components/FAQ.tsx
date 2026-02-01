"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
    {
        question: "Do you come to me?",
        answer: "Yes! We are a fully mobile detailing service. We bring our own water and power, so we can detail your car at your home, office, or apartment."
    },
    {
        question: "What areas do you serve?",
        answer: "We serve the entire Dallas-Fort Worth metroplex, including Dallas, Plano, Frisco, McKinney, Allen, and surrounding areas."
    },
    {
        question: "How long does a detail take?",
        answer: "It depends on the package. A basic detail takes about 1-2 hours, while a full detail or ceramic coating can take 4+ hours."
    },
    {
        question: "Do I need to provide anything?",
        answer: "Nope! Just unlock the car for us. We handle the rest."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    return (
        <section id="faq" className="py-20 md:py-32 bg-[#0B0B0F] relative">
            <div className="max-w-4xl mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-[#22D3EE] font-bold uppercase tracking-[0.2em] text-xs md:text-sm">Support</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 tracking-tight">
                        Frequently <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]">Asked</span>
                    </h2>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`border border-[#1F2933] rounded-2xl overflow-hidden transition-all duration-300 ${openIndex === index ? 'bg-[#111827] ring-1 ring-[#8B5CF6]/30' : 'bg-[#111827]/30 hover:bg-[#111827]/50'
                                }`}
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full flex justify-between items-center p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] rounded-t-2xl"
                            >
                                <span className={`text-lg font-bold transition-colors ${openIndex === index ? 'text-white' : 'text-[#A1A1AA]'}`}>
                                    {faq.question}
                                </span>
                                <ChevronDown
                                    className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180 text-[#22D3EE]' : 'text-[#1F2933]'}`}
                                    size={24}
                                />
                            </button>
                            <div
                                className={`transition-all duration-300 ease-in-out overflow-hidden ${openIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                                    }`}
                            >
                                <div className="px-6 pb-6 text-[#A1A1AA] text-base md:text-lg leading-relaxed font-light">
                                    {faq.answer}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
