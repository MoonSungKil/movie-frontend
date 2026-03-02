import {io, Socket} from "socket.io-client"

export let socket:Socket

export const initSocket = () => {
    if (!socket) {
        socket = io("http://localhost:8080/", {
            autoConnect: false,
            withCredentials: true
        })
    }

    return socket
}