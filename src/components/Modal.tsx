import { createPortal } from "react-dom";
import {type ReactNode, useEffect} from "react";

function Modal({ isOpen, setIsOpen, children, title } : {isOpen: boolean, setIsOpen: (isOpen: boolean) => void, children: ReactNode, title?: string }) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "auto";
        }
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    if (!isOpen) return null;

    return createPortal(
        <>
            <div
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-40"
                onClick={() => setIsOpen(false)}
            />

            <div
                className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                 w-[500px] max-w-[90%] bg-white rounded-2xl shadow-lg
                 p-6 z-50 transition-all duration-500 flex flex-col gap-4"
            >
                {title && <h2 className="text-xl font-bold">{title}</h2>}

                {children}
            </div>
        </>, document.body
    );

}

export default Modal;
