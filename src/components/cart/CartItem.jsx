import React, { useState } from 'react';
import styled from 'styled-components';
import { FaTrash, FaMinus, FaPlus } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { formatPrice, getShortTitle } from '../../utils/formatters';
import ConfirmModal from '../common/ConfirmModal';

const CartItem = ({ item }) => {
  const { updateQuantity, removeFromCart } = useCart();
  const [showConfirm, setShowConfirm] = useState(false);

  const handleIncrement = () => {
    updateQuantity(item.id, item.cantidad + 1);
  };

  const handleDecrement = () => {
    if (item.cantidad > 1) {
      updateQuantity(item.id, item.cantidad - 1);
    }
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (!isNaN(value) && value > 0) {
      updateQuantity(item.id, value);
    }
  };

  const handleRemove = () => {
    setShowConfirm(true);
  };

  const confirmRemove = () => {
    removeFromCart(item.id);
  };

  const subtotal = item.price * item.cantidad;

  return (
    <>
      <ItemRow>
        <ImageCell>
          <ProductImage src={item.image} alt={item.title} />
        </ImageCell>
        
        <TitleCell>
          <ProductTitle>{getShortTitle(item.title)}</ProductTitle>
        </TitleCell>
        
        <PriceCell>
          {formatPrice(item.price)}
        </PriceCell>
        
        <QuantityCell>
          <QuantityControl>
            <QuantityButton onClick={handleDecrement}>
              <FaMinus />
            </QuantityButton>
            <QuantityInput
              type="number"
              value={item.cantidad}
              onChange={handleQuantityChange}
              min="1"
              max="99"
            />
            <QuantityButton onClick={handleIncrement}>
              <FaPlus />
            </QuantityButton>
          </QuantityControl>
        </QuantityCell>
        
        <SubtotalCell>
          {formatPrice(subtotal)}
        </SubtotalCell>
        
        <ActionCell>
          <RemoveButton onClick={handleRemove}>
            <FaTrash />
          </RemoveButton>
        </ActionCell>
      </ItemRow>

      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={confirmRemove}
        title="Eliminar producto"
        message={`¿Estás seguro de que deseas eliminar "${getShortTitle(item.title)}" del carrito?`}
        confirmText="Eliminar"
        cancelText="Cancelar"
        type="danger"
      />
    </>
  );
};

const ItemRow = styled.tr`
  border-bottom: 1px solid #e2e9e1;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #f8f9fa;
  }
`;

const Cell = styled.td`
  padding: 20px 15px;
  vertical-align: middle;
  text-align: center;

  @media (max-width: 768px) {
    padding: 15px 10px;
  }
`;

const ImageCell = styled(Cell)`
  width: 100px;
`;

const ProductImage = styled.img`
  width: 70px;
  height: 70px;
  object-fit: contain;
  border-radius: 5px;

  @media (max-width: 768px) {
    width: 50px;
    height: 50px;
  }
`;

const TitleCell = styled(Cell)`
  text-align: left;
  min-width: 200px;
`;

const ProductTitle = styled.span`
  font-size: 14px;
  color: #222;
  font-weight: 500;
  display: block;
  line-height: 1.4;

  @media (max-width: 768px) {
    font-size: 13px;
  }
`;

const PriceCell = styled(Cell)`
  font-size: 16px;
  font-weight: 600;
  color: #813e08;
  min-width: 100px;

  @media (max-width: 768px) {
    font-size: 14px;
  }
`;

const QuantityCell = styled(Cell)`
  min-width: 150px;
`;

const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
`;

const QuantityButton = styled.button`
  width: 30px;
  height: 30px;
  border: 1px solid #ccc;
  background-color: white;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  color: #813e08;

  &:hover {
    background-color: #813e08;
    color: white;
    border-color: #813e08;
  }

  svg {
    font-size: 12px;
  }
`;

const QuantityInput = styled.input`
  width: 50px;
  padding: 5px;
  text-align: center;
  border: 1px solid #ccc;
  border-radius: 4px;
  font-size: 14px;

  /* Ocultar flechas de número */
  &::-webkit-inner-spin-button,
  &::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  -moz-appearance: textfield;

  @media (max-width: 768px) {
    width: 40px;
  }
`;

const SubtotalCell = styled(Cell)`
  font-size: 18px;
  font-weight: 700;
  color: #222;
  min-width: 120px;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const ActionCell = styled(Cell)`
  width: 80px;
`;

const RemoveButton = styled.button`
  background-color: transparent;
  border: none;
  color: #dc3545;
  font-size: 18px;
  cursor: pointer;
  padding: 5px;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;

  &:hover {
    color: #c82333;
    transform: scale(1.1);
  }
`;

export default CartItem;