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
