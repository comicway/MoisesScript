"use client";
import { useState, useEffect, useRef } from "react";

// Paleta del proyecto en HSL para el fondo animado del hero.
const BOKEH_COLORS = [
    { h: 33, s: 89, l: 54 }, // naranjo #F29422
    { h: 186, s: 80, l: 74 }, // azul brillante #88E8F2
    { h: 214, s: 44, l: 42 }, // azul borde #2D4B73
];

const randomBetween = (min, max) => Math.random() * (max - min) + min;

// Resolución del sprite pre-renderizado respecto al bokeh en pantalla.
// Al ser un degradado difuso, a media resolución se ve igual y gasta mucho menos.
const SPRITE_SCALE = 0.5;

const SlidePage = () => {
    const [currentText, setCurrentText] = useState("Diseño UX/UI");
    const texts = ["Diseño UX/UI", "Frontend"];
    const heroRef = useRef(null);
    const canvasRef = useRef(null);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setCurrentText(prevText => {
                const currentIndex = texts.indexOf(prevText);
                const nextIndex = (currentIndex + 1) % texts.length;
                return texts[nextIndex];
            });
        }, 6000);

        return () => clearInterval(intervalId);
    }, []);

    // Fondo bokeh animado del hero (canvas decorativo).
    useEffect(() => {
        const canvas = canvasRef.current;
        const hero = heroRef.current;
        if (!canvas || !hero) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
        let reduceMotion = motionQuery.matches;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let bokehs = [];
        let rafId = 0;
        let running = false;
        let inViewport = true;

        const createBokeh = (w, h, isSmall) => {
            const base = Math.min(w, h);
            return {
                x: randomBetween(w * 0.25, w * 1.05),
                y: randomBetween(-base * 0.1, h * 1.05),
                radius: randomBetween(base * 0.16, base * 0.4),
                color: BOKEH_COLORS[Math.floor(Math.random() * BOKEH_COLORS.length)],
                // En móvil se baja la opacidad para no competir con el texto.
                alpha: randomBetween(0.18, 0.32) * (isSmall ? 0.75 : 1),
                vx: randomBetween(0.18, 0.5) * (Math.random() < 0.5 ? 1 : -1),
                vy: randomBetween(0.1, 0.32) * (Math.random() < 0.5 ? 1 : -1),
                phase: randomBetween(0, Math.PI * 2),
                pulse: randomBetween(0.0008, 0.0018),
            };
        };

        // Cada bokeh se pre-renderiza una sola vez en un canvas aparte; en el
        // bucle solo se copia la imagen ya difuminada (drawImage).
        const createSprite = (radius, color, alpha) => {
            const size = Math.max(2, Math.round(radius * 2 * SPRITE_SCALE));
            const sprite = document.createElement("canvas");
            sprite.width = size;
            sprite.height = size;

            const spriteCtx = sprite.getContext("2d");
            if (!spriteCtx) return null;

            const center = size / 2;
            const gradient = spriteCtx.createRadialGradient(center, center, 0, center, center, center);
            gradient.addColorStop(0, `hsla(${color.h}, ${color.s}%, ${color.l}%, ${alpha})`);
            gradient.addColorStop(0.55, `hsla(${color.h}, ${color.s}%, ${color.l}%, ${alpha * 0.45})`);
            gradient.addColorStop(1, `hsla(${color.h}, ${color.s}%, ${color.l}%, 0)`);

            spriteCtx.fillStyle = gradient;
            spriteCtx.beginPath();
            spriteCtx.arc(center, center, center, 0, Math.PI * 2);
            spriteCtx.fill();

            return sprite;
        };

        const buildBokehs = (w, h) => {
            const count = w < 640 ? 5 : w < 1024 ? 7 : 9;
            bokehs = Array.from({ length: count }, () => {
                const bokeh = createBokeh(w, h, w < 640);
                bokeh.sprite = createSprite(bokeh.radius, bokeh.color, bokeh.alpha);
                return bokeh;
            });
        };

        const drawBokeh = (bokeh, time) => {
            const pulse = 1 + Math.sin(bokeh.phase + time * bokeh.pulse) * 0.06;
            const radius = bokeh.radius * pulse;

            if (bokeh.sprite) {
                ctx.drawImage(bokeh.sprite, bokeh.x - radius, bokeh.y - radius, radius * 2, radius * 2);
                return;
            }

            // Respaldo: si no se pudo crear el sprite, se dibuja el degradado al vuelo.
            const { h, s, l } = bokeh.color;
            const gradient = ctx.createRadialGradient(bokeh.x, bokeh.y, 0, bokeh.x, bokeh.y, radius);
            gradient.addColorStop(0, `hsla(${h}, ${s}%, ${l}%, ${bokeh.alpha})`);
            gradient.addColorStop(0.55, `hsla(${h}, ${s}%, ${l}%, ${bokeh.alpha * 0.45})`);
            gradient.addColorStop(1, `hsla(${h}, ${s}%, ${l}%, 0)`);

            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(bokeh.x, bokeh.y, radius, 0, Math.PI * 2);
            ctx.fill();
        };

        const drawFrame = (time) => {
            ctx.clearRect(0, 0, width, height);
            ctx.globalCompositeOperation = "lighter";

            for (const bokeh of bokehs) {
                if (!reduceMotion) {
                    bokeh.x += bokeh.vx;
                    bokeh.y += bokeh.vy;
                    // Reaparece por el lado opuesto para que el movimiento sea continuo.
                    if (bokeh.x - bokeh.radius > width) bokeh.x = -bokeh.radius;
                    if (bokeh.x + bokeh.radius < 0) bokeh.x = width + bokeh.radius;
                    if (bokeh.y - bokeh.radius > height) bokeh.y = -bokeh.radius;
                    if (bokeh.y + bokeh.radius < 0) bokeh.y = height + bokeh.radius;
                }
                drawBokeh(bokeh, time);
            }

            ctx.globalCompositeOperation = "source-over";
        };

        const loop = (time) => {
            if (!running) return;
            drawFrame(time);
            rafId = window.requestAnimationFrame(loop);
        };

        const start = () => {
            if (running || reduceMotion || !inViewport || document.hidden) return;
            running = true;
            rafId = window.requestAnimationFrame(loop);
        };

        const stop = () => {
            running = false;
            window.cancelAnimationFrame(rafId);
        };

        const resize = () => {
            // Se mide el canvas, que desborda el hero para cubrir el header y la
            // separación con el bloque siguiente.
            const rect = canvas.getBoundingClientRect();
            // 1.5 basta para un fondo difuminado y ahorra memoria frente a 2.
            dpr = Math.min(window.devicePixelRatio || 1, 1.5);

            width = Math.max(1, Math.round(rect.width));
            height = Math.max(1, Math.round(rect.height));

            canvas.width = Math.round(width * dpr);
            canvas.height = Math.round(height * dpr);

            // Se dibuja en píxeles CSS aunque el bitmap tenga más resolución.
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            buildBokehs(width, height);
            drawFrame(0);
        };

        resize();

        const resizeObserver = new ResizeObserver(() => {
            const rect = canvas.getBoundingClientRect();
            if (Math.abs(rect.width - width) < 2 && Math.abs(rect.height - height) < 2) return;
            resize();
            start();
        });
        resizeObserver.observe(canvas);

        const intersectionObserver = new IntersectionObserver(
            ([entry]) => {
                inViewport = entry.isIntersecting;
                if (inViewport) start();
                else stop();
            },
            { threshold: 0 }
        );
        intersectionObserver.observe(canvas);

        const handleVisibility = () => {
            if (document.hidden) stop();
            else start();
        };

        const handleMotionChange = (event) => {
            reduceMotion = event.matches;
            if (reduceMotion) {
                stop();
                drawFrame(0);
            } else {
                start();
            }
        };

        document.addEventListener("visibilitychange", handleVisibility);
        motionQuery.addEventListener("change", handleMotionChange);
        start();

        return () => {
            stop();
            resizeObserver.disconnect();
            intersectionObserver.disconnect();
            document.removeEventListener("visibilitychange", handleVisibility);
            motionQuery.removeEventListener("change", handleMotionChange);
        };
    }, []);

    return (
        <div ref={heroRef} className="relative">
            {/* Fondo decorativo: cubre el header (arriba) hasta el inicio del bloque
                siguiente (abajo). No captura eventos ni se anuncia a lectores. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute left-0 right-0 -top-[60px] -bottom-24 sm:-top-106"
            >
                <canvas ref={canvasRef} className="h-full w-full" />
                {/* Atenúa el fondo detrás del texto para conservar el contraste */}
                <div
                    className="absolute inset-0"
                    style={{
                        background:
                            "radial-gradient(130% 110% at 12% 45%, rgba(7, 18, 38, 0.58) 0%, rgba(7, 18, 38, 0.34) 45%, rgba(7, 18, 38, 0.06) 100%)",
                    }}
                />
            </div>
            <div className="container mx-auto px-2 relative z-10 pt-28">
                <h2 className="font-bold font-Oswald uppercase text-naranjo text-[70px] sm:text-h1pagina leading-none">Necesitas ayuda con:</h2>
                <h1 className="font-Oswald text-azulbrillante text-[69px] border-b border-azulbrillante mb-6 w-[360px] sm:w-[580px] sm:text-h1pagina">{currentText}</h1>
                <a
                    href="#cv"
                    className="group mx-auto flex w-fit cursor-pointer flex-col items-center text-letrablanca transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                >
                    <span className="font-Oswald text-3xl">ver cv</span>
                    <svg
                        viewBox="0 0 55 28"
                        className="mt-2 h-[20px] w-[40px]"
                        fill="none"
                        aria-hidden="true"
                    >
                        <path d="M1 0.5L27.5 27L54 0.5" stroke="currentColor" />
                    </svg>
                </a>
            </div>
        </div>
    )
}

export default SlidePage;
