import React, { useState } from 'react'
import "./SelectMovie.css"
import { useAppContext } from '../../context/AppContext.tsx'
import { MovieType, SuggestMovieType } from '../../types.ts'
import ChooseElement from '../ChooseElement/ChooseElement.tsx'

const SelectMovie = () => {
    const {searchMovie} = useAppContext()

    const [keyword, setKeyword] = useState<string>("")
    const [searchResults, setSearchResults] = useState<SuggestMovieType[]>([])
    const handleSearchMovie = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()
        const data = await searchMovie(keyword)
        if(data) {
            setSearchResults(data)
        }
    }
  return (
    <div className="select-movie">
        <form onSubmit={handleSearchMovie} className='select-movie-form'>
            <input value={keyword} onChange={(e) => setKeyword(e.target.value)} type="text" placeholder='Search Movie' className="select-movie-input" />
            <button type='submit' className="select-movie-button">Search</button>
        </form>
        <div className="select-movie-list">
            {searchResults.map((m) => (
                <ChooseElement
                 tmdbId={m.tmdbId}
                 title={m.title}
                 overview={m.overview}
                 posterUrl={m.posterUrl}
                 genres={m.genres} />   
            ))}
        </div>
        <div className='select-movie-pagination'>{"<   >"}</div>
    </div>
  )
}

export default SelectMovie