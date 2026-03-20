'use client';
import Image from 'next/image';
import ArrowAnimation from '@/components/ArrowAnimation';
import Button from '@/components/Button';
import { GENERAL_INFO, SOCIAL_LINKS } from '@/lib/data';
import { Github, Linkedin, Mail } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import React from 'react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Banner = () => {
    const containerRef = React.useRef<HTMLDivElement>(null);

    // move the content a little up on scroll
    useGSAP(
        () => {
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: containerRef.current,
                    start: 'bottom 70%',
                    end: 'bottom 10%',
                    scrub: 1,
                },
            });

            tl.fromTo(
                '.slide-up-and-fade',
                { y: 0 },
                { y: -150, opacity: 0, stagger: 0.02 },
            );
        },
        { scope: containerRef },
    );

    return (
        <section className="relative overflow-hidden" id="banner">
            <ArrowAnimation />
            <div
                className="container min-h-[100svh] max-md:pt-32 max-md:pb-16 flex justify-center md:justify-between items-center max-md:flex-col relative"
                ref={containerRef}
            >
                <div className="max-md:grow max-md:flex flex-col justify-center items-start max-w-[544px] relative z-10">
                    <h1 className="banner-title slide-up-and-fade leading-[.95] text-5xl sm:text-6xl md:text-[80px] font-anton">
                        <span className="text-primary">FULL STACK</span>
                        <br /> <span className="ml-0 sm:ml-4">DEVELOPER</span>
                    </h1>
                    <p className="banner-description slide-up-and-fade mt-6 text-base sm:text-lg text-muted-foreground max-w-[450px]">
                        Hi! I&apos;m{' '}
                        <span className="font-medium text-foreground">
                            Arman Singh
                        </span>
                        . A creative Full Stack Developer with experience in building
                        high-performance, scalable, and responsive web solutions.
                    </p>
                    <div className="flex flex-wrap sm:items-center mt-9 gap-4 slide-up-and-fade">
                        <Button
                            as="link"
                            target="_blank"
                            rel="noopener noreferrer"
                            href={GENERAL_INFO.upworkProfile}
                            variant="primary"
                            className="banner-button"
                        >
                            Hire Me
                        </Button>
                        <Button
                            as="link"
                            target="_blank"
                            href="/latest CV 7.pdf"
                            download="Arman_Singh_CV.pdf"
                            variant="secondary"
                            className="banner-button"
                        >
                            Download CV
                        </Button>
                    </div>
                    
                    <div className="flex items-center gap-6 mt-8 slide-up-and-fade">
                        <a 
                            href={SOCIAL_LINKS.find(s => s.name === 'github')?.url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
                        >
                            <Github size={28} />
                        </a>
                        <a 
                            href={SOCIAL_LINKS.find(s => s.name === 'linkedin')?.url} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
                        >
                            <Linkedin size={28} />
                        </a>
                        <a 
                            href={`mailto:${GENERAL_INFO.email}`} 
                            className="text-muted-foreground hover:text-primary hover:scale-110 transition-all duration-300"
                        >
                            <Mail size={28} />
                        </a>
                    </div>
                </div>

                <div className="flex flex-col justify-center items-center md:items-end relative md:absolute md:right-[4%] md:top-[10%] md:bottom-[10%] slide-up-and-fade z-0 w-[260px] md:w-full md:max-w-[320px] lg:max-w-[400px] mt-16 md:mt-0">
                    <div className="w-full aspect-[4/5] relative group">
                        <div className="absolute inset-0 bg-primary/20 rounded-[40px] blur-3xl opacity-50 group-hover:opacity-80 transition-opacity duration-700"></div>
                        <Image 
                            src="/arman.png" 
                            alt="Arman Singh" 
                            width={400}
                            height={500}
                            priority
                            className="w-full h-full object-cover rounded-[40px] shadow-[0_0_40px_rgba(255,100,0,0.2)] ring-4 ring-primary/20 grayscale-[20%] group-hover:grayscale-0 transition-all duration-500 scale-95 group-hover:scale-100 object-top" 
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Banner;
