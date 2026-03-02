import {useEffect} from "react"
import {socket} from "../socket/socket.ts"

export const useSocket = (event: string, callback: (data:any) => void) => {
    useEffect(() => {
        if(!socket) return

        socket.on(event, callback)
        return () => {
            socket.off(event, callback)
        }
    },[event, callback])
}

export const emitSocket = (event: string, data?: any) => {
    if(!socket) return
    
    if(data) {
        socket.emit(event, data)
    } else {
        socket.emit(event)
    }
}

