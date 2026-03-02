export type ParticipantType = {
    id: number,
    username: string
}

export type ParticipantSuggestedType = {
    id: number,
    username: string,
    suggested: boolean,
}

export type JoinSessionType = {
    sessionKey: string,
    participant: ParticipantType,
}

export type SessionInfoType = {
    id: number,
    maxParticipants: number,
    suggestionCount: number
}

export type MovieType = {
    movieId: number ,
    tmdbId: number,
    title: string,
    posterUrl: string,
    overview: string,
    genres: string[],
}

export type SuggestMovieType = {
    tmdbId: number,
    title: string,
    posterUrl: string,
    overview: string,
    genres: string[],
}

export type VoteType = {
    movieId: number,
    score: number,
}