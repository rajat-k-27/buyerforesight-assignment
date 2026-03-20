const users = [
  {
    id: "1",
    name: "Avery Stone",
    email: "avery.stone@example.com",
    age: 28,
    createdAt: "2026-01-03T09:12:00.000Z",
  },
  {
    id: "2",
    name: "Mila Harper",
    email: "mila.harper@example.com",
    age: 31,
    createdAt: "2026-01-10T14:45:00.000Z",
  },
  {
    id: "3",
    name: "Noah Ellis",
    email: "noah.ellis@example.com",
    age: 25,
    createdAt: "2026-02-02T08:30:00.000Z",
  },
];

export function getAllUsers() {
  return users;
}

export function getUserById(id) {
  return users.find((user) => user.id === id) || null;
}

export function getUserByEmail(email) {
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase()) || null;
}

export function createUser(user) {
  users.push(user);
  return user;
}

export function updateUser(id, payload) {
  const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    return null;
  }

  users[index] = {
    ...users[index],
    ...payload,
  };

  return users[index];
}

export function deleteUser(id) {
  const index = users.findIndex((user) => user.id === id);

  if (index === -1) {
    return false;
  }

  users.splice(index, 1);
  return true;
}
