export const validateForm = (values) => {
  const errors = {};

  // Name
  if (!values.name || !values.name.trim()) {
    errors.name = 'Full name is required';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters';
  } else if (values.name.trim().length > 100) {
    errors.name = 'Name must not exceed 100 characters';
  } else if (!/^[a-zA-Z\s'-]+$/.test(values.name.trim())) {
    errors.name = 'Name can only contain letters, spaces, hyphens, and apostrophes';
  }

  // Contact Number
  if (!values.contactNumber || !values.contactNumber.trim()) {
    errors.contactNumber = 'Contact number is required';
  } else if (!/^[+]?[\d\s\-().]{7,20}$/.test(values.contactNumber.trim())) {
    errors.contactNumber = 'Please enter a valid contact number';
  }

  // Email
  if (!values.email || !values.email.trim()) {
    errors.email = 'Email address is required';
  } else if (!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address';
  }

  return errors;
};

export const hasErrors = (errors) => Object.keys(errors).length > 0;
