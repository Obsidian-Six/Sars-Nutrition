import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import { detailData } from './data';

const SolutionTemplate = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const content = detailData[id] || { 
        title: "Solution", 
        description: "", 
        points: [], 
        products: [], 
        detailedContext: "", 
        images: { stack: [], right: null, down: null } 
    };

    return (
        <motion.div
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }}
            className="min-h-screen bg-white text-slate-900 pb-20"
        >
            {/* Navigation Header */}
            <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 py-4 px-6">
                <div className="max-w-7xl mx-auto">
                    <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors font-semibold">
                        <ArrowLeft size={20} /> BACK TO SOLUTIONS
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-6 pt-16">
                {/* --- SECTION 1: TEXT & IMAGES --- */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight uppercase italic">
                            {content.title}
                        </h1>
                        <div className="prose prose-slate lg:prose-lg max-w-none">
                            <p className="text-xl text-slate-700 font-medium mb-6 leading-relaxed">
                                {content.description}
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-10 whitespace-pre-line">
                                {content.detailedContext}
                            </p>
                        </div>

                        <div className="mt-12">
                            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                <span className="h-8 w-1 bg-blue-600 rounded-full"></span>
                                Why use these solutions?
                            </h3>
                            <ul className="grid grid-cols-1 gap-4">
                                {content.points?.map((p, i) => (
                                    <li key={i} className="flex gap-4 items-start p-4 rounded-xl bg-slate-50 hover:bg-slate-100 transition-colors">
                                        <CheckCircle2 className="text-blue-600 shrink-0 mt-1" size={22} />
                                        <span className="text-slate-700 font-medium leading-snug">{p}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>

                    {/* Right Side: Image Stack */}
                    <div className="space-y-6">
                        {/* Optional specific 'right' image */}
                        {content.images?.right && (
                            <img
                                src={content.images.right}
                                alt={`${content.title} highlight`}
                                className="w-full h-64 object-cover rounded-2xl shadow-md"
                            />
                        )}

                        {/* Map through a stack of images if provided */}
                        {content.images?.stack?.map((img, idx) => (
                            <motion.div 
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                key={idx} 
                                className="rounded-2xl overflow-hidden shadow-lg border border-slate-100"
                            >
                                <img 
                                    src={img} 
                                    alt="Solution context" 
                                    className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700" 
                                />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default SolutionTemplate;