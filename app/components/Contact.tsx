export default function Contact() {
    return (
        <section id="contact" className="py-20 bg-black border-b-2 border-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">

                    {/* Contact Info */}
                    <div>
                        <h2 className="text-5xl md:text-6xl font-black text-white uppercase mb-8 tracking-tight">
                            Get In <span className="text-neon-green">Touch</span>
                        </h2>
                        <p className="text-xl text-gray-300 font-bold mb-10">
                            Ready to make your car look brand new? Call us or send a message below.
                        </p>

                        <div className="bg-stone-900 border-2 border-white p-8 shadow-neo mb-8">
                            <p className="text-gray-400 uppercase font-bold text-sm mb-2">Call Us Now</p>
                            <a href="tel:4699993453" className="text-3xl md:text-5xl font-black text-white hover:text-neon-green transition-colors block mb-2">
                                469-999-3453
                            </a>
                            <a href="tel:4696860544" className="text-xl md:text-2xl font-bold text-gray-400 hover:text-white transition-colors block">
                                469-686-0544
                            </a>
                        </div>

                        <div className="bg-stone-900 border-2 border-white p-8 shadow-neo">
                            <p className="text-gray-400 uppercase font-bold text-sm mb-2">Follow Us</p>
                            <a href="https://instagram.com/coyote_detailing18" target="_blank" rel="noopener noreferrer" className="text-2xl font-bold text-white hover:text-neon-blue flex items-center">
                                @coyote_detailing18
                            </a>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-neon-green border-2 border-white p-8 shadow-neo-sm lg:mt-8">
                        <h3 className="text-3xl font-black text-black uppercase mb-6">Send Message</h3>
                        <form className="space-y-4">
                            <div>
                                <label className="block text-black font-bold uppercase text-sm mb-1">Name</label>
                                <input type="text" className="w-full bg-white border-2 border-black p-3 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow" placeholder="YOUR NAME" />
                            </div>
                            <div>
                                <label className="block text-black font-bold uppercase text-sm mb-1">Phone</label>
                                <input type="tel" className="w-full bg-white border-2 border-black p-3 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow" placeholder="YOUR NUMBER" />
                            </div>
                            <div>
                                <label className="block text-black font-bold uppercase text-sm mb-1">Service</label>
                                <select className="w-full bg-white border-2 border-black p-3 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow">
                                    <option>Full Detail</option>
                                    <option>Interior Detail</option>
                                    <option>Exterior Detail</option>
                                    <option>Ceramic Coating</option>
                                    <option>Other</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-black font-bold uppercase text-sm mb-1">Message</label>
                                <textarea rows={4} className="w-full bg-white border-2 border-black p-3 font-bold focus:outline-none focus:shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] transition-shadow" placeholder="TELL US MORE"></textarea>
                            </div>
                            <button className="w-full bg-black text-white font-black uppercase py-4 border-2 border-white hover:bg-stone-800 transition-colors shadow-[4px_4px_0px_0px_#fff]">
                                Submit Request
                            </button>
                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}
