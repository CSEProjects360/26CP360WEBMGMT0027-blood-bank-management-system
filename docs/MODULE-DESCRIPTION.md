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
