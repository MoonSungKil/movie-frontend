import React from 'react'
import "./Modal.css"
import { useAppContext } from '../../context/AppContext.tsx'
import Logo from '../Logo/Logo.tsx'

const Modal = ({children, width}) => {
  const {toggleCreateSession, toggleJoinSession, toggleSelectMovie} = useAppContext()

  const disableModal = () => {
    toggleCreateSession(false)
    toggleJoinSession(false)
    toggleSelectMovie(false)
  }
  return (
    <div  className='modal'>
      <div onClick={disableModal} className="modal-close">
        <i className="fa-solid fa-xmark"></i>
      </div>
        <div onClick={(e) => {e.stopPropagation()}} className={`modal-inner modal-${width}`}>
            {children}
        </div>
    </div>
  )
}

export default Modal