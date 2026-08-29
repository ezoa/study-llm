# Agency Membership Management API

This document describes the APIs for managing agent agency memberships, including requesting to join agencies and managing pending requests.

## Backend APIs

### 1. Request to Join Agency

**Endpoint**: `POST /agents/:id/request-join-agency`

**Authentication**: JWT required. Agent can only request for themselves.

**Request Body**:
```json
{
  "agencyId": "string"
}
```

**Response**:
- **200 OK**: Join request submitted successfully
- **400 Bad Request**: Already has agency or pending request
- **404 Not Found**: Agent not found
- **403 Forbidden**: Cannot request for another agent

### 2. Get Pending Join Requests

**Endpoint**: `GET /agents/agency/:agencyId/pending-requests`

**Authentication**: JWT required. Only agency administrators can view.

**Response**:
- **200 OK**: List of pending requests
- **403 Forbidden**: Insufficient permissions

### 3. Respond to Join Request

**Endpoint**: `PUT /agents/agency/:agencyId/respond-request`

**Authentication**: JWT required. Only agency administrators can respond.

**Request Body**:
```json
{
  "agentId": "string",
  "accept": boolean
}
```

**Response**:
- **200 OK**: Request processed successfully
- **400 Bad Request**: Invalid request or already processed
- **403 Forbidden**: Insufficient permissions
- **404 Not Found**: Agent not found

## Frontend Usage

### Service Functions

```typescript
import { 
  requestJoinAgency, 
  getPendingJoinRequests, 
  respondToJoinRequest 
} from "@/service/agent.service";

// Request to join an agency
const response = await requestJoinAgency(agentId, agencyId);

// Get pending requests for an agency
const response = await getPendingJoinRequests(agencyId);

// Accept or reject a request
const response = await respondToJoinRequest(agencyId, agentId, true); // accept
const response = await respondToJoinRequest(agencyId, agentId, false); // reject
```

### Hooks

#### useRequestJoinAgency
```typescript
import { useRequestJoinAgency } from "@/app/business/dashboard/agents/hooks/useRequestJoinAgency";

const { handleRequestJoinAgency, loading } = useRequestJoinAgency();

// Usage
const success = await handleRequestJoinAgency(agentId, agencyId);
```

#### usePendingRequests
```typescript
import { usePendingRequests } from "@/app/business/dashboard/agents/hooks/usePendingRequests";

const { data, loading, acceptAction, rejectAction } = usePendingRequests(agencyId);
```

### Components

#### PendingRequestsTable
Displays a table of pending join requests with accept/reject actions.

#### PendingRequestsPage
Full page for managing pending requests (requires admin permissions).

## Business Logic

### Request Flow
1. Agent requests to join an agency
2. Request is set to `PENDING` status
3. Agency admin reviews the request
4. Admin accepts or rejects the request
5. Status changes to `ACCEPTED` or `REFUSED`

### Authorization Rules
1. Only agents can request to join agencies
2. Only agency administrators can view pending requests
3. Only agency administrators can accept/reject requests
4. Users can only manage requests for their own agency
5. Agents can only request for themselves

### Validation Rules
1. Agent cannot request if already part of an agency
2. Agent cannot have multiple pending requests
3. Cannot process already processed requests
4. Agent must be requesting the correct agency

## Status Values

- `PENDING`: Request submitted, waiting for admin response
- `ACCEPTED`: Request approved, agent is now part of agency
- `REFUSED`: Request denied

## Error Handling

The APIs include comprehensive error handling for:
- Authentication failures
- Authorization violations
- Invalid data
- Business rule violations
- Not found scenarios

## UI Integration

The system provides:
- Confirmation dialogs for actions
- Toast notifications for success/error states
- Loading states during API calls
- Automatic data refresh after actions
- Responsive table design with action buttons 