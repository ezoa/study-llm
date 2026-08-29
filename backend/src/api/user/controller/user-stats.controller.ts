import { ApiTags } from "@nestjs/swagger";
import { UserService } from "../service/user.service";
import { Controller, Get, HttpCode, HttpStatus, Request, UseGuards } from "@nestjs/common";
import { UserStatsDto } from "../dto/response/user-stat.dto";
import { AuthGuard } from "@nestjs/passport";


@ApiTags('users-stats')
@Controller('users-stats')
export class UserStatsController {
    constructor(private readonly userService: UserService) { }

    @Get('admin')
    @HttpCode(HttpStatus.OK)
    async findAdmin(): Promise<UserStatsDto> {
        return await this.userService.getAdminStats();
    }


    @UseGuards(AuthGuard('jwt'))
    @Get()
    @HttpCode(HttpStatus.OK)
    async findAll(@Request() req): Promise<UserStatsDto> {
        const { user } = req;
        return await this.userService.getUserStats(user);
    }

}