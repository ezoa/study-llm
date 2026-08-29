
export interface IToken {
    accessToken : string
    refreshToken : string
    ttl : number
    ttlRefresh : number
}


export interface ITokenPayload {
    sub ?: string
    userTypeGrade ?: string
    userTypeName ?: string
    nom ?: string
    prenoms ?: string
    telephone ?: string
    email ?: string
    compteVerifier ?: boolean
    permisVerifer ?: boolean
    avatar?: string;
}



export interface IGoogleTokenPayload {
    lastName ?: string
    firstName ?: string
    accessToken ?: string
    email ?: string
    picture?: string;
}
