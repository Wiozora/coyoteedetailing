export default function Gallery() {
    const images = [
        { src: "/gallery/615840344_17912762394271466_5499968803256350820_n.jpg", span: "md:col-span-2 md:row-span-2" },
        { src: "/gallery/470250391_122130404186479504_3566783664458025999_n.jpg", span: "md:col-span-1 md:row-span-1" },
        { src: "/gallery/536109071_122170874924479504_53683581732862427_n.jpg", span: "md:col-span-1 md:row-span-1" },
        { src: "/gallery/470668740_122130392654479504_6251574948470796421_n.jpg", span: "md:col-span-1 md:row-span-1" },
        { src: "/gallery/606962486_17910908253271466_4192953802444156387_n.jpg", span: "md:col-span-1 md:row-span-1" },
        { src: "/gallery/472619206_122133502790479504_1874871166549270520_n.jpg", span: "md:col-span-2 md:row-span-1" },
        { src: "/gallery/470851656_122130587396479504_4687459029362245361_n.jpg", span: "md:col-span-1 md:row-span-1" },
        { src: "/gallery/573813791_17905160739271466_3276301147144121395_n.jpg", span: "md:col-span-1 md:row-span-1" },
    ];

    return (
        <section id="gallery" className="py-20 md:py-32 bg-[#0B0B0F] relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10" />
            <div className="max-w-[1400px] mx-auto px-6 relative z-10">
                <div className="text-center mb-16">
                    <span className="text-[#22D3EE] font-bold uppercase tracking-[0.2em] text-xs md:text-sm">Portfolio</span>
                    <h2 className="text-4xl md:text-5xl font-bold text-white mt-4 tracking-tight">
                        Masterpiece <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]">Gallery</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[250px] md:auto-rows-[300px]">
                    {images.map((img, index) => (
                        <div key={index} className={`relative group overflow-hidden rounded-2xl bg-[#111827] border border-[#1F2933] ${img.span}`}>

                            <img
                                src={img.src}
                                alt={`Detailing Gallery ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-[#0B0B0F]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <div className="px-6 py-2 bg-[#111827]/80 backdrop-blur-md rounded-full border border-white/10 transform translate-y-4 group-hover:translate-y-0 transition-transform">
                                    <span className="text-white font-bold text-xs uppercase tracking-wider">View Masterpiece</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
