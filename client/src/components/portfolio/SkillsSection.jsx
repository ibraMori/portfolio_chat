import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { getSkills } from '@/services/api';

function SkillBar({ name, level, delay }) {
    return (
        <div className="space-y-2">
            <div className="flex justify-between items-center">
                <span className="text-sm font-inter text-foreground">
                    {name}
                </span>

                <span className="text-xs font-inter text-muted-foreground">
                    {level}%
                </span>
            </div>

            <div className="h-1.5 bg-secondary rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${level}%` }}
                    viewport={{ once: true }}
                    transition={{
                        duration: 1,
                        delay: delay * 0.1,
                        ease: 'easeOut',
                    }}
                    className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full"
                />
            </div>
        </div>
    );
}

export default function SkillsSection() {
    const [skills, setSkills] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        async function loadSkills() {
            try {
                const data = await getSkills();
                setSkills(data);
            } catch {
                setError('Impossible de charger les compétences.');
            } finally {
                setLoading(false);
            }
        }

        loadSkills();
    }, []);

    const skillCategories = Object.values(
        skills.reduce((acc, skill) => {
            const category = skill.category || 'Autres';

            if (!acc[category]) {
                acc[category] = {
                    title: category,
                    skills: [],
                };
            }

            acc[category].skills.push({
                name: skill.name,
                level: skill.level || 80,
            });

            return acc;
        }, {})
    );

    return (
        <section id="skills" className="py-32 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.02] to-transparent" />

            <div className="relative max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <span className="text-primary text-xs font-inter tracking-widest uppercase">
                        Compétences
                    </span>

                    <h2 className="font-playfair text-4xl md:text-5xl font-bold mt-4">
                        Technologies & <span className="text-primary">Expertise</span>
                    </h2>

                    <p className="mt-4 text-muted-foreground font-inter max-w-xl mx-auto">
                        Un ensemble de compétences variées pour répondre à tous types de projets web.
                    </p>
                </motion.div>

                {loading && (
                    <p className="text-center text-muted-foreground">
                        Chargement des compétences...
                    </p>
                )}

                {error && (
                    <p className="text-center text-destructive">
                        {error}
                    </p>
                )}

                {!loading && !error && (
                    <div className="grid md:grid-cols-2 gap-8">
                        {skillCategories.map((category, catIdx) => (
                            <motion.div
                                key={category.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: catIdx * 0.1 }}
                                className="bg-card border border-border rounded-2xl p-8 hover:border-primary/20 transition-all duration-500"
                            >
                                <h3 className="font-playfair text-xl font-semibold text-foreground mb-6">
                                    {category.title}
                                </h3>

                                <div className="space-y-5">
                                    {category.skills.map((skill, skillIdx) => (
                                        <SkillBar
                                            key={skill.name}
                                            name={skill.name}
                                            level={skill.level}
                                            delay={catIdx + skillIdx}
                                        />
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}