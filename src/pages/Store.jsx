import React, { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import mockApiService from '../services/mockApiService'; 
import SearchBar from '../components/products/SearchBar';
import ProductList from '../components/products/ProductList';

const Store = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState([]);
  const [sortBy, setSortBy] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);
  const [paginatedData, setPaginatedData] = useState({
    products: [],
    totalPages: 1,
    currentPage: 1,
  });

  const itemsPerPage = 12;

  useEffect(() => {
    loadProducts();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [allProducts, searchTerm, selectedCategory, sortBy]);

  useEffect(() => {
    paginateProducts();
  }, [filteredProducts, currentPage]);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await mockApiService.getAllCustomProducts();
      setAllProducts(data);
      
      const uniqueCategories = [...new Set(data.map(p => p.category))];
      setCategories(uniqueCategories);
      
      setError(null);
    } catch (err) {
      console.error('Error al cargar productos:', err);
      setError('Error al cargar los productos. Por favor, intenta nuevamente.');
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let result = [...allProducts];

    if (searchTerm) {
      const lowerQuery = searchTerm.toLowerCase();
      result = result.filter(product =>
        product.title?.toLowerCase().includes(lowerQuery) ||
        product.description?.toLowerCase().includes(lowerQuery) ||
        product.category?.toLowerCase().includes(lowerQuery)
      );
    }

    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case 'name-desc':
        result.sort((a, b) => b.title.localeCompare(a.title));
        break;
      default:
        break;
    }

    setFilteredProducts(result);
    setCurrentPage(1);
  };

  const paginateProducts = () => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    setPaginatedData({
      products: filteredProducts.slice(startIndex, endIndex),
      totalPages: Math.ceil(filteredProducts.length / itemsPerPage),
      currentPage: currentPage,
      totalProducts: filteredProducts.length,
    });
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const handleSortChange = (e) => {
    setSortBy(e.target.value);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>Tienda - Comercio Independiente</title>
        <meta name="description" content="Explora nuestro catálogo completo de productos con las mejores ofertas del mercado." />
      </Helmet>

      <PageHeader>
        <HeaderContent>
          <Subtitle>Descubrí, comprá, disfrutá. Todo en un solo lugar.</Subtitle>
          <Title>¡BLACK FRIDAY!</Title>
          <Description>¡Hasta 12 cuotas sin interés en productos seleccionados!</Description>
        </HeaderContent>
      </PageHeader>

      <StoreContainer className="section-p1">
        <SearchBar onSearch={handleSearch} />

        <FiltersContainer>
          <FilterGroup>
            <FilterLabel>Categoría:</FilterLabel>
            <CategoryButtons>
              <CategoryButton
                $active={selectedCategory === 'all'}
                onClick={() => handleCategoryChange('all')}
              >
                Todas
              </CategoryButton>
              {categories.map((cat) => (
                <CategoryButton
                  key={cat}
                  $active={selectedCategory === cat}
                  onClick={() => handleCategoryChange(cat)}
                >
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </CategoryButton>
              ))}
            </CategoryButtons>
          </FilterGroup>

          <FilterGroup>
            <FilterLabel>Ordenar por:</FilterLabel>
            <SortSelect value={sortBy} onChange={handleSortChange}>
              <option value="default">Predeterminado</option>
              <option value="price-asc">Precio: Menor a Mayor</option>
              <option value="price-desc">Precio: Mayor a Menor</option>
              <option value="name-asc">Nombre: A-Z</option>
              <option value="name-desc">Nombre: Z-A</option>
            </SortSelect>
          </FilterGroup>
        </FiltersContainer>

        <ResultsInfo>
          Mostrando {paginatedData.products.length} de {filteredProducts.length} productos
        </ResultsInfo>

        <ProductList
          products={paginatedData.products}
          loading={loading}
          error={error}
        />

        {paginatedData.totalPages > 1 && (
          <Pagination>
            <PaginationButton
              onClick={() => handlePageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              ← Anterior
            </PaginationButton>

            <PageNumbers>
              {[...Array(paginatedData.totalPages)].map((_, index) => {
                const page = index + 1;
                if (
                  page === 1 ||
                  page === paginatedData.totalPages ||
                  (page >= currentPage - 1 && page <= currentPage + 1)
                ) {
                  return (
                    <PageNumber
                      key={page}
                      $active={currentPage === page}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </PageNumber>
                  );
                } else if (
                  page === currentPage - 2 ||
                  page === currentPage + 2
                ) {
                  return <PageEllipsis key={page}>...</PageEllipsis>;
                }
                return null;
              })}
            </PageNumbers>

            <PaginationButton
              onClick={() => handlePageChange(currentPage + 1)}
              disabled={currentPage === paginatedData.totalPages}
            >
              Siguiente →
            </PaginationButton>
          </Pagination>
        )}
      </StoreContainer>
    </>
  );
};

const PageHeader = styled.section`
  background-image: url('/img/blackfriday.jpg');
  width: 100%;
  height: 40vh;
  background-position: center;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 14px;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.3);
  }

  @media (max-width: 768px) {
    height: 30vh;
  }
`;

const HeaderContent = styled.div`
  position: relative;
  z-index: 1;
  color: white;
`;

const Subtitle = styled.h4`
  font-size: 1rem;
  margin-bottom: 10px;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);
`;

const Title = styled.h2`
  font-size: 3rem;
  margin-bottom: 10px;
  color: #fff;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Description = styled.p`
  font-size: 1.1rem;
  margin: 0;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.5);

  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`;

const StoreContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
`;

const FiltersContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 30px;
  margin: 40px 0;
  padding: 25px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
    padding: 20px;
  }
`;

const FilterGroup = styled.div`
  flex: 1;
  min-width: 250px;
`;

const FilterLabel = styled.label`
  display: block;
  font-weight: 600;
  margin-bottom: 12px;
  color: #222;
  font-size: 16px;
`;

const CategoryButtons = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const CategoryButton = styled.button`
  padding: 8px 20px;
  border: 2px solid ${props => props.$active ? '#813e08' : '#e2e9e1'};
  background-color: ${props => props.$active ? '#813e08' : 'white'};
  color: ${props => props.$active ? 'white' : '#222'};
  border-radius: 25px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    border-color: #813e08;
    background-color: ${props => props.$active ? '#5e2d06' : '#fff5f0'};
  }
`;

const SortSelect = styled.select`
  width: 100%;
  padding: 12px 15px;
  border: 2px solid #e2e9e1;
  border-radius: 8px;
  font-size: 14px;
  cursor: pointer;
  transition: border-color 0.3s ease;
  background-color: white;

  &:focus {
    outline: none;
    border-color: #813e08;
  }
`;

const ResultsInfo = styled.p`
  color: #555;
  font-size: 16px;
  margin-bottom: 20px;
  font-weight: 500;
`;

const Pagination = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 15px;
  margin-top: 50px;
  flex-wrap: wrap;
`;

const PaginationButton = styled.button`
  padding: 10px 20px;
  background-color: ${props => props.disabled ? '#e2e9e1' : '#813e08'};
  color: ${props => props.disabled ? '#888' : 'white'};
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: ${props => props.disabled ? 'not-allowed' : 'pointer'};
  transition: background-color 0.3s ease;

  &:hover {
    background-color: ${props => props.disabled ? '#e2e9e1' : '#5e2d06'};
  }
`;

const PageNumbers = styled.div`
  display: flex;
  gap: 5px;
  align-items: center;
`;

const PageNumber = styled.button`
  width: 40px;
  height: 40px;
  background-color: ${props => props.$active ? '#813e08' : 'white'};
  color: ${props => props.$active ? 'white' : '#222'};
  border: 2px solid ${props => props.$active ? '#813e08' : '#e2e9e1'};
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: ${props => props.$active ? '#5e2d06' : '#f8f9fa'};
    border-color: #813e08;
  }
`;

const PageEllipsis = styled.span`
  color: #888;
  padding: 0 5px;
`;

export default Store;