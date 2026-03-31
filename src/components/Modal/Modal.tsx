import type { Dispatch, SetStateAction } from "react";
import Styles from "./styles.module.css";

interface ModalProps {
    setIsOpen: Dispatch<SetStateAction<boolean>>;
}

export default function Modal({ setIsOpen }: ModalProps) {
    return (
        <div className={Styles.modal}>
            <div className={Styles.modalBody}>
                <header className={Styles.modalHeader}>
                    <h3>Olá!</h3>
                    <button className="button" onClick={() => setIsOpen(prev => !prev)}>Fechar</button>
                </header>
            </div>
        </div>
    )
}