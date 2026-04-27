# API Documentation

The backend exposes REST APIs for Authorization Engine Management System. Swagger documentation is available at:

```txt
http://localhost:18080/api/docs
```

## Authentication

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/auth/login` | Login and receive an access token |

## Common APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check backend health |
| GET | `/api/dashboard/stats` | Fetch dashboard statistics |
| GET | `/api/reports/summary` | View report summary |
| GET | `/api/audit-log` | View audit history |

## Domain APIs

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/domain/AuthorizationEngineIdentity` | List Authorization Engine Identities |
| POST | `/api/domain/AuthorizationEngineIdentity` | Create Authorization Engine Identities entry |
| GET | `/api/domain/AuthorizationEngineAccessRequest` | List Authorization Engine Access Requests |
| POST | `/api/domain/AuthorizationEngineAccessRequest` | Create Authorization Engine Access Requests entry |
| GET | `/api/domain/AuthorizationEngineDevice` | List Authorization Engine Devices |
| POST | `/api/domain/AuthorizationEngineDevice` | Create Authorization Engine Devices entry |
| GET | `/api/domain/AuthorizationEngineIncident` | List Authorization Engine Incidents |
| POST | `/api/domain/AuthorizationEngineIncident` | Create Authorization Engine Incidents entry |
| GET | `/api/domain/AuthorizationEngineAuditLog` | List Authorization Engine Audit Logs |
| POST | `/api/domain/AuthorizationEngineAuditLog` | Create Authorization Engine Audit Logs entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```
