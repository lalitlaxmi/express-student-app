// Simple in-memory data store (resets on restart)
const students = [];
let nextId = 1;

module.exports = {
  all: () => students,
  find: id => students.find(s => s.id === id),
  emailExists: email => students.some(s => s.email === email),
  add: data => {
    const s = { id: nextId++, ...data, createdAt: new Date().toISOString() };
    students.push(s);
    return s;
  },
  remove: id => {
    const i = students.findIndex(s => s.id === id);
    if (i === -1) return false;
    students.splice(i, 1);
    return true;
  }
};
