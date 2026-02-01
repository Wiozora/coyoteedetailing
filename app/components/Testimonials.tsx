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
        <section id="testimonials" className="py-20 bg-neon-blue border-b-2 border-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-black text-black uppercase text-center mb-16 tracking-tight drop-shadow-[2px_2px_0px_rgba(255,255,255,1)]">
                    Client <span className="text-white">Love</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {reviews.map((review, index) => (
                        <div
                            key={index}
                            className="bg-black border-2 border-white p-8 shadow-neo hover:shadow-neo-hover hover:-translate-y-1 transition-all"
                        >
                            <div className="flex text-neon-green mb-4">
                                {[...Array(review.rating)].map((_, i) => (
                                    <span key={i} className="text-2xl">★</span>
                                ))}
                            </div>
                            <p className="text-lg text-white font-bold mb-6">"{review.text}"</p>
                            <div className="border-t-2 border-white/20 pt-4">
                                <p className="font-black text-white uppercase">{review.name}</p>
                                <p className="text-gray-400 text-sm font-bold uppercase">{review.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
