window.PROJECT_CONFIG = {
  "projectName": "authorization-engine-management-system",
  "displayName": "Authorization Engine",
  "shortDescription": "Authorization Engine for security & access management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready authorization engine generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Security Admin",
    "Access Manager",
    "Compliance Officer",
    "System Auditor"
  ],
  "useCases": [
    "Manage authorization engine identities for Authorization Engine",
    "Track authorization engine access requests and operational ownership",
    "Run authorize access workflow",
    "Generate authorization engine reports and audit history"
  ],
  "projectCategory": "security",
  "projectCategoryName": "Cyber Security Project",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "ShieldCheck",
    "heroTitle": "Authorization Engine Workspace",
    "heroSubtitle": "Authorization Engine workspace for authorization engine identities, authorization engine access requests, authorization engine devices, authorization engine incidents, guided workflows, reports, and audit history.",
    "vectorTitle": "Authorization Engine vector dashboard",
    "vectorMotifs": [
      "Authorization Engine Identities",
      "Authorization Engine Access Requests",
      "Authorization Engine Devices",
      "Authorization Engine Incidents",
      "Authorization Engine Audit Logs"
    ],
    "badge": "Security Major Project",
    "vectorStyle": "security-access-vector"
  },
  "sidebarGroups": [
    {
      "group": "Access Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "Shield",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Authorization Engine Identities",
          "icon": "IdCard",
          "route": "/authorization-engine-identities",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Authorization Engine Access Requests",
          "icon": "KeyRound",
          "route": "/authorization-engine-access-requests",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Authorization Engine Devices",
          "icon": "ScanLine",
          "route": "/authorization-engine-devices",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Authorization Engine Incidents",
          "icon": "TriangleAlert",
          "route": "/authorization-engine-incidents",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Authorization Engine Audit Logs",
          "icon": "History",
          "route": "/authorization-engine-audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Authorize Access",
          "icon": "Siren",
          "route": "/authorization-engine-workflows/authorize-access",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Log Incident",
          "icon": "Siren",
          "route": "/authorization-engine-workflows/log-incident",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Review Security Audit",
          "icon": "Siren",
          "route": "/authorization-engine-workflows/review-security-audit",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "ShieldAlert",
          "route": "/reports",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 10
        },
        {
          "label": "Audit Trail",
          "icon": "History",
          "route": "/audit-logs",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 11
        }
      ]
    }
  ],
  "entities": [
    {
      "name": "AuthorizationEngineIdentity",
      "plural": "Authorization Engine Identities",
      "route": "/authorization-engine-identities",
      "icon": "IdCard",
      "fields": [
        {
          "name": "identityCode",
          "label": "Authorization Engine Identity Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authorization Engine Identity Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authorization Engine Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authorization Engine Identity Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "identityCode",
          "label": "Authorization Engine Identity Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "accessLevel",
          "label": "Authorization Engine Access Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Authorization Engine Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Authorization Engine Identities",
        "createAction": "Add Authorization Engine Identity",
        "intro": "Authorization Engine uses authorization engine identities to handle authorization engine operations with domain-specific tracking.",
        "searchPlaceholder": "Search authorization engine identities by code, name, category, owner, or status...",
        "emptyState": "No authorization engine identities have been added yet.",
        "successMessage": "Authorization Engine Identity saved successfully.",
        "validationMessage": "Please enter valid authorization engine identities details."
      },
      "seed": [
        {
          "identityCode": "AEI-2026-0001",
          "name": "Aarav Sharma",
          "category": "Authorization Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "accessLevel": 14,
          "department": "Authorization Operations",
          "title": "Authorization Engine Incident Alert"
        },
        {
          "identityCode": "AEI-2026-0002",
          "name": "Diya Patel",
          "category": "Authorization Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "accessLevel": 21,
          "department": "Authorization Service",
          "title": "Authorization Engine Audit Log Review"
        },
        {
          "identityCode": "AEI-2026-0003",
          "name": "Rohan Mehta",
          "category": "Authorization Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "accessLevel": 28,
          "department": "Authorization Review",
          "title": "Authorization Engine Threat Signal"
        },
        {
          "identityCode": "AEI-2026-0004",
          "name": "Ananya Rao",
          "category": "Authorization Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "accessLevel": 35,
          "department": "Authorization Support",
          "title": "Authorization Engine Access Request"
        },
        {
          "identityCode": "AEI-2026-0005",
          "name": "Kabir Singh",
          "category": "Authorization Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "accessLevel": 42,
          "department": "Authorization Operations",
          "title": "Authorization Engine Incident Alert"
        },
        {
          "identityCode": "AEI-2026-0006",
          "name": "Isha Nair",
          "category": "Authorization Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "accessLevel": 49,
          "department": "Authorization Service",
          "title": "Authorization Engine Audit Log Review"
        },
        {
          "identityCode": "AEI-2026-0007",
          "name": "Arjun Verma",
          "category": "Authorization Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "accessLevel": 56,
          "department": "Authorization Review",
          "title": "Authorization Engine Threat Signal"
        },
        {
          "identityCode": "AEI-2026-0008",
          "name": "Meera Iyer",
          "category": "Authorization Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "accessLevel": 63,
          "department": "Authorization Support",
          "title": "Authorization Engine Access Request"
        },
        {
          "identityCode": "AEI-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Authorization Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "accessLevel": 70,
          "department": "Authorization Operations",
          "title": "Authorization Engine Incident Alert"
        },
        {
          "identityCode": "AEI-2026-0010",
          "name": "Sara Khan",
          "category": "Authorization Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "accessLevel": 77,
          "department": "Authorization Service",
          "title": "Authorization Engine Audit Log Review"
        }
      ]
    },
    {
      "name": "AuthorizationEngineAccessRequest",
      "plural": "Authorization Engine Access Requests",
      "route": "/authorization-engine-access-requests",
      "icon": "KeyRound",
      "fields": [
        {
          "name": "accessRequestCode",
          "label": "Authorization Engine AccessRequest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authorization Engine AccessRequest Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authorization Engine Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authorization Engine AccessRequest Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "requestNo",
          "label": "Authorization Engine Request Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "requestedArea",
          "label": "Authorization Engine Requested Area",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "approvalStatus",
          "label": "Authorization Engine Approval Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "relationships": [],
      "page": {
        "title": "Authorization Engine Access Requests",
        "createAction": "Manage Authorization Engine AccessRequest",
        "intro": "Authorization Engine uses authorization engine access requests to handle authorization engine operations with domain-specific tracking.",
        "searchPlaceholder": "Search authorization engine access requests by code, name, category, owner, or status...",
        "emptyState": "No authorization engine access requests have been added yet.",
        "successMessage": "Authorization Engine Access Request saved successfully.",
        "validationMessage": "Please enter valid authorization engine access requests details."
      },
      "seed": [
        {
          "accessRequestCode": "AEAR-2026-0001",
          "name": "Aarav Sharma",
          "category": "Authorization Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "requestNo": "AEAR-2026-0001",
          "requestedArea": "Pune",
          "approvalStatus": "Active",
          "title": "Authorization Engine Incident Alert"
        },
        {
          "accessRequestCode": "AEAR-2026-0002",
          "name": "Diya Patel",
          "category": "Authorization Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "requestNo": "AEAR-2026-0002",
          "requestedArea": "Mumbai",
          "approvalStatus": "Pending Review",
          "title": "Authorization Engine Audit Log Review"
        },
        {
          "accessRequestCode": "AEAR-2026-0003",
          "name": "Rohan Mehta",
          "category": "Authorization Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "requestNo": "AEAR-2026-0003",
          "requestedArea": "Bengaluru",
          "approvalStatus": "Approved",
          "title": "Authorization Engine Threat Signal"
        },
        {
          "accessRequestCode": "AEAR-2026-0004",
          "name": "Ananya Rao",
          "category": "Authorization Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "requestNo": "AEAR-2026-0004",
          "requestedArea": "Hyderabad",
          "approvalStatus": "In Progress",
          "title": "Authorization Engine Access Request"
        },
        {
          "accessRequestCode": "AEAR-2026-0005",
          "name": "Kabir Singh",
          "category": "Authorization Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "requestNo": "AEAR-2026-0005",
          "requestedArea": "Ahmedabad",
          "approvalStatus": "Closed",
          "title": "Authorization Engine Incident Alert"
        },
        {
          "accessRequestCode": "AEAR-2026-0006",
          "name": "Isha Nair",
          "category": "Authorization Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "requestNo": "AEAR-2026-0006",
          "requestedArea": "Jaipur",
          "approvalStatus": "Escalated",
          "title": "Authorization Engine Audit Log Review"
        }
      ]
    },
    {
      "name": "AuthorizationEngineDevice",
      "plural": "Authorization Engine Devices",
      "route": "/authorization-engine-devices",
      "icon": "ScanLine",
      "fields": [
        {
          "name": "deviceCode",
          "label": "Authorization Engine Device Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authorization Engine Device Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authorization Engine Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authorization Engine Device Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "deviceCode",
          "label": "Authorization Engine Device Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "deviceType",
          "label": "Authorization Engine Device Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "location",
          "label": "Authorization Engine Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Authorization Engine Devices",
        "createAction": "Manage Authorization Engine Device",
        "intro": "Authorization Engine uses authorization engine devices to handle authorization engine operations with domain-specific tracking.",
        "searchPlaceholder": "Search authorization engine devices by code, name, category, owner, or status...",
        "emptyState": "No authorization engine devices have been added yet.",
        "successMessage": "Authorization Engine Device saved successfully.",
        "validationMessage": "Please enter valid authorization engine devices details."
      },
      "seed": [
        {
          "deviceCode": "AED-2026-0001",
          "name": "Aarav Sharma",
          "category": "Authorization Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "deviceType": "Authorization Operations",
          "location": "Pune",
          "title": "Authorization Engine Incident Alert"
        },
        {
          "deviceCode": "AED-2026-0002",
          "name": "Diya Patel",
          "category": "Authorization Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "deviceType": "Authorization Service",
          "location": "Mumbai",
          "title": "Authorization Engine Audit Log Review"
        },
        {
          "deviceCode": "AED-2026-0003",
          "name": "Rohan Mehta",
          "category": "Authorization Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "deviceType": "Authorization Review",
          "location": "Bengaluru",
          "title": "Authorization Engine Threat Signal"
        },
        {
          "deviceCode": "AED-2026-0004",
          "name": "Ananya Rao",
          "category": "Authorization Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "deviceType": "Authorization Support",
          "location": "Hyderabad",
          "title": "Authorization Engine Access Request"
        },
        {
          "deviceCode": "AED-2026-0005",
          "name": "Kabir Singh",
          "category": "Authorization Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "deviceType": "Authorization Operations",
          "location": "Ahmedabad",
          "title": "Authorization Engine Incident Alert"
        },
        {
          "deviceCode": "AED-2026-0006",
          "name": "Isha Nair",
          "category": "Authorization Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "deviceType": "Authorization Service",
          "location": "Jaipur",
          "title": "Authorization Engine Audit Log Review"
        }
      ]
    },
    {
      "name": "AuthorizationEngineIncident",
      "plural": "Authorization Engine Incidents",
      "route": "/authorization-engine-incidents",
      "icon": "TriangleAlert",
      "fields": [
        {
          "name": "incidentCode",
          "label": "Authorization Engine Incident Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authorization Engine Incident Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authorization Engine Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authorization Engine Incident Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "incidentNo",
          "label": "Authorization Engine Incident Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "severity",
          "label": "Authorization Engine Severity",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "reportedDate",
          "label": "Authorization Engine Reported Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Authorization Engine Incidents",
        "createAction": "Manage Authorization Engine Incident",
        "intro": "Authorization Engine uses authorization engine incidents to handle authorization engine operations with domain-specific tracking.",
        "searchPlaceholder": "Search authorization engine incidents by code, name, category, owner, or status...",
        "emptyState": "No authorization engine incidents have been added yet.",
        "successMessage": "Authorization Engine Incident saved successfully.",
        "validationMessage": "Please enter valid authorization engine incidents details."
      },
      "seed": [
        {
          "incidentCode": "AEI-2026-0001",
          "name": "Aarav Sharma",
          "category": "Authorization Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "incidentNo": "AEI-2026-0001",
          "severity": "High",
          "reportedDate": "2026-05-01",
          "title": "Authorization Engine Incident Alert"
        },
        {
          "incidentCode": "AEI-2026-0002",
          "name": "Diya Patel",
          "category": "Authorization Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "incidentNo": "AEI-2026-0002",
          "severity": "Medium",
          "reportedDate": "2026-05-02",
          "title": "Authorization Engine Audit Log Review"
        },
        {
          "incidentCode": "AEI-2026-0003",
          "name": "Rohan Mehta",
          "category": "Authorization Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "incidentNo": "AEI-2026-0003",
          "severity": "Low",
          "reportedDate": "2026-05-03",
          "title": "Authorization Engine Threat Signal"
        },
        {
          "incidentCode": "AEI-2026-0004",
          "name": "Ananya Rao",
          "category": "Authorization Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "incidentNo": "AEI-2026-0004",
          "severity": "Critical",
          "reportedDate": "2026-05-04",
          "title": "Authorization Engine Access Request"
        },
        {
          "incidentCode": "AEI-2026-0005",
          "name": "Kabir Singh",
          "category": "Authorization Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "incidentNo": "AEI-2026-0005",
          "severity": "High",
          "reportedDate": "2026-05-05",
          "title": "Authorization Engine Incident Alert"
        },
        {
          "incidentCode": "AEI-2026-0006",
          "name": "Isha Nair",
          "category": "Authorization Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "incidentNo": "AEI-2026-0006",
          "severity": "Medium",
          "reportedDate": "2026-05-06",
          "title": "Authorization Engine Audit Log Review"
        }
      ]
    },
    {
      "name": "AuthorizationEngineAuditLog",
      "plural": "Authorization Engine Audit Logs",
      "route": "/authorization-engine-audit-logs",
      "icon": "History",
      "fields": [
        {
          "name": "auditLogCode",
          "label": "Authorization Engine AuditLog Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authorization Engine AuditLog Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authorization Engine Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authorization Engine AuditLog Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "auditNo",
          "label": "Authorization Engine Audit Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "eventType",
          "label": "Authorization Engine Event Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "riskLevel",
          "label": "Authorization Engine Risk Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Authorization Engine Audit Logs",
        "createAction": "Manage Authorization Engine AuditLog",
        "intro": "Authorization Engine uses authorization engine audit logs to handle authorization engine operations with domain-specific tracking.",
        "searchPlaceholder": "Search authorization engine audit logs by code, name, category, owner, or status...",
        "emptyState": "No authorization engine audit logs have been added yet.",
        "successMessage": "Authorization Engine Audit Log saved successfully.",
        "validationMessage": "Please enter valid authorization engine audit logs details."
      },
      "seed": [
        {
          "auditLogCode": "AEAL-2026-0001",
          "name": "Aarav Sharma",
          "category": "Authorization Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "auditNo": "AEAL-2026-0001",
          "eventType": "Authorization Operations",
          "riskLevel": "High",
          "title": "Authorization Engine Incident Alert"
        },
        {
          "auditLogCode": "AEAL-2026-0002",
          "name": "Diya Patel",
          "category": "Authorization Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "auditNo": "AEAL-2026-0002",
          "eventType": "Authorization Service",
          "riskLevel": "Medium",
          "title": "Authorization Engine Audit Log Review"
        },
        {
          "auditLogCode": "AEAL-2026-0003",
          "name": "Rohan Mehta",
          "category": "Authorization Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "auditNo": "AEAL-2026-0003",
          "eventType": "Authorization Review",
          "riskLevel": "Low",
          "title": "Authorization Engine Threat Signal"
        },
        {
          "auditLogCode": "AEAL-2026-0004",
          "name": "Ananya Rao",
          "category": "Authorization Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "auditNo": "AEAL-2026-0004",
          "eventType": "Authorization Support",
          "riskLevel": "Critical",
          "title": "Authorization Engine Access Request"
        },
        {
          "auditLogCode": "AEAL-2026-0005",
          "name": "Kabir Singh",
          "category": "Authorization Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "auditNo": "AEAL-2026-0005",
          "eventType": "Authorization Operations",
          "riskLevel": "High",
          "title": "Authorization Engine Incident Alert"
        },
        {
          "auditLogCode": "AEAL-2026-0006",
          "name": "Isha Nair",
          "category": "Authorization Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "auditNo": "AEAL-2026-0006",
          "eventType": "Authorization Service",
          "riskLevel": "Medium",
          "title": "Authorization Engine Audit Log Review"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "AuthorizeAccess",
      "label": "Authorize Access",
      "description": "Authorize Access for authorization engine with clear steps, ownership, and audit-ready status updates.",
      "route": "/authorization-engine-workflows/authorize-access",
      "steps": [
        "Open Request",
        "Verify Identity",
        "Assign Permission",
        "Approve Access"
      ],
      "actions": [
        "Open Request",
        "Verify Identity",
        "Assign Permission",
        "Approve Access"
      ],
      "serviceMethod": "authorizeAccess",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "LogIncident",
      "label": "Log Incident",
      "description": "Log Incident for authorization engine with clear steps, ownership, and audit-ready status updates.",
      "route": "/authorization-engine-workflows/log-incident",
      "steps": [
        "Capture Incident",
        "Assign Severity",
        "Notify Officer",
        "Start Investigation"
      ],
      "actions": [
        "Capture Incident",
        "Assign Severity",
        "Notify Officer",
        "Start Investigation"
      ],
      "serviceMethod": "logIncident",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ReviewSecurityAudit",
      "label": "Review Security Audit",
      "description": "Review Security Audit for authorization engine with clear steps, ownership, and audit-ready status updates.",
      "route": "/authorization-engine-workflows/review-security-audit",
      "steps": [
        "Open Audit Log",
        "Check Risk",
        "Add Action",
        "Close Review"
      ],
      "actions": [
        "Open Audit Log",
        "Check Risk",
        "Add Action",
        "Close Review"
      ],
      "serviceMethod": "reviewSecurityAudit",
      "pluginHook": "generateWorkflowActions"
    }
  ],
  "pluginHooks": [
    "beforeCreateEntity",
    "afterCreateEntity",
    "calculateDerivedFields",
    "generateWorkflowActions",
    "seedDomainData"
  ],
  "theme": {
    "accent": "security-access-authorization-engine",
    "sidebarTitle": "Authorization Engine for security & access management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "authorization-engine-management-system",
    "displayName": "Authorization Engine",
    "domain": "security-access-authorization-engine",
    "designTemplateId": "security-access-sidebar-ops",
    "designTemplateName": "Authorization Engine Sidebar Ops",
    "style": "security-access-major-project",
    "styleDescription": "Authorization Engine layout with security-access-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#111827",
      "accent": "#dc2626",
      "background": "#f9fafb",
      "surface": "#ffffff",
      "muted": "#e5e7eb",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "security-access-vector",
    "vectorFamily": "security-access-authorization-engine",
    "illustration": {
      "title": "Authorization Engine visual",
      "motifs": [
        "Authorization Engine Identities",
        "Authorization Engine Access Requests",
        "Authorization Engine Devices",
        "Authorization Engine Incidents"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Authorization Engine Command Center",
  "dashboardIntro": "Authorization Engine shows authorization engine identities, authorization engine access requests, authorization engine devices, authorization engine incidents, workflows, alerts, and reports.",
  "workflowPanelTitle": "Authorization Engine Workflow Board",
  "tableSearchPlaceholder": "Search authorization engine identities, authorization engine access requests, authorization engine devices...",
  "emptyState": "No authorization engine identities found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "Shield",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authorization-engine-identities",
      "label": "Authorization Engine Identities",
      "icon": "IdCard",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authorization-engine-access-requests",
      "label": "Authorization Engine Access Requests",
      "icon": "KeyRound",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authorization-engine-devices",
      "label": "Authorization Engine Devices",
      "icon": "ScanLine",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authorization-engine-incidents",
      "label": "Authorization Engine Incidents",
      "icon": "TriangleAlert",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authorization-engine-audit-logs",
      "label": "Authorization Engine Audit Logs",
      "icon": "History",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authorization-engine-workflows/authorize-access",
      "label": "Authorize Access",
      "icon": "Siren",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authorization-engine-workflows/log-incident",
      "label": "Log Incident",
      "icon": "Siren",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/authorization-engine-workflows/review-security-audit",
      "label": "Review Security Audit",
      "icon": "Siren",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "ShieldAlert",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Access Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:AuthorizationEngineIdentity",
      "title": "Active Identities",
      "helper": "count metric from AuthorizationEngineIdentity",
      "sourceEntity": "AuthorizationEngineIdentity",
      "metric": "count",
      "value": "42"
    },
    {
      "key": "domain:AuthorizationEngineAccessRequest",
      "title": "Pending Access",
      "helper": "pendingCount metric from AuthorizationEngineAccessRequest",
      "sourceEntity": "AuthorizationEngineAccessRequest",
      "metric": "pendingCount",
      "value": "28"
    },
    {
      "key": "domain:AuthorizationEngineDevice",
      "title": "Open Incidents",
      "helper": "sumValue metric from AuthorizationEngineDevice",
      "sourceEntity": "AuthorizationEngineDevice",
      "metric": "sumValue",
      "value": "47"
    },
    {
      "key": "domain:AuthorizationEngineIncident",
      "title": "Audit Findings",
      "helper": "todayCount metric from AuthorizationEngineIncident",
      "sourceEntity": "AuthorizationEngineIncident",
      "metric": "todayCount",
      "value": "44"
    }
  ],
  "domainModules": [
    {
      "title": "Authorization Engine Identities",
      "description": "Authorization Engine Identities module with Authorization Engine Identity Code, Authorization Engine Identity Name, Authorization Engine Category, Security & Access Management Owner.",
      "metric": "17",
      "tone": "blue"
    },
    {
      "title": "Authorization Engine Access Requests",
      "description": "Authorization Engine Access Requests module with Authorization Engine AccessRequest Code, Authorization Engine AccessRequest Name, Authorization Engine Category, Security & Access Management Owner.",
      "metric": "12",
      "tone": "emerald"
    },
    {
      "title": "Authorization Engine Devices",
      "description": "Authorization Engine Devices module with Authorization Engine Device Code, Authorization Engine Device Name, Authorization Engine Category, Security & Access Management Owner.",
      "metric": "29",
      "tone": "amber"
    },
    {
      "title": "Authorization Engine Incidents",
      "description": "Authorization Engine Incidents module with Authorization Engine Incident Code, Authorization Engine Incident Name, Authorization Engine Category, Security & Access Management Owner.",
      "metric": "19",
      "tone": "rose"
    },
    {
      "title": "Authorization Engine Audit Logs",
      "description": "Authorization Engine Audit Logs module with Authorization Engine AuditLog Code, Authorization Engine AuditLog Name, Authorization Engine Category, Security & Access Management Owner.",
      "metric": "20",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Open Request",
    "Verify Identity",
    "Assign Permission",
    "Approve Access"
  ],
  "quickActions": [
    "Authorize Access",
    "Log Incident",
    "Review Security Audit"
  ],
  "insightPanels": [
    {
      "title": "Authorize Access",
      "value": "4",
      "description": "Authorize Access for authorization engine with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Log Incident",
      "value": "14",
      "description": "Log Incident for authorization engine with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Review Security Audit",
      "value": "8",
      "description": "Review Security Audit for authorization engine with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "identityCode",
      "label": "Authorization Engine Identity Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Authorization Engine Identity Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Authorization Engine Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Security & Access Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Authorization Engine Identity Status",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending Review",
        "Approved",
        "Closed"
      ]
    },
    {
      "name": "identityCode",
      "label": "Authorization Engine Identity Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "accessLevel",
      "label": "Authorization Engine Access Level",
      "type": "number",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "department",
      "label": "Authorization Engine Department",
      "type": "select",
      "required": true,
      "table": true,
      "form": true,
      "options": [
        "Active",
        "Pending",
        "Approved",
        "Closed"
      ]
    }
  ],
  "recordPage": {
    "entityName": "AuthorizationEngineIdentity",
    "title": "Authorization Engine Identities",
    "route": "/authorization-engine-identities",
    "createAction": "Add Authorization Engine Identity",
    "intro": "Authorization Engine uses authorization engine identities to handle authorization engine operations with domain-specific tracking.",
    "searchPlaceholder": "Search authorization engine identities by code, name, category, owner, or status...",
    "emptyState": "No authorization engine identities have been added yet.",
    "fields": [
      {
        "name": "identityCode",
        "label": "Authorization Engine Identity Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Authorization Engine Identity Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Authorization Engine Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Security & Access Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Authorization Engine Identity Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "identityCode",
        "label": "Authorization Engine Identity Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "accessLevel",
        "label": "Authorization Engine Access Level",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "department",
        "label": "Authorization Engine Department",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "identityCode",
        "label": "Authorization Engine Identity Code"
      },
      {
        "key": "name",
        "label": "Authorization Engine Identity Name"
      },
      {
        "key": "category",
        "label": "Authorization Engine Category"
      },
      {
        "key": "ownerName",
        "label": "Security & Access Management Owner"
      },
      {
        "key": "status",
        "label": "Authorization Engine Identity Status"
      },
      {
        "key": "identityCode",
        "label": "Authorization Engine Identity Code"
      },
      {
        "key": "accessLevel",
        "label": "Authorization Engine Access Level"
      },
      {
        "key": "department",
        "label": "Authorization Engine Department"
      }
    ]
  },
  "transactionPage": {
    "entityName": "AuthorizationEngineAccessRequest",
    "title": "Authorization Engine Access Requests",
    "route": "/authorization-engine-access-requests",
    "createAction": "Manage Authorization Engine AccessRequest",
    "intro": "Authorization Engine uses authorization engine access requests to handle authorization engine operations with domain-specific tracking.",
    "searchPlaceholder": "Search authorization engine access requests by code, name, category, owner, or status...",
    "emptyState": "No authorization engine access requests have been added yet.",
    "fields": [
      {
        "name": "accessRequestCode",
        "label": "Authorization Engine AccessRequest Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Authorization Engine AccessRequest Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Authorization Engine Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Security & Access Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Authorization Engine AccessRequest Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending Review",
          "Approved",
          "Closed"
        ]
      },
      {
        "name": "requestNo",
        "label": "Authorization Engine Request Number",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "requestedArea",
        "label": "Authorization Engine Requested Area",
        "type": "number",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "approvalStatus",
        "label": "Authorization Engine Approval Status",
        "type": "select",
        "required": true,
        "table": true,
        "form": true,
        "options": [
          "Active",
          "Pending",
          "Approved",
          "Closed"
        ]
      }
    ],
    "columns": [
      {
        "key": "accessRequestCode",
        "label": "Authorization Engine AccessRequest Code"
      },
      {
        "key": "name",
        "label": "Authorization Engine AccessRequest Name"
      },
      {
        "key": "category",
        "label": "Authorization Engine Category"
      },
      {
        "key": "ownerName",
        "label": "Security & Access Management Owner"
      },
      {
        "key": "status",
        "label": "Authorization Engine AccessRequest Status"
      },
      {
        "key": "requestNo",
        "label": "Authorization Engine Request Number"
      },
      {
        "key": "requestedArea",
        "label": "Authorization Engine Requested Area"
      },
      {
        "key": "approvalStatus",
        "label": "Authorization Engine Approval Status"
      }
    ]
  },
  "entityPages": {
    "AuthorizationEngineIdentity": {
      "entityName": "AuthorizationEngineIdentity",
      "title": "Authorization Engine Identities",
      "route": "/authorization-engine-identities",
      "createAction": "Add Authorization Engine Identity",
      "intro": "Authorization Engine uses authorization engine identities to handle authorization engine operations with domain-specific tracking.",
      "searchPlaceholder": "Search authorization engine identities by code, name, category, owner, or status...",
      "emptyState": "No authorization engine identities have been added yet.",
      "fields": [
        {
          "name": "identityCode",
          "label": "Authorization Engine Identity Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authorization Engine Identity Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authorization Engine Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authorization Engine Identity Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "identityCode",
          "label": "Authorization Engine Identity Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "accessLevel",
          "label": "Authorization Engine Access Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "department",
          "label": "Authorization Engine Department",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "identityCode",
          "label": "Authorization Engine Identity Code"
        },
        {
          "key": "name",
          "label": "Authorization Engine Identity Name"
        },
        {
          "key": "category",
          "label": "Authorization Engine Category"
        },
        {
          "key": "ownerName",
          "label": "Security & Access Management Owner"
        },
        {
          "key": "status",
          "label": "Authorization Engine Identity Status"
        },
        {
          "key": "identityCode",
          "label": "Authorization Engine Identity Code"
        },
        {
          "key": "accessLevel",
          "label": "Authorization Engine Access Level"
        },
        {
          "key": "department",
          "label": "Authorization Engine Department"
        }
      ]
    },
    "AuthorizationEngineAccessRequest": {
      "entityName": "AuthorizationEngineAccessRequest",
      "title": "Authorization Engine Access Requests",
      "route": "/authorization-engine-access-requests",
      "createAction": "Manage Authorization Engine AccessRequest",
      "intro": "Authorization Engine uses authorization engine access requests to handle authorization engine operations with domain-specific tracking.",
      "searchPlaceholder": "Search authorization engine access requests by code, name, category, owner, or status...",
      "emptyState": "No authorization engine access requests have been added yet.",
      "fields": [
        {
          "name": "accessRequestCode",
          "label": "Authorization Engine AccessRequest Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authorization Engine AccessRequest Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authorization Engine Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authorization Engine AccessRequest Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "requestNo",
          "label": "Authorization Engine Request Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "requestedArea",
          "label": "Authorization Engine Requested Area",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "approvalStatus",
          "label": "Authorization Engine Approval Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        }
      ],
      "columns": [
        {
          "key": "accessRequestCode",
          "label": "Authorization Engine AccessRequest Code"
        },
        {
          "key": "name",
          "label": "Authorization Engine AccessRequest Name"
        },
        {
          "key": "category",
          "label": "Authorization Engine Category"
        },
        {
          "key": "ownerName",
          "label": "Security & Access Management Owner"
        },
        {
          "key": "status",
          "label": "Authorization Engine AccessRequest Status"
        },
        {
          "key": "requestNo",
          "label": "Authorization Engine Request Number"
        },
        {
          "key": "requestedArea",
          "label": "Authorization Engine Requested Area"
        },
        {
          "key": "approvalStatus",
          "label": "Authorization Engine Approval Status"
        }
      ]
    },
    "AuthorizationEngineDevice": {
      "entityName": "AuthorizationEngineDevice",
      "title": "Authorization Engine Devices",
      "route": "/authorization-engine-devices",
      "createAction": "Manage Authorization Engine Device",
      "intro": "Authorization Engine uses authorization engine devices to handle authorization engine operations with domain-specific tracking.",
      "searchPlaceholder": "Search authorization engine devices by code, name, category, owner, or status...",
      "emptyState": "No authorization engine devices have been added yet.",
      "fields": [
        {
          "name": "deviceCode",
          "label": "Authorization Engine Device Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authorization Engine Device Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authorization Engine Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authorization Engine Device Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "deviceCode",
          "label": "Authorization Engine Device Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "deviceType",
          "label": "Authorization Engine Device Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "location",
          "label": "Authorization Engine Location",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "deviceCode",
          "label": "Authorization Engine Device Code"
        },
        {
          "key": "name",
          "label": "Authorization Engine Device Name"
        },
        {
          "key": "category",
          "label": "Authorization Engine Category"
        },
        {
          "key": "ownerName",
          "label": "Security & Access Management Owner"
        },
        {
          "key": "status",
          "label": "Authorization Engine Device Status"
        },
        {
          "key": "deviceCode",
          "label": "Authorization Engine Device Code"
        },
        {
          "key": "deviceType",
          "label": "Authorization Engine Device Type"
        },
        {
          "key": "location",
          "label": "Authorization Engine Location"
        }
      ]
    },
    "AuthorizationEngineIncident": {
      "entityName": "AuthorizationEngineIncident",
      "title": "Authorization Engine Incidents",
      "route": "/authorization-engine-incidents",
      "createAction": "Manage Authorization Engine Incident",
      "intro": "Authorization Engine uses authorization engine incidents to handle authorization engine operations with domain-specific tracking.",
      "searchPlaceholder": "Search authorization engine incidents by code, name, category, owner, or status...",
      "emptyState": "No authorization engine incidents have been added yet.",
      "fields": [
        {
          "name": "incidentCode",
          "label": "Authorization Engine Incident Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authorization Engine Incident Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authorization Engine Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authorization Engine Incident Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "incidentNo",
          "label": "Authorization Engine Incident Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "severity",
          "label": "Authorization Engine Severity",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "reportedDate",
          "label": "Authorization Engine Reported Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "incidentCode",
          "label": "Authorization Engine Incident Code"
        },
        {
          "key": "name",
          "label": "Authorization Engine Incident Name"
        },
        {
          "key": "category",
          "label": "Authorization Engine Category"
        },
        {
          "key": "ownerName",
          "label": "Security & Access Management Owner"
        },
        {
          "key": "status",
          "label": "Authorization Engine Incident Status"
        },
        {
          "key": "incidentNo",
          "label": "Authorization Engine Incident Number"
        },
        {
          "key": "severity",
          "label": "Authorization Engine Severity"
        },
        {
          "key": "reportedDate",
          "label": "Authorization Engine Reported Date"
        }
      ]
    },
    "AuthorizationEngineAuditLog": {
      "entityName": "AuthorizationEngineAuditLog",
      "title": "Authorization Engine Audit Logs",
      "route": "/authorization-engine-audit-logs",
      "createAction": "Manage Authorization Engine AuditLog",
      "intro": "Authorization Engine uses authorization engine audit logs to handle authorization engine operations with domain-specific tracking.",
      "searchPlaceholder": "Search authorization engine audit logs by code, name, category, owner, or status...",
      "emptyState": "No authorization engine audit logs have been added yet.",
      "fields": [
        {
          "name": "auditLogCode",
          "label": "Authorization Engine AuditLog Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Authorization Engine AuditLog Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Authorization Engine Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Security & Access Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Authorization Engine AuditLog Status",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending Review",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "auditNo",
          "label": "Authorization Engine Audit Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "eventType",
          "label": "Authorization Engine Event Type",
          "type": "select",
          "required": true,
          "table": true,
          "form": true,
          "options": [
            "Active",
            "Pending",
            "Approved",
            "Closed"
          ]
        },
        {
          "name": "riskLevel",
          "label": "Authorization Engine Risk Level",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "auditLogCode",
          "label": "Authorization Engine AuditLog Code"
        },
        {
          "key": "name",
          "label": "Authorization Engine AuditLog Name"
        },
        {
          "key": "category",
          "label": "Authorization Engine Category"
        },
        {
          "key": "ownerName",
          "label": "Security & Access Management Owner"
        },
        {
          "key": "status",
          "label": "Authorization Engine AuditLog Status"
        },
        {
          "key": "auditNo",
          "label": "Authorization Engine Audit Number"
        },
        {
          "key": "eventType",
          "label": "Authorization Engine Event Type"
        },
        {
          "key": "riskLevel",
          "label": "Authorization Engine Risk Level"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready authorization engine generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage authorization engine identities for Authorization Engine, Track authorization engine access requests and operational ownership, Run authorize access workflow, Generate authorization engine reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Authorization Engine domain modelling, Security & Access Management CRUD and dashboard design, Authorization Engine workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Authorization Engine needs a focused system for authorization engine identities, authorization engine access requests, authorization engine devices, authorization engine incidents, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Authorization Engine domain modelling",
      "Security & Access Management CRUD and dashboard design",
      "Authorization Engine workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
