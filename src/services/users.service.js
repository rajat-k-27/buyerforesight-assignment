import {
  getAllUsers,
  getUserById,
  getUserByEmail,
  createUser,
  updateUser,
  deleteUser,
} from "../data/users.store.js";
import AppError from "../utils/appError.js";
import { validateCreatePayload, validateUpdatePayload } from "../utils/validators.js";

export function listUsers({ search, sort = "name", order = "asc" }) {
  const normalizedOrder = String(order).toLowerCase() === "desc" ? "desc" : "asc";
  const normalizedSort = sort === "name" ? "name" : "name";

  let users = [...getAllUsers()];

  if (search) {
    const keyword = String(search).trim().toLowerCase();
    users = users.filter((user) => {
      return (
        user.name.toLowerCase().includes(keyword) ||
        user.email.toLowerCase().includes(keyword)
      );
    });
  }

  users.sort((a, b) => {
    const valueA = String(a[normalizedSort]).toLowerCase();
    const valueB = String(b[normalizedSort]).toLowerCase();

    if (valueA < valueB) {
      return normalizedOrder === "asc" ? -1 : 1;
    }

    if (valueA > valueB) {
      return normalizedOrder === "asc" ? 1 : -1;
    }

    return 0;
  });

  return users;
}

export function findUserById(id) {
  const user = getUserById(String(id));

  if (!user) {
    throw new AppError("User not found", 404);
  }

  return user;
}

export function addUser(payload) {
  const errors = validateCreatePayload(payload);

  if (errors.length) {
    throw new AppError(errors.join("; "), 400);
  }

  const normalizedEmail = payload.email.trim().toLowerCase();
  const existing = getUserByEmail(normalizedEmail);

  if (existing) {
    throw new AppError("A user with this email already exists", 409);
  }

  const nextId = String(getAllUsers().length + 1);

  return createUser({
    id: nextId,
    name: payload.name.trim(),
    email: normalizedEmail,
    age: payload.age,
    createdAt: new Date().toISOString(),
  });
}

export function editUser(id, payload) {
  const current = getUserById(String(id));

  if (!current) {
    throw new AppError("User not found", 404);
  }

  const errors = validateUpdatePayload(payload);

  if (errors.length) {
    throw new AppError(errors.join("; "), 400);
  }

  const normalizedEmail = payload.email.trim().toLowerCase();
  const userWithEmail = getUserByEmail(normalizedEmail);

  if (userWithEmail && userWithEmail.id !== current.id) {
    throw new AppError("A user with this email already exists", 409);
  }

  return updateUser(String(id), {
    name: payload.name.trim(),
    email: normalizedEmail,
    age: payload.age,
  });
}

export function removeUser(id) {
  const deleted = deleteUser(String(id));

  if (!deleted) {
    throw new AppError("User not found", 404);
  }
}
