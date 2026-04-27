# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class AuthorizationEngineIdentity {
    +identityCode
    +name
    +category
    +ownerName
    +status
    +identityCode
  }
  class AuthorizationEngineAccessRequest {
    +accessRequestCode
    +name
    +category
    +ownerName
    +status
    +requestNo
  }
  class AuthorizationEngineDevice {
    +deviceCode
    +name
    +category
    +ownerName
    +status
    +deviceCode
  }
  class AuthorizationEngineIncident {
    +incidentCode
    +name
    +category
    +ownerName
    +status
    +incidentNo
  }
  class AuthorizationEngineAuditLog {
    +auditLogCode
    +name
    +category
    +ownerName
    +status
    +auditNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  AuthorizationEngineIdentity --> AuthorizationEngineAccessRequest
  AuthorizationEngineIdentity --> AuthorizationEngineDevice
  AuthorizationEngineIdentity --> AuthorizationEngineIncident
  AuthorizationEngineIdentity --> AuthorizationEngineAuditLog
  User --> AuditLog
```
