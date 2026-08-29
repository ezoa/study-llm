# Agent Type Update API

This document describes the new API endpoint for updating agent types between `AGENT` and `ADMIN_AGENCY`.

## Backend API

### Endpoint
```
PUT /agents/:id/type
```

### Authentication
Requires JWT authentication. Only agency administrators can change agent types.

### Request Body
```json
{
  "userType": "AGENT" | "ADMIN_AGENCY"
}
```

### Response
- **200 OK**: Agent type updated successfully
- **400 Bad Request**: Invalid agent type or cannot remove last admin
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Agent not found

### Authorization Rules
1. Only users with `ADMIN_AGENCY` role can change agent types
2. Users can only change agent types within their own agency
3. Cannot remove the last administrator from an agency

## Frontend Usage

### Service Function
```typescript
import { updateAgentType } from "@/service/agent.service";

// Update agent to admin
const response = await updateAgentType(agentId, 'ADMIN_AGENCY');

// Update admin to agent
const response = await updateAgentType(agentId, 'AGENT');
```

### UI Integration
The agent management table now includes a dropdown action to change agent types:
- "Promouvoir Admin" - for agents
- "Rétrograder en Agent" - for admins

## Business Logic

### Agent Registration
When a user creates a new agency during registration, they are automatically assigned the `ADMIN_AGENCY` role.

### Type Validation
- Valid types: `AGENT`, `ADMIN_AGENCY`
- Cannot change to invalid types
- Cannot remove the last admin from an agency

### Agency Scope
Users can only manage agents within their own agency.

## Example Usage

### Backend Controller
```typescript
@UseGuards(AuthGuard('jwt'))
@Put(':id/type')
async updateAgentType(
  @Param('id') id: string, 
  @Body() updateAgentTypeDto: UpdateAgentTypeDto,
  @Request() req
) {
  return this.agentService.updateAgentType(id, updateAgentTypeDto, req.user);
}
```

### Frontend Hook
```typescript
const handleUpdateAgentType = async (agent: IAgentDto, newType: 'AGENT' | 'ADMIN_AGENCY') => {
  const response = await updateAgentTypeApi(agent.id, newType);
  if (!response.hasError) {
    // Success handling
    await fetchAgents(); // Refresh data
  }
};
```

## Security Considerations

1. **Authentication**: All requests require valid JWT tokens
2. **Authorization**: Only agency admins can change agent types
3. **Agency Isolation**: Users can only manage agents in their own agency
4. **Data Validation**: Server-side validation of agent types
5. **Business Rules**: Prevents removal of last admin from agency 