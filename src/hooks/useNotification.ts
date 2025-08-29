import { useState } from "react";

export default function useNotification() {
    const [notifications, setNotifications] = useState<{type: string, message: string}[]>([]);
    console.log('notifications', notifications);

    const addNotification = (type: string, message: string) => {

        console.log("Click")
        const newItem = {type, message};
        const newItems = [newItem, ...notifications]
        setNotifications(newItems);
        setTimeout(() => {
            setNotifications(prevState => {
                console.log("prevState", prevState)
                const copyNotifications = [...prevState];
                copyNotifications.pop();
                return copyNotifications;
            });
        }, 4000);
    };

    return { notifications, setNotifications, addNotification };
}
