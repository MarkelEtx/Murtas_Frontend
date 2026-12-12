import { useRef, useEffect } from "react";
import { X } from "lucide-react";
import styles from "./Modal.module.css";

interface ModalProps {
    abierto: boolean;
    onCerrar: () => void;
    titulo: string;
    children: React.ReactNode;
}

function Modal({ abierto, onCerrar, titulo, children }: ModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    // CONTROLAR APERTURA Y CIERRE
    useEffect(() => {
        const dialog = dialogRef.current;

        if (!dialog) return;

        if (abierto) {
            dialog.showModal();
        } else {
            dialog.close();
        }
    }, [abierto]);//se ejecuta cuando cambia abierto

    return (
        <dialog ref={dialogRef} className={styles.modal}
            onClick={(event) => {
                // target: elemento donde se hizo clic.
                // currentTarget: elemento que tiene asociado el evento(click en este caso) (dialog).
                // el fondo cuenta como dialog pero el contenido no, asi que solo cierra si clickamos cuando no es contenido
                if (event.target === event.currentTarget) {
                    onCerrar();
                }
            }}
            onCancel={(event) => {
                event.preventDefault();
                onCerrar();
            }}>
            <div className={styles.contenido}>
                <div className={styles.cabecera}>
                    <h2>{titulo}</h2>

                    <button type="button" className={styles.botonCerrar} onClick={onCerrar}>
                        <X size={30}/>
                    </button>
                </div>

                {children}
            </div>
        </dialog>
    );

}

export default Modal;