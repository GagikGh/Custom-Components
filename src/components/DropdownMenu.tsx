import { useEffect, useRef, useState } from "react";

const placementStyles: Record<string, string> = {
    bottomLeft: "left-0 top-full",
    bottom: "left-1/2 top-full transform -translate-x-1/2",
    bottomRight: "right-0 top-full",
    topLeft: "bottom-full",
    top: "bottom-full left-1/2 transform -translate-x-1/2",
    topRight: "bottom-full right-0",
};

function DropdownMenu({ menuItems, placement = "bottomLeft", trigger = "hover" }: { menuItems: string[], placement: string; trigger: string }) {
    const menuRef = useRef<HTMLDivElement>(null);
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        function handleCloseMenu(e: MouseEvent) {
            if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        }

        if (trigger === "click") {
            document.addEventListener("mousedown", handleCloseMenu);
            return () => {
                document.removeEventListener("mousedown", handleCloseMenu);
            };
        }
    }, []);


    return (
        <div
            ref={menuRef}
            className='relative'
            onMouseLeave={trigger === "hover" ? () => setIsOpen(false) : undefined}
        >
            <div
                className='flex px-4 py-2 gap-2 items-center hover:cursor-pointer  hover:text-blue-500'
                onClick={trigger === "click" ? () => setIsOpen(!isOpen) : undefined}
                onMouseEnter={trigger === "hover" ? () => setIsOpen(true) : undefined}
            >
                <button className='hover:cursor-pointer'>
                    Open Dropdown
                </button>
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="inline w-4 h-4 ml-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
            </div>
            {isOpen && (
                <div className={`absolute ${placementStyles[placement]} p-2 shadow-md border border-gray-200 rounded-lg w-50`}>
                    {menuItems.map((item, index) => (
                        <div
                            key={index}
                            className='px-2 py-1 rounded-md hover:bg-gray-300 hover:cursor-pointer'
                        >
                            {item}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default DropdownMenu;