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
