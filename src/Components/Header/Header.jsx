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
                    <button onClick={toggleMenu} aria-label="Abrir menú">
                            <img src="/asset/img/lineasmenu.svg" alt="lineas menu" className='m-auto'width="30" height="30" />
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
