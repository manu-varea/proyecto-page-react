import React, { useState } from 'react';
import styled from 'styled-components';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatters';
import { toast } from 'react-toastify';

const CartSummary = () => {
  const { getTotalPrice, clearCart } = useCart();
  const [couponCode, setCouponCode] = useState('');

  const subtotal = getTotalPrice();
  const shipping = 0;
  const total = subtotal + shipping;

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    if (couponCode.trim()) {
      toast.info('Función de cupón en desarrollo');
      setCouponCode('');
    }
  };

  const handleCheckout = () => {
    toast.success('Redirigiendo al pago...');
  };

  return (
    <SummaryContainer>
      <CouponSection>
        <h3>Aplicar Cupón</h3>
        <CouponForm onSubmit={handleApplyCoupon}>
          <CouponInput
            type="text"
            placeholder="Ingresa tu cupón"
            value={couponCode}
            onChange={(e) => setCouponCode(e.target.value)}
          />
          <ApplyButton type="submit">Aplicar</ApplyButton>
        </CouponForm>
      </CouponSection>

      <TotalSection>
        <h3>Total del Carrito</h3>
        <TotalTable>
          <tbody>
            <tr>
              <td>Subtotal del Carrito</td>
              <td>{formatPrice(subtotal)}</td>
            </tr>
            <tr>
              <td>Envío</td>
              <td>Gratis</td>
            </tr>
            <TotalRow>
              <td><strong>Total</strong></td>
              <td><strong>{formatPrice(total)}</strong></td>
            </TotalRow>
          </tbody>
        </TotalTable>
        <CheckoutButton onClick={handleCheckout}>
          Proceder al pago
        </CheckoutButton>
        <ClearButton onClick={clearCart}>
          Vaciar carrito
        </ClearButton>
      </TotalSection>
    </SummaryContainer>
  );
};

const SummaryContainer = styled.div`
  display: flex;
  gap: 20px;
  flex-wrap: wrap;
  margin-top: 50px;

  @media (max-width: 768px) {
    flex-direction: column;
    margin-top: 30px;
  }
`;

const Section = styled.div`
  flex: 1;
  min-width: 300px;
  border: 1px solid #e2e9e1;
  padding: 30px;
  border-radius: 10px;
  background-color: white;

  h3 {
    margin-bottom: 20px;
    color: #222;
    font-size: 20px;
  }

  @media (max-width: 768px) {
    width: 100%;
    min-width: auto;
    padding: 20px;
  }
`;

const CouponSection = styled(Section)``;

const CouponForm = styled.form`
  display: flex;
  gap: 10px;
`;

const CouponInput = styled.input`
  flex: 1;
  padding: 12px 20px;
  outline: none;
  border: 1px solid #e2e9e1;
  border-radius: 6px;
  font-size: 14px;
  transition: border-color 0.3s ease;

  &:focus {
    border-color: #813e08;
  }
`;

const ApplyButton = styled.button`
  background-color: #813e08;
  color: #fff;
  padding: 12px 25px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: background-color 0.3s ease;
  white-space: nowrap;

  &:hover {
    background-color: #5e2d06;
  }
`;

const TotalSection = styled(Section)``;

const TotalTable = styled.table`
  width: 100%;
  margin-bottom: 20px;
  border-collapse: collapse;

  td {
    padding: 12px 10px;
    border: 1px solid #e2e9e1;
    font-size: 15px;

    &:first-child {
      color: #555;
    }

    &:last-child {
      text-align: right;
      font-weight: 600;
      color: #222;
    }
  }
`;

const TotalRow = styled.tr`
  td {
    font-size: 18px;
    padding: 15px 10px;
    background-color: #f8f9fa;

    strong {
      color: #813e08;
    }
  }
`;

const CheckoutButton = styled.button`
  background-color: #813e08;
  color: #fff;
  padding: 15px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  width: 100%;
  font-size: 16px;
  transition: all 0.3s ease;
  margin-bottom: 10px;

  &:hover {
    background-color: #5e2d06;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(129, 62, 8, 0.3);
  }
`;

const ClearButton = styled.button`
  background-color: #6c757d;
  color: #fff;
  padding: 12px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  width: 100%;
  font-size: 14px;
  transition: all 0.3s ease;

  &:hover {
    background-color: #5a6268;
  }
`;

export default CartSummary;