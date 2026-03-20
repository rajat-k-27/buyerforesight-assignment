import {
  listUsers,
  findUserById,
  addUser,
  editUser,
  removeUser,
} from "../services/users.service.js";

export function getUsers(req, res) {
  const users = listUsers({
    search: req.query.search,
    sort: req.query.sort,
    order: req.query.order,
  });

  res.status(200).json({
    success: true,
    count: users.length,
    data: users,
  });
}

export function getUserById(req, res, next) {
  try {
    const user = findUserById(req.params.id);

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    next(error);
  }
}

export function createUser(req, res, next) {
  try {
    const createdUser = addUser(req.body);

    res.status(201).json({
      success: true,
      data: createdUser,
    });
  } catch (error) {
    next(error);
  }
}

export function updateUser(req, res, next) {
  try {
    const updatedUser = editUser(req.params.id, req.body);

    res.status(200).json({
      success: true,
      data: updatedUser,
    });
  } catch (error) {
    next(error);
  }
}

export function deleteUser(req, res, next) {
  try {
    removeUser(req.params.id);

    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
