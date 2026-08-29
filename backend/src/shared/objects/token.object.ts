import { ApiProperty } from "@nestjs/swagger"

export class IToken {
    @ApiProperty()
    accessToken : string
    @ApiProperty() 
    refreshToken : string
    @ApiProperty()
    ttl : number
    @ApiProperty()
    ttlRefresh : number
}


export class ITokenPayload {
    @ApiProperty()
    sub ?: string
    @ApiProperty()
    userTypeGrade ?: string
    @ApiProperty()
    userTypeName ?: string
    @ApiProperty() 
    nom ?: string
    @ApiProperty() 
    prenoms ?: string
    @ApiProperty() 
    telephone ?: string
    @ApiProperty() 
    email ?: string
    @ApiProperty() 
    compteVerifier ?: boolean
    @ApiProperty()
    photo?: string;
    @ApiProperty()
    is_admin_agency ?: boolean
}



export class IGoogleTokenPayload {
    @ApiProperty() 
    lastName ?: string
    @ApiProperty() 
    googleId ?: string
    @ApiProperty() 
    firstName ?: string
    @ApiProperty() 
    accessToken ?: string
    @ApiProperty() 
    email ?: string
    @ApiProperty()
    picture?: string;
}
