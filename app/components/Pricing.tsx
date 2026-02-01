const plans = [
    {
        name: "Basic",
        price: "$99",
        features: ["Exterior Wash", "Wheel Cleaning", "Vacuum Interior", "Window Cleaning"],
        highlight: false
    },
    {
        name: "Standard",
        price: "$189",
        features: ["Basic +", "Hand Wax", "Interior Shampoo", "Leather Conditioning", "Tire Shine"],
        highlight: true,
        tag: "Most Popular"
    },
    {
        name: "Premium",
        price: "$299",
        features: ["Standard +", "Clay Bar Treatment", "Engine Bay Detail", "Odor Removal", "Ceramic Sealant"],
        highlight: false
    },
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-20 md:py-32 bg-[#0B0B0F] relative">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16 md:mb-24">
                    <span className="text-[#22D3EE] font-bold uppercase tracking-[0.2em] text-xs md:text-sm">Pricing Plans</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 tracking-tight">
                        Simple <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]">Pricing</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative p-8 rounded-2xl transition-all duration-300 group ${plan.highlight
                                    ? 'bg-[#111827] border-2 border-[#8B5CF6] shadow-2xl md:-translate-y-4 scale-105 z-10'
                                    : 'bg-[#111827]/50 border border-[#1F2933] hover:border-[#8B5CF6]/50'
                                }`}
                        >
                            {plan.tag && (
                                <span className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg uppercase tracking-wider">
                                    {plan.tag}
                                </span>
                            )}

                            <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                            <div className="flex items-baseline gap-1 mb-6">
                                <span className="text-4xl md:text-5xl font-bold text-white tracking-tight">{plan.price}</span>
                                <span className="text-[#A1A1AA] text-sm font-medium">/service</span>
                            </div>

                            <ul className="mb-10 space-y-4">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center text-[#A1A1AA] text-sm md:text-base">
                                        <span className={`w-5 h-5 rounded-full flex items-center justify-center mr-3 flex-shrink-0 ${plan.highlight ? 'bg-[#8B5CF6] text-white' : 'bg-[#1F2933] text-[#22D3EE]'
                                            }`}>
                                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        </span>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="#contact"
                                className={`block w-full text-center py-4 rounded-xl font-bold transition-all ${plan.highlight
                                        ? 'bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE] text-white shadow-glow-purple scale-105'
                                        : 'bg-[#1F2933] text-white hover:bg-[#1F2933]/80'
                                    }`}
                            >
                                Choose {plan.name}
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
