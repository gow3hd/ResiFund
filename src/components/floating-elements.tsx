'use client';

import { motion } from 'framer-motion';
import { Leaf, Wind, Droplets, Zap } from 'lucide-react';

export function FloatingElements() {
    const elements = [
        { icon: Leaf, size: 24, x: '10vw', y: '20vh', duration: 15 },
        { icon: Wind, size: 32, x: '80vw', y: '30vh', duration: 20 },
        { icon: Droplets, size: 28, x: '20vw', y: '70vh', duration: 18 },
        { icon: Zap, size: 20, x: '90vw', y: '80vh', duration: 22 },
    ];

    return (
        <div className="absolute inset-0 -z-10 overflow-hidden">
            {elements.map((el, i) => (
                <motion.div
                    key={i}
                    className="absolute text-primary/20"
                    initial={{ x: el.x, y: el.y }}
                    animate={{
                        x: `calc(${el.x} + ${Math.random() * 100 - 50}px)`,
                        y: `calc(${el.y} + ${Math.random() * 100 - 50}px)`,
                    }}
                    transition={{
                        duration: el.duration,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        ease: 'easeInOut',
                    }}
                >
                    <el.icon size={el.size} />
                </motion.div>
            ))}
        </div>
    );
}
