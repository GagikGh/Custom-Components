import { useEffect } from "react";

function Drawer({ isOpen, setIsOpen, width = '400px' }) {
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
            document.body.style.overflow = "auto";
        }

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isOpen]);

    return (
        <>
            <div
                className={`fixed inset-0 bg-black/50 transition-opacity duration-500 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                onClick={() => setIsOpen(false)}
            />

            <div
                className={`fixed top-0 right-0 w-${width} h-screen bg-white shadow-lg transition-transform duration-500 ${isOpen ? "translate-x-0" : "translate-x-full"}`}
                style={{ width }}
            >
                <div className="flex items-center justify-between p-4">
                    <p className="text-xl font-bold">Custom Drawer</p>
                    <button
                        onClick={() => setIsOpen(false)}
                        className='cursor-pointer'
                    >
                        X
                    </button>
                </div>
            </div>
        </>
    );
}

export default Drawer;
