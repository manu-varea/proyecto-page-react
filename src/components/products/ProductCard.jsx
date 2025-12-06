import React from 'react';
import styled from 'styled-components';
import { FaShoppingCart, FaStar } from 'react-icons/fa';
import { useCart } from '../../context/CartContext';
import { formatPrice, getShortTitle } from '../../utils/formatters';

const ProductCard = ({ product }) => {
  const { addToCart, isInCart } = useCart();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <Card>
      <ImageContainer>
        <ProductImage src={product.image} alt={product.title} />
        {product.rating?.rate && (
          <Rating>
            <FaStar /> {product.rating.rate.toFixed(1)}
          </Rating>
        )}
      </ImageContainer>

      <ProductInfo>
        <Category>{product.category?.toUpperCase()}</Category>
        <Title>{getShortTitle(product.title)}</Title>
        <PriceContainer>
          <Price>{formatPrice(product.price)}</Price>
        </PriceContainer>
      </ProductInfo>

      <AddToCartButton 
        onClick={handleAddToCart}
        $isInCart={isInCart(product.id)}
      >
        <FaShoppingCart />
        {isInCart(product.id) ? 'Agregado' : 'Agregar'}
      </AddToCartButton>
    </Card>
  );
};

const Card = styled.div`
  background: white;
  border-radius: 20px;
  border: 1px solid #e2e9e1;
  padding: 15px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
    border-color: #813e08;
  }
`;

const ImageContainer = styled.div`
  position: relative;
  width: 100%;
  height: 250px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 15px;
  background-color: #f8f9fa;
  border-radius: 15px;
  overflow: hidden;
`;

const ProductImage = styled.img`
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  padding: 10px;
  transition: transform 0.3s ease;

  ${Card}:hover & {
    transform: scale(1.05);
  }
`;

const Rating = styled.div`
  position: absolute;
  top: 10px;
  right: 10px;
  background-color: rgba(255, 255, 255, 0.95);
  padding: 5px 10px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 14px;
  font-weight: 600;
  color: #813e08;

  svg {
    color: #ffd700;
  }
`;

const ProductInfo = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

const Category = styled.span`
  font-size: 12px;
  font-weight: 700;
  color: #813e08;
  letter-spacing: 0.5px;
`;

const Title = styled.h5`
  font-size: 16px;
  font-weight: 500;
  color: #222;
  margin: 0;
  line-height: 1.4;
  min-height: 44px;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const PriceContainer = styled.div`
  margin-top: auto;
`;

const Price = styled.h4`
  font-size: 20px;
  font-weight: 700;
  color: #813e08;
  margin: 0;
`;

const AddToCartButton = styled.button`
  width: 100%;
  background-color: ${props => props.$isInCart ? '#28a745' : '#813e08'};
  color: white;
  border: none;
  padding: 12px;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  margin-top: 15px;

  &:hover {
    background-color: ${props => props.$isInCart ? '#218838' : '#5e2d06'};
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
  }

  &:active {
    transform: translateY(0);
  }
`;

export default ProductCard;