import React, { useState } from 'react';
import styled from 'styled-components';
import { FaCreditCard, FaRotateLeft, FaLock, FaHeadset } from 'react-icons/fa6';
import { FaCcVisa, FaCcMastercard, FaCcAmex, FaCcPaypal, FaCcApplePay } from 'react-icons/fa';
import { toast } from 'react-toastify';

const Footer = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('https://formspree.io/f/xanorllo', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        toast.success('¡Mensaje enviado correctamente!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        toast.error('Error al enviar el mensaje');
      }
    } catch (error) {
      toast.error('Error al enviar el mensaje');
    }
  };

  return (
    <FooterContainer>
      <Ventajas>
        <VentajasContainer>
          <VentajaItem>
            <VentajaIcon>
              <FaCreditCard />
            </VentajaIcon>
            <VentajaText>
              <h4>Cuotas sin interés</h4>
              <p>Con bancos seleccionados</p>
            </VentajaText>
          </VentajaItem>

          <VentajaItem>
            <VentajaIcon>
              <FaRotateLeft />
            </VentajaIcon>
            <VentajaText>
              <h4>Devolución Fácil</h4>
              <p>30 días para cambios y devoluciones</p>
            </VentajaText>
          </VentajaItem>

          <VentajaItem>
            <VentajaIcon>
              <FaLock />
            </VentajaIcon>
            <VentajaText>
              <h4>Compra Segura</h4>
              <p>Tus datos están protegidos</p>
            </VentajaText>
          </VentajaItem>

          <VentajaItem>
            <VentajaIcon>
              <FaHeadset />
            </VentajaIcon>
            <VentajaText>
              <h4>Soporte 24/7</h4>
              <p>Atención al cliente siempre disponible</p>
            </VentajaText>
          </VentajaItem>
        </VentajasContainer>
      </Ventajas>

      <FooterContent>
        <FooterSections>
          <FooterSection>
            <h3>Atención al Cliente</h3>
            <ul>
              <li><a href="#">Centro de Ayuda</a></li>
              <li><a href="#">Métodos de Pago</a></li>
              <li><a href="#">Envíos y Entregas</a></li>
              <li><a href="#">Cambios y Devoluciones</a></li>
              <li><a href="#">Facturación</a></li>
            </ul>
          </FooterSection>

          <FooterSection>
            <h3>Categorías</h3>
            <ul>
              <li><a href="#">Electrodomésticos</a></li>
              <li><a href="#">Ropa y Moda</a></li>
              <li><a href="#">Deportes y Fitness</a></li>
              <li><a href="#">Belleza y Cuidado</a></li>
              <li><a href="#">Libros y Entretenimiento</a></li>
            </ul>
          </FooterSection>

          <FooterSection>
            <h3>Acerca de Nosotros</h3>
            <ul>
              <li><a href="#">Nuestra Historia</a></li>
              <li><a href="#">Trabaja con Nosotros</a></li>
              <li><a href="#">Vende en Nuestra Tienda</a></li>
              <li><a href="#">Programa de Afiliados</a></li>
              <li><a href="#">Nuestras Sucursales</a></li>
            </ul>
          </FooterSection>

          <FooterSection id="contacto">
            <h3>Contáctanos</h3>
            <ContactForm onSubmit={handleSubmit}>
              <FormGroup>
                <input
                  type="text"
                  name="name"
                  placeholder="Escribe tu nombre"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </FormGroup>
              <FormGroup>
                <input
                  type="email"
                  name="email"
                  placeholder="Escribe tu email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </FormGroup>
              <FormGroup>
                <textarea
                  name="message"
                  rows="4"
                  placeholder="Escribe tu mensaje"
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </FormGroup>
              <SubmitButton type="submit">Enviar</SubmitButton>
            </ContactForm>
          </FooterSection>
        </FooterSections>

        <PaymentMethods>
          <h4>Métodos de Pago Aceptados</h4>
          <PaymentIcons>
            <FaCcVisa title="VISA" />
            <FaCcMastercard title="MasterCard" />
            <FaCcAmex title="AMEX" />
            <FaCcPaypal title="PayPal" />
            <FaCcApplePay title="ApplePay" />
          </PaymentIcons>
        </PaymentMethods>

        <FooterBottom>
          <p>&copy; 2025 E-commerce - Manuel Varea y Valentina Zagman. Todos los derechos reservados.</p>
          <FooterLinks>
            <a href="#">Términos y Condiciones</a>
            <a href="#">Política de Privacidad</a>
            <a href="#">Política de Cookies</a>
            <a href="#">Defensa del Consumidor</a>
            <a href="#">Botón de Arrepentimiento</a>
          </FooterLinks>
        </FooterBottom>
      </FooterContent>
    </FooterContainer>
  );
};

const FooterContainer = styled.footer`
  background: #1a1a1a;
  color: #ffffff;
  margin-top: auto;
`;

const Ventajas = styled.div`
  background: #2d2d2d;
  padding: 20px 0;
  border-bottom: 1px solid #404040;
`;

const VentajasContainer = styled.div`
  padding: 0 20px;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  align-items: center;
  gap: 20px;
  text-align: center;
  max-width: 1400px;
  margin: 0 auto;
`;

const VentajaItem = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 15px;
  min-width: 250px;

  @media (max-width: 768px) {
    min-width: auto;
    flex: 1 1 100%;
    justify-content: center;
  }
`;

const VentajaIcon = styled.div`
  width: 50px;
  height: 50px;
  background: #813e08;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
`;

const VentajaText = styled.div`
  text-align: left;

  h4 {
    color: #fff;
    font-size: 16px;
    margin: 0 0 5px 0;
  }

  p {
    color: #bbb;
    font-size: 14px;
    margin: 0;
  }
`;

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px 20px;
`;

const FooterSections = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 40px;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 30px;
  }
`;

const FooterSection = styled.div`
  h3 {
    color: #813e08;
    margin-bottom: 20px;
    font-size: 18px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 1px;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
  }

  ul li {
    margin-bottom: 12px;
  }

  ul li a {
    color: #cccccc;
    text-decoration: none;
    transition: color 0.3s ease;
    font-size: 14px;
    line-height: 1.5;

    &:hover {
      color: #813e08;
    }
  }
`;

const ContactForm = styled.form`
  margin-top: 20px;
`;

const FormGroup = styled.div`
  margin-bottom: 15px;

  input,
  textarea {
    width: 100%;
    padding: 12px 15px;
    border: 1px solid #404040;
    border-radius: 6px;
    background: #2d2d2d;
    color: #fff;
    font-size: 14px;
    transition: all 0.3s ease;
    resize: vertical;
    font-family: inherit;

    &:focus {
      outline: none;
      border-color: #813e08;
      background: #333;
      box-shadow: 0 0 0 2px rgba(129, 62, 8, 0.2);
    }

    &::placeholder {
      color: #888;
    }
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 12px 20px;
  background-color: #813e08;
  color: white;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 600;
  font-size: 14px;
  transition: all 0.3s ease;
  text-transform: uppercase;
  letter-spacing: 0.5px;

  &:hover {
    background-color: #5e2d06;
  }
`;

const PaymentMethods = styled.div`
  text-align: center;
  margin-bottom: 30px;

  h4 {
    color: #813e08;
    margin-bottom: 15px;
  }
`;

const PaymentIcons = styled.div`
  display: flex;
  justify-content: center;
  gap: 15px;
  flex-wrap: wrap;
  font-size: 40px;
  color: #cccccc;

  svg {
    transition: color 0.3s ease;

    &:hover {
      color: #813e08;
    }
  }
`;

const FooterBottom = styled.div`
  border-top: 1px solid #404040;
  padding: 25px 0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 20px;

  p {
    color: #888;
    font-size: 14px;
    margin: 0;
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;
  }
`;

const FooterLinks = styled.div`
  display: flex;
  gap: 25px;
  flex-wrap: wrap;

  a {
    color: #888;
    text-decoration: none;
    font-size: 14px;
    transition: color 0.3s ease;

    &:hover {
      color: #813e08;
    }
  }

  @media (max-width: 768px) {
    justify-content: center;
  }
`;

export default Footer;