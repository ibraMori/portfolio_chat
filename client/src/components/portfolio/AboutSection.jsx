import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Rocket, Users } from 'lucide-react';

import myPhoto from '@/assets/me.png';

const stats = [
    { icon: Code2, value: '5+', label: "Années d'expérience" },
    { icon: Rocket, value: '50+', label: 'Projets réalisés' },
    { icon: Users, value: '30+', label: 'Clients satisfaits' },
    { icon: Palette, value: '100%', label: 'Passion & créativité' },
];

export default function AboutSection() {
    return (
        <section id="about" className="py-32 relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-primary/10 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

            <div className="relative max-w-7xl mx-auto px-6">
                <div className="grid lg:grid-cols-2 gap-20 items-center">

                    {/* LEFT */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.7 }}
                    >
                        <span className="text-primary text-xs font-inter tracking-widest uppercase">
                            À propos
                        </span>

                        <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4 leading-tight">
                            Passionné par le
                            <br />
                            <span className="text-primary">
                                design & le code
                            </span>
                        </h2>

                        <div className="mt-8 space-y-5 text-muted-foreground font-inter leading-relaxed">
                            <p>
                                Je m’appelle Ibrahim Moriba Camara, étudiant en programmation informatique au Collège LaSalle.
                                Je développe des applications Web et desktop en utilisant React, JavaScript, C#, Java,
                                ASP.NET et des bases de données comme MySQL et SQL Server.
                            </p>

                            <p>
                                Mes projets académiques m’ont permis de pratiquer l’architecture multi-tiers, la gestion
                                de bases de données, les interfaces utilisateurs et les applications Web dynamiques.
                                Je recherche un stage afin d’approfondir mes compétences et contribuer à des projets concrets.
                            </p>
                        </div>

                        <a
                            href="#contact"
                            className="inline-block mt-8 px-8 py-3.5 bg-primary text-primary-foreground rounded-full font-inter text-sm font-medium tracking-wide hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/20"
                        >
                            Travaillons ensemble
                        </a>
                    </motion.div>

                    {/* RIGHT */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-100px' }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        className="relative"
                    >

                        {/* PHOTO */}
                        <div className="relative w-full flex justify-center mb-10">
                            <div className="relative">

                                {/* Glow */}
                                <div className="absolute inset-0 bg-primary/20 blur-2xl rounded-3xl scale-105" />

                                {/* Border */}
                                <div className="relative p-[2px] rounded-3xl bg-gradient-to-br from-primary/80 via-primary/30 to-transparent">
                                    <div className="bg-card rounded-3xl overflow-hidden">
                                        <img
                                            src={myPhoto}
                                            alt="Portrait"
                                            className="w-[320px] md:w-[380px] object-cover"
                                        />
                                    </div>
                                </div>

                                {/* Floating badge */}
                                <div className="absolute -bottom-5 -right-5 bg-card border border-border rounded-2xl px-5 py-3 shadow-xl">
                                    <div className="text-primary text-sm font-semibold">
                                        Full Stack Developer
                                    </div>
                                    <div className="text-xs text-muted-foreground mt-1">
                                        React • Node.js • Docker
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* STATS */}
                        <div className="grid grid-cols-2 gap-5">
                            {stats.map(({ icon: Icon, value, label }) => (
                                <div
                                    key={label}
                                    className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 transition-all duration-500 group"
                                >
                                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 group-hover:bg-primary/20 transition-colors">
                                        <Icon className="w-5 h-5 text-primary" />
                                    </div>

                                    <div className="font-playfair text-3xl font-bold text-foreground">
                                        {value}
                                    </div>

                                    <div className="text-muted-foreground text-sm font-inter mt-1">
                                        {label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}