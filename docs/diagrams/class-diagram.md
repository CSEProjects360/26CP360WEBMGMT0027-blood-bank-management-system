# Class Diagram

```mermaid
classDiagram
  class User {
    +id
    +name
    +email
    +role
  }
  class BloodBankPatient {
    +patientCode
    +name
    +category
    +ownerName
    +status
    +patientId
  }
  class BloodBankPractitioner {
    +practitionerCode
    +name
    +category
    +ownerName
    +status
    +doctorId
  }
  class BloodBankAppointment {
    +appointmentCode
    +name
    +category
    +ownerName
    +status
    +appointmentNo
  }
  class BloodBankClinicalNote {
    +clinicalNoteCode
    +name
    +category
    +ownerName
    +status
    +noteNo
  }
  class BloodBankBillingCase {
    +billingCaseCode
    +name
    +category
    +ownerName
    +status
    +billNo
  }
  class AuditLog {
    +id
    +action
    +entity
    +createdAt
  }
  BloodBankPatient --> BloodBankPractitioner
  BloodBankPatient --> BloodBankAppointment
  BloodBankPatient --> BloodBankClinicalNote
  BloodBankPatient --> BloodBankBillingCase
  User --> AuditLog
```
