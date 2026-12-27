import Image from "next/image";
import Link from "next/link"

const OdisyShoot = () => {
    return (
        <>
            <div className='container mx-auto border-b border-azulbrillante pb-[17px] px-2'>
                <h1 className="font-bold font-Oswald uppercase text-naranjo text-[70px] sm:text-h1pagina mt-28 leading-none">Odisy Shoot</h1>
                <h2 className="text-white font-medium font-Oswald sm:text-[42px] text-[34px] leading-snug">Videojuego shoot 'em up 3D</h2>
            </div>
            <div className="container mx-auto pt-[17px] px-2">
                <img src="/asset/img/logo-odisy-shoot.png" alt="logo OdisyShoot" />
            </div>
            <div className="bg-gradient-to-tr from-[#456173] to-[#45617300] py-[60px] sm:py-[126px] mt-24 px-2">
                <section className="container mx-auto">
                    <div className="grid grid-cols-1">
                        <p className="font-Inter text-letrablanca text-lg mb-4">Como parte del proyecto final del curso de Desarrollo de Videojuegos en Unity de CoderHouse, desarrollé una demo de un juego que combina elementos de género shoot 'em up 3D  y puzles. El objetivo principal de este proyecto fue poner en práctica los conocimientos adquiridos durante el curso. Este videojuego está diseñado específicamente para ser jugado en dispositivos móviles.</p>
                        <a href="./asset/img/odisyshootejecutable.zip" target="_blank" rel="noopener noreferrer"
                            className="inline-flex h-[38px] w-[150px] cursor-pointer items-center justify-center border-2 border-azulbrillante font-Inter text-[15px] font-bold text-azulbrillante transition-colors duration-200 ease-in-out hover:border-naranjo-hover hover:text-naranjo-hover active:border-naranjo active:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                        >
                            Descargar Juego
                        </a>
                    </div>
                </section>
            </div>
            <div className="container mx-auto px-2">
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-3">
                    <div className="text-white border-azulbrillante border border-b-4 mt-55 pt-8 pl-8 pb-8 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <h3 className="font-Oswald font-bold text-[27px]">Idea general</h3>
                        <p className="font-Oswald font-light text-[23px] pr-[15px]">Jorg debe superar acertijos en cada planeta con obstáculos, además de enfrentarse a naves enemigas para avanzar en la historia y llegar a nuevos mundos.</p>
                    </div>
                    <div className="text-white border-azulbrillante border border-b-4 mt-55 pt-8 pl-8 pb-8 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <h3 className="font-Oswald font-bold text-[27px]">Mecánicas básicas</h3>
                        <p className="font-Oswald font-light text-[23px] pr-[15px]">Juego que combina acertijos y elementos de disparos para eliminar naves enemigas. Incluye movimientos tanto del personaje como de la nave, además de cuadros de diálogo integrados en la narrativa.</p>
                    </div>
                    <div className="text-white border-azulbrillante border border-b-4 mt-55 pt-8 pl-8 pb-8 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <h3 className="font-Oswald font-bold text-[27px]">Género</h3>
                        <p className="font-Oswald font-light text-[23px] pr-[15px]">Puzzle + shoot 'em up 3D</p>
                        <h3 className="font-Oswald font-bold text-[27px]">Lenguaje y Programa</h3>
                        <p className="font-Oswald font-light text-[23px] pr-[15px]">C# y Unity</p>
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-2">
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
                    <div className="text-white bg-gradient-to-tr from-[#456173] to-[#45617300] p-[20px] mt-24">
                        <h3 className="font-Oswald font-bold text-[27px]">Dinámica General</h3>
                        <img className="mt-[10px] px-2" src="/asset/img/dinamicajuego.png" alt="dinamica general" />
                    </div>
                    <div className="text-white border-azulbrillante border border-b-4 mt-24 p-[20px] bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <h3 className="font-Oswald font-bold text-[27px]">Escenario #1</h3>
                        <img className="mt-[10px] px-2" src="/asset/img/escenapro1.png" alt="esenario juego unity" />
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-2">
                <div className="grid gap-5 grid-cols-1 sm:grid-cols-2">
                    <div className="text-white border-azulbrillante border border-b-4 mt-24 pt-8 pl-8 pb-8 bg-gradient-to-t from-[#45617350] to-[#45617300]">
                        <h3 className="font-Oswald font-bold text-[27px]">Escenario #2</h3>
                        <img className="mt-[10px] px-2" src="/asset/img/escenapro2.png" alt="esenario juego unity" />
                    </div>
                    <div className="text-white bg-gradient-to-tr from-[#456173] to-[#45617300] p-[20px] mt-24">
                    <h3 className="font-Oswald font-bold text-[27px]">Escenario #3</h3>
                    <img className="mt-[10px] px-2" src="/asset/img/escenapro3.png" alt="esenario juego unity" />
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-2">
                <div className="grid gap-5 grid-cols-1">
                    <div className="text-white bg-gradient-to-tr from-[#456173] to-[#45617300] p-[20px] mt-24">
                        <h3 className="font-Oswald font-bold text-[27px]">Juego Ejecutado</h3>
                        <img className="mt-[10px] px-2 m-auto" src="/asset/img/vistamoviljuego.png" alt="" />
                    </div>
                </div>
            </div>
            <div className="mt-[50px] sm:mt-[73px] border-t border-azulbrillante px-2">
                <section className="container mx-auto mt-[20px] sm:mt-[73px] pb-[125px]">
                    <h2 className="text-white font-medium font-Oswald text-[42px]">Otros proyectos</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 mt-[0px] sm:mt-[37px]">
                        <div className='mt-[90px]'>
                            <Image src="/asset/img/portadacomicapp.png" alt="" width={1200} height={630} className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" />
                            <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">Comic App</h2>
                            <div className="flex justify-between items-end mt-3">
                                <span className="text-white font-Oswald text-[18px]">Diseño UX/UI</span>
                                <div className="flex justify-between">
                                <Link href='/proyectos/comicapp' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                                    <span className="font-Inter font-medium text-[20px]">Ver proyecto</span>
                                    <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                                    </svg>
                                </Link>
                                </div>
                            </div>
                        </div>
                        <div className='mt-[90px]'>
                            <Image src="/asset/img/portadatoomics.png" alt="" width={1200} height={630} className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" />
                            <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">Rediseño App Toomics</h2>
                            <div className="flex justify-between items-end mt-3">
                                <span className="text-white font-Oswald text-[18px]">Diseño UX/UI</span>
                                <div className="flex justify-between">
                                <Link href='/proyectos/toomics' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                                    <span className="font-Inter font-medium text-[20px]">Ver proyecto</span>
                                    <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                        <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                                    </svg>
                                </Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </>
    )
}
export default OdisyShoot
