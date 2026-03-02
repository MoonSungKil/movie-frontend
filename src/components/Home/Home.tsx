import "./Home.css"
import { useAppContext } from "../../context/AppContext.tsx"
import Wallpaper from "../Wallpaper/Wallpaper.tsx"

const Home = () => {
  const {toggleCreateSession, toggleJoinSession} = useAppContext()


  return (
    <div className='home'>
      <div className="home-logo">
        <h3>Movie Picker</h3>
      </div>
      <Wallpaper />
      <p className="home-description">Can’t decide what to watch?
         Create a room, invite friends, and pick a movie together in real time!</p>
         <div className="home-buttons">
          <button onClick={() => toggleCreateSession(true)} className="home-create-session">Create Session</button>
          <button onClick={() => toggleJoinSession(true)} className="home-join-session">Join Session</button>
         </div>
    </div>
  )
}

export default Home