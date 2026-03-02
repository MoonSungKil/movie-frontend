import React from 'react'
import "./Wallpaper.css"

const Wallpaper = () => {
    const tmdbImagePaths = [
  "1E5baAaEse26fej7uHcjOgEE2t2.jpg",
  "cjEcqdRdPQJhYre3HUAc5538Gk8.jpg",
  "8FMhYekyLR4ibHQ9Kpuaqe4cVjL.jpg",
  "wwemzKWzjKYJFfCeiB57q3r4Bcm.png",
  "6agKYU5IQFpuDyUYPu39w7UCRrJ.jpg",
  "rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg",
  "9Gtg2DzBhmYamXBS1hKAhiwbBKS.jpg",
  "hZkgoQYus5vegHoetLkCJzb17zJ.jpg",
  "rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg.jpg",
  "aNtAP8ZzUMdnCPoqYgVOcgI0Eh4.jpg",
  "xDMIl84Qo5Tsu62c9DGWhmPI67A.jpg",
  "fOy2Jurz9k6RnJnMUMRDAgBwru2.jpg",
  "q719jXXEzOoYaps6babgKnONONX.jpg",
  "5BwqwxMEjeFtdknRV792Svo0K1v.jpg",
  "zGVbrulkupqpbwgiNedkJPyQum4.jpg",
  "p1F51Lvj3sMopG948F5HsBbl43C.jpg",
  "3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
  "7WsyChQLEftFiDOVTGkv3hFpyyt.jpg",
  "udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
  "t6HIqrRAclMCA60NsSmeqe9RmNV.jpg"
];

  return (
    <div className='wallpaper'>
        {tmdbImagePaths.map((c) => (
            <div className='wallpaper-element'>
                <img src={`https://image.tmdb.org/t/p/w500/${c}`} alt="" />
            </div>
        ))}
        <div className="wallpaper-overlay">
        </div>
    </div>
  )
}

export default Wallpaper