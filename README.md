# HealthAssist AI

**A Rule-Based Health Assessment and Clinic Information Application**

HealthAssist AI is a browser-based healthcare support application developed to explore how digital technology can help improve access to preliminary health information and healthcare facility details, particularly in rural South African communities.

The application allows users to select symptoms and receive preliminary assessment recommendations based on predefined rules. It also provides clinic search functionality and stores assessment records so users can review their previous assessments.

The project was developed as part of the Postgraduate Diploma in ICT Applications Development at Cape Peninsula University of Technology (CPUT).

---

## Table of Contents

- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Application Screenshots](#application-screenshots)
- [Getting Started](#getting-started)
- [Database Configuration](#database-configuration)
- [Running the Application](#running-the-application)
- [How It Works](#how-it-works)
- [Project Limitations](#project-limitations)
- [Future Improvements](#future-improvements)
- [Author](#author)

---

## Project Overview

Access to healthcare information and healthcare facilities remains a challenge for some rural communities in South Africa. Distance, transport difficulties and limited access to healthcare professionals can make it difficult for individuals to obtain timely health information.

HealthAssist AI was developed as a prototype to explore how a digital application could support users by providing preliminary symptom assessments and information about healthcare facilities.

The application combines a browser-based frontend, a Java Spring Boot backend and a MySQL database.

**Project objectives:**

- Identify common healthcare challenges related to early disease detection in rural South Africa.
- Explore how mobile health technologies and artificial intelligence can support preliminary health assessments and healthcare accessibility.
- Design and develop a low-cost application prototype that allows users to enter symptoms and receive preliminary assessment recommendations.

## Key Features

### 1. User Registration and Authentication

- User account registration.
- User login.
- Duplicate email validation.
- Password validation.
- Password recovery through email.

### 2. Symptom Assessment

- Select one or more symptoms.
- Process selected symptoms using predefined rule-based logic.
- Generate preliminary assessment outcomes.
- Display recommendations based on the assessment outcome.

### 3. Assessment Recommendations

The application provides different preliminary assessment categories depending on the selected symptoms, including:

- **Urgent:** Indicates symptoms that require urgent medical attention.
- **Prompt assessment:** Encourages the user to seek medical assessment promptly.
- **Undetermined:** Returned when the selected symptoms do not match a predefined assessment rule.

### 4. Clinic Search

- Search for healthcare facilities by location.
- Display matching clinic information.
- View clinic names, addresses and contact numbers.

### 5. Assessment History

- Save completed assessment records in MySQL.
- Retrieve previously saved assessments.
- View previous assessment results through the application.

---

## Technology Stack

| Technology                      | Purpose                                         |
| ------------------------------- | ----------------------------------------------- |
| Java 21                         | Backend programming language                    |
| Spring Boot                     | Backend application framework                   |
| HTML5                           | Frontend structure                              |
| CSS3                            | Frontend styling                                |
| JavaScript                      | Frontend interactions and backend communication |
| MySQL                           | Relational database management                  |
| Maven                           | Dependency management and project build         |
| IntelliJ IDEA Community Edition | Development environment                         |
| MySQL Workbench                 | Database management                             |

---

## System Architecture

HealthAssist AI follows a three-tier architecture consisting of the presentation layer, application layer and database layer.

| Layer              | Technology            | Responsibility                                                                 |
| ------------------ | --------------------- | ------------------------------------------------------------------------------ |
| Presentation Layer | HTML, CSS, JavaScript | Displays application screens and handles user interactions.                    |
| Application Layer  | Java, Spring Boot     | Processes requests, applies business logic and communicates with the database. |
| Database Layer     | MySQL                 | Stores user details, clinic information and assessment records.                |

### Application Communication

1. Users interact with the application through a web browser.
2. JavaScript sends HTTP requests to the Spring Boot backend.
3. The backend processes the requests and performs the required operations.
4. MySQL stores or retrieves the relevant information.
5. The backend returns responses that the frontend displays to the user.

---

## Application Screenshots

Screenshots will be added to demonstrate the main application features.

| Feature                     | Screenshot                           |
| --------------------------- | ------------------------------------ |
| User Registration           | `screenshots/Registration.png`       |
| User Login                  | `screenshots/login.png`              |
| Symptom Assessment          | `screenshots/SymptomAnalysis.png`    |
| Assessment Results          | `screenshots/AssessmentResults.png`  |
| Clinic Search               | `screenshots/Clinics.png`             |
| Assessment History          | `screenshots/AssessmentHistory.png`  |

*Screenshots will be added as the repository documentation is completed.*

---

## Getting Started

Follow the instructions below to set up and run HealthAssist AI locally.

### Prerequisites

Ensure that the following software is installed:

- [Java JDK 21](https://adoptium.net/)
- [Apache Maven](https://maven.apache.org/)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/)
- [MySQL Workbench](https://dev.mysql.com/downloads/workbench/)
- [Git](https://git-scm.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/sinovuyomlanjeni1/healthassist-ai.git
```

Navigate into the project directory:

```bash
cd healthassist-ai
```

### 2. Configure the Database

Make sure your MySQL server is running.

Create the database using the database name configured in the project's Spring Boot application settings.

```sql
CREATE DATABASE healthassist_ai;
```

Configure the database connection in the application's `application.properties` file using your local MySQL credentials.

Example configuration:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/healthassist_ai
spring.datasource.username=my_mysql_username
spring.datasource.password=my_mysql_password
```

Replace the example values with your actual local database configuration.

**Important:** Never commit actual database passwords, email credentials or other sensitive information to GitHub.

### 3. Configure Email Functionality

Password recovery uses Gmail SMTP.

To use this feature locally, configure the required email settings in your application's configuration. Use an appropriate Gmail App Password where required.

Do not publish your email password or SMTP credentials in the repository.

### 4. Build the Application

From the project root directory, execute:

```bash
mvn clean install
```

### 5. Run the Application

Start the Spring Boot application using:

```bash
mvn spring-boot:run
```

Once the application starts, open your browser and navigate to:

```text
http://localhost:8080
```

The application should be available locally through your browser.

---

## How It Works

The symptom assessment component uses predefined rule-based logic implemented in Java.

When a user selects symptoms:

1. The selected symptoms are submitted to the backend.
2. The backend evaluates the symptoms against predefined conditions.
3. The matching rules determine the preliminary assessment outcome.
4. The application displays the corresponding recommendation.
5. The assessment record is saved in MySQL.

This approach demonstrates how rule-based decision support can be incorporated into a healthcare-related application.

**Note:** The current implementation does not use a trained machine-learning model.

---

## Project Limitations

HealthAssist AI is an academic prototype and has the following limitations:

- Symptom assessments are generated using predefined rules rather than a trained machine-learning model.
- Assessment recommendations have not been clinically validated.
- The application does not provide confirmed medical diagnoses or prescriptions.
- Clinic information is retrieved from records stored in MySQL rather than a live healthcare directory.
- GPS-based navigation and live telemedicine consultations are not implemented.
- An internet connection is required to use the browser-based application.
- Formal usability testing with rural community members has not been conducted.

The application is intended for educational and demonstration purposes and must not replace professional medical advice or emergency medical services.

---

## Future Improvements

Potential future enhancements include:

- Clinical review and validation of the symptom assessment rules.
- Investigation of machine-learning approaches using suitable, ethically sourced healthcare datasets.
- Integration with reliable healthcare facility directories.
- GPS-based clinic location services.
- Additional South African language support.
- Offline access to selected application information.
- Improved application security and automated testing.
- Usability testing with intended users and healthcare professionals.

---

## Author

**Sinovuyo Mlanjeni - Aspiring Junior Java Developer 🇿🇦**

Postgraduate Diploma in ICT Applications Development
Cape Peninsula University of Technology (CPUT)

[GitHub Profile](https://github.com/sinovuyomlanjeni1)

---

## Disclaimer

HealthAssist AI is a student-developed academic prototype. It provides preliminary, rule-based health assessment recommendations for demonstration purposes only. It is not a clinically validated medical device and should not be used to diagnose, treat or manage medical conditions.
