import React from 'react';
import styled from 'styled-components';
import ProductCard from './ProductCard';
import LoadingSpinner from '../common/LoadingSpinner';

const ProductList = ({ products, loading, error }) => {
  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <ErrorContainer>
        <h3>Error al cargar productos</h3>
        <p>{error}</p>
      </ErrorContainer>
    );
  }

  if (!products || products.length === 0) {
    return (
      <EmptyContainer>
        <h3>No se encontraron productos</h3>
        <p>Intenta ajustar tus filtros de búsqueda</p>
      </EmptyContainer>
    );
  }

  return (
    <Grid>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </Grid>
  );
};

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
  padding: 20px 0;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
  }

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const ErrorContainer = styled.div`
  text-align: center;
  padding: 60px 20px;
  background-color: #fff3cd;
  border: 1px solid #ffc107;
  border-radius: 10px;
  margin: 20px 0;

  h3 {
    color: #856404;
    margin-bottom: 10px;
  }

  p {
    color: #856404;
    margin: 0;
  }
`;

const EmptyContainer = styled.div`
  text-align: center;
  padding: 80px 20px;

  h3 {
    color: #222;
    margin-bottom: 10px;
  }

  p {
    color: #888;
    margin: 0;
  }
`;

export default ProductList;