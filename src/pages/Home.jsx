import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import { FaStar } from 'react-icons/fa';
import mockApiService from '../services/mockApiService';
import ProductCard from '../components/products/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadFeaturedProducts();
  }, []);

  const loadFeaturedProducts = async () => {
    try {
      const products = await mockApiService.getAllCustomProducts();
      setFeaturedProducts(products.slice(0, 5));
    } catch (error) {
      console.error('Error al cargar productos:', error);
    } finally {
      setLoading(false);
    }
  };

  const reviews = [
    {
      id: 1,
      name: 'Ayrton Senna',
      avatar: 'AS',
      rating: 5,
      text: 'Excelente calidad y llegó súper rápido. El empaque impecable y el producto exactamente como se describía. Definitivamente volvería a comprar aquí. Muy recomendado.',
      date: '15 de mayo, 2024'
    },
    {
      id: 2,
      name: 'Niki Lauda',
      avatar: 'NL',
      rating: 5,
      text: 'Me encantó la tela, muy suave y el tallaje perfecto. Colores vibrantes que no se destiñen. Entrega puntual. Atención al cliente muy amable y eficiente.',
      date: '3 de mayo, 2024'
    },
    {
      id: 3,
      name: 'Nelson Piquet',
      avatar: 'NP',
      rating: 4,
      text: 'Producto resistente y funcional. Fácil instalación siguiendo las instrucciones. Precio justo por la calidad ofrecida. Proceso de compra sencillo, sin complicaciones. Satisfecho con la compra.',
      date: '28 de abril, 2024'
    },
    {
      id: 4,
      name: 'Sebastian Vettel',
      avatar: 'SV',
      rating: 5,
      text: 'Resultados visibles desde el primer uso. Textura agradable, se absorbe rápidamente. Envío gratuito cumplido en tiempo. Excelente relación calidad-precio. Lo recomiendo ampliamente.',
      date: '20 de abril, 2024'
    },
    {
      id: 5,
      name: 'Michael Schumacher',
      avatar: 'MS',
      rating: 5,
      text: 'Servicio excepcional de principio a fin. Comunicación clara sobre el estado del pedido. El producto llegó en perfectas condiciones. Experiencia de compra totalmente satisfactoria.',
      date: '12 de abril, 2024'
    },
    {
      id: 6,
      name: 'Max Verstappen',
      avatar: 'MV',
      rating: 5,
      text: 'Superó mis expectativas completamente. Material de primera calidad y terminaciones impecables. El seguimiento del envío fue excelente. Sin duda volveré a comprar.',
      date: '8 de abril, 2024'
    },
    {
      id: 7,
      name: 'Lewis Hamilton',
      avatar: 'LH',
      rating: 4,
      text: 'Muy contento con mi compra. El producto es tal cual las fotos. Llegó bien protegido y en el tiempo estimado. Única observación: me hubiera gustado más opciones de color.',
      date: '2 de abril, 2024'
    },
    {
      id: 8,
      name: 'Alain Prost',
      avatar: 'AP',
      rating: 5,
      text: 'Increíble experiencia de compra. Páginas web fácil de navegar, proceso de pago seguro y rápido. El producto superó mis expectativas. Atención al cliente de 10.',
      date: '25 de marzo, 2024'
    }, 
  ];

  return (
    <>
      <Helmet>
        <title>Comercio Independiente - Tu tienda online de confianza</title>
        <meta name="description" content="Descubre los mejores productos con ofertas imperdibles. Hasta 12 cuotas sin interés en todos los productos." />
      </Helmet>

      <HeroSection>
        <HeroContent>
          <Subtitle>Descubrí, comprá, disfrutá. Todo en un solo lugar.</Subtitle>
          <Title>Ofertas IM-PER-DI-BLES</Title>
          <MainTitle>En TODOS los productos</MainTitle>
          <Description>¡Hasta 12 cuotas sin interés* y descuentos en miles de productos!</Description>
          <CTAButton to="/store">Comprar</CTAButton>
        </HeroContent>
      </HeroSection>

      <ProductsSection className="section-p1">
        <SectionTitle>Nuestros productos más vendidos</SectionTitle>
        {loading ? (
          <LoadingSpinner />
        ) : (
          <ProductsGrid>
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </ProductsGrid>
        )}
      </ProductsSection>

      <ReviewsSection id="reviews" className="section-p1">
        <ReviewsHeader>
          <ReviewsTitle>Lo que dicen nuestros clientes</ReviewsTitle>
          <ReviewsSubtitle>
            Descubrí por qué miles de personas confían en nosotros y comparten sus experiencias positivas
          </ReviewsSubtitle>
        </ReviewsHeader>

        <ReviewsGrid>
          {reviews.map((review) => (
            <ReviewCard key={review.id}>
              <ReviewHeader>
                <Avatar>{review.avatar}</Avatar>
                <ReviewerInfo>
                  <ReviewerName>{review.name}</ReviewerName>
                </ReviewerInfo>
              </ReviewHeader>
              <Rating>
                {[...Array(5)].map((_, i) => (
                  <FaStar key={i} className={i < review.rating ? '' : 'empty-star'} />
                ))}
              </Rating>
              <ReviewText>{review.text}</ReviewText>
              <ReviewDate>{review.date}</ReviewDate>
            </ReviewCard>
          ))}
        </ReviewsGrid>
      </ReviewsSection>
    </>
  );
};

const HeroSection = styled.section`
  background-image: url('/img/fondo.jpg');
  height: 95vh;
  width: 100%;
  background-size: cover;
  background-position: top 5% center;
  padding: 0 80px;
  display: flex;
  align-items: center;
  justify-content: flex-end;

  @media (max-width: 992px) {
    height: 85vh;
    padding: 0 60px;
  }

  @media (max-width: 768px) {
    height: 70vh;
    padding: 0 40px;
    justify-content: center;
    background-position: top center;
  }

  @media (max-width: 576px) {
    height: 60vh;
    padding: 0 20px;
    background-position: 55% center;
  }
`;

const HeroContent = styled.div`
  width: 50%;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  text-align: right;
  margin-right: 50px;

  @media (max-width: 768px) {
    width: 80%;
    align-items: center;
    text-align: center;
    margin-right: 0;
  }

  @media (max-width: 576px) {
    width: 100%;
  }
`;

const Subtitle = styled.h4`
  color: #813e08;
  margin-bottom: 10px;
  font-size: 1rem;

  @media (max-width: 768px) {
    font-size: 0.9rem;
  }
`;

const Title = styled.h2`
  color: #222;
  font-size: 2.5rem;
  margin-bottom: 10px;

  @media (max-width: 992px) {
    font-size: 2.2rem;
  }

  @media (max-width: 768px) {
    font-size: 1.8rem;
  }

  @media (max-width: 576px) {
    font-size: 1.5rem;
  }
`;

const MainTitle = styled.h1`
  color: #813e08;
  font-size: 3rem;
  margin-bottom: 15px;

  @media (max-width: 992px) {
    font-size: 2.5rem;
  }

  @media (max-width: 768px) {
    font-size: 2.2rem;
  }

  @media (max-width: 576px) {
    font-size: 1.8rem;
    margin-bottom: 10px;
  }
`;

const Description = styled.p`
  color: #555;
  margin-bottom: 20px;

  @media (max-width: 576px) {
    font-size: 0.8rem;
    margin-bottom: 15px;
  }
`;

const CTAButton = styled(Link)`
  background-color: #813e08;
  color: white;
  border: none;
  padding: 12px 25px;
  border-radius: 5px;
  cursor: pointer;
  transition: background-color 0.3s ease;
  text-decoration: none;
  display: inline-block;
  font-weight: 600;

  &:hover {
    background-color: #5e2d06;
    color: white;
  }

  @media (max-width: 576px) {
    padding: 10px 20px;
    font-size: 0.9rem;
  }
`;

const ProductsSection = styled.section`
  text-align: center;
`;

const SectionTitle = styled.h2`
  margin-bottom: 30px;
`;

const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
  padding-top: 20px;

  @media (max-width: 768px) {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
    gap: 20px;
  }

  @media (max-width: 576px) {
    grid-template-columns: 1fr;
  }
`;

const ReviewsSection = styled.section``;

const ReviewsHeader = styled.div`
  text-align: center;
  margin-bottom: 50px;
`;

const ReviewsTitle = styled.h2`
  color: #222;
  font-size: 2.5rem;
  margin-bottom: 10px;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const ReviewsSubtitle = styled.p`
  font-size: 1.2rem;
  color: #7f8c8d;
  max-width: 600px;
  margin: 0 auto;
  line-height: 1.6;
`;

const ReviewsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 20px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

const ReviewCard = styled.div`
  background: white;
  border-radius: 15px;
  padding: 30px;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
  }

  @media (max-width: 768px) {
    padding: 20px;
  }
`;

const ReviewHeader = styled.div`
  display: grid;
  grid-template-columns: 60px 1fr;
  gap: 15px;
  margin-bottom: 20px;
  align-items: center;
`;

const Avatar = styled.div`
  width: 60px;
  height: 60px;
  border-radius: 50%;
  background: #813e08;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 1.5rem;
  font-weight: bold;
`;

const ReviewerInfo = styled.div``;

const ReviewerName = styled.h3`
  font-size: 1.2rem;
  color: #2c3e50;
  margin: 0;
`;

const Rating = styled.div`
  display: flex;
  gap: 3px;
  margin-bottom: 20px;
  color: #ffd700;

  .empty-star {
    color: #e0e0e0;
  }
`;

const ReviewText = styled.p`
  color: #34495e;
  line-height: 1.7;
  font-size: 1rem;
  margin-bottom: 20px;
`;

const ReviewDate = styled.p`
  color: #95a5a6;
  font-size: 0.85rem;
  text-align: right;
  margin: 0;
`;

export default Home;