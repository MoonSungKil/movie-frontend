import axios from "axios";
import { createContext, ReactNode, useContext, useState } from "react"
import { connectSocket, SOCKET_EVENTS } from "../socket/socket.events.ts";
import { emitSocket, useSocket } from "../hooks/socket.hooks.ts";
import { JoinSessionType, MovieType, ParticipantSuggestedType, ParticipantType, SessionInfoType, SuggestMovieType, VoteType } from "../types.ts";
import { socket } from "../socket/socket.ts";
type AppContextType = {
    createSession: (username: string, max: number, count: number) => Promise<string | undefined>;
    joinSession: (key:string, username:string ) => Promise<string | undefined>;
    participants: ParticipantType[]
    updateParticipants: (value: ParticipantType[]) => void; 
    isCreateSession: boolean,
    isJoinSession: boolean,
    toggleCreateSession: (value:boolean) => void
    isSelectMovie: boolean,
    toggleSelectMovie: (value:boolean) => void
    toggleJoinSession: (value:boolean) => void
    toggleSwapSuggestion: (value: number | null) => void
    startSession: (key: string) => void;
    fetchSessionInfo: (key:string) => Promise<SessionInfoType | undefined>
    setGuest: () => void;
    searchMovie: (keyword: string) => Promise<SuggestMovieType[] | undefined>;
    selectedMovies: SuggestMovieType[],
    selectSuggestion: (movie: SuggestMovieType) => void,
    submitSuggestions: (sessionKey: string, movies: SuggestMovieType[]) => Promise<boolean>;
    adjustSuccessSuggestParticipant: (participant: ParticipantSuggestedType) => void;
    successSuggestParticipants: ParticipantSuggestedType[]
    getAllSuccessSuggestParticipants: (sessionKey: string) => void;
    participantIsHost: (sessionKey: string) => Promise<boolean>;
    startVoting: (key:string) => void;
    getMoviesToVote: (key: string) => void;
    moviesToVote: MovieType[]
    votes: VoteType[],
    voteForMovie: (movieId:number, score:number) => void,
    submitVotedMovies: (sessionKey: string, votes: VoteType[]) => void
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider = ({children}: {children: ReactNode}) => {

    const [participants, setParticipants] = useState<ParticipantType[]>([])
    const [isCreateSession, setIsCreateSession] = useState<boolean>(false)
    const [isJoinSession, setIsJoinSession] = useState<boolean>(false)
    const [isSelectMovie, setIsSelectMovie] = useState<boolean>(false)
    const [selectedMovies, setSelectedMovies] = useState<SuggestMovieType[]>([])
    const [isSwapSuggestion, setIsSwapSuggestion] = useState<number | null>(null)
    const [successSuggestParticipants, setSuccessSuggestParticipants] = useState<ParticipantSuggestedType[]>([])
    const [moviesToVote, setMoviesToVote] = useState<MovieType[]>([])
    const [votes, setVotes] = useState<VoteType[]>([])

    const updateParticipants = (participants: ParticipantType[]) => {
        setParticipants([...participants])
    }

    const toggleCreateSession = (value:boolean) => {
        setIsCreateSession(value)
    }
    const toggleJoinSession = (value:boolean) => {
        setIsJoinSession(value)
    }

    const toggleSelectMovie = (value:boolean) => {
        setIsSelectMovie(value)
    }

    const setGuest = async() => {
        try {
            const data = await axios.post("http://localhost:8080/api/sessions/set-guest",{},{
                withCredentials:true
            })
        } catch (error) {
            console.log(error)
        }
    }

    const createSession = async (username:string, maxParticipants: number, suggestionCount: number): Promise<string | undefined> => {
        try {
            const data = await axios.post("http://localhost:8080/api/sessions/create-session", {
                username: username,
                max_participants: maxParticipants,
                suggestion_count: suggestionCount,
            }, {
                withCredentials: true
            })

            connectSocket()
            const sessionKey = data.data.session.sessionKey
            emitSocket(SOCKET_EVENTS.CREATE_SESSION, sessionKey)
            return sessionKey
        } catch (error) {
            console.log(error)
        }
    }

    const joinSession = async(sessionKey: string, username:string): Promise<string | undefined> => {
        try {
            const data = await axios.post("http://localhost:8080/api/sessions/join-session", {
                session_key: sessionKey,
                username: username,
            }, {
                withCredentials: true
            })

            const participant: ParticipantType = {
                id: data.data.participant.id,
                username: data.data.participant.username
            }

            const joinSession: JoinSessionType = {
                sessionKey: sessionKey,
                participant: participant
            }
            connectSocket()
            emitSocket(SOCKET_EVENTS.JOIN_SESSION, joinSession)
            return sessionKey
        } catch (error) {
            console.log(error)
        }
    }

    const startSession = async(sessionKey:string) => {
        try {
        await axios.post(`http://localhost:8080/api/sessions/update-session-status?status=active&session_key=${sessionKey}`,
            {},
            {
                withCredentials: true,
            }
        )
        emitSocket(SOCKET_EVENTS.SESSION_START, sessionKey)
        } catch (error) {
            console.log(error)
        }
    }

    const fetchSessionInfo = async(sessionKey: string): Promise<SessionInfoType | undefined> => {
        try {
            const data = await axios.get(`http://localhost:8080/api/sessions/get-session-info?session_key=${sessionKey}`, {
                withCredentials:true
            })
            const session = data.data.session
            const sessionInfo: SessionInfoType = {
                id: session.id,
                maxParticipants: session.maxParticipants,
                suggestionCount: session.suggestionCount
            }

            // const tempArr: MovieType[] = []
            // let count:number = sessionInfo.suggestionCount
            // while(count > 0) {
            //     tempArr.push({
            //         title: "",
            //         imagePath: "",
            //         overview: "",
            //         genres: [],

            //     })
            //     count--
            // }
            // setSelectedMovies([...tempArr])
            return sessionInfo
        } catch (error) {
            console.log(error)
        }
    }

    const searchMovie = async(keyword: string): Promise<SuggestMovieType[] | undefined> => {
        try {
            const data = await axios.get(`http://localhost:8080/api/movies/search-movie?keyword=${keyword}`, {
                withCredentials:true
            })
            
            const movies = data.data.movies
            return buildMovieList(movies)
        } catch (error) {
            console.log(error)
        }
    }

    const buildMovieList = (data: any[]): SuggestMovieType[] => {
        const movies: SuggestMovieType[] = []
        for(const m of data) {
            const genres:string[] = []
            if(m.genres && m.genres.length > 0) {
                for(const g of m.genres) {
                    genres.push(g)
                }
            }
            if(!m.image_path || m.image_path === "/no-image.jpg") {
                m.image_path = `https://placehold.co/750x750/cccccc/000000?text=No+Image`
            }
            const movie:SuggestMovieType = {
                tmdbId: m.id,
                title: m.title,
                overview: m.overview,
                posterUrl: m.image_path,
                genres: genres
            }
            movies.push(movie)
        }
        return movies
    }

    const selectSuggestion = (movie: SuggestMovieType) => {
        const alreadyIncludes = selectedMovies.find((m) => m.tmdbId === movie.tmdbId)
        console.log(alreadyIncludes)
        if(!isSwapSuggestion) {
            if(!alreadyIncludes) {
                setSelectedMovies((prev) => (
                    [...prev, movie]
                ))
            }
        } else {
                const filteredMovies = selectedMovies.filter((m) => m.tmdbId !== isSwapSuggestion)
                setSelectedMovies([...filteredMovies, movie])
        }
    }

    const toggleSwapSuggestion = (id: number | null) => {
        setIsSwapSuggestion(id)
    }

    const submitSuggestions = async(sessionKey: string, movies: SuggestMovieType[]): Promise<boolean> => {
        try {
            const data = await axios.post(`http://localhost:8080/api/sessions/submit-suggestions?session_key=${sessionKey}`, 
                {
                    movies
                },{withCredentials: true}
            )
            const participantId = data.data.participantId
            emitSocket(SOCKET_EVENTS.REJOIN_SESSION, sessionKey)
            emitSocket(SOCKET_EVENTS.SUBMIT_SUGGESTIONS, {participantId, sessionKey})
            // emitSocket(SOCKET_EVENTS.SUCCESS_SUGGEST_WAITING, sessionKey)
            return true
        } catch (error) {
            console.log(error)
            return false
        }
    }

    const getAllSuccessSuggestParticipants = async(sessionKey:string) => {
        try {
            const data = await axios.get(`http://localhost:8080/api/sessions/all-success-suggest-participants?session_key=${sessionKey}`, {
                withCredentials: true,
            })

            const participants: ParticipantSuggestedType[] = []
            for(const p of data.data.participants) {
                const participant: ParticipantSuggestedType = {
                    id: p.id,
                    username: p.username,
                    suggested: p.suggested,
                }
            participants.push(participant)
            }
            setSuccessSuggestParticipants([...participants])
        } catch (error) {
            console.log(error)
        }
    }

    const adjustSuccessSuggestParticipant = (participant: ParticipantSuggestedType) => {
        const filtered = successSuggestParticipants.filter((p) => p.id !== participant.id)
        setSuccessSuggestParticipants([...filtered, participant])
    }

    const participantIsHost = async(sessionKey: string):Promise<boolean> => {
        try {
            
            const data = await axios.get(`http://localhost:8080/api/sessions/check-is-host?session_key=${sessionKey}`, {
                withCredentials: true
                }
            )
            const isHost:boolean = data.data.isHost
            return isHost
        } catch (error) {
            console.log(error)
            return false
        }
    }

    const startVoting = async(sessionKey: string) => {
        try {
            await axios.post(`http://localhost:8080/api/sessions/start-voting?session_key=${sessionKey}`, {} , {
                withCredentials: true
            })

        emitSocket(SOCKET_EVENTS.VOTING_START, sessionKey)
        } catch (error) {
            console.log(error)
        }
    }

    const getMoviesToVote = async(sessionKey: string) => {
        try {
            const data = await axios.get(`http://localhost:8080/api/sessions/get-movies-to-vote?session_key=${sessionKey}`, {
                withCredentials: true
            })
            const movies = data.data.movies
            const movieArr: MovieType[] = []
            for(const m of movies) {
                const movie: MovieType = {
                    movieId: m.id,
                    tmdbId: m.tmdbId,
                    title: m.title,
                    overview: m.overview,
                    posterUrl: m.posterUrl,
                    genres: m.genres
                }
                movieArr.push(movie)
            }
            console.log(movieArr)
            setMoviesToVote([...movieArr])
        } catch (error) {
            console.log(error)
        }
    }

    const voteForMovie = (movieId:number, score:number) => {
        const vote:VoteType = {movieId, score}
        setVotes((prev) => ([...prev,vote]))
        console.log(votes)
    }

    const submitVotedMovies = async(sessionKey: string, votes: VoteType[]) => {
        try {
            const data = await axios.post(`http://localhost:8080/api/sessions/submit-movie-votes?session_key=${sessionKey}`,{
                votes: votes
            },
            { withCredentials: true })

        } catch (error) {
            console.log(error)
        }
    }

    const value: AppContextType = {
        createSession,
        joinSession,
        participants,
        updateParticipants,
        isCreateSession,
        setGuest,
        toggleCreateSession,
        isSelectMovie,
        toggleSelectMovie,
        isJoinSession,
        toggleJoinSession,
        startSession,
        fetchSessionInfo,
        searchMovie,
        selectedMovies,
        selectSuggestion,
        toggleSwapSuggestion,
        submitSuggestions,
        adjustSuccessSuggestParticipant,
        successSuggestParticipants,
        getAllSuccessSuggestParticipants,
        participantIsHost,
        startVoting,
        getMoviesToVote,
        moviesToVote,
        votes,
        voteForMovie,
        submitVotedMovies
    }

    return (
        <AppContext.Provider value={value}>{children}</AppContext.Provider>
    ) 
}

export const useAppContext = () => {
    const context = useContext(AppContext)
    if(!context){
        throw new Error("useAppContext must be used within a AppProvider")
    }

    return context
}