import { createContext, useContext, useState } from "react";

const DrawerContext = createContext();

export function DrawerProvider({ children }) {
    const [ isOpen, setIsOpen ]  = useState(false);

    const closeDrawer = () => setIsOpen(false);
    const toggleDrawer = () => setIsOpen(!isOpen);

    return (
        <DrawerContext.Provider value={{ isOpen, closeDrawer, toggleDrawer }}>
            {children}
        </DrawerContext.Provider>
    )
}

export const useDrawer = () => useContext(DrawerContext);