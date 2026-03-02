import React, { useState } from 'react'
import "./ChooseElement.css"
import { useAppContext } from '../../context/AppContext.tsx'
import { MovieType, SuggestMovieType } from '../../types.ts'

const ChooseElement = ({tmdbId, title, overview, genres, posterUrl}) => {
    const {toggleSelectMovie, isSelectMovie, selectSuggestion} = useAppContext()

    const [expand, setExpand] = useState<boolean>(false)
    const handleExpand = () => {
        setExpand(!expand)
    }

    const handleChoose = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.stopPropagation()
        const movie: SuggestMovieType = {
            tmdbId,
            title,
            overview,
            genres,
            posterUrl
        }
        selectSuggestion(movie)
        toggleSelectMovie(false)
    }

  return (
    <div onClick={handleExpand} className='choose-element-container'>
        <div className="choose-element-upper">
            <img src={posterUrl} alt="" className="choose-element-image" />
            <h3 className="choose-element-title">{title.substring(0, 50)}</h3>
            <button onClick={(e) => handleChoose(e)} className="choose-element-button">
                <i className="fa-solid fa-check"></i>
            </button>
        </div>
        {
        expand &&
        <div className="choose-element-lower">
            <p>{overview}</p>
            {genres && 
            <div className="choose-element-genres">
                {genres.map((g) => (
                    <p className='choose-element-genre'>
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

export default ChooseElement