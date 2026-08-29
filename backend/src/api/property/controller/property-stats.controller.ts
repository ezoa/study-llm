import { ApiTags } from "@nestjs/swagger";
import { Controller, Get, HttpCode, HttpStatus, Param, Request, UseGuards } from "@nestjs/common";
import { PropertyStatsDto } from "../dto/response/property-stats.dto";
import { PropertyStatService } from "../service/property-stats.service";
import { AuthGuard } from "@nestjs/passport";

@ApiTags('property-stats')
@Controller('property-stats')
export class PropertyStatsController {
    constructor(private readonly proprieteStatsService: PropertyStatService) { }

    @Get('property/:id')
    @HttpCode(HttpStatus.OK)
    async findForProperty(@Param('id') id: string): Promise<PropertyStatsDto> {
        return await this.proprieteStatsService.getPropertyStats(id);
    }
    

    @UseGuards(AuthGuard('jwt'))
    @Get('user')
    @HttpCode(HttpStatus.OK)
    async findForUser(@Request() req): Promise<PropertyStatsDto> {
        const { user } = req;
        return await this.proprieteStatsService.getUserPropertyStats(user);
    }


    @Get('all')
    @HttpCode(HttpStatus.OK)
    async findAll(): Promise<PropertyStatsDto> {
        return await this.proprieteStatsService.getAllPropertyStats();
    }

}