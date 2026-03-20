'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React, { useState } from 'react';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';
import { ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Contact = () => {
    const container = React.useRef<HTMLDivElement>(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });

    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    id: 'contact-in',
                    trigger: container.current,
                    start: 'top 80%',
                    end: 'bottom bottom',
                    scrub: 0.5,
                },
            });

            tl.from('.contact-slide-up', {
                y: 100,
                opacity: 0,
                stagger: 0.1,
            });
        },
        { scope: container },
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const subject = encodeURIComponent(`Portfolio Contact from ${formData.name}`);
        const body = encodeURIComponent(`${formData.message}\n\nFrom: ${formData.name}\nEmail: ${formData.email}`);
        window.location.href = `mailto:${GENERAL_INFO.email}?subject=${subject}&body=${body}`;
    };

    return (
        <section className="pb-section pt-10" id="contact">
            <div className="container" ref={container}>
                <div className="border-t border-border pt-20">
                    <h2 className="text-4xl md:text-6xl font-thin mb-10 contact-slide-up">
                        Facing any problems or have a project in mind? <br />
                        <span className="font-semibold text-primary">Let&apos;s Talk.</span>
                    </h2>

                    <p className="text-xl text-muted-foreground mb-12 contact-slide-up max-w-[600px]">
                        I&apos;m always open to discussing new projects, creative ideas or opportunities to be part of your visions. Feel free to reach out to me!
                    </p>

                    <div className="grid md:grid-cols-2 gap-16 contact-slide-up">
                        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                            <div className="flex flex-col gap-2">
                                <label htmlFor="name" className="text-sm font-medium">Your Name</label>
                                <input 
                                    type="text" 
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="bg-transparent border border-border rounded-md px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                                    placeholder="John Doe"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="email" className="text-sm font-medium">Your Email</label>
                                <input 
                                    type="email" 
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="bg-transparent border border-border rounded-md px-4 py-3 focus:outline-none focus:border-primary transition-colors"
                                    placeholder="john@example.com"
                                />
                            </div>
                            <div className="flex flex-col gap-2">
                                <label htmlFor="message" className="text-sm font-medium">How can I help you?</label>
                                <textarea 
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows={5}
                                    className="bg-transparent border border-border rounded-md px-4 py-3 focus:outline-none focus:border-primary transition-colors resize-none"
                                    placeholder="Briefly describe your project or issue..."
                                ></textarea>
                            </div>
                            <button 
                                type="submit" 
                                className="bg-primary text-primary-foreground font-medium px-6 py-3 rounded-md hover:opacity-90 transition-opacity w-fit flex items-center gap-2 group mt-2"
                            >
                                Send Message
                                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </button>
                        </form>
                        
                        <div className="flex flex-col gap-10">
                            <div>
                                <p className="text-sm text-muted-foreground uppercase tracking-wider mb-4">Drop me an email directly</p>
                                <a 
                                    href={`mailto:${GENERAL_INFO.email}`} 
                                    className="text-xl md:text-2xl hover:text-primary transition-colors flex items-center gap-2 group w-fit"
                                >
                                    {GENERAL_INFO.email}
                                    <ArrowUpRight className="w-6 h-6 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                </a>
                            </div>
                            <div className="flex flex-col gap-4">
                                <p className="text-sm text-muted-foreground uppercase tracking-wider mb-2">Socials</p>
                                <div className="flex flex-col gap-3">
                                    {SOCIAL_LINKS.map((link) => (
                                        <a
                                            key={link.name}
                                            href={link.url}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-lg hover:text-primary transition-colors flex items-center gap-2 capitalize w-fit group"
                                        >
                                            {link.name}
                                            <ArrowUpRight className="w-4 h-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                                        </a>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
