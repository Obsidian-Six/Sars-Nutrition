import React from "react";
import {
    Menu,
    X,
    Phone,
    Mail,
    MapPin,
    Beaker,
    Pill,
    Activity,
    Layers,
    ChevronRight,
    Calendar,
} from "lucide-react";

const BLOG_POSTS = [
    {
        id: 1,
        title: "The Role of Amino Acids in Poultry Growth",
        image: "/image1.jpg",
        date: "Feb 10, 2026",
        excerpt:
            "Understanding how L-Lysine and DL Methionine optimize feed conversion ratios.",
    },
    {
        id: 2,
        title: "Expo 2026: Meet us at the VIV Asia",
        image: "/image2.jpg",
        date: "Mar 15, 2026",
        excerpt:
            "We will be showcasing our new range of Innovad additives at Booth 42.",
    },
    {
        id: 3,
        title: "Managing Gut Health in High Temperatures",
        date: "Jan 28, 2026",
        image: "/image3.jpg",
        excerpt:
            "Strategies using acidifiers and esterified butyrins during heat stress.",
    },
];

const BlogPage = () => (
    <div className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">
            News & Events
        </h2>
        <p className="text-gray-600 mb-10">
            Updates from the industry and our company.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post) => (
                <div
                    key={post.id}
                    className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition border border-gray-100"
                >
                    <div className="h-48 bg-slate-200 flex items-center justify-center text-gray-400">
                        <img src ={post.image} />
                    </div>
                    <div className="p-6">
                        <div className="flex items-center text-sm text-green-600 font-semibold mb-2">
                            <Calendar size={14} className="mr-1" />
                            {post.date}
                        </div>
                        <h3 className="text-xl font-bold text-slate-800 mb-2">
                            {post.title}
                        </h3>
                        <p className="text-gray-600 text-sm mb-4">
                            {post.excerpt}
                        </p>
                        <button className="text-slate-900 font-medium hover:text-green-600 transition">
                            Read More →
                        </button>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

export default BlogPage;
