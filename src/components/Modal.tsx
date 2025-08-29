import { useEffect } from "react";
import Button from "./Button.tsx";

function Modal({ isOpen, setIsOpen , title = "Modal Title", content = 'This is the modal content'}) {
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

    return isOpen && (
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

                <h2 className="text-xl font-bold">{title}</h2>
                <p>{content}</p>
                <div className="self-end">
                    <Button
                        onClick={() => setIsOpen(false)}
                        type='text'
                        label='Cancel'
                    />

                    <Button
                        onClick={() => setIsOpen(false)}
                        type='text'
                        label='OK'
                    />

                </div>

            </div>
        </>
    );

}

export default Modal;
