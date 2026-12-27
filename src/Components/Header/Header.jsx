"use client";

import React from 'react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Menu from '../Menu/Menu';

const HeaderScript = () => {

    const [displayMenu, setDisplayMenu] = useState(false);
    const [isDivHidden,setIsDivHidden] = useState(false);

    const toggleMenu = () => {
        setDisplayMenu(!displayMenu);
        setIsDivHidden(!isDivHidden);
    };

    const pathname = usePathname() || '/';
    const nombreTitulo = pathname === '/'
        ? 'home y cv'
        : pathname.startsWith('/diseno-ux-ui')
            ? 'diseño ux/ui'
            : pathname === '/designsystem' || pathname.startsWith('/designsystem/')
                ? 'design system'
                : pathname.split('/').pop();

    // En las landings de servicio el header se reduce a logo + título:
    // se oculta el menú hamburguesa y se cierra el menú si venía abierto de otra página.
    const esLanding = pathname === '/paidmedia' || pathname.startsWith('/paidmedia/')
        || pathname === '/diseno-ux-ui' || pathname.startsWith('/diseno-ux-ui/');

    useEffect(() => {
        if (esLanding) {
            setDisplayMenu(false);
            setIsDivHidden(false);
        }
    }, [esLanding]);

    return (
      <>
      <div className={`container mx-auto px-4 relative z-20 ${isDivHidden ? 'hidden' : ''}`}>
        <div className='grid gap-0 grid-cols-2 h-[60px] sm:grid-cols-3 sm:h-106'>
            <div className='flex items-center'>
                <Link href='/'>
                    <img src="/asset/img/logomoisesscript.svg" alt="logo moises.script" width="200" height="40" />
                </Link>
            </div>
            <div className='sm:flex items-center justify-center hidden'>
                <p className='font-Oswald text-letrablanca text-titulopagina uppercase'>{nombreTitulo}</p>
            </div>
            <div className='flex items-center justify-end'>
                <button className='h-7 w-55 bg-fondobtnmenu rounded-full border-4 border-colorborder hidden'>
                    <div className='h-18 w-18 bg-naranjo rounded-full'></div>
                </button>
                {esLanding ? (
                    // Móvil: el título ocupa el lugar del icono de menú (que permanece oculto)
                    <p className='sm:hidden font-Oswald text-letrablanca text-titulopagina uppercase text-right leading-none'>{nombreTitulo}</p>
                ) : (
                    <button
                        type="button"
                        onClick={toggleMenu}
                        aria-label="Abrir menú"
                        aria-expanded={displayMenu}
                        className={`group cursor-pointer rounded-md text-azulbrillante transition-colors duration-200 ease-in-out hover:text-naranjo-hover active:text-naranjo focus-visible:text-azulbrillante focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante ${displayMenu ? 'text-naranjo' : ''}`}
                    >
                        <svg
                            width="30"
                            height="30"
                            viewBox="0 0 18 13"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                            className="m-auto"
                            aria-hidden="true"
                        >
                            <rect x="7.2002" width="10.8" height="3" fill="currentColor" />
                            <rect x="2.87988" y="5" width="15.12" height="3" fill="currentColor" />
                            <rect y="10" width="18" height="3" fill="currentColor" />
                        </svg>
                    </button>
                )}
            </div>
        </div>
      </div>
      {!esLanding && displayMenu && <Menu toggle={toggleMenu} />}
      </>
    )
};

export default HeaderScript
