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
                        <a href="https://github.com/comicway/MarsRoverPhotos" target="_blank" rel="noopener noreferrer">
                            <button className="h-[38px] w-[150px] border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px]">Ver en Github</button>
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
                                <Link href='/proyectos/comicapp'>
                                    <button className="text-azulbrillante font-Inter font-medium text-[20px]">Ver proyecto</button>
                                </Link>
                                    <img className="pl-1" src="/asset/img/vectorflecha.svg" alt="" width="20" height="20" />
                                </div>
                            </div>
                        </div>
                        <div className='mt-[90px]'>
                            <Image src="/asset/img/portadatoomics.png" alt="" width={1200} height={630} className="rounded-[20px] sm:h-[507px] h-auto w-full object-cover" />
                            <h2 className="text-white font-Oswald text-[27px] sm:mt-[45px] mt-[24px] border-b-4 border-azulbrillante pb-[28px]">Rediseño App Toomics</h2>
                            <div className="flex justify-between items-end mt-3">
                                <span className="text-white font-Oswald text-[18px]">Diseño UX/UI</span>
                                <div className="flex justify-between">
                                <Link href='/proyectos/toomics'>
                                    <button className="text-azulbrillante font-Inter font-medium text-[20px]">Ver proyecto</button>
                                </Link>
                                    <img className="pl-1" src="/asset/img/vectorflecha.svg" alt="" width="20" height="20" />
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
