import React, { useState } from 'react'
import "./CreateSession.css"
import { useNavigate } from 'react-router'
import { useAppContext } from '../../context/AppContext.tsx'

const CreateSession = () => {
    const navigate = useNavigate()
    const {createSession, toggleCreateSession} = useAppContext()

    const handleCreateSession = async (e:React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const sessionKey = await createSession(username, maxParticipants, suggestionCount)
    if(sessionKey) {
        navigate(`/session/${sessionKey}/pending`)
        toggleCreateSession(false)
    }
    }

    const [username, setUsername] = useState("")
    const [maxParticipants, setMaxParticipants] = useState<number>(5)
    const [suggestionCount, setSuggestionCount] = useState<number>(3)

  return (
    <form onSubmit={(e) => handleCreateSession(e)} className='create-session'>
        <div className="create-session-form-element-horizontal">
            <label htmlFor="suggestion-count" className="create-session-label">Username</label>
            <input value={username} onChange={(e) => setUsername(e.target.value)} type="text" className="create-session-input-horizontal" />
        </div>
        <div className="create-session-form-element">
            <label htmlFor="max-participants" className="create-session-label">Max Participants:</label>
            <input value={maxParticipants} onChange={e => setMaxParticipants(e.target.valueAsNumber)} type="number" className="create-session-input" />
        </div>
        <div className="create-session-form-element">
            <label htmlFor="suggestion-count" className="create-session-label">Suggestion Count:</label>
            <input value={suggestionCount} onChange={e => setSuggestionCount(e.target.valueAsNumber)} type="number" className="create-session-input" />
        </div>
        <button type="submit" className='create-session-submit'>Create Session</button>
    </form>
  )
}

export default CreateSession