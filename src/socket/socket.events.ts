import { Socket } from "socket.io-client"
import { initSocket } from "./socket.ts";

export const SOCKET_EVENTS = {
    CREATE_SESSION: "session:create",
    PARTICIPANT_JOINED: "participant:joined",
    JOIN_SESSION: "session:join",
    REJOIN_SESSION: "session:rejoin",
    PARTICIPANT_LEFT: "participant:left",
    SOCKET_ERROR: "session:error",
    SESSION_START: "session:start",
    VOTING_START: "voting:start",
    SESSION_STARTED: "session:started",
    SESSION_CREATED: "session:created",
    SUBMIT_SUGGESTIONS: "suggestions:submit",
    NEW_PARTICIPANT_SUCCESS_SUGGEST: "suggestions:new_participant",
    ALL_PARTICIPANT_SUCCESS_SUGGEST: "suggestions:all_success_participants",
    SUCCESS_SUGGEST_WAITING: "suggestions:success_suggest_waiting",
    ERROR: "session:error"
}


export const registerSocketEvents = (socket: Socket) => {
    socket.on(SOCKET_EVENTS.PARTICIPANT_JOINED, (data) => {
        console.log("Participant joined", data)
    });

    socket.on(SOCKET_EVENTS.PARTICIPANT_LEFT, (data) => {
        console.log("Participant left", data)
    })

    socket.on(SOCKET_EVENTS.SOCKET_ERROR, (err) => {
        console.error("Socket error", err)
    })
}

export const connectSocket = () => {
    const socket = initSocket()
    registerSocketEvents(socket)
    socket.connect()
}