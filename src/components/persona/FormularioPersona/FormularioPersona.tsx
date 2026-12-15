import { useState } from "react";
import { register } from "../../../services/authService";
import styles from "./FormularioPersona.module.css";

interface FormularioPersonaProps {
    onCancelar: () => void;
    onCreada: () => void;
}

function FormularioPersona({ onCancelar, onCreada }: FormularioPersonaProps) {
    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [confirmarPassword, setConfirmarPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (password !== confirmarPassword) {
            setError("Las contraseñas no coinciden");
            return;
        }

        try {
            setLoading(true);
            setError("");

            await register({
                nombre: nombre.trim(),
                email: email.trim(),
                password
            });

            onCreada();
            onCancelar();

        } catch (error) {
            setError(
                error instanceof Error
                    ? error.message
                    : "Error al crear la persona"
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <form className={styles.formulario} onSubmit={handleSubmit}>
            <div className={styles.introduccion}>
                <span>👤</span>
                <p>
                    <strong>Nuevo usuario</strong>
                    <br />
                    Crea una cuenta para un miembro del equipo.
                </p>
            </div>

            <div className={styles.campo}>
                <label htmlFor="nombrePersona">Nombre *</label>
                <input
                    id="nombrePersona"
                    type="text"
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Nombre completo"
                    required
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="emailPersona">Email *</label>
                <input
                    id="emailPersona"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="correo@ejemplo.com"
                    required
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="passwordPersona">Contraseña *</label>
                <input
                    id="passwordPersona"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
            </div>

            <div className={styles.campo}>
                <label htmlFor="confirmarPassword">Repetir contraseña *</label>
                <input
                    id="confirmarPassword"
                    type="password"
                    value={confirmarPassword}
                    onChange={(e) => setConfirmarPassword(e.target.value)}
                    required
                />
            </div>

            {error && <p className={styles.error}>{error}</p>}

            <div className={styles.botones}>
                <button
                    type="button"
                    onClick={onCancelar}
                    disabled={loading}
                >
                    Cancelar
                </button>

                <button type="submit" disabled={loading}>
                    {loading ? "Creando..." : "Crear persona"}
                </button>
            </div>
        </form>
    );
}

export default FormularioPersona;