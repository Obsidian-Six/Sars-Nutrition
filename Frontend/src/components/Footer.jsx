import React from "react";
import { Link } from "react-router-dom";
import { Phone, MapPin, Mail, Instagram, Linkedin, Twitter, ShieldCheck, Beaker } from "lucide-react";

const Footer = () => {
    const mapAddress = encodeURIComponent("C152 BDA COLONY KOH-E-FIZA NEAR DIGAMBAR JAIN MANDIR BHOPAL -462001");

    return (
        /* Removed overflow-hidden to prevent ghost scroll issues */
        <footer className="relative bg-stone-100 text-stone-600 pt-20 pb-10 border-t border-stone-200 font-['Inter']">
            {/* Increased max-width to 8xl for a "broader" look on big screens */}
            <div className="max-w-[1600px] mx-auto px-8 md:px-16">

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 xl:gap-24 mb-16">

                    {/* Brand Section - Broad Layout */}
                    <div className="lg:col-span-5 flex flex-col justify-between">
                        <div>
                            <div className="flex items-center gap-3 mb-8">
                                <span className="h-[1px] w-12 bg-green-800"></span>
                                <span className="text-[10px] font-bold text-green-900 uppercase tracking-[0.4em]">Corporate Identity</span>
                            </div>

                            <Link to="/" className="inline-block group mb-6">
                                <img
                                    src="/transp_logo.png"
                                    alt="SARS Nutrition India"
                                    className="h-24 md:h-32 w-auto object-contain transition-transform duration-500 group-hover:scale-105"
                                />
                            </Link>

                            <p className="text-sm leading-relaxed text-stone-500 max-w-lg font-medium italic">
                                "Advancing livestock performance through
                                <span className="text-green-900 font-bold not-italic"> precision biochemistry</span> and sustainable additives."
                            </p>
                        </div>

                        <div className="flex gap-3 mt-8">
                            {[Linkedin, Instagram, Twitter].map((Icon, idx) => (
                                <a key={idx} href="#" className="p-3 bg-white border border-stone-200 rounded-full text-stone-400 hover:text-green-800 hover:border-green-800/30 transition-all shadow-sm">
                                    <Icon size={16} />
                                </a>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-3 lg:pl-10">
                        <div className="flex items-center gap-2 mb-8">
                            <Beaker size={14} className="text-green-800" />
                            <h4 className="text-[10px] font-bold text-stone-900 uppercase tracking-[0.3em]">Laboratory Index</h4>
                        </div>
                        <ul className="space-y-4">
                            {[
                                { name: 'Home', path: '/' },
                                { name: 'About Us', path: '/about' },
                                { name: 'Our Products', path: '/products' },
                                { name: 'Bioactive Solutions', path: '/solutions' },
                                { name: 'Contact Us', path: '/contact' }
                            ].map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-xs font-semibold text-stone-500 hover:text-green-800 transition-colors flex items-center gap-2 group uppercase tracking-wider"
                                    >
                                        <span className="h-[1px] w-0 bg-green-800 group-hover:w-3 transition-all"></span>
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Technical HQ */}
                    <div className="lg:col-span-4">
                        <h4 className="text-[10px] font-bold text-stone-900 uppercase tracking-[0.3em] mb-8">Technical HQ</h4>
                        <div className="space-y-6">
                            <a href={`https://maps.google.com/?q=${mapAddress}`} target="_blank" rel="noreferrer" className="group block p-4 bg-stone-50 border border-stone-200 rounded-sm">
                                <div className="flex items-center gap-2 text-green-800 mb-2">
                                    <MapPin size={14} />
                                    <span className="text-[9px] font-bold uppercase tracking-widest">Global Location</span>
                                </div>
                                <p className="text-[11px] text-stone-500 font-medium leading-relaxed">
                                    C152 BDA Colony, Koh-e-Fiza, Bhopal, MP - 462001
                                </p>
                            </a>

                            <div className="flex flex-col gap-4">
                                <a href="tel:+919876543210" className="flex items-center gap-4 group">
                                    <div className="p-2 bg-green-800 text-white rounded-sm"><Phone size={12} /></div>
                                    <p className="text-xs text-stone-500 font-bold group-hover:text-green-900">+91 98765 43210</p>
                                </a>
                                <a href="mailto:info@sarsnutritionindia.com" className="flex items-center gap-4 group">
                                    <div className="p-2 bg-green-800 text-white rounded-sm"><Mail size={12} /></div>
                                    <p className="text-xs text-stone-500 font-bold group-hover:text-green-900">info@sarsnutritionindia.com</p>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;