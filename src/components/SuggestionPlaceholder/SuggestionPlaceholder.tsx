import React, { useState } from 'react'
import "./SuggestionPlaceholder.css"
import { useAppContext } from '../../context/AppContext.tsx'

const SuggestionPlaceholder = () => {
 const {toggleSelectMovie, toggleSwapSuggestion} = useAppContext()
 
     const [expand, setExpand] = useState<boolean>(false)
 
     const handleSelect = (e: React.MouseEvent<HTMLButtonElement>) => {
        toggleSwapSuggestion(null)
         toggleSelectMovie(true)
     }
 
   return (
     <div className='suggestion-placeholder-container'>
             <button onClick={(e) => handleSelect(e)} className="suggestion-placeholder-button">
                 <i className="fa-solid fa-plus"></i>
             </button>
     </div>
   )
 }

export default SuggestionPlaceholder