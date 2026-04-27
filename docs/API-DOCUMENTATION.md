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
