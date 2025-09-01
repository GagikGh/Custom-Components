const colorMap: Record<string, string> = {
    success: "text-green-600",
    warning: "text-yellow-600",
    error: "text-red-600",
};

function Notifications({ notifications }: { notifications: { type: string; message: string }[] }) {
    const notificationsReversed = [...notifications].reverse().map((item, index) => {
        const color = colorMap[item.type] || "";

        return (
            <div
                key={index}
                className={`top-20 right-10 p-10 rounded border border-gray-200 shadow-md text-2xl ${color} transition-all`}
                style={{ animation: "fadeInOut 4s ease forwards" }}
            >
                {item.message}
            </div>
        );
    });

    return (
        <div className="w-fit mx-auto fixed right-0 top-0 z-50 flex flex-col gap-4 justify-center items-center">
            {notificationsReversed}
        </div>
    );
}

export default Notifications;
