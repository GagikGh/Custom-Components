import { useState } from "react";

function Collapse({ collapseList, defaultActiveKey=[0] }: { collapseList: Record<string, string>[], defaultActiveKey?: number[] }) {
    const [openPanels, setOpenPanels] = useState<number[]>(defaultActiveKey);

    const handleOpenPanel = (index: number) => {
        setOpenPanels((prev) =>
            prev.includes(index) ? prev.filter((v) => v !== index) : [...prev, index]
        );
    };

    return (
        <div className="border border-gray-200 shadow-sm w-[300px] mx-auto rounded-md my-4">
            {collapseList.map((item, index: number) => {
                const isOpen = openPanels.includes(index);

                return (
                    <div key={index}>
                        {/* Header */}
                        <div
                            className="bg-gray-100 px-6 py-4 text-lg flex items-center gap-2 border-b border-gray-200 cursor-pointer"
                            onClick={() => handleOpenPanel(index)}
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className={`w-4 h-4 transform transition-transform duration-300 ${isOpen ? "rotate-90" : ""}`}
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 5l7 7-7 7"
                                />
                            </svg>
                            <p>{item.header}</p>
                        </div>
                        <div
                            className={`overflow-hidden transition-all duration-300 ease-in-out ${ isOpen ? "max-h-40 opacity-100" : "max-h-0 opacity-0" }`}
                        >
                            <p className="px-6 py-4 text-md bg-white">{item.text}</p>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}

export default Collapse;
