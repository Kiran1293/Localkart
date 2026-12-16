export const rules = {
  required: (label) => (v) => (String(v ?? '').trim() ? '' : `Enter ${label}.`),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email address.'),
  phone: (v) => (/^\d{10}$/.test(v.trim()) ? '' : 'Enter a 10-digit phone number.'),
  password: (v) => (v.length >= 8 && /[A-Za-z]/.test(v) && /\d/.test(v) ? '' : 'Use at least 8 characters with a letter and a number.'),
  price: (v) => (Number(v) > 0 ? '' : 'Enter a price above 0.'),
  stock: (v) => (String(v).trim() !== '' && Number.isInteger(Number(v)) && Number(v) >= 0 ? '' : 'Enter a whole number, 0 or more.'),
}

// schema: { field: validatorFunction }. Returns only the fields with errors.
export function validate(values, schema) {
  const errors = {}
  for (const [field, check] of Object.entries(schema)) {
    const message = check(values[field] ?? '', values)
    if (message) errors[field] = message
  }
  return errors
}
