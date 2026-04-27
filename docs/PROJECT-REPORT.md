# Blood Bank Management System Project Report

Generated on 2026-04-27.

# Synopsis

## Project Title

Blood Bank Management System

## Project Category

Healthcare

## Synopsis

Blood Bank Management System is a web-based management system designed to help users manage Blood Bank Patients, Blood Bank Practitioners, Blood Bank Appointments, Blood Bank Clinical Notes, and Blood Bank Billing Cases through a secure dashboard, structured CRUD workflows, reports, and audit history.

The project uses the Student Project Factory management template and adapts it for the blood-bank domain. It includes domain-specific modules, sample seed data, dashboard statistics, API documentation, and demo credentials so students can run and explain the project confidently.

## Main Features

- Register Patient: Register Patient for blood bank management with clear steps, ownership, and audit-ready status updates.
- Schedule Consultation: Schedule Consultation for blood bank management with clear steps, ownership, and audit-ready status updates.
- Close Billing Case: Close Billing Case for blood bank management with clear steps, ownership, and audit-ready status updates.

## Main Modules

- Dashboard
- Blood Bank Patients
- Blood Bank Practitioners
- Blood Bank Appointments
- Blood Bank Clinical Notes
- Blood Bank Billing Cases
- Register Patient
- Schedule Consultation
- Close Billing Case
- Reports
- Audit Trail

## Technology Stack

- Frontend: HTML + Tailwind
- Backend: .NET C#
- Database: PostgreSQL
- API Docs: Swagger
- Runtime: Docker Compose

## Domain Entities

- Blood Bank Patients: Blood Bank Patient Code, Blood Bank Patient Name, Blood Bank Category, Healthcare Management Owner, Blood Bank Patient Status, Blood Bank Patient ID, Blood Bank Age, Blood Bank Blood Group
- Blood Bank Practitioners: Blood Bank Practitioner Code, Blood Bank Practitioner Name, Blood Bank Category, Healthcare Management Owner, Blood Bank Practitioner Status, Blood Bank Doctor ID, Blood Bank Specialization, Blood Bank Availability
- Blood Bank Appointments: Blood Bank Appointment Code, Blood Bank Appointment Name, Blood Bank Category, Healthcare Management Owner, Blood Bank Appointment Status, Blood Bank Appointment Number, Blood Bank Appointment Date, Blood Bank Visit Type
- Blood Bank Clinical Notes: Blood Bank ClinicalNote Code, Blood Bank ClinicalNote Name, Blood Bank Category, Healthcare Management Owner, Blood Bank ClinicalNote Status, Blood Bank Clinical Note Number, Blood Bank Diagnosis, Blood Bank Medicine Details
- Blood Bank Billing Cases: Blood Bank BillingCase Code, Blood Bank BillingCase Name, Blood Bank Category, Healthcare Management Owner, Blood Bank BillingCase Status, Blood Bank Bill Number, Blood Bank Amount, Blood Bank Payment Status

## Domain Workflows

- Register Patient: Capture Patient Details -> Assign Visit Type -> Verify Contact -> Create Patient File
- Schedule Consultation: Select Patient -> Choose Practitioner -> Pick Slot -> Confirm Appointment
- Close Billing Case: Add Services -> Apply Charges -> Confirm Payment -> Print Receipt

## Demo Access

```txt
Email: admin@example.com
Password: Admin@123
```


---

# Abstract

Blood Bank Management System is developed to simplify and digitize the daily operations of a blood-bank management environment. Manual record keeping can cause delays, duplicate entries, weak reporting, and difficulty in tracking important activities. This system provides a centralized platform for managing Blood Bank Patients, Blood Bank Practitioners, Blood Bank Appointments, Blood Bank Clinical Notes, and Blood Bank Billing Cases with proper authentication, validation, reports, and audit logs.

The application follows a modular architecture with separate frontend, backend, and database layers. The frontend uses HTML + Tailwind to provide a clean student-friendly dashboard, while the backend uses .NET C# to expose REST APIs documented through Swagger. PostgreSQL stores structured data such as Blood Bank Patients, Blood Bank Practitioners, Blood Bank Appointments, Blood Bank Clinical Notes, and Blood Bank Billing Cases and configured domain workflows.

The project includes seed data based on blood units by group, component, expiry date, and screening status, donors with eligibility, contact, and donation history, and Register Patient, Schedule Consultation, Close Billing Case. This makes the system easy to demonstrate during project reviews, viva sessions, and final-year submissions.


---

# Problem Statement

Organizations in the blood-bank domain often manage Blood Bank Patients, Blood Bank Practitioners, Blood Bank Appointments, Blood Bank Clinical Notes, and Blood Bank Billing Cases using paper registers, spreadsheets, or disconnected tools. These methods become difficult to maintain as data volume increases.

## Existing Problems

- Data is scattered across multiple files or registers.
- Searching and updating Blood Bank Patients takes unnecessary time.
- Reports are prepared manually and may contain mistakes.
- Tracking Register Patient and recent activity is difficult.
- There is no consistent audit history for important changes.
- Students and administrators cannot easily demonstrate a complete digital workflow.

## Proposed Problem Solution

Blood Bank Management System solves these issues by providing a centralized web application with login, dashboard statistics, CRUD modules, reports, seed data, and documented APIs. The system is designed so that users can manage Blood Bank Patients, Blood Bank Practitioners, Blood Bank Appointments, Blood Bank Clinical Notes, and Blood Bank Billing Cases in a structured and reliable way.


---

# Objectives

The main objective of Blood Bank Management System is to build a complete and easy-to-understand management system for the blood-bank domain.

## Primary Objectives

- Provide secure admin login and protected dashboard access.
- Manage Blood Bank Patients, Blood Bank Practitioners, Blood Bank Appointments, Blood Bank Clinical Notes, and Blood Bank Billing Cases using CRUD operations.
- Store all project data in PostgreSQL.
- Provide dashboard statistics such as Total Patients, Today Visits, Available Practitioners, and Pending Bills.
- Generate reports for monitoring and decision-making.
- Maintain audit logs for important user actions.
- Provide Swagger API documentation for backend testing.
- Include seed data for quick demonstration.

## Learning Objectives

- Understand full-stack project structure.
- Learn REST API design using .NET C#.
- Practice database modeling and relationships.
- Build reusable frontend components.
- Use Docker Compose for local deployment.
- Prepare documentation required for college submission.


---

# Major Project Profile

## Project Category

Final Year Major Project

## Complexity

advanced

## Problem Depth

Blood Bank Management System is positioned as a final-year major project.

## Advanced Modules

- Advanced module enrichment not available.

## Major Workflows

- Workflow enrichment not available.

## Analytics Reports

- Analytics enrichment not available.

## Config-Driven Generation Scope

Generation mode: deterministic-config

- Domain configuration was used for modules, workflows, seed data, and documentation.

## Acceptance Tests

- Standard validation checks apply.


---

# System Requirements

## Functional Requirements

- The system shall allow admin login using demo credentials.
- The system shall display dashboard statistics for Blood Bank Management System.
- The system shall allow users to create, view, update, and delete Blood Bank Patients, Blood Bank Practitioners, Blood Bank Appointments, Blood Bank Clinical Notes, and Blood Bank Billing Cases.
- The system shall support searching and filtering Blood Bank Patients.
- The system shall provide reports for key project data.
- The system shall maintain audit logs for important actions.
- The system shall expose REST APIs with Swagger documentation.

## Non-Functional Requirements

- The system should be easy to run locally.
- The UI should be simple and student-friendly.
- API responses should be structured and consistent.
- The database should support project data and domain-specific seed data.
- The project should be portable through Docker Compose.
- Documentation should be clear enough for viva and submission.

## Users

- Admin
- Staff or operator
- Viewer or report user


---

# Software Requirements

## Development Software

- Node.js 20 or later
- pnpm package manager
- Docker Desktop or Docker Engine
- PostgreSQL, provided through Docker Compose or local configuration
- VS Code, Cursor, or another code editor
- Git

## Application Software

- Frontend: HTML + Tailwind
- Backend framework: .NET C#
- Database: PostgreSQL
- API documentation: Swagger
- Authentication: JWT-based auth structure

## Browser Requirement

Any modern browser such as Chrome, Edge, Firefox, or Safari can be used to access the frontend and Swagger documentation.


---

# Hardware Requirements

## Minimum Requirements

- Processor: Dual-core processor
- RAM: 4 GB
- Storage: 2 GB free space
- Network: Localhost access for frontend, backend, and database services

## Recommended Requirements

- Processor: Quad-core processor
- RAM: 8 GB or more
- Storage: 5 GB free space
- Docker-compatible development machine

## Deployment Environment

For college demonstration, the project can run on a laptop using Docker Compose. A separate production server is not required for basic project submission.


---

# Module Description

Blood Bank Management System is divided into modules so each part of the system has a clear responsibility.

## Core Modules

- Dashboard: Shows Blood Bank Patients, Blood Bank Practitioners, Blood Bank Appointments, Blood Bank Clinical Notes, and Blood Bank Billing Cases statistics, insight panels, and domain workflow status.
- Blood Bank Patients: Manages blood bank patients with blood bank patient code, blood bank patient name, blood bank category, healthcare management owner, blood bank patient status, blood bank patient id, blood bank age, blood bank blood group.
- Blood Bank Practitioners: Manages blood bank practitioners with blood bank practitioner code, blood bank practitioner name, blood bank category, healthcare management owner, blood bank practitioner status, blood bank doctor id, blood bank specialization, blood bank availability.
- Blood Bank Appointments: Manages blood bank appointments with blood bank appointment code, blood bank appointment name, blood bank category, healthcare management owner, blood bank appointment status, blood bank appointment number, blood bank appointment date, blood bank visit type.
- Blood Bank Clinical Notes: Manages blood bank clinical notes with blood bank clinicalnote code, blood bank clinicalnote name, blood bank category, healthcare management owner, blood bank clinicalnote status, blood bank clinical note number, blood bank diagnosis, blood bank medicine details.
- Blood Bank Billing Cases: Manages blood bank billing cases with blood bank billingcase code, blood bank billingcase name, blood bank category, healthcare management owner, blood bank billingcase status, blood bank bill number, blood bank amount, blood bank payment status.
- Register Patient: Supports workflow steps such as Capture Patient Details, Assign Visit Type, Verify Contact, Create Patient File.
- Schedule Consultation: Supports workflow steps such as Select Patient, Choose Practitioner, Pick Slot, Confirm Appointment.
- Close Billing Case: Supports workflow steps such as Add Services, Apply Charges, Confirm Payment, Print Receipt.
- Reports: Provides summary views for Blood Bank Patients, Blood Bank Practitioners, Blood Bank Appointments, Blood Bank Clinical Notes, and Blood Bank Billing Cases and configured workflows.
- Audit Trail: Tracks important actions performed in the system.

## Domain Entities

- Blood Bank Patients: Blood Bank Patient Code, Blood Bank Patient Name, Blood Bank Category, Healthcare Management Owner, Blood Bank Patient Status, Blood Bank Patient ID, Blood Bank Age, Blood Bank Blood Group
- Blood Bank Practitioners: Blood Bank Practitioner Code, Blood Bank Practitioner Name, Blood Bank Category, Healthcare Management Owner, Blood Bank Practitioner Status, Blood Bank Doctor ID, Blood Bank Specialization, Blood Bank Availability
- Blood Bank Appointments: Blood Bank Appointment Code, Blood Bank Appointment Name, Blood Bank Category, Healthcare Management Owner, Blood Bank Appointment Status, Blood Bank Appointment Number, Blood Bank Appointment Date, Blood Bank Visit Type
- Blood Bank Clinical Notes: Blood Bank ClinicalNote Code, Blood Bank ClinicalNote Name, Blood Bank Category, Healthcare Management Owner, Blood Bank ClinicalNote Status, Blood Bank Clinical Note Number, Blood Bank Diagnosis, Blood Bank Medicine Details
- Blood Bank Billing Cases: Blood Bank BillingCase Code, Blood Bank BillingCase Name, Blood Bank Category, Healthcare Management Owner, Blood Bank BillingCase Status, Blood Bank Bill Number, Blood Bank Amount, Blood Bank Payment Status

## Domain Workflows

- Register Patient: Capture Patient Details -> Assign Visit Type -> Verify Contact -> Create Patient File
- Schedule Consultation: Select Patient -> Choose Practitioner -> Pick Slot -> Confirm Appointment
- Close Billing Case: Add Services -> Apply Charges -> Confirm Payment -> Print Receipt

## Dashboard Statistics

- Total Patients
- Today Visits
- Available Practitioners
- Pending Bills

## Unique Domain Features

- Register Patient: Register Patient for blood bank management with clear steps, ownership, and audit-ready status updates.
- Schedule Consultation: Schedule Consultation for blood bank management with clear steps, ownership, and audit-ready status updates.
- Close Billing Case: Close Billing Case for blood bank management with clear steps, ownership, and audit-ready status updates.

## Seed Data Theme

- Primary Data: blood units by group, component, expiry date, and screening status
- People / Owners: donors with eligibility, contact, and donation history
- Workflows: Register Patient, Schedule Consultation, Close Billing Case


---

# ER Diagram

This ER diagram describes the main database relationships for Blood Bank Management System.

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

The data model includes users, roles, audit logs, and domain collections for Blood Bank Patients, Blood Bank Practitioners, Blood Bank Appointments, Blood Bank Clinical Notes, Blood Bank Billing Cases. Key fields include Blood Bank Patients with Blood Bank Patient Code, Blood Bank Patient Name, Blood Bank Category, Healthcare Management Owner, Blood Bank Patient Status, Blood Bank Patient ID, Blood Bank Age, Blood Bank Blood Group; Blood Bank Practitioners with Blood Bank Practitioner Code, Blood Bank Practitioner Name, Blood Bank Category, Healthcare Management Owner, Blood Bank Practitioner Status, Blood Bank Doctor ID, Blood Bank Specialization, Blood Bank Availability; Blood Bank Appointments with Blood Bank Appointment Code, Blood Bank Appointment Name, Blood Bank Category, Healthcare Management Owner, Blood Bank Appointment Status, Blood Bank Appointment Number, Blood Bank Appointment Date, Blood Bank Visit Type; Blood Bank Clinical Notes with Blood Bank ClinicalNote Code, Blood Bank ClinicalNote Name, Blood Bank Category, Healthcare Management Owner, Blood Bank ClinicalNote Status, Blood Bank Clinical Note Number, Blood Bank Diagnosis, Blood Bank Medicine Details; Blood Bank Billing Cases with Blood Bank BillingCase Code, Blood Bank BillingCase Name, Blood Bank Category, Healthcare Management Owner, Blood Bank BillingCase Status, Blood Bank Bill Number, Blood Bank Amount, Blood Bank Payment Status.

## Entity Field Summary

- Blood Bank Patients: Blood Bank Patient Code, Blood Bank Patient Name, Blood Bank Category, Healthcare Management Owner, Blood Bank Patient Status, Blood Bank Patient ID, Blood Bank Age, Blood Bank Blood Group
- Blood Bank Practitioners: Blood Bank Practitioner Code, Blood Bank Practitioner Name, Blood Bank Category, Healthcare Management Owner, Blood Bank Practitioner Status, Blood Bank Doctor ID, Blood Bank Specialization, Blood Bank Availability
- Blood Bank Appointments: Blood Bank Appointment Code, Blood Bank Appointment Name, Blood Bank Category, Healthcare Management Owner, Blood Bank Appointment Status, Blood Bank Appointment Number, Blood Bank Appointment Date, Blood Bank Visit Type
- Blood Bank Clinical Notes: Blood Bank ClinicalNote Code, Blood Bank ClinicalNote Name, Blood Bank Category, Healthcare Management Owner, Blood Bank ClinicalNote Status, Blood Bank Clinical Note Number, Blood Bank Diagnosis, Blood Bank Medicine Details
- Blood Bank Billing Cases: Blood Bank BillingCase Code, Blood Bank BillingCase Name, Blood Bank Category, Healthcare Management Owner, Blood Bank BillingCase Status, Blood Bank Bill Number, Blood Bank Amount, Blood Bank Payment Status


---

# UML Diagrams

## Use Case Diagram

```mermaid
flowchart LR
  Admin((Admin))
  Staff((Staff))
  Viewer((Viewer))

  Login[Login]
  Dashboard[View Dashboard]
  ManagePrimary[Manage Blood Bank Patients]
  ManageWorkflow[Run Register Patient]
  Reports[View Reports]
  Audit[View Audit Log]

  Admin --> Login
  Staff --> Login
  Viewer --> Login
  Admin --> Dashboard
  Staff --> Dashboard
  Viewer --> Dashboard
  Admin --> ManagePrimary
  Staff --> ManagePrimary
  Admin --> ManageWorkflow
  Staff --> ManageWorkflow
  Admin --> Reports
  Viewer --> Reports
  Admin --> Audit
```

## Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class DomainItem {
    +id
    +entityName
    +payload
    +status
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }

  User "1" --> "*" DomainItem
  DomainItem "1" --> "*" AuditLog
  User "1" --> "*" AuditLog
```

## Sequence Diagram

```mermaid
sequenceDiagram
  actor Admin
  participant UI as Frontend
  participant API as Backend API
  participant DB as PostgreSQL

  Admin->>UI: Submit login
  UI->>API: POST /api/auth/login
  API->>DB: Verify user
  DB-->>API: User found
  API-->>UI: JWT token
  Admin->>UI: Create Blood Bank Patients
  UI->>API: POST /api/domain/BloodBankPatient
  API->>DB: Save BloodBankPatient
  API-->>UI: Created response
```


---

# API Documentation

The backend exposes REST APIs for Blood Bank Management System. Swagger documentation is available at:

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
| GET | `/api/domain/BloodBankPatient` | List Blood Bank Patients |
| POST | `/api/domain/BloodBankPatient` | Create Blood Bank Patients entry |
| GET | `/api/domain/BloodBankPractitioner` | List Blood Bank Practitioners |
| POST | `/api/domain/BloodBankPractitioner` | Create Blood Bank Practitioners entry |
| GET | `/api/domain/BloodBankAppointment` | List Blood Bank Appointments |
| POST | `/api/domain/BloodBankAppointment` | Create Blood Bank Appointments entry |
| GET | `/api/domain/BloodBankClinicalNote` | List Blood Bank Clinical Notes |
| POST | `/api/domain/BloodBankClinicalNote` | Create Blood Bank Clinical Notes entry |
| GET | `/api/domain/BloodBankBillingCase` | List Blood Bank Billing Cases |
| POST | `/api/domain/BloodBankBillingCase` | Create Blood Bank Billing Cases entry |

## Demo Login

```json
{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```


---

# Test Cases

| Test Case ID | Scenario | Steps | Expected Result |
| --- | --- | --- | --- |
| TC-001 | Admin login | Enter valid demo credentials and submit | Dashboard opens successfully |
| TC-002 | Invalid login | Enter wrong password and submit | Error message is displayed |
| TC-003 | View dashboard | Login and open dashboard | Statistics for Total Patients, Today Visits, Available Practitioners, and Pending Bills are shown |
| TC-004 | Create BloodBankPatient | Open Blood Bank Patients page and submit valid form | New BloodBankPatient entry is created |
| TC-005 | Edit record | Update an existing Blood Bank Patients item | Updated values are saved |
| TC-006 | Delete record | Delete an existing item after confirmation | Item is removed or marked inactive |
| TC-007 | Search Blood Bank Patients | Search by domain fields | Matching Blood Bank Patients are displayed |
| TC-008 | View reports | Open reports page | Summary report loads correctly |
| TC-009 | Swagger check | Open `/api/docs` | Swagger documentation is visible |
| TC-010 | Health check | Call `/api/health` | API returns healthy status |

## Domain-Specific Test Focus

The tester should verify that seed data correctly represents blood units by group, component, expiry date, and screening status, donors with eligibility, contact, and donation history, and Register Patient, Schedule Consultation, Close Billing Case.


---

# Future Scope

Blood Bank Management System can be extended with more advanced features after the base project is complete.

## Possible Enhancements

- Add role-based permissions for each module.
- Add advanced analytics and charts.
- Add PDF and Excel export for reports.
- Add email or SMS notifications.
- Add file upload support for documents and receipts.
- Add multi-branch or multi-location support.
- Add mobile-friendly progressive web app behavior.
- Add automated backups for PostgreSQL.
- Add approval workflows for important Register Patient actions.

## Domain-Specific Enhancements

- Register Patient: Register Patient for blood bank management with clear steps, ownership, and audit-ready status updates.
- Schedule Consultation: Schedule Consultation for blood bank management with clear steps, ownership, and audit-ready status updates.
- Close Billing Case: Close Billing Case for blood bank management with clear steps, ownership, and audit-ready status updates.


---

# Conclusion

Blood Bank Management System provides a complete full-stack management project for the blood-bank domain. It solves common problems related to manual record keeping, slow searching, weak reporting, and lack of centralized data.

The system includes secure login, dashboard statistics, CRUD modules, reports, audit logs, seed data, API documentation, and Docker-based setup. The project also helps students understand frontend development, backend APIs, database design, authentication, deployment, and project documentation.

Overall, Blood Bank Management System is suitable for college demonstrations, viva preparation, and final-year project submission because it combines practical domain features with a clear and explainable technical architecture.

