import React, { useState } from 'react'
import "./SuggestionElement.css"
import { useAppContext } from '../../context/AppContext.tsx'

const SuggestionElement = ({tmdbId, title, overview, genres, imagePath}) => {
    const {toggleSelectMovie, toggleSwapSuggestion} = useAppContext()

    const [expand, setExpand] = useState<boolean>(false)
    const handleExpand = () => {
        console.log(tmdbId)
        setExpand(!expand)
    }

    const handleSelect = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation()
        toggleSwapSuggestion(tmdbId)
        toggleSelectMovie(true)
    }

return (
    <div onClick={handleExpand} className='suggestion-element-container'>
        <div className="suggestion-element-upper">
            <img src={imagePath} alt="" className="suggestion-element-image" />
            <h3 className="suggestion-element-title">{title.substring(0,50)}</h3>
            <button onClick={(e) => handleSelect(e)} className="suggestion-button-swap">
                <i className="fa-solid fa-rotate"></i>
            </button>
        </div>
        {
        expand &&
        <div className="suggestion-element-lower">
            <p>{overview}</p>
            {genres && 
            <div className="suggestion-element-genres">
                {genres.map((g) => (
                    <p className='suggestion-element-genre'>
                        {g}
                    </p>
                ))}
            </div>
            }
        </div>
        }
    </div>
  )
}

export default SuggestionElement