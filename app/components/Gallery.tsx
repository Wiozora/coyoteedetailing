export default function Gallery() {
    const images = [
        "https://images.unsplash.com/photo-1601362840469-51e4d8d587b1?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=600&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?q=80&w=600&auto=format&fit=crop"
    ];

    return (
        <section id="gallery" className="py-20 bg-black border-b-2 border-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <h2 className="text-4xl md:text-5xl font-black text-white uppercase text-center mb-16 tracking-tight">
                    Featured <span className="text-neon-green">Work</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {images.map((src, index) => (
                        <div key={index} className="relative group overflow-hidden border-2 border-white shadow-neo bg-gray-800 aspect-video">
                            {/* Using img tag for simplicity in single file example, Next/Image recommended for prod */}
                            <img
                                src={src}
                                alt={`Gallery image ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                            />
                            <div className="absolute inset-0 bg-neon-green/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
