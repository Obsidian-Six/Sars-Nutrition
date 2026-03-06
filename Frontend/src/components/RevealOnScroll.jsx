import React, { useEffect, useRef, useState } from "react";

const RevealOnScroll = ({ children }) => {
    const [isVisible, setIsVisible] = useState(false);
    const ref = useRef(null);

    useEffect(() => {
        const scrollObserver = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    scrollObserver.disconnect();
                }
            },
            {
                threshold: 0.1,
            }
        );

        if (ref.current) {
            scrollObserver.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                scrollObserver.disconnect();
            }
        };
    }, []);

    return (
        <div
            ref={ref}
            // ADDED "w-full" HERE:
            className={`w-full transition-all duration-1000 ease-out transform ${
                isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
            }`}
        >
            {children}
        </div>
    );
};

export default RevealOnScroll;
