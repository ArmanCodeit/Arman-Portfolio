'use client';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React, { useRef } from 'react';

gsap.registerPlugin(useGSAP);

const Preloader = () => {
    const preloaderRef = useRef<HTMLDivElement>(null);

    useGSAP(
        () => {
            const tl = gsap.timeline({
                defaults: {
                    ease: 'power1.inOut',
                },
            });

            tl.to('.name-text span', {
                y: 0,
                stagger: 0.05,
                duration: 0.2,
            });

            tl.to('.name-text span', {
                delay: 1,
                autoAlpha: 0,
                duration: 0.3,
            });

            tl.to('.preloader-item', {
                y: '100%',
                duration: 0.5,
                stagger: 0.1,
            })
                .to(
                    preloaderRef.current,
                    {
                        autoAlpha: 0,
                        display: 'none',
                    },
                    '<1',
                );
        },
        { scope: preloaderRef },
    );

    return (
        <div className="fixed inset-0 z-[100] flex" ref={preloaderRef}>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>
            <div className="preloader-item h-full w-[10%] bg-black"></div>

            <p className="name-text flex text-[20vw] lg:text-[200px] font-anton text-center absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none overflow-hidden text-neutral-200">
                <span className="inline-block translate-y-full">A</span>
                <span className="inline-block translate-y-full">R</span>
                <span className="inline-block translate-y-full">M</span>
                <span className="inline-block translate-y-full">A</span>
                <span className="inline-block translate-y-full">N</span>
                <span className="inline-block translate-y-full">&nbsp; &nbsp; </span>
                <span className="inline-block translate-y-full">S</span>
                <span className="inline-block translate-y-full">I</span>
                <span className="inline-block translate-y-full">N</span>
                <span className="inline-block translate-y-full">G</span>
                <span className="inline-block translate-y-full">H</span>
            </p>
        </div>
    );
};

export default Preloader;
