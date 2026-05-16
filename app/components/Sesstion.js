"use client"
import { SessionProvider } from "next-auth/react"



const Sesstion = ({ children }) => {
    return (
        <SessionProvider>
            {children}
        </SessionProvider>
    )
}

export default Sesstion