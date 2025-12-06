export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(String(email).toLowerCase());
};

export const validateProduct = (product) => {
  const errors = {};

  if (!product.title || product.title.trim() === '') {
    errors.title = 'El nombre del producto es obligatorio';
  } else if (product.title.length < 3) {
    errors.title = 'El nombre debe tener al menos 3 caracteres';
  } else if (product.title.length > 100) {
    errors.title = 'El nombre no puede exceder 100 caracteres';
  }

  if (!product.price) {
    errors.price = 'El precio es obligatorio';
  } else if (isNaN(product.price)) {
    errors.price = 'El precio debe ser un número';
  } else if (parseFloat(product.price) <= 0) {
    errors.price = 'El precio debe ser mayor a 0';
  } else if (parseFloat(product.price) > 999999) {
    errors.price = 'El precio no puede exceder $999,999';
  }

  if (!product.description || product.description.trim() === '') {
    errors.description = 'La descripción es obligatoria';
  } else if (product.description.length < 10) {
    errors.description = 'La descripción debe tener al menos 10 caracteres';
  } else if (product.description.length > 500) {
    errors.description = 'La descripción no puede exceder 500 caracteres';
  }

  if (!product.category || product.category.trim() === '') {
    errors.category = 'La categoría es obligatoria';
  }

  if (!product.image || product.image.trim() === '') {
    errors.image = 'La URL de la imagen es obligatoria';
  } else if (!isValidUrl(product.image)) {
    errors.image = 'Debe ser una URL válida';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const isValidUrl = (string) => {
  try {
    new URL(string);
    return true;
  } catch (_) {
    return false;
  }
};

export const validateLogin = (email, password) => {
  const errors = {};

  if (!email) {
    errors.email = 'El email es obligatorio';
  } else if (!validateEmail(email)) {
    errors.email = 'Email inválido';
  }

  if (!password) {
    errors.password = 'La contraseña es obligatoria';
  } else if (password.length < 6) {
    errors.password = 'La contraseña debe tener al menos 6 caracteres';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateRegister = (formData) => {
  const errors = {};

  if (!formData.name || formData.name.trim() === '') {
    errors.name = 'El nombre es obligatorio';
  } else if (formData.name.length < 2) {
    errors.name = 'El nombre debe tener al menos 2 caracteres';
  }

  if (!formData.email) {
    errors.email = 'El email es obligatorio';
  } else if (!validateEmail(formData.email)) {
    errors.email = 'Email inválido';
  }

  if (!formData.password) {
    errors.password = 'La contraseña es obligatoria';
  } else if (formData.password.length < 6) {
    errors.password = 'La contraseña debe tener al menos 6 caracteres';
  }

  if (!formData.confirmPassword) {
    errors.confirmPassword = 'Confirma tu contraseña';
  } else if (formData.password !== formData.confirmPassword) {
    errors.confirmPassword = 'Las contraseñas no coinciden';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};

export const validateQuantity = (quantity) => {
  const num = parseInt(quantity);
  return !isNaN(num) && num > 0 && num <= 99;
};

export default {
  validateEmail,
  validateProduct,
  validateLogin,
  validateRegister,
  validateQuantity,
  isValidUrl,
};