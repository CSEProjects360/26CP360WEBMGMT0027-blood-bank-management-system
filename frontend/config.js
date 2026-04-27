window.PROJECT_CONFIG = {
  "projectName": "blood-bank-management-system",
  "displayName": "Blood Bank Management",
  "shortDescription": "Blood Bank Management for healthcare management workflows, dashboard tracking, domain records, reports, and audit history.",
  "longDescription": "A student-ready blood bank management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation.",
  "targetUsers": [
    "Clinic Admin",
    "Doctor",
    "Nurse",
    "Billing Staff"
  ],
  "useCases": [
    "Manage blood bank patients for Blood Bank Management",
    "Track blood bank practitioners and operational ownership",
    "Run register patient workflow",
    "Generate blood bank reports and audit history"
  ],
  "projectCategory": "web",
  "projectCategoryName": "Web Application",
  "category": "Management",
  "layoutVariant": "sidebar-ops",
  "visualIdentity": {
    "icon": "Hospital",
    "heroTitle": "Blood Bank Management Workspace",
    "heroSubtitle": "Blood Bank Management workspace for blood bank patients, blood bank practitioners, blood bank appointments, blood bank clinical notes, guided workflows, reports, and audit history.",
    "vectorTitle": "Blood Bank Management vector dashboard",
    "vectorMotifs": [
      "Blood Bank Patients",
      "Blood Bank Practitioners",
      "Blood Bank Appointments",
      "Blood Bank Clinical Notes",
      "Blood Bank Billing Cases"
    ],
    "badge": "Clinical Major Project",
    "vectorStyle": "healthcare-vector"
  },
  "sidebarGroups": [
    {
      "group": "Clinical Operations",
      "items": [
        {
          "label": "Dashboard",
          "icon": "Activity",
          "route": "/dashboard",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 1
        },
        {
          "label": "Blood Bank Patients",
          "icon": "UsersRound",
          "route": "/blood-bank-patients",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 2
        },
        {
          "label": "Blood Bank Practitioners",
          "icon": "Stethoscope",
          "route": "/blood-bank-practitioners",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 3
        },
        {
          "label": "Blood Bank Appointments",
          "icon": "CalendarClock",
          "route": "/blood-bank-appointments",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 4
        },
        {
          "label": "Blood Bank Clinical Notes",
          "icon": "ClipboardPlus",
          "route": "/blood-bank-clinical-notes",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 5
        },
        {
          "label": "Blood Bank Billing Cases",
          "icon": "ReceiptText",
          "route": "/blood-bank-billing-cases",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 6
        },
        {
          "label": "Register Patient",
          "icon": "ClipboardPlus",
          "route": "/blood-bank-workflows/register-patient",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 7
        },
        {
          "label": "Schedule Consultation",
          "icon": "ClipboardPlus",
          "route": "/blood-bank-workflows/schedule-consultation",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 8
        },
        {
          "label": "Close Billing Case",
          "icon": "ClipboardPlus",
          "route": "/blood-bank-workflows/close-billing-case",
          "roles": [
            "admin",
            "operator"
          ],
          "order": 9
        },
        {
          "label": "Reports",
          "icon": "FileHeart",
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
      "name": "BloodBankPatient",
      "plural": "Blood Bank Patients",
      "route": "/blood-bank-patients",
      "icon": "UsersRound",
      "fields": [
        {
          "name": "patientCode",
          "label": "Blood Bank Patient Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Blood Bank Patient Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Blood Bank Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Blood Bank Patient Status",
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
          "name": "patientId",
          "label": "Blood Bank Patient ID",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "age",
          "label": "Blood Bank Age",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "bloodGroup",
          "label": "Blood Bank Blood Group",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Blood Bank Patients",
        "createAction": "Add Blood Bank Patient",
        "intro": "Blood Bank Management uses blood bank patients to handle blood bank operations with domain-specific tracking.",
        "searchPlaceholder": "Search blood bank patients by code, name, category, owner, or status...",
        "emptyState": "No blood bank patients have been added yet.",
        "successMessage": "Blood Bank Patient saved successfully.",
        "validationMessage": "Please enter valid blood bank patients details."
      },
      "seed": [
        {
          "patientCode": "BBP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Blood Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "patientId": "BBP-2026-0001",
          "age": "Northstar Operations Blood Bank Patient 1",
          "bloodGroup": "B+",
          "title": "Blood Bank Lab Test Request"
        },
        {
          "patientCode": "BBP-2026-0002",
          "name": "Diya Patel",
          "category": "Blood Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "patientId": "BBP-2026-0002",
          "age": "Greenfield Services Blood Bank Patient 2",
          "bloodGroup": "O+",
          "title": "Blood Bank Doctor Follow-up Slot"
        },
        {
          "patientCode": "BBP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Blood Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "patientId": "BBP-2026-0003",
          "age": "BluePeak Solutions Blood Bank Patient 3",
          "bloodGroup": "AB+",
          "title": "Blood Bank Pharmacy Billing File"
        },
        {
          "patientCode": "BBP-2026-0004",
          "name": "Ananya Rao",
          "category": "Blood Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "patientId": "BBP-2026-0004",
          "age": "MetroCare Group Blood Bank Patient 4",
          "bloodGroup": "A+",
          "title": "Blood Bank OPD Patient Case"
        },
        {
          "patientCode": "BBP-2026-0005",
          "name": "Kabir Singh",
          "category": "Blood Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "patientId": "BBP-2026-0005",
          "age": "Sunrise Associates Blood Bank Patient 5",
          "bloodGroup": "B+",
          "title": "Blood Bank Lab Test Request"
        },
        {
          "patientCode": "BBP-2026-0006",
          "name": "Isha Nair",
          "category": "Blood Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "patientId": "BBP-2026-0006",
          "age": "Vertex Admin Office Blood Bank Patient 6",
          "bloodGroup": "O+",
          "title": "Blood Bank Doctor Follow-up Slot"
        },
        {
          "patientCode": "BBP-2026-0007",
          "name": "Arjun Verma",
          "category": "Blood Review",
          "ownerName": "Arjun Verma",
          "status": "Active",
          "patientId": "BBP-2026-0007",
          "age": "PrimeWorks Hub Blood Bank Patient 7",
          "bloodGroup": "AB+",
          "title": "Blood Bank Pharmacy Billing File"
        },
        {
          "patientCode": "BBP-2026-0008",
          "name": "Meera Iyer",
          "category": "Blood Support",
          "ownerName": "Meera Iyer",
          "status": "Pending Review",
          "patientId": "BBP-2026-0008",
          "age": "SilverLine Center Blood Bank Patient 8",
          "bloodGroup": "A+",
          "title": "Blood Bank OPD Patient Case"
        },
        {
          "patientCode": "BBP-2026-0009",
          "name": "Vivaan Joshi",
          "category": "Blood Operations",
          "ownerName": "Vivaan Joshi",
          "status": "Approved",
          "patientId": "BBP-2026-0009",
          "age": "NovaLink Services Blood Bank Patient 9",
          "bloodGroup": "B+",
          "title": "Blood Bank Lab Test Request"
        },
        {
          "patientCode": "BBP-2026-0010",
          "name": "Sara Khan",
          "category": "Blood Service",
          "ownerName": "Sara Khan",
          "status": "In Progress",
          "patientId": "BBP-2026-0010",
          "age": "CedarPoint Unit Blood Bank Patient 10",
          "bloodGroup": "O+",
          "title": "Blood Bank Doctor Follow-up Slot"
        }
      ]
    },
    {
      "name": "BloodBankPractitioner",
      "plural": "Blood Bank Practitioners",
      "route": "/blood-bank-practitioners",
      "icon": "Stethoscope",
      "fields": [
        {
          "name": "practitionerCode",
          "label": "Blood Bank Practitioner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Blood Bank Practitioner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Blood Bank Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Blood Bank Practitioner Status",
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
          "name": "doctorId",
          "label": "Blood Bank Doctor ID",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "specialization",
          "label": "Blood Bank Specialization",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "availability",
          "label": "Blood Bank Availability",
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
        "title": "Blood Bank Practitioners",
        "createAction": "Manage Blood Bank Practitioner",
        "intro": "Blood Bank Management uses blood bank practitioners to handle blood bank operations with domain-specific tracking.",
        "searchPlaceholder": "Search blood bank practitioners by code, name, category, owner, or status...",
        "emptyState": "No blood bank practitioners have been added yet.",
        "successMessage": "Blood Bank Practitioner saved successfully.",
        "validationMessage": "Please enter valid blood bank practitioners details."
      },
      "seed": [
        {
          "practitionerCode": "BBP-2026-0001",
          "name": "Aarav Sharma",
          "category": "Blood Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "doctorId": "BBP-2026-0001",
          "specialization": "Orthopedics",
          "availability": "Active",
          "title": "Blood Bank Lab Test Request"
        },
        {
          "practitionerCode": "BBP-2026-0002",
          "name": "Diya Patel",
          "category": "Blood Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "doctorId": "BBP-2026-0002",
          "specialization": "Pediatrics",
          "availability": "Pending Review",
          "title": "Blood Bank Doctor Follow-up Slot"
        },
        {
          "practitionerCode": "BBP-2026-0003",
          "name": "Rohan Mehta",
          "category": "Blood Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "doctorId": "BBP-2026-0003",
          "specialization": "General Medicine",
          "availability": "Approved",
          "title": "Blood Bank Pharmacy Billing File"
        },
        {
          "practitionerCode": "BBP-2026-0004",
          "name": "Ananya Rao",
          "category": "Blood Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "doctorId": "BBP-2026-0004",
          "specialization": "Cardiology",
          "availability": "In Progress",
          "title": "Blood Bank OPD Patient Case"
        },
        {
          "practitionerCode": "BBP-2026-0005",
          "name": "Kabir Singh",
          "category": "Blood Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "doctorId": "BBP-2026-0005",
          "specialization": "Orthopedics",
          "availability": "Closed",
          "title": "Blood Bank Lab Test Request"
        },
        {
          "practitionerCode": "BBP-2026-0006",
          "name": "Isha Nair",
          "category": "Blood Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "doctorId": "BBP-2026-0006",
          "specialization": "Pediatrics",
          "availability": "Escalated",
          "title": "Blood Bank Doctor Follow-up Slot"
        }
      ]
    },
    {
      "name": "BloodBankAppointment",
      "plural": "Blood Bank Appointments",
      "route": "/blood-bank-appointments",
      "icon": "CalendarClock",
      "fields": [
        {
          "name": "appointmentCode",
          "label": "Blood Bank Appointment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Blood Bank Appointment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Blood Bank Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Blood Bank Appointment Status",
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
          "name": "appointmentNo",
          "label": "Blood Bank Appointment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "appointmentDate",
          "label": "Blood Bank Appointment Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "visitType",
          "label": "Blood Bank Visit Type",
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
        "title": "Blood Bank Appointments",
        "createAction": "Manage Blood Bank Appointment",
        "intro": "Blood Bank Management uses blood bank appointments to handle blood bank operations with domain-specific tracking.",
        "searchPlaceholder": "Search blood bank appointments by code, name, category, owner, or status...",
        "emptyState": "No blood bank appointments have been added yet.",
        "successMessage": "Blood Bank Appointment saved successfully.",
        "validationMessage": "Please enter valid blood bank appointments details."
      },
      "seed": [
        {
          "appointmentCode": "BBA-2026-0001",
          "name": "Aarav Sharma",
          "category": "Blood Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "appointmentNo": "BBA-2026-0001",
          "appointmentDate": "2026-05-01",
          "visitType": "Blood Operations",
          "title": "Blood Bank Lab Test Request"
        },
        {
          "appointmentCode": "BBA-2026-0002",
          "name": "Diya Patel",
          "category": "Blood Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "appointmentNo": "BBA-2026-0002",
          "appointmentDate": "2026-05-02",
          "visitType": "Blood Service",
          "title": "Blood Bank Doctor Follow-up Slot"
        },
        {
          "appointmentCode": "BBA-2026-0003",
          "name": "Rohan Mehta",
          "category": "Blood Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "appointmentNo": "BBA-2026-0003",
          "appointmentDate": "2026-05-03",
          "visitType": "Blood Review",
          "title": "Blood Bank Pharmacy Billing File"
        },
        {
          "appointmentCode": "BBA-2026-0004",
          "name": "Ananya Rao",
          "category": "Blood Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "appointmentNo": "BBA-2026-0004",
          "appointmentDate": "2026-05-04",
          "visitType": "Blood Support",
          "title": "Blood Bank OPD Patient Case"
        },
        {
          "appointmentCode": "BBA-2026-0005",
          "name": "Kabir Singh",
          "category": "Blood Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "appointmentNo": "BBA-2026-0005",
          "appointmentDate": "2026-05-05",
          "visitType": "Blood Operations",
          "title": "Blood Bank Lab Test Request"
        },
        {
          "appointmentCode": "BBA-2026-0006",
          "name": "Isha Nair",
          "category": "Blood Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "appointmentNo": "BBA-2026-0006",
          "appointmentDate": "2026-05-06",
          "visitType": "Blood Service",
          "title": "Blood Bank Doctor Follow-up Slot"
        }
      ]
    },
    {
      "name": "BloodBankClinicalNote",
      "plural": "Blood Bank Clinical Notes",
      "route": "/blood-bank-clinical-notes",
      "icon": "ClipboardPlus",
      "fields": [
        {
          "name": "clinicalNoteCode",
          "label": "Blood Bank ClinicalNote Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Blood Bank ClinicalNote Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Blood Bank Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Blood Bank ClinicalNote Status",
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
          "name": "noteNo",
          "label": "Blood Bank Clinical Note Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "diagnosis",
          "label": "Blood Bank Diagnosis",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "medicine",
          "label": "Blood Bank Medicine Details",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "relationships": [],
      "page": {
        "title": "Blood Bank Clinical Notes",
        "createAction": "Manage Blood Bank ClinicalNote",
        "intro": "Blood Bank Management uses blood bank clinical notes to handle blood bank operations with domain-specific tracking.",
        "searchPlaceholder": "Search blood bank clinical notes by code, name, category, owner, or status...",
        "emptyState": "No blood bank clinical notes have been added yet.",
        "successMessage": "Blood Bank Clinical Note saved successfully.",
        "validationMessage": "Please enter valid blood bank clinical notes details."
      },
      "seed": [
        {
          "clinicalNoteCode": "BBCN-2026-0001",
          "name": "Aarav Sharma",
          "category": "Blood Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "noteNo": "BBCN-2026-0001",
          "diagnosis": "Northstar Operations Blood Bank Clinical Note 1",
          "medicine": "Blood Bank Management entry handled by Aarav Sharma at Northstar Operations, Pune. Current status: Active.",
          "title": "Blood Bank Lab Test Request"
        },
        {
          "clinicalNoteCode": "BBCN-2026-0002",
          "name": "Diya Patel",
          "category": "Blood Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "noteNo": "BBCN-2026-0002",
          "diagnosis": "Greenfield Services Blood Bank Clinical Note 2",
          "medicine": "Blood Bank Management entry handled by Diya Patel at Greenfield Services, Mumbai. Current status: Pending Review.",
          "title": "Blood Bank Doctor Follow-up Slot"
        },
        {
          "clinicalNoteCode": "BBCN-2026-0003",
          "name": "Rohan Mehta",
          "category": "Blood Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "noteNo": "BBCN-2026-0003",
          "diagnosis": "BluePeak Solutions Blood Bank Clinical Note 3",
          "medicine": "Blood Bank Management entry handled by Rohan Mehta at BluePeak Solutions, Bengaluru. Current status: Approved.",
          "title": "Blood Bank Pharmacy Billing File"
        },
        {
          "clinicalNoteCode": "BBCN-2026-0004",
          "name": "Ananya Rao",
          "category": "Blood Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "noteNo": "BBCN-2026-0004",
          "diagnosis": "MetroCare Group Blood Bank Clinical Note 4",
          "medicine": "Blood Bank Management entry handled by Ananya Rao at MetroCare Group, Hyderabad. Current status: In Progress.",
          "title": "Blood Bank OPD Patient Case"
        },
        {
          "clinicalNoteCode": "BBCN-2026-0005",
          "name": "Kabir Singh",
          "category": "Blood Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "noteNo": "BBCN-2026-0005",
          "diagnosis": "Sunrise Associates Blood Bank Clinical Note 5",
          "medicine": "Blood Bank Management entry handled by Kabir Singh at Sunrise Associates, Ahmedabad. Current status: Closed.",
          "title": "Blood Bank Lab Test Request"
        },
        {
          "clinicalNoteCode": "BBCN-2026-0006",
          "name": "Isha Nair",
          "category": "Blood Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "noteNo": "BBCN-2026-0006",
          "diagnosis": "Vertex Admin Office Blood Bank Clinical Note 6",
          "medicine": "Blood Bank Management entry handled by Isha Nair at Vertex Admin Office, Jaipur. Current status: Escalated.",
          "title": "Blood Bank Doctor Follow-up Slot"
        }
      ]
    },
    {
      "name": "BloodBankBillingCase",
      "plural": "Blood Bank Billing Cases",
      "route": "/blood-bank-billing-cases",
      "icon": "ReceiptText",
      "fields": [
        {
          "name": "billingCaseCode",
          "label": "Blood Bank BillingCase Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Blood Bank BillingCase Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Blood Bank Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Blood Bank BillingCase Status",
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
          "name": "billNo",
          "label": "Blood Bank Bill Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Blood Bank Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Blood Bank Payment Status",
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
        "title": "Blood Bank Billing Cases",
        "createAction": "Manage Blood Bank BillingCase",
        "intro": "Blood Bank Management uses blood bank billing cases to handle blood bank operations with domain-specific tracking.",
        "searchPlaceholder": "Search blood bank billing cases by code, name, category, owner, or status...",
        "emptyState": "No blood bank billing cases have been added yet.",
        "successMessage": "Blood Bank Billing Case saved successfully.",
        "validationMessage": "Please enter valid blood bank billing cases details."
      },
      "seed": [
        {
          "billingCaseCode": "BBBC-2026-0001",
          "name": "Aarav Sharma",
          "category": "Blood Operations",
          "ownerName": "Aarav Sharma",
          "status": "Active",
          "billNo": "BBBC-2026-0001",
          "amount": 1250,
          "paymentStatus": "Active",
          "title": "Blood Bank Lab Test Request"
        },
        {
          "billingCaseCode": "BBBC-2026-0002",
          "name": "Diya Patel",
          "category": "Blood Service",
          "ownerName": "Diya Patel",
          "status": "Pending Review",
          "billNo": "BBBC-2026-0002",
          "amount": 2500,
          "paymentStatus": "Pending Review",
          "title": "Blood Bank Doctor Follow-up Slot"
        },
        {
          "billingCaseCode": "BBBC-2026-0003",
          "name": "Rohan Mehta",
          "category": "Blood Review",
          "ownerName": "Rohan Mehta",
          "status": "Approved",
          "billNo": "BBBC-2026-0003",
          "amount": 3750,
          "paymentStatus": "Approved",
          "title": "Blood Bank Pharmacy Billing File"
        },
        {
          "billingCaseCode": "BBBC-2026-0004",
          "name": "Ananya Rao",
          "category": "Blood Support",
          "ownerName": "Ananya Rao",
          "status": "In Progress",
          "billNo": "BBBC-2026-0004",
          "amount": 5000,
          "paymentStatus": "In Progress",
          "title": "Blood Bank OPD Patient Case"
        },
        {
          "billingCaseCode": "BBBC-2026-0005",
          "name": "Kabir Singh",
          "category": "Blood Operations",
          "ownerName": "Kabir Singh",
          "status": "Closed",
          "billNo": "BBBC-2026-0005",
          "amount": 6250,
          "paymentStatus": "Closed",
          "title": "Blood Bank Lab Test Request"
        },
        {
          "billingCaseCode": "BBBC-2026-0006",
          "name": "Isha Nair",
          "category": "Blood Service",
          "ownerName": "Isha Nair",
          "status": "Escalated",
          "billNo": "BBBC-2026-0006",
          "amount": 7500,
          "paymentStatus": "Escalated",
          "title": "Blood Bank Doctor Follow-up Slot"
        }
      ]
    }
  ],
  "workflows": [
    {
      "name": "RegisterPatient",
      "label": "Register Patient",
      "description": "Register Patient for blood bank management with clear steps, ownership, and audit-ready status updates.",
      "route": "/blood-bank-workflows/register-patient",
      "steps": [
        "Capture Patient Details",
        "Assign Visit Type",
        "Verify Contact",
        "Create Patient File"
      ],
      "actions": [
        "Capture Patient Details",
        "Assign Visit Type",
        "Verify Contact",
        "Create Patient File"
      ],
      "serviceMethod": "registerPatient",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "ScheduleConsultation",
      "label": "Schedule Consultation",
      "description": "Schedule Consultation for blood bank management with clear steps, ownership, and audit-ready status updates.",
      "route": "/blood-bank-workflows/schedule-consultation",
      "steps": [
        "Select Patient",
        "Choose Practitioner",
        "Pick Slot",
        "Confirm Appointment"
      ],
      "actions": [
        "Select Patient",
        "Choose Practitioner",
        "Pick Slot",
        "Confirm Appointment"
      ],
      "serviceMethod": "scheduleConsultation",
      "pluginHook": "generateWorkflowActions"
    },
    {
      "name": "CloseBillingCase",
      "label": "Close Billing Case",
      "description": "Close Billing Case for blood bank management with clear steps, ownership, and audit-ready status updates.",
      "route": "/blood-bank-workflows/close-billing-case",
      "steps": [
        "Add Services",
        "Apply Charges",
        "Confirm Payment",
        "Print Receipt"
      ],
      "actions": [
        "Add Services",
        "Apply Charges",
        "Confirm Payment",
        "Print Receipt"
      ],
      "serviceMethod": "closeBillingCase",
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
    "accent": "healthcare-blood-bank",
    "sidebarTitle": "Blood Bank Management for healthcare management workflows, dashboard tracking, domain records, reports, and audit history."
  },
  "themeConfig": {
    "projectName": "blood-bank-management-system",
    "displayName": "Blood Bank Management",
    "domain": "healthcare-blood-bank",
    "designTemplateId": "healthcare-sidebar-ops",
    "designTemplateName": "Blood Bank Management Sidebar Ops",
    "style": "healthcare-major-project",
    "styleDescription": "Blood Bank Management layout with healthcare-vector visuals and domain-specific controls.",
    "colors": {
      "primary": "#0f766e",
      "accent": "#dc2626",
      "background": "#f0fdfa",
      "surface": "#ffffff",
      "muted": "#ccfbf1",
      "text": "#111827"
    },
    "radius": "10px",
    "density": "comfortable",
    "vector": "healthcare-vector",
    "vectorFamily": "healthcare-blood-bank",
    "illustration": {
      "title": "Blood Bank Management visual",
      "motifs": [
        "Blood Bank Patients",
        "Blood Bank Practitioners",
        "Blood Bank Appointments",
        "Blood Bank Clinical Notes"
      ]
    },
    "sidebarVariant": "sidebar-ops",
    "cardStyle": "insight-panel",
    "layout": {
      "variant": "sidebar-ops"
    }
  },
  "dashboardTitle": "Blood Bank Management Command Center",
  "dashboardIntro": "Blood Bank Management shows blood bank patients, blood bank practitioners, blood bank appointments, blood bank clinical notes, workflows, alerts, and reports.",
  "workflowPanelTitle": "Blood Bank Management Workflow Board",
  "tableSearchPlaceholder": "Search blood bank patients, blood bank practitioners, blood bank appointments...",
  "emptyState": "No blood bank patients found for this filter.",
  "navigationLabels": [
    {
      "to": "/dashboard",
      "label": "Dashboard",
      "icon": "Activity",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/blood-bank-patients",
      "label": "Blood Bank Patients",
      "icon": "UsersRound",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/blood-bank-practitioners",
      "label": "Blood Bank Practitioners",
      "icon": "Stethoscope",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/blood-bank-appointments",
      "label": "Blood Bank Appointments",
      "icon": "CalendarClock",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/blood-bank-clinical-notes",
      "label": "Blood Bank Clinical Notes",
      "icon": "ClipboardPlus",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/blood-bank-billing-cases",
      "label": "Blood Bank Billing Cases",
      "icon": "ReceiptText",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/blood-bank-workflows/register-patient",
      "label": "Register Patient",
      "icon": "ClipboardPlus",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/blood-bank-workflows/schedule-consultation",
      "label": "Schedule Consultation",
      "icon": "ClipboardPlus",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/blood-bank-workflows/close-billing-case",
      "label": "Close Billing Case",
      "icon": "ClipboardPlus",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/reports",
      "label": "Reports",
      "icon": "FileHeart",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    },
    {
      "to": "/audit-logs",
      "label": "Audit Trail",
      "icon": "History",
      "group": "Clinical Operations",
      "roles": [
        "admin",
        "operator"
      ]
    }
  ],
  "dashboardCards": [
    {
      "key": "domain:BloodBankPatient",
      "title": "Total Patients",
      "helper": "count metric from BloodBankPatient",
      "sourceEntity": "BloodBankPatient",
      "metric": "count",
      "value": "39"
    },
    {
      "key": "domain:BloodBankPractitioner",
      "title": "Today Visits",
      "helper": "pendingCount metric from BloodBankPractitioner",
      "sourceEntity": "BloodBankPractitioner",
      "metric": "pendingCount",
      "value": "31"
    },
    {
      "key": "domain:BloodBankAppointment",
      "title": "Available Practitioners",
      "helper": "sumValue metric from BloodBankAppointment",
      "sourceEntity": "BloodBankAppointment",
      "metric": "sumValue",
      "value": "23"
    },
    {
      "key": "domain:BloodBankClinicalNote",
      "title": "Pending Bills",
      "helper": "todayCount metric from BloodBankClinicalNote",
      "sourceEntity": "BloodBankClinicalNote",
      "metric": "todayCount",
      "value": "47"
    }
  ],
  "domainModules": [
    {
      "title": "Blood Bank Patients",
      "description": "Blood Bank Patients module with Blood Bank Patient Code, Blood Bank Patient Name, Blood Bank Category, Healthcare Management Owner.",
      "metric": "12",
      "tone": "blue"
    },
    {
      "title": "Blood Bank Practitioners",
      "description": "Blood Bank Practitioners module with Blood Bank Practitioner Code, Blood Bank Practitioner Name, Blood Bank Category, Healthcare Management Owner.",
      "metric": "33",
      "tone": "emerald"
    },
    {
      "title": "Blood Bank Appointments",
      "description": "Blood Bank Appointments module with Blood Bank Appointment Code, Blood Bank Appointment Name, Blood Bank Category, Healthcare Management Owner.",
      "metric": "28",
      "tone": "amber"
    },
    {
      "title": "Blood Bank Clinical Notes",
      "description": "Blood Bank Clinical Notes module with Blood Bank ClinicalNote Code, Blood Bank ClinicalNote Name, Blood Bank Category, Healthcare Management Owner.",
      "metric": "22",
      "tone": "rose"
    },
    {
      "title": "Blood Bank Billing Cases",
      "description": "Blood Bank Billing Cases module with Blood Bank BillingCase Code, Blood Bank BillingCase Name, Blood Bank Category, Healthcare Management Owner.",
      "metric": "34",
      "tone": "violet"
    }
  ],
  "workflowSteps": [
    "Capture Patient Details",
    "Assign Visit Type",
    "Verify Contact",
    "Create Patient File"
  ],
  "quickActions": [
    "Register Patient",
    "Schedule Consultation",
    "Close Billing Case"
  ],
  "insightPanels": [
    {
      "title": "Register Patient",
      "value": "18",
      "description": "Register Patient for blood bank management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Schedule Consultation",
      "value": "13",
      "description": "Schedule Consultation for blood bank management with clear steps, ownership, and audit-ready status updates."
    },
    {
      "title": "Close Billing Case",
      "value": "21",
      "description": "Close Billing Case for blood bank management with clear steps, ownership, and audit-ready status updates."
    }
  ],
  "formSchema": [
    {
      "name": "patientCode",
      "label": "Blood Bank Patient Code",
      "type": "string",
      "required": true,
      "table": true,
      "form": true,
      "unique": true
    },
    {
      "name": "name",
      "label": "Blood Bank Patient Name",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "category",
      "label": "Blood Bank Category",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "ownerName",
      "label": "Healthcare Management Owner",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "status",
      "label": "Blood Bank Patient Status",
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
      "name": "patientId",
      "label": "Blood Bank Patient ID",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "age",
      "label": "Blood Bank Age",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    },
    {
      "name": "bloodGroup",
      "label": "Blood Bank Blood Group",
      "type": "string",
      "required": true,
      "table": true,
      "form": true
    }
  ],
  "recordPage": {
    "entityName": "BloodBankPatient",
    "title": "Blood Bank Patients",
    "route": "/blood-bank-patients",
    "createAction": "Add Blood Bank Patient",
    "intro": "Blood Bank Management uses blood bank patients to handle blood bank operations with domain-specific tracking.",
    "searchPlaceholder": "Search blood bank patients by code, name, category, owner, or status...",
    "emptyState": "No blood bank patients have been added yet.",
    "fields": [
      {
        "name": "patientCode",
        "label": "Blood Bank Patient Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Blood Bank Patient Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Blood Bank Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Healthcare Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Blood Bank Patient Status",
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
        "name": "patientId",
        "label": "Blood Bank Patient ID",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "age",
        "label": "Blood Bank Age",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "bloodGroup",
        "label": "Blood Bank Blood Group",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      }
    ],
    "columns": [
      {
        "key": "patientCode",
        "label": "Blood Bank Patient Code"
      },
      {
        "key": "name",
        "label": "Blood Bank Patient Name"
      },
      {
        "key": "category",
        "label": "Blood Bank Category"
      },
      {
        "key": "ownerName",
        "label": "Healthcare Management Owner"
      },
      {
        "key": "status",
        "label": "Blood Bank Patient Status"
      },
      {
        "key": "patientId",
        "label": "Blood Bank Patient ID"
      },
      {
        "key": "age",
        "label": "Blood Bank Age"
      },
      {
        "key": "bloodGroup",
        "label": "Blood Bank Blood Group"
      }
    ]
  },
  "transactionPage": {
    "entityName": "BloodBankPractitioner",
    "title": "Blood Bank Practitioners",
    "route": "/blood-bank-practitioners",
    "createAction": "Manage Blood Bank Practitioner",
    "intro": "Blood Bank Management uses blood bank practitioners to handle blood bank operations with domain-specific tracking.",
    "searchPlaceholder": "Search blood bank practitioners by code, name, category, owner, or status...",
    "emptyState": "No blood bank practitioners have been added yet.",
    "fields": [
      {
        "name": "practitionerCode",
        "label": "Blood Bank Practitioner Code",
        "type": "string",
        "required": true,
        "table": true,
        "form": true,
        "unique": true
      },
      {
        "name": "name",
        "label": "Blood Bank Practitioner Name",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "category",
        "label": "Blood Bank Category",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "ownerName",
        "label": "Healthcare Management Owner",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "status",
        "label": "Blood Bank Practitioner Status",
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
        "name": "doctorId",
        "label": "Blood Bank Doctor ID",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "specialization",
        "label": "Blood Bank Specialization",
        "type": "string",
        "required": true,
        "table": true,
        "form": true
      },
      {
        "name": "availability",
        "label": "Blood Bank Availability",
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
        "key": "practitionerCode",
        "label": "Blood Bank Practitioner Code"
      },
      {
        "key": "name",
        "label": "Blood Bank Practitioner Name"
      },
      {
        "key": "category",
        "label": "Blood Bank Category"
      },
      {
        "key": "ownerName",
        "label": "Healthcare Management Owner"
      },
      {
        "key": "status",
        "label": "Blood Bank Practitioner Status"
      },
      {
        "key": "doctorId",
        "label": "Blood Bank Doctor ID"
      },
      {
        "key": "specialization",
        "label": "Blood Bank Specialization"
      },
      {
        "key": "availability",
        "label": "Blood Bank Availability"
      }
    ]
  },
  "entityPages": {
    "BloodBankPatient": {
      "entityName": "BloodBankPatient",
      "title": "Blood Bank Patients",
      "route": "/blood-bank-patients",
      "createAction": "Add Blood Bank Patient",
      "intro": "Blood Bank Management uses blood bank patients to handle blood bank operations with domain-specific tracking.",
      "searchPlaceholder": "Search blood bank patients by code, name, category, owner, or status...",
      "emptyState": "No blood bank patients have been added yet.",
      "fields": [
        {
          "name": "patientCode",
          "label": "Blood Bank Patient Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Blood Bank Patient Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Blood Bank Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Blood Bank Patient Status",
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
          "name": "patientId",
          "label": "Blood Bank Patient ID",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "age",
          "label": "Blood Bank Age",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "bloodGroup",
          "label": "Blood Bank Blood Group",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "patientCode",
          "label": "Blood Bank Patient Code"
        },
        {
          "key": "name",
          "label": "Blood Bank Patient Name"
        },
        {
          "key": "category",
          "label": "Blood Bank Category"
        },
        {
          "key": "ownerName",
          "label": "Healthcare Management Owner"
        },
        {
          "key": "status",
          "label": "Blood Bank Patient Status"
        },
        {
          "key": "patientId",
          "label": "Blood Bank Patient ID"
        },
        {
          "key": "age",
          "label": "Blood Bank Age"
        },
        {
          "key": "bloodGroup",
          "label": "Blood Bank Blood Group"
        }
      ]
    },
    "BloodBankPractitioner": {
      "entityName": "BloodBankPractitioner",
      "title": "Blood Bank Practitioners",
      "route": "/blood-bank-practitioners",
      "createAction": "Manage Blood Bank Practitioner",
      "intro": "Blood Bank Management uses blood bank practitioners to handle blood bank operations with domain-specific tracking.",
      "searchPlaceholder": "Search blood bank practitioners by code, name, category, owner, or status...",
      "emptyState": "No blood bank practitioners have been added yet.",
      "fields": [
        {
          "name": "practitionerCode",
          "label": "Blood Bank Practitioner Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Blood Bank Practitioner Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Blood Bank Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Blood Bank Practitioner Status",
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
          "name": "doctorId",
          "label": "Blood Bank Doctor ID",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "specialization",
          "label": "Blood Bank Specialization",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "availability",
          "label": "Blood Bank Availability",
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
          "key": "practitionerCode",
          "label": "Blood Bank Practitioner Code"
        },
        {
          "key": "name",
          "label": "Blood Bank Practitioner Name"
        },
        {
          "key": "category",
          "label": "Blood Bank Category"
        },
        {
          "key": "ownerName",
          "label": "Healthcare Management Owner"
        },
        {
          "key": "status",
          "label": "Blood Bank Practitioner Status"
        },
        {
          "key": "doctorId",
          "label": "Blood Bank Doctor ID"
        },
        {
          "key": "specialization",
          "label": "Blood Bank Specialization"
        },
        {
          "key": "availability",
          "label": "Blood Bank Availability"
        }
      ]
    },
    "BloodBankAppointment": {
      "entityName": "BloodBankAppointment",
      "title": "Blood Bank Appointments",
      "route": "/blood-bank-appointments",
      "createAction": "Manage Blood Bank Appointment",
      "intro": "Blood Bank Management uses blood bank appointments to handle blood bank operations with domain-specific tracking.",
      "searchPlaceholder": "Search blood bank appointments by code, name, category, owner, or status...",
      "emptyState": "No blood bank appointments have been added yet.",
      "fields": [
        {
          "name": "appointmentCode",
          "label": "Blood Bank Appointment Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Blood Bank Appointment Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Blood Bank Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Blood Bank Appointment Status",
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
          "name": "appointmentNo",
          "label": "Blood Bank Appointment Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "appointmentDate",
          "label": "Blood Bank Appointment Date",
          "type": "date",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "visitType",
          "label": "Blood Bank Visit Type",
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
          "key": "appointmentCode",
          "label": "Blood Bank Appointment Code"
        },
        {
          "key": "name",
          "label": "Blood Bank Appointment Name"
        },
        {
          "key": "category",
          "label": "Blood Bank Category"
        },
        {
          "key": "ownerName",
          "label": "Healthcare Management Owner"
        },
        {
          "key": "status",
          "label": "Blood Bank Appointment Status"
        },
        {
          "key": "appointmentNo",
          "label": "Blood Bank Appointment Number"
        },
        {
          "key": "appointmentDate",
          "label": "Blood Bank Appointment Date"
        },
        {
          "key": "visitType",
          "label": "Blood Bank Visit Type"
        }
      ]
    },
    "BloodBankClinicalNote": {
      "entityName": "BloodBankClinicalNote",
      "title": "Blood Bank Clinical Notes",
      "route": "/blood-bank-clinical-notes",
      "createAction": "Manage Blood Bank ClinicalNote",
      "intro": "Blood Bank Management uses blood bank clinical notes to handle blood bank operations with domain-specific tracking.",
      "searchPlaceholder": "Search blood bank clinical notes by code, name, category, owner, or status...",
      "emptyState": "No blood bank clinical notes have been added yet.",
      "fields": [
        {
          "name": "clinicalNoteCode",
          "label": "Blood Bank ClinicalNote Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Blood Bank ClinicalNote Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Blood Bank Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Blood Bank ClinicalNote Status",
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
          "name": "noteNo",
          "label": "Blood Bank Clinical Note Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "diagnosis",
          "label": "Blood Bank Diagnosis",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "medicine",
          "label": "Blood Bank Medicine Details",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        }
      ],
      "columns": [
        {
          "key": "clinicalNoteCode",
          "label": "Blood Bank ClinicalNote Code"
        },
        {
          "key": "name",
          "label": "Blood Bank ClinicalNote Name"
        },
        {
          "key": "category",
          "label": "Blood Bank Category"
        },
        {
          "key": "ownerName",
          "label": "Healthcare Management Owner"
        },
        {
          "key": "status",
          "label": "Blood Bank ClinicalNote Status"
        },
        {
          "key": "noteNo",
          "label": "Blood Bank Clinical Note Number"
        },
        {
          "key": "diagnosis",
          "label": "Blood Bank Diagnosis"
        },
        {
          "key": "medicine",
          "label": "Blood Bank Medicine Details"
        }
      ]
    },
    "BloodBankBillingCase": {
      "entityName": "BloodBankBillingCase",
      "title": "Blood Bank Billing Cases",
      "route": "/blood-bank-billing-cases",
      "createAction": "Manage Blood Bank BillingCase",
      "intro": "Blood Bank Management uses blood bank billing cases to handle blood bank operations with domain-specific tracking.",
      "searchPlaceholder": "Search blood bank billing cases by code, name, category, owner, or status...",
      "emptyState": "No blood bank billing cases have been added yet.",
      "fields": [
        {
          "name": "billingCaseCode",
          "label": "Blood Bank BillingCase Code",
          "type": "string",
          "required": true,
          "table": true,
          "form": true,
          "unique": true
        },
        {
          "name": "name",
          "label": "Blood Bank BillingCase Name",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "category",
          "label": "Blood Bank Category",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "ownerName",
          "label": "Healthcare Management Owner",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "status",
          "label": "Blood Bank BillingCase Status",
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
          "name": "billNo",
          "label": "Blood Bank Bill Number",
          "type": "string",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "amount",
          "label": "Blood Bank Amount",
          "type": "number",
          "required": true,
          "table": true,
          "form": true
        },
        {
          "name": "paymentStatus",
          "label": "Blood Bank Payment Status",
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
          "key": "billingCaseCode",
          "label": "Blood Bank BillingCase Code"
        },
        {
          "key": "name",
          "label": "Blood Bank BillingCase Name"
        },
        {
          "key": "category",
          "label": "Blood Bank Category"
        },
        {
          "key": "ownerName",
          "label": "Healthcare Management Owner"
        },
        {
          "key": "status",
          "label": "Blood Bank BillingCase Status"
        },
        {
          "key": "billNo",
          "label": "Blood Bank Bill Number"
        },
        {
          "key": "amount",
          "label": "Blood Bank Amount"
        },
        {
          "key": "paymentStatus",
          "label": "Blood Bank Payment Status"
        }
      ]
    }
  },
  "reportSections": [
    {
      "heading": "Project Overview",
      "description": "A student-ready blood bank management generated from the management template with domain modules, seed data, reports, Swagger docs, Docker support, screenshots, viva questions, PPT content, and submission documentation."
    },
    {
      "heading": "Demo Use Cases",
      "description": "Manage blood bank patients for Blood Bank Management, Track blood bank practitioners and operational ownership, Run register patient workflow, Generate blood bank reports and audit history"
    },
    {
      "heading": "Learning Outcomes",
      "description": "Blood Bank Management domain modelling, Healthcare Management CRUD and dashboard design, Blood Bank workflow automation, Student-ready documentation, screenshots, and Docker deployment"
    }
  ],
  "docs": {
    "problemStatement": "Blood Bank Management needs a focused system for blood bank patients, blood bank practitioners, blood bank appointments, blood bank clinical notes, workflows, reports, and audit visibility instead of manual spreadsheets.",
    "learningOutcomes": [
      "Blood Bank Management domain modelling",
      "Healthcare Management CRUD and dashboard design",
      "Blood Bank workflow automation",
      "Student-ready documentation, screenshots, and Docker deployment"
    ]
  },
  "frontendType": "html-tailwind",
  "frontendName": "HTML + Tailwind",
  "frontendMode": "pure-html"
};

window.API_URL = 'http://localhost:18080/api';
