import { Controller, Post, Body, HttpCode, HttpStatus } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { AgentService } from '../service/agent.service';
import { CreateAgentRegistrationDto } from '../dto/request/create-agent-registration.dto';

@ApiTags('agent-registration')
@Controller('agent/registration')
export class AgentRegistrationController {
  constructor(private readonly agentService: AgentService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  @ApiOperation({ summary: 'Register a new agent with multi-step process' })
  @ApiResponse({ status: 201, description: 'Agent registered successfully' })
  @ApiResponse({ status: 400, description: 'Bad request - validation failed' })
  @ApiResponse({ status: 409, description: 'Conflict - agent already exists' })
  async register(@Body() createAgentRegistrationDto: CreateAgentRegistrationDto) {
    return await this.agentService.createWithRegistration(createAgentRegistrationDto);
  }
} 