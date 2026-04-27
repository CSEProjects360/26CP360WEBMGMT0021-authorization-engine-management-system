# ER Diagram

This ER diagram describes the main database relationships for Authorization Engine Management System.

```mermaid
erDiagram
  USERS ||--o{ AUDIT_LOGS : performs
  USERS ||--o{ DOMAIN_ITEMS : manages
  DOMAIN_ITEMS ||--o{ AUDIT_LOGS : tracks
  USERS {
    uuid id
    string name
    string email
    string role
  }
  DOMAIN_ITEMS {
    uuid id
    string entityName
    json payload
    string status
  }
  AUDIT_LOGS {
    uuid id
    string action
    string entity
    datetime createdAt
  }
```

## Domain Mapping

The data model includes users, roles, audit logs, and domain collections for Authorization Engine Identities, Authorization Engine Access Requests, Authorization Engine Devices, Authorization Engine Incidents, Authorization Engine Audit Logs. Key fields include Authorization Engine Identities with Authorization Engine Identity Code, Authorization Engine Identity Name, Authorization Engine Category, Security & Access Management Owner, Authorization Engine Identity Status, Authorization Engine Identity Code, Authorization Engine Access Level, Authorization Engine Department; Authorization Engine Access Requests with Authorization Engine AccessRequest Code, Authorization Engine AccessRequest Name, Authorization Engine Category, Security & Access Management Owner, Authorization Engine AccessRequest Status, Authorization Engine Request Number, Authorization Engine Requested Area, Authorization Engine Approval Status; Authorization Engine Devices with Authorization Engine Device Code, Authorization Engine Device Name, Authorization Engine Category, Security & Access Management Owner, Authorization Engine Device Status, Authorization Engine Device Code, Authorization Engine Device Type, Authorization Engine Location; Authorization Engine Incidents with Authorization Engine Incident Code, Authorization Engine Incident Name, Authorization Engine Category, Security & Access Management Owner, Authorization Engine Incident Status, Authorization Engine Incident Number, Authorization Engine Severity, Authorization Engine Reported Date; Authorization Engine Audit Logs with Authorization Engine AuditLog Code, Authorization Engine AuditLog Name, Authorization Engine Category, Security & Access Management Owner, Authorization Engine AuditLog Status, Authorization Engine Audit Number, Authorization Engine Event Type, Authorization Engine Risk Level.

## Entity Field Summary

- Authorization Engine Identities: Authorization Engine Identity Code, Authorization Engine Identity Name, Authorization Engine Category, Security & Access Management Owner, Authorization Engine Identity Status, Authorization Engine Identity Code, Authorization Engine Access Level, Authorization Engine Department
- Authorization Engine Access Requests: Authorization Engine AccessRequest Code, Authorization Engine AccessRequest Name, Authorization Engine Category, Security & Access Management Owner, Authorization Engine AccessRequest Status, Authorization Engine Request Number, Authorization Engine Requested Area, Authorization Engine Approval Status
- Authorization Engine Devices: Authorization Engine Device Code, Authorization Engine Device Name, Authorization Engine Category, Security & Access Management Owner, Authorization Engine Device Status, Authorization Engine Device Code, Authorization Engine Device Type, Authorization Engine Location
- Authorization Engine Incidents: Authorization Engine Incident Code, Authorization Engine Incident Name, Authorization Engine Category, Security & Access Management Owner, Authorization Engine Incident Status, Authorization Engine Incident Number, Authorization Engine Severity, Authorization Engine Reported Date
- Authorization Engine Audit Logs: Authorization Engine AuditLog Code, Authorization Engine AuditLog Name, Authorization Engine Category, Security & Access Management Owner, Authorization Engine AuditLog Status, Authorization Engine Audit Number, Authorization Engine Event Type, Authorization Engine Risk Level
