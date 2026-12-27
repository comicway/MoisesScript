"use client";
import { useState } from 'react';
import { Formik, Form, Field, ErrorMessage } from "formik";
import axios from 'axios';

const validate = (values) => {
    const errors = {};
    if (!values.nombre) {
        errors.nombre = "El nombre es requerido";
    } else if (!/^[\p{L}\s.'-]+$/u.test(values.nombre)) {
        // \p{L} acepta letras con tilde y ñ
        errors.nombre = "El nombre debe contener solo letras";
    }
    if (!values.telefono) {
        errors.telefono = "El teléfono es requerido";
    } else if (!/^[\d\s()+.-]+$/.test(values.telefono)) {
        errors.telefono = "El teléfono debe contener solo números";
    }
    if (!values.email) {
        errors.email = "El email es requerido";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
        errors.email = "El email no es válido";
    }
    if (!values.about) {
        errors.about = "El mensaje es requerido";
    } 
    return errors;
};

const Contacto = () => {
    const [submitMessage, setSubmitMessage] = useState('');

    return (
        <>
            <section className='container mx-auto border-b border-azulbrillante pb-[17px]'>
                <h1 className="font-bold font-Oswald uppercase text-naranjo text-h1pagina mt-28">FORMULARIO DE CONTACTO</h1>
                <h2 className="font-light font-Oswald text-azulbrillante text-[111px]">deja tu mensaje aquí</h2>
            </section>
            <Formik
                initialValues={{
                    nombre: "",
                    telefono: "",
                    email: "",
                    about: "",
                }}
                validate={validate}
                onSubmit={async (values, { setSubmitting, resetForm }) => {
                    setSubmitMessage('');
                    try {
                        const response = await axios.post('/api/sendEmail', values);
                        console.log('Email enviado:', response.data);
                        setSubmitMessage('Su correo ha sido enviado con éxito, espere, en breve recibirá una respuesta. Muchas gracias.'); // Set success message
                        resetForm();
                    } catch (error) {
                        console.error('Error al enviar el email:', error);
                        // Muestra el mensaje real que devuelve la API (si existe)
                        setSubmitMessage(error?.response?.data?.error || 'Hubo un error al enviar el correo. Por favor, inténtelo de nuevo.');
                    }
                    setSubmitting(false);
                    console.log(values)
                }}
            >
                {({ isSubmitting }) => (
                    <Form className="container mx-auto">
                        <div className="flex justify-center">
                            <Field name="nombre" type="text" placeholder="Nombre*"  className="mt-[135px] max-w-2xl w-full rounded-sm bg-[#1E293B] px-3 py-1.5 text-base text-white font-Inter outline outline-1 -outline-offset-1 outline-fondobtnmenu placeholder:text-azulbrillante focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-azulbrillante sm:text-sm/6"/>
                        </div>
                        <div className="text-[#BF3A0A] flex justify-center">
                            <ErrorMessage name="nombre"/>
                        </div>
                        <div className="flex justify-center">
                            <Field name="telefono" placeholder="Teléfono*" type="tel" className="mt-[12px] max-w-2xl w-full rounded-sm bg-[#1E293B] px-3 py-1.5 text-base text-white font-Inter outline outline-1 -outline-offset-1 outline-fondobtnmenu placeholder:text-azulbrillante focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-azulbrillante sm:text-sm/6"/>
                        </div>
                        <div className="text-[#BF3A0A] flex justify-center">
                            <ErrorMessage name="telefono"/>
                        </div>
                        <div className="flex justify-center">
                            <Field name="email" placeholder="Email*" type="email" className="mt-[12px] max-w-2xl w-full rounded-sm bg-[#1E293B] px-3 py-1.5 text-base text-white font-Inter outline outline-1 -outline-offset-1 outline-fondobtnmenu placeholder:text-azulbrillante focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-azulbrillante sm:text-sm/6"/>
                        </div>
                        <div className="text-[#BF3A0A] flex justify-center">
                            <ErrorMessage name="email"/>
                        </div>
                        <div className="flex justify-center">
                            <Field name="about" placeholder="Mensaje*" as="textarea" rows="6" className="mt-[12px] max-w-2xl w-full rounded-sm bg-[#1E293B] px-3 py-1.5 text-base text-white font-Inter outline outline-1 -outline-offset-1 outline-fondobtnmenu placeholder:text-azulbrillante focus:outline focus:outline-2 focus:-outline-offset-2 focus:outline-azulbrillante sm:text-sm/6"/>
                        </div>
                        <div className="text-[#BF3A0A] flex justify-center">
                            <ErrorMessage name="about"/>
                        </div>
                        <div className="flex justify-center">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="h-[38px] max-w-2xl w-full mt-[21px] border-2 border-azulbrillante font-bold font-Inter text-azulbrillante text-[15px] cursor-pointer transition-colors duration-200 ease-in-out hover:border-naranjo-hover hover:text-naranjo-hover active:border-naranjo active:text-naranjo focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-azulbrillante disabled:opacity-50" // Add disabled style
                            >
                                {isSubmitting ? 'Enviando...' : 'Enviar'}
                            </button>
                        </div>
                        {submitMessage && (
                            <div style={{ marginTop: '1rem', textAlign: 'center', color: 'white', padding: '10px', fontSize: '18px' }}>
                                {submitMessage}
                            </div>
                        )}
                    </Form>
                )}
             </Formik>
        </>
    )
}
export default Contacto;