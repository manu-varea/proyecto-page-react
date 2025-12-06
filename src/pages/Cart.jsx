import React from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import { FaShoppingCart } from 'react-icons/fa';
import { useCart } from '../context/CartContext';
import CartItem from '../components/cart/CartItem';
import CartSummary from '../components/cart/CartSummary';

const Cart = () => {
  const { cart, loading } = useCart();

  if (loading) { 
    return (
      <CartContainer className="section-p1">
        <p>Cargando carrito...</p>
      </CartContainer>
    );
  }

  if (cart.length === 0) {
    return (
      <>
        <Helmet>
          <title>Carrito de Compras - Comercio Independiente</title>
        </Helmet>
        <EmptyCart className="section-p1">
          <EmptyIcon>
            <FaShoppingCart />
          </EmptyIcon>
          <h2>Tu carrito está vacío</h2>
          <p>Agrega productos desde nuestra tienda para comenzar tu compra</p>
          <ShopButton to="/store">Ir a la Tienda</ShopButton>
        </EmptyCart>
      </>
    );
  }

  return (
    <>
      <Helmet>
        <title>{`Carrito de Compras (${cart.length}) - Comercio Independiente`}</title>
      </Helmet>

      <CartContainer className="section-p1">
        <PageTitle>Carrito de Compras</PageTitle>

        <TableContainer>
          <CartTable>
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Producto</th>
                <th>Precio</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th>Eliminar</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <CartItem key={item.id} item={item} />
              ))}
            </tbody>
          </CartTable>
        </TableContainer>

        <CartSummary />

        <ContinueShoppingLink to="/store">
          ← Continuar comprando
        </ContinueShoppingLink>
      </CartContainer>
    </>
  );
};

const CartContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  min-height: 60vh;
`;

const PageTitle = styled.h1`
  margin-bottom: 30px;
  color: #222;
  font-size: 2.5rem;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const TableContainer = styled.div`
  overflow-x: auto;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
`;

const CartTable = styled.table`
  width: 100%;
  border-collapse: collapse;
  min-width: 800px;

  thead {
    background-color: #f8f9fa;
    border-bottom: 2px solid #e2e9e1;

    th {
      padding: 18px 15px;
      text-align: center;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 13px;
      color: #222;
      letter-spacing: 0.5px;
    }
  }

  @media (max-width: 768px) {
    min-width: 700px;

    thead th {
      padding: 12px 10px;
      font-size: 11px;
    }
  }
`;

const EmptyCart = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 60vh;
  text-align: center;

  h2 {
    color: #222;
    margin-bottom: 15px;
    font-size: 2rem;
  }

  p {
    color: #888;
    font-size: 1.1rem;
    margin-bottom: 30px;
  }
`;

const EmptyIcon = styled.div`
  font-size: 80px;
  color: #e2e9e1;
  margin-bottom: 30px;

  @media (max-width: 768px) {
    font-size: 60px;
  }
`;

const ShopButton = styled(Link)`
  background-color: #813e08;
  color: white;
  padding: 15px 40px;
  border-radius: 6px;
  text-decoration: none;
  font-weight: 600;
  font-size: 16px;
  transition: all 0.3s ease;
  display: inline-block;

  &:hover {
    background-color: #5e2d06;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(129, 62, 8, 0.3);
    color: white;
  }
`;

const ContinueShoppingLink = styled(Link)`
  display: inline-block;
  margin-top: 30px;
  color: #813e08;
  text-decoration: none;
  font-size: 16px;
  font-weight: 600;
  transition: color 0.3s ease;

  &:hover {
    color: #5e2d06;
    text-decoration: underline;
  }
`;

export default Cart;