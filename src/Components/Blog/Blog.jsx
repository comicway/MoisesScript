"use client";
import { useState } from "react";
import Link from "next/link";

const BlogPage = () => {

    const [filtroCategory, setFiltroCategory] = useState('inactivo');

    const toggleUx = () => setFiltroCategory('ux');
    const toggleFrontend = () => setFiltroCategory('frontend');
    const toggleVideo = () => setFiltroCategory('video');

    const isCategoryVisible = (category) => {
        if (filtroCategory === 'inactivo') return 'block';
        return filtroCategory === category ? 'block' : 'hidden';
    };

    const isButtonActive = (category) => {
        if (filtroCategory === 'inactivo') return 'border';
        return filtroCategory === category ? 'border-4 bg-fondobtnmenu' : 'border';
    };

    return (
        <>
            <div className='container mx-auto px-2'>
                <h1 className="font-bold font-Oswald uppercase text-naranjo text-[70px] sm:text-h1pagina mt-28 leading-none">Lee mis artículos</h1>
                <div className='flex flex-row items-center border-b border-azulbrillante pb-[17px] mt-[10px]'>
                    <button onClick={toggleUx} className={`rounded-full border-colorborder font-Oswald font-normal text-[12px] sm:text-[22px] text-white p-1 w-[188px] mr-2 ${isButtonActive('ux')}`}>DISEÑO UX / UI</button>
                    <button onClick={toggleFrontend} className={`rounded-full border-colorborder font-Oswald font-normal text-[12px] sm:text-[22px] text-white p-1 w-[274px] mr-2 ${isButtonActive('frontend')}`}>DESARROLLO FRONTEND</button>
                    <button onClick={toggleVideo} className={`rounded-full border-colorborder font-Oswald font-normal text-[12px] sm:text-[22px] text-white p-1 w-[274px] mr-2 ${isButtonActive('video')}`}>VIDEOJUEGOS</button>
                </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-9 pb-[70px] sm:pb-[0px]">
            <div className={`mt-[90px] ${isCategoryVisible('ux')}`}>
                <img className="rounded-[20px] h-[330px] w-full object-cover" src="/asset/img/grillaBlog-prompt.webp" alt="mano humana de ceramica" />
                <h2 className="text-white font-Oswald text-[27px] mt-[45px] border-b border-azulbrillante pb-[28px]">¡Vibe coding para diseñadores UX / UI, ¡NO!, mejor usa Ingeneria de Prompt</h2>
                <div className="flex justify-between items-end mt-3">
                    <span className="text-white font-Oswald text-[18px]">Diseño UX / UI</span>
                    <div className="flex justify-between">
                        <Link href='/blog/vibe-coding-vs-ingenieria-de-prompts' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                            <span className="font-Inter font-medium text-[20px]">Leer blog</span>
                            <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
            <div className={`mt-[90px] ${isCategoryVisible('ux')}`}>
                <img className="rounded-[20px] h-[330px] w-full object-cover" src="/asset/img/grillaBlog-metrics.webp" alt="persona viendo metricas en un computador" />
                <h2 className="text-white font-Oswald text-[27px] mt-[45px] border-b border-azulbrillante pb-[28px]">¡Hey, Diseñador UX! Piérdele el miedo a las métricas</h2>
                <div className="flex justify-between items-end mt-3">
                    <span className="text-white font-Oswald text-[18px]">Diseño UX</span>
                    <div className="flex justify-between">
                        <Link href='/blog/analitica-y-metricas-ux' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                            <span className="font-Inter font-medium text-[20px]">Leer blog</span>
                            <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
                    <div className={`mt-[90px] ${isCategoryVisible('ux')}`}>
                        <img className="rounded-[20px] h-[330px] w-full object-cover" src="/asset/img/portadablognicho.jpg" alt="nicho diseño ux" />
                        <h2 className="text-white font-Oswald text-[27px] mt-[45px] border-b border-azulbrillante pb-[28px]">El nicho: Claves para emprender como Diseñador UX/UI</h2>
                        <div className="flex justify-between items-end mt-3">
                            <span className="text-white font-Oswald text-[18px]">Diseño UX/UI</span>
                            <div className="flex justify-between">
                                <Link href='/blog/nichoux' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                                    <span className="font-Inter font-medium text-[20px]">Leer blog</span>
                                    <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                                    </svg>
                                </Link>
                            </div>
                        </div>
                    </div>
                    <div className={`mt-[44px] sm:mt-[90px] ${isCategoryVisible('ux')}`}>

                        <img className="rounded-[20px] h-[330px] w-full object-cover" src="/asset/img/ux-probableV2.jpg" alt="" />
                        <h2 className="text-white font-Oswald text-[27px] mt-[45px] border-b border-azulbrillante pb-[28px]">Diseño de Experiencia de Usuario (UX) basado en Probabilidades</h2>
                        <div className="flex justify-between items-end mt-3">
                            <span className="text-white font-Oswald text-[18px]">Diseño UX/UI</span>
                            <div className="flex justify-between">
                                <Link href='/blog/diseno-ux-y-probabiliades' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                                    <span className="font-Inter font-medium text-[20px]">Leer blog</span>
                                    <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                                    </svg>
                                </Link>
                            </div>
                        </div>

            </div>
            <div className={`mt-[44px] sm:mt-[90px] ${isCategoryVisible('ux')}`}>

                <img className="rounded-[20px] h-[330px] w-full object-cover" src="/asset/img/queesdisenouxHomeGrilla.webp" alt="el programa Figma" />
                <h2 className="text-white font-Oswald text-[27px] mt-[45px] border-b border-azulbrillante pb-[28px]">¿Qué es el diseño UX - UI? Un punto de vista práctico</h2>
                <div className="flex justify-between items-end mt-3">
                    <span className="text-white font-Oswald text-[18px]">Diseño UX/UI</span>
                    <div className="flex justify-between">
                        <Link href='/blog/que-es-diseno-ux-ui' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                            <span className="font-Inter font-medium text-[20px]">Leer blog</span>
                            <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                            </svg>
                        </Link>
                    </div>
                </div>

            </div>
            <div className={`mt-[44px] sm:mt-[90px] ${isCategoryVisible('ux')}`}>

                <img className="rounded-[20px] h-[330px] w-full object-cover" src="/asset/img/grillaBlog-mk.webp" alt="deportista realizando un sprint en bicicleta" />
                <h2 className="text-white font-Oswald text-[27px] mt-[45px] border-b border-azulbrillante pb-[28px]">Metodologías y métodos ágiles para resolver problemas de marketing</h2>
                <div className="flex justify-between items-end mt-3">
                    <span className="text-white font-Oswald text-[18px]">Diseño UX</span>
                    <div className="flex justify-between">
                        <Link href='/blog/metodos-agiles-y-el-marketing' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                            <span className="font-Inter font-medium text-[20px]">Leer blog</span>
                            <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                            </svg>
                        </Link>
                    </div>
                </div>

            </div>
                    <div className={`mt-[44px] sm:mt-[90px] ${isCategoryVisible('video')}`}>
                        {/*
                        <img className="rounded-[20px] h-[330px] w-full object-cover" src="/asset/img/imgportada.png" alt="" />
                        <h2 className="text-white font-Oswald text-[27px] mt-[45px] border-b border-azulbrillante pb-[28px]">Titulo de proyecto 1</h2>
                        <div className="flex justify-between items-end mt-3">
                            <span className="text-white font-Oswald text-[18px]">Videojuegos</span>
                            <div className="flex justify-between">
                                <span className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                                    <button type="button" className="cursor-pointer font-Inter font-medium text-[20px]">Ver proyecto</button>
                                    <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                                    </svg>
                                </span>
                            </div>
                        </div>
                        */}
                    </div>
                </div>
            </div>
        </>
    )
}

export default BlogPage
