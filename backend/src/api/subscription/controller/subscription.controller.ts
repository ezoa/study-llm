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
    Request,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { SubscriptionService } from '../service/subscription.service';
import { CreateSubscriptionDto } from '../dto/request/create-subscription.dto';
import { SubscriptionDto } from '../dto/response/subscription.dto';



@ApiTags('subscriptions')
@Controller('subscriptions')
export class SubscriptionController {
    constructor(private readonly subscriptionService: SubscriptionService) { }

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(
        @Request() req, @Body() createSubscriptionDto: CreateSubscriptionDto) {
        const { user } = req;
        return await this.subscriptionService.create(user, createSubscriptionDto);
    }

    @Get()
    async findAll(): Promise<SubscriptionDto[]> {
        return await this.subscriptionService.findAll()
    }

    @Get(':id')
    async findOne(@Param('id') id: string): Promise<SubscriptionDto> {
        return await this.subscriptionService.findOne(id);
    }



    @Get('check/:userId')
    async checkSubscription(@Param('userId') id: string): Promise<string> {
        return "OK";
    }



    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id') id: string): Promise<void> {
        return this.subscriptionService.remove(id);
    }
}
