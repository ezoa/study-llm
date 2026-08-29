import { Controller, Get, Post, Body, Param, Put, Delete, HttpCode, HttpStatus, UseGuards, Request, ForbiddenException } from '@nestjs/common';
import { AgentService } from '../service/agent.service';
import { AgentEntity } from '../model/agent.model';
import { CreateAgentDto } from '../dto/request/create-agent.dto';
import { UpdateAgentTypeDto } from '../dto/request/update-agent-type.dto';
import { RequestJoinAgencyDto } from '../dto/request/request-join-agency.dto';
import { RespondJoinRequestDto } from '../dto/request/respond-join-request.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('agents')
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

  @UseGuards(AuthGuard('jwt'))
  @Put(':id/type')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Update agent type (AGENT or ADMIN_AGENCY)' })
  @ApiResponse({ status: 200, description: 'Agent type updated successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - invalid agent type' })
  @ApiResponse({ status: 404, description: 'Agent not found' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  async updateAgentType(
    @Param('id') id: string, 
    @Body() updateAgentTypeDto: UpdateAgentTypeDto,
    @Request() req
  ) {
    return this.agentService.updateAgentType(id, updateAgentTypeDto, req.user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Post(':id/request-join-agency')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Request to join an agency' })
  @ApiResponse({ status: 200, description: 'Join request submitted successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - already has agency or pending request' })
  @ApiResponse({ status: 404, description: 'Agent not found' })
  async requestJoinAgency(
    @Param('id') id: string,
    @Body() requestJoinAgencyDto: RequestJoinAgencyDto,
    @Request() req
  ) {
    // Ensure the agent can only request for themselves
    if (req.user.id !== id) {
      throw new ForbiddenException('You can only request to join an agency for yourself');
    }
    return this.agentService.requestJoinAgency(id, requestJoinAgencyDto);
  }

  @UseGuards(AuthGuard('jwt'))
  @Get('agency/:agencyId/pending-requests')
  @ApiOperation({ summary: 'Get pending join requests for an agency' })
  @ApiResponse({ status: 200, description: 'Pending requests retrieved successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  async getPendingJoinRequests(
    @Param('agencyId') agencyId: string,
    @Request() req
  ) {
    return this.agentService.getPendingJoinRequests(agencyId, req.user);
  }

  @UseGuards(AuthGuard('jwt'))
  @Put('agency/:agencyId/respond-request')
  @HttpCode(HttpStatus.OK)
  @ApiOperation({ summary: 'Accept or refuse a join request' })
  @ApiResponse({ status: 200, description: 'Request processed successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - invalid request or already processed' })
  @ApiResponse({ status: 403, description: 'Forbidden - insufficient permissions' })
  @ApiResponse({ status: 404, description: 'Agent not found' })
  async respondToJoinRequest(
    @Param('agencyId') agencyId: string,
    @Body() respondJoinRequestDto: RespondJoinRequestDto,
    @Request() req
  ) {
    return this.agentService.respondToJoinRequest(agencyId, respondJoinRequestDto, req.user);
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