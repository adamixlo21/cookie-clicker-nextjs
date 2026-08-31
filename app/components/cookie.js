'use client'
import React, {useState} from 'react';
import {motion} from "framer-motion";
import Image from "next/image";


function Cookie(props) {

    const [cookie, setCookie] = useState(0);

    const clickMe = () => {
       setCookie(cookie + 1)
    }
    return (
        <div>
            <div
                className="flex flex-col justify-center items-center h-screen bg-cover bg-center"
                style={{ backgroundImage: "url('/cookieBackground.jpg')" }}
            >
                {/* Top title */}
                <p className="text-7xl font-bold mt-10 text-white">
                    Adam`s Bakery
                </p>
                <p className="mt-4 text-xl font-semibold text-white">
                    Cookie clicked: {cookie} {cookie === 1 ? "time" : "times"}
                </p>

            <div className="flex flex-col justify-center items-center ">
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                >
                    <motion.button
                        onClick={clickMe}
                        whileTap={{ scale: 0.7 }}
                        transition={{ type: "spring", stiffness: 300, damping: 50 }}
                    >
                        <Image
                            src="/PerfectCookie.webp"
                            alt="cookie icon"
                            width={200}
                            height={0}
                            sizes="200px"
                            style={{ height: "auto" }}
                        />
                    </motion.button>
                </motion.div>

                {cookie % 10 === 0 && cookie !== 0 && (
                    <p className="mt-2 text-green-600 text-9xl">Well done!</p>
                )}

            </div>
            </div>
        </div>
    );
}

export default Cookie;