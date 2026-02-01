export default function Footer() {
    return (
        <footer className="bg-black py-10 border-t-2 border-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
                <div className="mb-4 md:mb-0 text-center md:text-left">
                    <h2 className="text-2xl font-black text-white uppercase tracking-tighter">
                        Coyotee<span className="text-neon-green">Detailing</span>
                    </h2>
                    <p className="text-gray-500 font-bold text-sm mt-1">
                        © {new Date().getFullYear()} Coyotee Detailing. All rights reserved.
                    </p>
                </div>

                <div className="flex space-x-6">
                    <a href="#" className="text-gray-400 hover:text-white font-bold uppercase text-sm">Privacy</a>
                    <a href="#" className="text-gray-400 hover:text-white font-bold uppercase text-sm">Terms</a>
                </div>
            </div>
        </footer>
    );
}
