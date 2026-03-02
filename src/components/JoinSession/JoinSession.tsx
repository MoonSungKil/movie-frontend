import React, { useState } from 'react'
import "./JoinSession.css"
import { useAppContext } from '../../context/AppContext.tsx'
import { useNavigate } from 'react-router'

const JoinSession = () => {
    const {joinSession} = useAppContext()
    const [username, setUsername] = useState("")
    const [key, setKey] = useState("")

    const navigate = useNavigate()
    const handleJoinSession = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const sessionKey = await joinSession(key, username)
        if(sessionKey) {
            navigate(`session/${sessionKey}/pending`)
        }
    }
  return (
    <form onSubmit={(e) => handleJoinSession(e)} className='join-session'>
        <div className="join-session-form-element">
            <label htmlFor="suggestion-count" className="join-session-label">Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} type="text" className="join-session-input" />
        </div>
        <div className="join-session-form-element">
            <label htmlFor="suggestion-count" className="join-session-label">Session Key</label>
            <input value={key} onChange={(e) => setKey(e.target.value)} type="text" className="join-session-input" />
        </div>
        <button type="submit" className='join-session-submit'>Create Session</button>
    </form>
  )
}

export default JoinSession