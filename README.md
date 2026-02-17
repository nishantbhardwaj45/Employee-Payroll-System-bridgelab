# Employee Payroll System (EPS)

A Node.js, Express, and EJS web application to manage employee records and calculate monthly payroll.

## Features
- Dashboard: View all employees and payroll details
- Add, Edit, Delete employees
- Payroll calculation (12% tax, net salary)
- Data persistence in employees.json
- Custom fileHandler module for file operations
- EJS templating and static CSS

## Getting Started

1. Install dependencies:
   ```
npm install
   ```
2. Start the server:
   ```
npm start
   ```
3. Open your browser at [http://localhost:3000](http://localhost:3000)

## Project Structure
```
modules/
  fileHandler.js
public/
  style.css
views/
  index.ejs
  add.ejs
  edit.ejs
employees.json
server.js
```

## Requirements
- Node.js
- Express
- EJS

## License
MIT