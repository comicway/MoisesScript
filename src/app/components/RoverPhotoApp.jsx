import Image from "next/image";
import Link from "next/link"

// Vistas clave de la app.
// Para activar las capturas, asigna la ruta del archivo en `imagen`
// (por ejemplo: "/asset/img/rover-seleccion-rover.png").
const pantallas = [
    {
        numero: "01",
        titulo: "Selección de rover",
        descripcion: "Pantalla de entrada. Los tres rovers marcianos (Curiosity, Opportunity y Spirit) se presentan con su modelo 3D. El botón Seleccionar permanece deshabilitado hasta que el usuario elige uno.",
        imagen: null,
    },
    {
        numero: "02",
        titulo: "Selección de fecha",
        descripcion: "Calendario con formato de fecha, navegación por mes y año, y opción de limpiar la selección. La acción Siguiente se bloquea hasta que exista una fecha válida.",
        imagen: null,
    },
    {
        numero: "03",
        titulo: "Feed de fotos",
        descripcion: "Grilla de dos columnas con las primeras fotos del día, encabezada por el rover y la fecha elegida. Incluye un estado vacío cuando no hay imágenes disponibles para esa fecha.",
        imagen: null,
    },
    {
        numero: "04",
        titulo: "Manifiesto del rover",
        descripcion: "Panel de contexto con el estado del rover, fecha de lanzamiento, inicio de actividades, último día de fotos, total de soles y total de fotos registradas.",
        imagen: null,
    },
];

const RoverPhotoApp = () => {
    return (
        <>
            <div className='container mx-auto border-b border-azulbrillante pb-[17px] px-2'>
                <h1 className="font-bold font-Oswald uppercase text-naranjo text-[70px] sm:text-h1pagina mt-28 leading-none">Rover Photos App</h1>
                <h2 className="text-white font-medium font-Oswald sm:text-[42px] text-[34px] leading-snug">Aplicación conectada a la API de la NASA</h2>
            </div>
            <div className="bg-gradient-to-tr from-[#456173] to-[#45617300] py-[60px] sm:py-[126px] mt-24 px-2">
                <section className="container mx-auto">
                    <div className="grid grid-cols-1">
                        <p className="font-Inter text-letrablanca text-lg mb-4">La aplicación, desarrollada con React JS, se conecta a la API de la NASA para acceder a la información de tres rovers marcianos (Curiosity, Opportunity y Spirit). Los usuarios pueden seleccionar un rover y una fecha específica para ver las 20 primeras fotos tomadas ese día. La aplicación también permite consultar el manifiesto de cada rover, mostrando detalles como nombre, estado, fechas de lanzamiento e inicio de actividades, total de soles y fotos.</p>
                        <p className="font-Inter text-letrablanca text-lg mb-4"><strong className="text-white font-bold">El reto:</strong> la NASA publica miles de fotos marcianas, pero explorarlas exige conocer la API, el rover y la fecha. La app traduce esa complejidad en tres pasos: elegir rover, elegir fecha y ver fotos.</p>
                        <p className="font-Inter text-letrablanca text-lg mb-4">El desarrollo se basó en peticiones GET a la API, y el diseño visual se definió mediante un Moodboard, estudio de colores y tipografía, bocetos y un prototipo de alta fidelidad, cuya maquetación final se realizó con TailwindCSS.</p>
                        <p className="font-Inter text-letrablanca text-lg mb-4"><strong className="text-white font-bold">Decisiones de UX/UI:</strong> flujo secuencial con un solo CTA por pantalla, estado deshabilitado hasta completar el paso anterior y el manifiesto del rover como contexto antes de elegir fecha. Paleta marciana y Space Grotesk para reforzar el tema.</p>
                        <p className="font-Inter text-letrablanca text-lg mb-4"><strong className="text-white font-bold">Aprendizaje:</strong> consumo de API REST, manejo de estados de carga y error, y diseño mobile-first. La lección técnica: la API key nunca debe vivir en el cliente; hoy ese consumo requiere un proxy en servidor.</p>
                        <a href="https://github.com/comicway/MarsRoverPhotos" target="_blank" rel="noopener noreferrer"
                            className="inline-flex h-[38px] w-[150px] cursor-pointer items-center justify-center border-2 border-azulbrillante font-Inter text-[15px] font-bold text-azulbrillante transition-colors duration-200 ease-in-out hover:border-naranjo-hover hover:text-naranjo-hover active:border-naranjo active:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante"
                        >
                            Ver en Github
                        </a>
                    </div>
                </section>
            </div>
            <div className="container mx-auto px-2">
                <div className="grid gap-5 grid-cols-1">
                    <div className="text-white bg-gradient-to-tr from-[#456173] to-[#45617300] p-[20px] mt-24">
                        <h3 className="font-Oswald font-bold text-[27px]">Moodboard</h3>
                        <img className="mt-[10px] px-2 m-auto" src="/asset/img/moodboard-roverapp.png" alt="Moodboard de Rover Photos App con referencias de Marte, rovers y paleta marciana" />
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-2">
                <div className="grid gap-5 grid-cols-1">
                    <div className="text-white bg-gradient-to-tr from-[#456173] to-[#45617300] p-[20px] mt-24">
                        <h3 className="font-Oswald font-bold text-[27px]">UI Kits</h3>
                        <img className="mt-[10px] px-2 m-auto" src="/asset/img/uikit-roverapp.png" alt="UI kit de Rover Photos App con paleta de color, tipografía Space Grotesk, escala tipográfica, botones y campo de texto" />
                    </div>
                </div>
            </div>
            <div className="container mx-auto px-2">
                <section className="mt-24">
                    <h2 className="text-white font-medium font-Oswald text-[34px] sm:text-[42px]">Pantallas principales</h2>
                    <p className="font-Inter text-letrablanca text-lg mt-4">El recorrido completo de la aplicación en cuatro vistas: desde la elección del rover hasta el detalle de su manifiesto.</p>
                    <div className="grid gap-5 grid-cols-1 sm:grid-cols-2 mt-8">
                        {pantallas.map((pantalla) => (
                            <article key={pantalla.numero} className="text-white bg-gradient-to-tr from-[#456173] to-[#45617300] p-[20px]">
                                {pantalla.imagen && (
                                    <img className="w-full h-auto" src={pantalla.imagen} alt={`Pantalla ${pantalla.titulo} de Rover Photos App`} loading="lazy" decoding="async" />
                                )}
                                <p className="font-Oswald font-bold text-naranjo text-[18px]">{pantalla.numero}</p>
                                <h3 className="font-Oswald font-bold text-[27px]">{pantalla.titulo}</h3>
                                <p className="font-Inter text-letrablanca text-[16px] leading-relaxed mt-2">{pantalla.descripcion}</p>
                            </article>
                        ))}
                    </div>
                </section>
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
export default RoverPhotoApp
