import "./WaitingSession.css"
import { emitSocket, useSocket } from '../../hooks/socket.hooks.ts'
import { SOCKET_EVENTS } from '../../socket/socket.events.ts'
import { useAppContext } from '../../context/AppContext.tsx'
import { useNavigate, useParams } from "react-router"
import { useEffect, useState } from "react"

const WaitingSession = () => {
  const {successSuggestParticipants, startVoting, participantIsHost, getAllSuccessSuggestParticipants, adjustSuccessSuggestParticipant} = useAppContext() 
  const {sessionKey} = useParams<{sessionKey: string}>() 
  const [isHost, setIsHost] = useState<boolean>(false)
  const navigate = useNavigate()
  
  const handleStartVoting = () => {
    if(!sessionKey) return
    startVoting(sessionKey)
  }

  useEffect(() => {
    if(!sessionKey) return
    
    const fetchParticipants = () => {
        getAllSuccessSuggestParticipants(sessionKey)
    }
    const checkIsHost = async() => {
        const isTheHost = await participantIsHost(sessionKey)
        if(isTheHost) {
            setIsHost(true)
        } else {
            setIsHost(false)
        }
    }
    fetchParticipants()
    checkIsHost()
    }, [sessionKey])
    
    useSocket(SOCKET_EVENTS.NEW_PARTICIPANT_SUCCESS_SUGGEST, (participants) => {
        adjustSuccessSuggestParticipant(participants)
      })

    useSocket(SOCKET_EVENTS.VOTING_START, () => {
        navigate(`/session/${sessionKey}/voting`)
    })
  return (
    <div className='waiting-session'>
        <h3>Wating for Everyone to Select Movies</h3>
        <ul className='waiting-session-list'>
            {successSuggestParticipants.map((u) => (
                <li className="waiting-session-participant">
                    <p className="waiting-session-username">
                        {u.username}
                    </p>
                    {u.suggested ? 
                    <div className="waiting-session-user-ready">
                        <i className="fa-solid fa-check"></i>
                    </div>
                    :
                    <div className="waiting-session-user-pending">
                        <div className="waiting-session-user-spinner"></div>
                    </div>
                    }
                </li>
            ) )}
        </ul>
        {isHost && 
        <button onClick={handleStartVoting} className="waiting-session-start-vote">Start Vote</button>
        }
    </div>
  )
}

export default WaitingSession