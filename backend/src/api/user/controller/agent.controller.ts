import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { AgentService } from '../service/agent.service';
import { AgentEntity } from '../model/agent.model';
import { CreateAgentDto } from '../dto/request/create-agent.dto';

@Controller('agents')
export class AgentController {
  constructor(private readonly agentService: AgentService) {}

  @Post()
  async create(@Body() data: CreateAgentDto) {
    return this.agentService.create(data);
  }

  @Get()
  async findAll() {
    return this.agentService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    return this.agentService.findOne(id);
  }

  @Put(':id')
  async update(@Param('id') id: string, @Body() data: Partial<CreateAgentDto>) {
    return this.agentService.update(id, data);
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    return this.agentService.remove(id);
  }

  @Get('agency/:agencyId')
  async findByAgency(@Param('agencyId') agencyId: string) {
    return this.agentService.findByAgency(agencyId);
  }

} 