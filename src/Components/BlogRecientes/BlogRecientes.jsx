import Link from "next/link"

const BlogRecientes = () => {
    return (
        <>
            <section className="container mx-auto sm:mt-[140px] mt-[67px] sm:pt-[104px] pb-[125px]">
                <div className="grid grid-cols-1">
                    <div className="px-5">
                        <span className="text-white font-Oswald font-bold text-[22px]">Mis artículos recientes</span>
                        <div className="sm:flex sm:justify-between sm:items-end">
                            <h2 className="text-naranjo font-medium font-Oswald uppercase text-[53px] sm:text-[65px]">Mira mi blog</h2>
                            <Link href='/blog' className="ml-auto">
                                <button className="h-[38px] w-[114px] border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px] cursor-pointer transition-colors duration-200 ease-in-out hover:border-naranjo-hover hover:text-naranjo-hover active:border-naranjo active:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante hidden sm:block ml-auto">Ver todos</button>
                            </Link>
                            <div className="flex justify-end">
                                <Link href='/blog'>
                                    <button className="h-[38px] w-[114px] border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px] cursor-pointer transition-colors duration-200 ease-in-out hover:border-naranjo-hover hover:text-naranjo-hover active:border-naranjo active:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante block sm:hidden">Ver todos</button>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 mt-[117px] px-2">
            <div className="mt-[20px]">
                <img className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" src="/asset/img/homeGrilla-prompt.webp" alt="" />
                <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">Vibe coding para diseñadores UX / UI, ¡NO!, mejor usa Ingeneria de Prompt</h2>
                <div className="flex justify-between items-end mt-3">
                    <span className="text-white font-Oswald text-[18px]">Diseño UX/UI</span>
                    <div className="flex justify-between">
                        <Link href='/blog/vibe-coding-vs-ingenieria-de-prompts' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante font-Inter font-medium text-[20px] transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                            Leer blog
                            <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="mt-[20px]">
                <img className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" src="/asset/img/homeGrilla-metrics.webp" alt="persona viendo metricas en un computador" />
                <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">¡Hey, Diseñador UX! Piérdele el miedo a las métricas</h2>
                <div className="flex justify-between items-end mt-3">
                    <span className="text-white font-Oswald text-[18px]">Diseño UX</span>
                    <div className="flex justify-between">
                        <Link href='/blog/analitica-y-metricas-ux' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante font-Inter font-medium text-[20px] transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                            Leer blog
                            <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="mt-[20px]">
                <img className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" src="/asset/img/queesdisenouxHomeGrilla.webp" alt="computador con programa Figma" />
                <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">¿Qué es el diseño UX - UI? Un punto de vista práctico</h2>
                <div className="flex justify-between items-end mt-3">
                    <span className="text-white font-Oswald text-[18px]">Diseño UX/UI</span>
                    <div className="flex justify-between">
                        <Link href='/blog/que-es-diseno-ux-ui' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante font-Inter font-medium text-[20px] transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                            Leer blog
                            <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="mt-[20px]">
                <img className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" src="/asset/img/HomeGrilla-mk.webp" alt="ciclista mujer realizando un sprint" />
                <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">Metodologías y métodos ágiles para resolver problemas de marketing</h2>
                <div className="flex justify-between items-end mt-3">
                    <span className="text-white font-Oswald text-[18px]">Diseño UX</span>
                    <div className="flex justify-between">
                        <Link href='/blog/metodos-agiles-y-el-marketing' className="group inline-flex cursor-pointer items-center gap-1 text-azulbrillante font-Inter font-medium text-[20px] transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante">
                            Leer blog
                            <svg className="h-[20px] w-[20px] shrink-0" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                                <path fillRule="evenodd" clipRule="evenodd" d="M5.24985 0.75H16.4998C16.6988 0.75 16.8895 0.829018 17.0302 0.96967C17.1708 1.11032 17.2498 1.30109 17.2498 1.5V12.75C17.2498 12.9489 17.1708 13.1397 17.0302 13.2803C16.8895 13.421 16.6988 13.5 16.4998 13.5C16.3009 13.5 16.1102 13.421 15.9695 13.2803C15.8289 13.1397 15.7498 12.9489 15.7498 12.75V3.31L2.02985 17.03C1.88767 17.1625 1.69963 17.2346 1.50532 17.2312C1.31102 17.2277 1.12564 17.149 0.988225 17.0116C0.850812 16.8742 0.7721 16.6888 0.768672 16.4945C0.765243 16.3002 0.837366 16.1122 0.969847 15.97L14.6898 2.25H5.24985C5.05093 2.25 4.86017 2.17098 4.71952 2.03033C4.57886 1.88968 4.49985 1.69891 4.49985 1.5C4.49985 1.30109 4.57886 1.11032 4.71952 0.96967C4.86017 0.829018 5.05093 0.75 5.24985 0.75Z" fill="currentColor" />
                            </svg>
                        </Link>
                    </div>
                </div>
            </div>
                </div>
            </section>
        </>
    )
}
export default BlogRecientes
