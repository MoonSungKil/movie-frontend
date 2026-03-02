import './App.css';
import Home from './components/Home/Home.tsx';
import {createBrowserRouter, RouterProvider} from "react-router"
import Lobby from './components/Lobby/Lobby.tsx';
import Modal from './components/Modal/Modal.tsx';
import CreateSession from './components/CreateSession/CreateSession.tsx';
import { useAppContext } from './context/AppContext.tsx';
import JoinSession from './components/JoinSession/JoinSession.tsx';
import ActiveSession from './components/ActiveSession/ActiveSession.tsx';
import { useEffect } from 'react';
import SelectMovie from './components/SelectMovie/SelectMovie.tsx';
import WaitingSession from './components/WaitingSession/WaitingSession.tsx';
import VotingPage from './components/VotingPage/VotingPage.tsx';

function App() {
  const {isCreateSession, isJoinSession, isSelectMovie, setGuest} = useAppContext()
  useEffect(() => {
    setGuest()
  },[])
  const router =createBrowserRouter([
    {
      path: "/",
      element: (
        <>
        <Home />
        {isCreateSession && 
          <Modal width={80} children={<CreateSession />} />
        }
        {isJoinSession && 
          <Modal width={80} children={<JoinSession />} />
        }
        </>
      )
    },
    {
      path:"/session/:sessionKey/pending",
      element: (
        <Lobby />
      )
    },
    {
      path:"/session/:sessionKey/active",
      element: (
        <>
        <ActiveSession />
        {isSelectMovie && 
          <Modal width={90} children={<SelectMovie />} />}
        </>
      )
    },
    {
      path:"/session/:sessionKey/waiting",
      element: (
        <WaitingSession />
      )
    },
    {
      path:"/session/:sessionKey/voting",
      element: (
        <VotingPage />
      )
    },
  ])
  return (
    <div className="App">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
