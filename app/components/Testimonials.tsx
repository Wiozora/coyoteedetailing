const reviews = [
    {
        name: "Alex M.",
        role: "Car Enthusiast",
        text: "Absolutely transformed my Porsche. The ceramic coating is insane! Highly recommend Coyotee Detailing.",
        rating: 5
    },
    {
        name: "Sarah T.",
        role: "Busy Mom",
        text: "They came to my office and detailed my SUV while I worked. It looks brand new. Super convenient!",
        rating: 5
    },
    {
        name: "David K.",
        role: "Truck Owner",
        text: "Got the mud and salt off my truck. Interior is spotless. Best detailer in Dallas hands down.",
        rating: 5
    }
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="py-24 bg-brand-dark relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-16 tracking-tight">
                    Client <span className="text-brand-green">Love</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-all"
                        >
                            <div className="flex text-yellow-500 mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <span key={i} className="text-xl">★</span>
                                ))}
                            </div>
                            <p className="text-lg text-gray-200 font-medium mb-6 leading-relaxed">"{review.text}"</p>
                            <div className="flex items-center gap-4 pt-4 border-t border-white/10">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-blue to-brand-purple flex items-center justify-center text-white font-bold text-sm">
                                    {review.name.charAt(0)}
                                </div>
                                <div>
                                    <p className="font-bold text-white text-sm">{review.name}</p>
                                    <p className="text-gray-500 text-xs uppercase tracking-wide">{review.role}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
