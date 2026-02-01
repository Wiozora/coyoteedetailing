const plans = [
    {
        name: "Basic",
        price: "$99",
        features: ["Exterior Wash", "Wheel Cleaning", "Vacuum Interior", "Window Cleaning"],
        color: "bg-white",
        textColor: "text-black",
        buttonColor: "bg-black text-white"
    },
    {
        name: "Standard",
        price: "$189",
        features: ["Basic +", "Hand Wax", "Interior Shampoo", "Leather Conditioning", "Tire Shine"],
        color: "bg-neon-blue",
        textColor: "text-black",
        buttonColor: "bg-black text-white"
    },
    {
        name: "Premium",
        price: "$299",
        features: ["Standard +", "Clay Bar Treatment", "Engine Bay Detail", "Odor Removal", "Ceramic Sealant"],
        color: "bg-neon-green",
        textColor: "text-black",
        buttonColor: "bg-black text-white"
    }
];

export default function Pricing() {
    return (
        <section id="pricing" className="py-20 bg-stone-900 border-b-2 border-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-black text-white uppercase text-center mb-16 tracking-tight">
                    Pricing <span className="text-neon-green">Plans</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {plans.map((plan, index) => (
                        <div
                            key={index}
                            className={`relative border-2 border-white p-8 shadow-neo hover:shadow-neo-hover transition-transform hover:-translate-y-2 flex flex-col ${plan.color} ${plan.textColor}`}
                        >
                            <h3 className="text-3xl font-black uppercase mb-2">{plan.name}</h3>
                            <div className="text-5xl font-black mb-6">{plan.price}</div>

                            <ul className="mb-8 flex-grow space-y-3 font-bold">
                                {plan.features.map((feature, idx) => (
                                    <li key={idx} className="flex items-center">
                                        <span className="mr-2 text-xl">•</span> {feature}
                                    </li>
                                ))}
                            </ul>

                            <a
                                href="#contact"
                                className={`block w-full text-center py-4 font-black uppercase border-2 border-black hover:bg-white hover:text-black transition-colors ${plan.buttonColor}`}
                            >
                                Choose {plan.name}
                            </a>
                        </div>
                    ))}
                </div>
                <p className="text-center text-gray-400 mt-10 font-bold">* Prices may vary based on vehicle size and condition.</p>
            </div>
        </section>
    );
}
