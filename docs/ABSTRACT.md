# Abstract

Authorization Engine Management System is developed to simplify and digitize the daily operations of a authorization engine management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Authorization Engine Identities, Authorization Engine Access Requests, Authorization Engine Devices, Authorization Engine Incidents, and Authorization Engine Audit Logs with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses HTML + Tailwind to provide a clean student-friendly dashboard, while the backend uses NestJS to expose REST APIs documented through Swagger. PostgreSQL stores structured data such as Authorization Engine Identities, Authorization Engine Access Requests, Authorization Engine Devices, Authorization Engine Incidents, and Authorization Engine Audit Logs and configured domain workflows.

The project includes seed data based on domain records with code, title, description, and status, staff users and administrators, and Authorize Access, Log Incident, Review Security Audit. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.
