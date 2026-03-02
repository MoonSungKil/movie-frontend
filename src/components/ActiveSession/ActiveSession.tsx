import { useEffect, useState } from "react"
import { useAppContext } from "../../context/AppContext.tsx"
import "./ActiveSession.css"
import { SessionInfoType } from "../../types"
import { useParams, useNavigate } from "react-router"
import SuggestionElement from "../SuggestionElement/SuggestionElement.tsx"
import SuggestionPlaceholder from "../SuggestionPlaceholder/SuggestionPlaceholder.tsx"
import { useSocket } from "../../hooks/socket.hooks.ts"
import { SOCKET_EVENTS } from "../../socket/socket.events.ts"

const ActiveSession = () => {
    const {fetchSessionInfo, selectedMovies, submitSuggestions} = useAppContext()
    const [sessionInfo, setSessionInfo] = useState<SessionInfoType | null>(null)
    const [error, setError] = useState<string>("")
    
    const navigate = useNavigate()
    const {sessionKey} = useParams<{sessionKey: string}>() 
    useEffect(() => {
        (async() => {
            if(sessionKey) {
                const session = await fetchSessionInfo(sessionKey)
                if(session) {
                    setSessionInfo(session)
                } else {
                    setError("error")
                }
            }
        })()
    },[])


    const handleSubmitSuggestions = async () => {
        if(sessionKey) {
            const success = await submitSuggestions(sessionKey, selectedMovies)
            if(success) {
                navigate(`/session/${sessionKey}/waiting`)
            }
        }
    }

  return (
    <div className='active-session'>
        {
        sessionInfo ? 
        <>
              {selectedMovies.map((m) => (
                    <SuggestionElement
                    tmdbId={m.tmdbId}
                    title={m.title}
                    overview={m.overview} 
                    genres={m.genres} 
                    imagePath={m.posterUrl} />
                ))}
                {(selectedMovies.length < sessionInfo.suggestionCount) ?
                    <SuggestionPlaceholder />
                    :
                    <button onClick={handleSubmitSuggestions} className="active-session-submit">Submit</button>
                }
        </>
        :
            <p>{error}</p>
        }
    </div>
  )
}

export default ActiveSession