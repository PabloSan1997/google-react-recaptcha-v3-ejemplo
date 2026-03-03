import React from "react"
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3';




export default function Formulario({ readapi }: { readapi(d: IForm): void }) {
    const [nombre, setNombre] = React.useState('');
    const [mensaje, setMensaje] = React.useState('');
    const { executeRecaptcha } = useGoogleReCaptcha();
    return (
        <form className="formulario" onSubmit={async e => {
            e.preventDefault();
            if (!executeRecaptcha)
                return;
            const token = await executeRecaptcha('submit');

            if (token)
                readapi({ name: nombre, message: mensaje, token });
        }}>
            <h2>Mi primer ejemplo</h2>
            <label htmlFor="nombre">Nombre</label>
            <input
                type="text" placeholder="Escribir..."
                id="nombre"
                value={nombre}
                onChange={e => setNombre(e.target.value)}
            />
            <label htmlFor="mensaje">Mensaje</label>
            <textarea
                name=""
                id="mensaje"
                value={mensaje}
                onChange={e => setMensaje(e.target.value)}
            ></textarea>
            <button type="submit">Enviar</button>
        </form>
    )
}
