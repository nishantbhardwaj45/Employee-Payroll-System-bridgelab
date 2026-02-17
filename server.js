const express = require('express');
const path = require('path');
const fileHandler = require('./modules/fileHandler');
const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Dashboard
app.get('/', async (req, res) => {
  const employees = await fileHandler.read();
  res.render('index', { employees });
});

// Add Employee Form
app.get('/add', (req, res) => {
  res.render('add');
});

// Add Employee POST
app.post('/add', async (req, res) => {
  const { name, department, salary } = req.body;
  if (!name.trim() || !department.trim() || isNaN(salary) || Number(salary) <= 0) {
    return res.redirect('/add');
  }
  const employees = await fileHandler.read();
  const newEmployee = {
    id: Date.now(),
    name: name.trim(),
    department: department.trim(),
    salary: Number(salary)
  };
  employees.push(newEmployee);
  await fileHandler.write(employees);
  res.redirect('/');
});

// Edit Employee Form
app.get('/edit/:id', async (req, res) => {
  const employees = await fileHandler.read();
  const employee = employees.find(e => e.id == req.params.id);
  if (!employee) return res.redirect('/');
  res.render('edit', { employee });
});

// Edit Employee POST
app.post('/edit/:id', async (req, res) => {
  const { name, department, salary } = req.body;
  if (!name.trim() || !department.trim() || isNaN(salary) || Number(salary) <= 0) {
    return res.redirect(`/edit/${req.params.id}`);
  }
  const employees = await fileHandler.read();
  const idx = employees.findIndex(e => e.id == req.params.id);
  if (idx === -1) return res.redirect('/');
  employees[idx] = {
    ...employees[idx],
    name: name.trim(),
    department: department.trim(),
    salary: Number(salary)
  };
  await fileHandler.write(employees);
  res.redirect('/');
});

// Delete Employee
app.get('/delete/:id', async (req, res) => {
  let employees = await fileHandler.read();
  employees = employees.filter(e => e.id != req.params.id);
  await fileHandler.write(employees);
  res.redirect('/');
});

// Log employees on server start
fileHandler.read().then(data => {
  console.log('Current Employees:', data);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
