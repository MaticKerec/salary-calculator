# salary-calculator


# 💰 Salary Calculator

A simple and interactive Salary Calculator built with HTML, CSS, and Vanilla JavaScript.

The application allows users to calculate tax deductions and estimated net salary based on their gross salary and a specified tax percentage.

This project was created as a practical JavaScript learning project to practice programming fundamentals, DOM manipulation, event handling, input validation, and Git/GitHub version control.

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Technologies Used](#-technologies-used)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [Installation](#-installation)
- [Usage](#-usage)
- [Example Calculation](#-example-calculation)
- [JavaScript Concepts](#-javascript-concepts)
- [Git and GitHub](#-git-and-github)
- [Future Improvements](#-future-improvements)
- [Disclaimer](#-disclaimer)
- [Author](#-author)

---

## 📖 Project Overview

The Salary Calculator is a small web application designed to demonstrate how JavaScript can be used to process user input, perform mathematical calculations, validate data, and dynamically update HTML elements.

Users enter:
- Gross salary in euros (€).
- Tax percentage (%).

The application calculates:
- Total tax amount.
- Estimated net salary.

The application uses a simplified tax calculation model and does not represent an actual payroll or Slovenian tax calculation.

---

## ✨ Features

- Enter gross salary.
- Enter tax percentage.
- Calculate tax deductions automatically.
- Calculate estimated net salary.
- Validate user input.
- Display results with two decimal places.
- Simple and user-friendly interface.
- Responsive layout for different screen sizes.

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and layout |
| JavaScript (ES6+) | Application logic and calculations |
| Git | Version control |
| GitHub | Remote repository and project hosting |

No external libraries or frameworks are required.

---

## 📁 Project Structure

```text
salary-calculator/
│
├── index.html       # Main HTML structure
├── style.css        # Application styling
├── script.js        # JavaScript functionality
└── README.md        # Project documentation
```

### File Description

**index.html**

Contains the structure of the application, including input fields, labels, buttons, and result containers.

**style.css**

Defines the visual appearance of the application, including colors, spacing, layout, and button styling.

**script.js**

Contains the JavaScript functionality:
- Reading user input.
- Validating entered values.
- Calculating tax and net salary.
- Updating the results dynamically.

**README.md**

Provides project documentation and instructions.

---

## ⚙️ How It Works

The application follows a simple calculation process:

1. The user enters their gross salary.
2. The user enters the tax percentage.
3. The user clicks the Calculate button.
4. JavaScript retrieves the entered values from the HTML input fields.
5. The application validates the input.
6. The `calculateSalary()` function performs the calculation.
7. The calculated tax and net salary are displayed on the page.

### Calculation Formula

**Tax Calculation:**

```javascript
tax = grossSalary * (taxPercentage / 100);
```

**Net Salary Calculation:**

```javascript
netSalary = grossSalary - tax;
```

---

## 🚀 Installation

Follow these steps to run the project locally.

### Prerequisites

You need:
- A modern web browser (Chrome, Firefox, Edge, etc.).
- Visual Studio Code (recommended).
- Git installed on your computer (optional, for version control).

### Step 1 – Clone the Repository

Open your terminal and run:

```bash
git clone https://github.com/YOUR-USERNAME/salary-calculator.git
```

### Step 2 – Open the Project Folder

```bash
cd salary-calculator
```

### Step 3 – Open the Project

Open the folder in Visual Studio Code:

```bash
code .
```

Alternatively, open `index.html` directly in your web browser.

No additional dependencies or installations are required.

---

## 🖥️ Usage

1. Open the application in your browser.
2. Enter your gross salary.
3. Enter the desired tax percentage.
4. Click **Calculate**.
5. Review the calculated tax and estimated net salary.

---

## 🧮 Example Calculation

**Input:**

| Parameter | Value |
|---|---:|
| Gross Salary | €2,500.00 |
| Tax Percentage | 20% |

**Output:**

| Result | Amount |
|---|---:|
| Tax Amount | €500.00 |
| Net Salary | €2,000.00 |

Calculation:

```text
Tax = 2500 × (20 / 100)
Tax = 500 €

Net Salary = 2500 - 500
Net Salary = 2000 €
```

---

## 📚 JavaScript Concepts

This project demonstrates several fundamental JavaScript concepts.

| Concept | Description |
|---|---|
| Variables (`const`) | Storing values and HTML elements |
| Functions | Reusable blocks of code |
| Parameters | Passing values into functions |
| Objects | Returning multiple calculated values |
| DOM Manipulation | Accessing and modifying HTML elements |
| `getElementById()` | Selecting HTML elements |
| `addEventListener()` | Handling user interactions |
| `Number()` | Converting strings into numbers |
| Conditional Statements (`if`) | Validating user input |
| Operators | Performing mathematical calculations |
| `return` | Returning function results |
| `textContent` | Updating HTML text dynamically |
| `toFixed()` | Formatting decimal numbers |

---

## 🔄 Git and GitHub

This project uses Git for version control and GitHub for remote code hosting.

### Initialize Git

```bash
git init
```

### Add Project Files

```bash
git add .
```

### Create a Commit

```bash
git commit -m "Initial commit - Salary Calculator"
```

### Connect to GitHub

```bash
git remote add origin https://github.com/YOUR-USERNAME/salary-calculator.git
```

### Push the Project

```bash
git branch -M main
git push -u origin main
```

### Update the Repository

Whenever you make changes:

```bash
git add .
git commit -m "Describe your changes"
git push
```

---

## 🔮 Future Improvements

Potential features for future development:

- [ ] Add a reset button.
- [ ] Add bonus and additional deductions.
- [ ] Display a detailed salary breakdown.
- [ ] Add calculation history.
- [ ] Save previous calculations using Local Storage.
- [ ] Improve responsive design.
- [ ] Add dark mode.
- [ ] Write automated JavaScript tests.
- [ ] Deploy the application using GitHub Pages.

---

## ⚠️ Disclaimer

This application uses a simplified mathematical tax calculation model for educational purposes only.

It does not calculate actual Slovenian income tax, social security contributions, allowances, or other payroll deductions.

The results should not be used for official financial or payroll purposes.

---

## 👨‍💻 Author

**Matic Kerec**

Junior Developer | IT Support | System Administration

This project was developed as part of my practical JavaScript learning journey.

### GitHub

<<<<<<< HEAD
[View my GitHub profile](https://github.com/YOUR-USERNAME)
=======
[View my GitHub profile](https://github.com/MaticKerec)
>>>>>>> c7777de (Added README for the salary calculation application)

---

**Thank you for checking out this project!**
