import { ApiProperty } from "@nestjs/swagger"



export class TokenObject {
    @ApiProperty()
    accessToken : string
    @ApiProperty() 
    refreshToken : string
    @ApiProperty()
    ttl : number
    @ApiProperty()
    ttlRefresh : number
}