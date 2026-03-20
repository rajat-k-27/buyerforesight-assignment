function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validateCreatePayload(payload) {
  const errors = [];

  if (!payload || typeof payload !== "object") {
    return ["Request body must be a valid JSON object"];
  }

  if (!payload.name || typeof payload.name !== "string" || !payload.name.trim()) {
    errors.push("name is required and must be a non-empty string");
  }

  if (!payload.email || typeof payload.email !== "string" || !isValidEmail(payload.email)) {
    errors.push("email is required and must be a valid email address");
  }

  if (payload.age === undefined || !Number.isInteger(payload.age) || payload.age <= 0) {
    errors.push("age is required and must be a positive integer");
  }

  return errors;
}

export function validateUpdatePayload(payload) {
  return validateCreatePayload(payload);
}
