import React from 'react'
import "./Lobby.css"
import { useAppContext } from '../../context/AppContext.tsx'
import { useSocket } from '../../hooks/socket.hooks.ts'
import { SOCKET_EVENTS } from '../../socket/socket.events.ts'
import { useNavigate, useParams } from 'react-router'

const Lobby = () => {
    const {updateParticipants, participants, startSession} = useAppContext()

    const navigate = useNavigate()

    useSocket(SOCKET_EVENTS.PARTICIPANT_JOINED, (participants) => {
        updateParticipants(participants)
    })

    useSocket(SOCKET_EVENTS.SESSION_STARTED, () => {
        navigate(`/session/${sessionKey}/active`)
    })

    const {sessionKey} = useParams<{sessionKey: string}>()

    const handleStartSession = () => {
        if(sessionKey) {
            startSession(sessionKey)
        }
    }
  return (
    <div className='lobby'>
        <h3 className="lobby-session-key">{sessionKey}</h3>
        <div className="lobby-participants">
            <p>Joined</p>
            <ul className="lobby-participants-ul">
                {participants.map((p) => (
                    <li key={p.id}>{p.username}</li>
                ))}
            </ul>
        </div>
        <button onClick={handleStartSession} className='lobby-session-start'>Start</button>
    </div>
  )
}

export default Lobby