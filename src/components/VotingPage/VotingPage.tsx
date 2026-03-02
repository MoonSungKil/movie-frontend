import { useEffect, useState } from "react"
import { useAppContext } from "../../context/AppContext.tsx"
import "./VotingPage.css"
import {useParams} from "react-router"
import Loading from "../Loading/Loading.tsx"

const VotingPage = () => {
  const {getMoviesToVote, moviesToVote, voteForMovie, submitVotedMovies, votes} = useAppContext()
  const {sessionKey} = useParams<{sessionKey: string}>()
  const [currentMovieIndex, setCurrentMovieIndex] = useState<number>(0)

  useEffect(() => {
    if(!sessionKey) return

    getMoviesToVote(sessionKey)
  }, [sessionKey])

  const handleVoting = (score: 0 | 1) => {
    voteForMovie(currentMovie.movieId, score)
    setCurrentMovieIndex((prev) => prev + 1)
  }
  
  const handleSubmitVotedMovies = () => {
    if(!sessionKey) return
    console.log(votes)
    submitVotedMovies(sessionKey, votes)
  }

  const currentMovie = moviesToVote[currentMovieIndex]
  return (
    <div className="voting-page">
      {
        !currentMovie ? 
        <Loading />
        :
        <div className="voting-movie-container">
          <div className="voting-movie-top">
            <img src={currentMovie.posterUrl} alt="movie-poster" className="voting-movie-img" />
            <p className="voting-movie-title">{currentMovie.title}</p>
          </div>
          <p className="voting-movie-overview">{currentMovie.overview}</p>
          <div className="voting-movie-buttons">
            <button onClick={() => handleVoting(1)} className="vote-yes">Yes</button>
            <button onClick={() => handleVoting(0)} className="vote-no">No</button>
          </div>
        </div>
        }
        <button onClick={handleSubmitVotedMovies}>Submit</button>
    </div>
  )
}

export default VotingPage