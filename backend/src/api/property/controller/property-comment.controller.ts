import {
    Controller,
    Get,
    Post,
    Body,
    Param,
    Delete,
    HttpCode,
    HttpStatus,
    Put,
    UseGuards,
    Request,
    Query,
} from '@nestjs/common';
import { PropertyCommentDto } from '../dto/response/property-comment.dto';
import { ApiTags } from '@nestjs/swagger';
import { CreateCommentDto } from '../dto/request/create-comment.dto';
import { AuthGuard } from '@nestjs/passport';
import { PropertyCommentService } from '../service/property-comment.service';



@ApiTags('comments')
@Controller('comments')
export class PropertyCommentController {
    constructor(
        private readonly commentService: PropertyCommentService
        ) { }

    @UseGuards(AuthGuard('jwt'))
    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(
        @Request() req, @Body() createPropertyCommentDto: CreateCommentDto) {
        const { user } = req;
        return await this.commentService.create(user,  createPropertyCommentDto);
    }

    @Get()
    async findAll(
        @Query('property') propertyId?: string
    ): Promise<PropertyCommentDto[]> {
        return await this.commentService.findAll(propertyId)
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<PropertyCommentDto> {
        return await this.commentService.findOne(id);
    }


    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string): Promise<void> {
        return this.commentService.remove(id);
    }
}
