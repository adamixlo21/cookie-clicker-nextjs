'use client';
import { motion } from 'framer-motion';

import { useState } from 'react';
import Image from "next/image";


export default function Home() {
    const [clickCount, setClickCount] = useState(0);
    const handleClick = () =>
    {
            setClickCount(prev => prev + 1);
    }
    return (
        <div
            className="flex flex-col justify-center items-center h-screen bg-cover bg-center"
            style={{ backgroundImage: "url('/cookieBackground.jpg')" }}
        >
            {/* Top title */}
            <p className="text-7xl font-bold mt-10 text-white">
                Adam`s Bakery
            </p>

            {/* Cookie clicker section */}
            <div className="flex flex-col justify-center items-center ">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                    <button onClick={handleClick}>
                        <Image
                            src="/PerfectCookie.webp"
                            alt="cookie icon"
                            width={200}
                            height={200}
                        />
                    </button>
                </motion.div>

                {/* Counter directly under the cookie */}
                <p className="mt-4 text-xl font-semibold text-white">
                    Cookie clicked: {clickCount} {clickCount === 1 ? "time" : "times"}
                </p>

                {clickCount && (Math.random() < 0.2 ? (
                    <p className="mt-2 text-green-600 text-9xl ">Well done!</p>
                ) : null)}
            </div>
        </div>



);



}
