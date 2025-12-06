import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import { validateProduct } from '../../utils/validators';

const ProductForm = ({ product, onSubmit, onCancel, isEditing = false }) => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    description: '',
    category: '',
    image: '',
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title || '',
        price: product.price?.toString() || '',
        description: product.description || '',
        category: product.category || '',
        image: product.image || '',
      });
    }
  }, [product]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: '',
      });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validation = validateProduct({
      ...formData,
      price: parseFloat(formData.price),
    });

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const productData = {
      ...formData,
      price: parseFloat(formData.price),
    };

    if (isEditing) {
      productData.id = product.id;
    }

    onSubmit(productData);
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup>
        <Label>
          Nombre del Producto <Required>*</Required>
        </Label>
        <Input
          type="text"
          name="title"
          value={formData.title}
          onChange={handleChange}
          placeholder="Ej: iPhone 15 Pro Max"
          $hasError={!!errors.title}
        />
        {errors.title && <ErrorMessage>{errors.title}</ErrorMessage>}
      </FormGroup>

      <FormGroup>
        <Label>
          Precio <Required>*</Required>
        </Label>
        <Input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          placeholder="0.00"
          step="0.01"
          min="0"
          $hasError={!!errors.price}
        />
        {errors.price && <ErrorMessage>{errors.price}</ErrorMessage>}
      </FormGroup>

      <FormGroup>
        <Label>
          Descripción <Required>*</Required>
        </Label>
        <Textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe el producto en detalle..."
          rows="4"
          $hasError={!!errors.description}
        />
        <CharCount $isError={formData.description.length > 500}>
          {formData.description.length} / 500 caracteres
        </CharCount>
        {errors.description && <ErrorMessage>{errors.description}</ErrorMessage>}
      </FormGroup>

      <FormGroup>
        <Label>
          Categoría <Required>*</Required>
        </Label>
        <Select
          name="category"
          value={formData.category}
          onChange={handleChange}
          $hasError={!!errors.category}
        >
          <option value="">Selecciona una categoría</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewelery</option>
          <option value="men's clothing">Men's Clothing</option>
          <option value="women's clothing">Women's Clothing</option>
        </Select>
        {errors.category && <ErrorMessage>{errors.category}</ErrorMessage>}
      </FormGroup>

      <FormGroup>
        <Label>
          URL de la Imagen <Required>*</Required>
        </Label>
        <Input
          type="url"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="https://ejemplo.com/imagen.jpg"
          $hasError={!!errors.image}
        />
        {errors.image && <ErrorMessage>{errors.image}</ErrorMessage>}
        {formData.image && !errors.image && (
          <ImagePreview>
            <img src={formData.image} alt="Vista previa" onError={(e) => e.target.style.display = 'none'} />
          </ImagePreview>
        )}
      </FormGroup>

      <ButtonGroup>
        <CancelButton type="button" onClick={onCancel}>
          Cancelar
        </CancelButton>
        <SubmitButton type="submit">
          {isEditing ? 'Actualizar' : 'Crear'} Producto
        </SubmitButton>
      </ButtonGroup>
    </Form>
  );
};

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

const FormGroup = styled.div``;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #222;
  font-size: 14px;
`;

const Required = styled.span`
  color: #dc3545;
`;

const Input = styled.input`
  width: 100%;
  padding: 12px 15px;
  border: 2px solid ${props => props.$hasError ? '#dc3545' : '#e2e9e1'};
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s ease;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? '#dc3545' : '#813e08'};
    box-shadow: 0 0 0 3px ${props => props.$hasError ? 'rgba(220, 53, 69, 0.1)' : 'rgba(129, 62, 8, 0.1)'};
  }

  &::placeholder {
    color: #aaa;
  }
`;

const Textarea = styled.textarea`
  width: 100%;
  padding: 12px 15px;
  border: 2px solid ${props => props.$hasError ? '#dc3545' : '#e2e9e1'};
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s ease;
  resize: vertical;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? '#dc3545' : '#813e08'};
    box-shadow: 0 0 0 3px ${props => props.$hasError ? 'rgba(220, 53, 69, 0.1)' : 'rgba(129, 62, 8, 0.1)'};
  }

  &::placeholder {
    color: #aaa;
  }
`;

const Select = styled.select`
  width: 100%;
  padding: 12px 15px;
  border: 2px solid ${props => props.$hasError ? '#dc3545' : '#e2e9e1'};
  border-radius: 8px;
  font-size: 14px;
  transition: all 0.3s ease;
  background-color: white;
  cursor: pointer;
  font-family: inherit;

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? '#dc3545' : '#813e08'};
    box-shadow: 0 0 0 3px ${props => props.$hasError ? 'rgba(220, 53, 69, 0.1)' : 'rgba(129, 62, 8, 0.1)'};
  }
`;

const ErrorMessage = styled.span`
  display: block;
  color: #dc3545;
  font-size: 13px;
  margin-top: 5px;
  font-weight: 500;
`;

const CharCount = styled.span`
  display: block;
  text-align: right;
  font-size: 12px;
  color: ${props => props.$isError ? '#dc3545' : '#888'};
  margin-top: 5px;
`;

const ImagePreview = styled.div`
  margin-top: 15px;
  padding: 15px;
  background: #f8f9fa;
  border-radius: 8px;
  text-align: center;

  img {
    max-width: 200px;
    max-height: 200px;
    object-fit: contain;
    border-radius: 8px;
  }
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 15px;
  margin-top: 10px;

  @media (max-width: 576px) {
    flex-direction: column;
  }
`;

const Button = styled.button`
  flex: 1;
  padding: 14px 25px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  font-family: inherit;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(0);
  }
`;

const SubmitButton = styled(Button)`
  background-color: #813e08;
  color: white;

  &:hover {
    background-color: #5e2d06;
  }
`;

const CancelButton = styled(Button)`
  background-color: #6c757d;
  color: white;

  &:hover {
    background-color: #5a6268;
  }
`;

export default ProductForm;