import { ShieldCheck, Award, Truck, Star } from "lucide-react";

const features = [
    { icon: ShieldCheck, title: "Licensed & Insured", desc: "100% Covered for peace of mind" },
    { icon: Award, title: "Certified Pros", desc: "Trained in advanced correction" },
    { icon: Truck, title: "We Come To You", desc: "Fully equipped mobile unit" },
    { icon: Star, title: "5-Star Rated", desc: "Trusted by Dallas car owners" },
];

export default function TrustBar() {
    return (
        <section className="relative z-30 -mt-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {features.map((item, index) => (
                    <div key={index} className="bg-slate-900/90 backdrop-blur-md border border-white/10 p-6 rounded-2xl flex items-center gap-4 shadow-lg hover:border-neon-primary/50 transition-colors group">
                        <div className="p-3 bg-white/5 rounded-xl group-hover:bg-neon-primary/20 transition-colors">
                            <item.icon size={28} className="text-neon-primary" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-lg">{item.title}</h3>
                            <p className="text-gray-400 text-sm">{item.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
