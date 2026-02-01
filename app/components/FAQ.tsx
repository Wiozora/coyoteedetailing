import { useState } from "react";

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

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section id="faq" className="py-20 bg-stone-900 border-b-2 border-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-black text-white uppercase text-center mb-16 tracking-tight">
                    FAQ
                </h2>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border-2 border-white bg-black shadow-neo"
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                            >
                                <span className="text-xl font-bold text-white uppercase">{faq.question}</span>
                                <span className={`text-2xl font-black text-neon-green transform transition-transform ${openIndex === index ? 'rotate-180' : ''}`}>
                                    ▼
                                </span>
                            </button>
                            {openIndex === index && (
                                <div className="p-6 pt-0 border-t-2 border-white/20">
                                    <p className="text-gray-300 font-medium leading-relaxed">
                                        {faq.answer}
                                    </p>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
