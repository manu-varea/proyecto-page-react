import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { HashLink } from 'react-router-hash-link';
import styled from 'styled-components';
import { FaStore, FaShoppingCart, FaUser, FaBars, FaTimes } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { isAuthenticated, user, logout, isAdmin } = useAuth();
  const { getTotalItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
    setMenuOpen(false);
  };

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <HeaderContainer>
      <Logo to="/">
        Comercio Independiente
        <FaStore />
      </Logo>

      <MobileMenuIcon onClick={toggleMenu}>
        {menuOpen ? <FaTimes /> : <FaBars />}
      </MobileMenuIcon>

      <Nav $isOpen={menuOpen}>
        <NavLink to="/" onClick={() => setMenuOpen(false)}>
          Inicio
        </NavLink>
        <NavLink to="/store" onClick={() => setMenuOpen(false)}>
          Tienda
        </NavLink>
        <StyledHashLink 
          smooth 
          to="/#reviews" 
          onClick={() => setMenuOpen(false)}
        >
          Reseñas
        </StyledHashLink>
        <StyledHashLink 
          smooth 
          to="/#contacto" 
          onClick={() => setMenuOpen(false)}
        >
          Contacto
        </StyledHashLink>

        {isAdmin() && (
          <NavLink to="/admin/products" onClick={() => setMenuOpen(false)}>
            Admin
          </NavLink>
        )}

        {isAuthenticated ? (
          <>
            <UserInfo>
              <FaUser /> {user?.name}
            </UserInfo>
            <LogoutButton onClick={handleLogout}>
              Salir
            </LogoutButton>
          </>
        ) : (
          <NavLink to="/login" onClick={() => setMenuOpen(false)}>
            <FaUser /> Ingresá
          </NavLink>
        )}

        <CartLink to="/cart" onClick={() => setMenuOpen(false)}>
          <FaShoppingCart />
          {getTotalItems() > 0 && <CartBadge>{getTotalItems()}</CartBadge>}
        </CartLink>
      </Nav>
    </HeaderContainer>
  );
};

const HeaderContainer = styled.header`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 80px;
  background-color: #1c190c;
  position: sticky;
  top: 0;
  left: 0;
  z-index: 999;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    padding: 15px 20px;
  }
`;

const Logo = styled(Link)`
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  font-size: 18px;
  font-weight: 600;
  color: #e5e5e5;
  transition: color 0.3s ease;

  &:hover {
    color: #813e08;
  }

  svg {
    font-size: 24px;
  }

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

const MobileMenuIcon = styled.div`
  display: none;
  font-size: 24px;
  color: #e5e5e5;
  cursor: pointer;

  @media (max-width: 768px) {
    display: block;
  }
`;

const Nav = styled.nav`
  display: flex;
  align-items: center;
  gap: 30px;

  @media (max-width: 768px) {
    position: fixed;
    top: 70px;
    right: ${props => props.$isOpen ? '0' : '-100%'};
    height: calc(100vh - 70px);
    width: 70%;
    max-width: 300px;
    background-color: #1c190c;
    flex-direction: column;
    align-items: flex-start;
    padding: 30px 20px;
    gap: 20px;
    transition: right 0.3s ease;
    box-shadow: -2px 0 10px rgba(0, 0, 0, 0.3);
    overflow-y: auto;
  }
`;

const NavLink = styled(Link)`
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  color: #e5e5e5;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: color 0.3s ease;

  &:hover {
    color: #813e08;
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 10px 0;
    border-bottom: 1px solid rgba(229, 229, 229, 0.1);
  }
`;

const StyledHashLink = styled(HashLink)`
  text-decoration: none;
  font-size: 16px;
  font-weight: 500;
  color: #e5e5e5;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: color 0.3s ease;

  &:hover {
    color: #813e08;
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 10px 0;
    border-bottom: 1px solid rgba(229, 229, 229, 0.1);
  }
`;

const UserInfo = styled.span`
  color: #e5e5e5;
  font-size: 14px;
  display: flex;
  align-items: center;
  gap: 8px;

  @media (max-width: 768px) {
    width: 100%;
    padding: 10px 0;
    border-bottom: 1px solid rgba(229, 229, 229, 0.1);
  }
`;

const LogoutButton = styled.button`
  background-color: #813e08;
  color: #fff;
  border: none;
  padding: 8px 16px;
  border-radius: 5px;
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s ease;

  &:hover {
    background-color: #5e2d06;
  }

  @media (max-width: 768px) {
    width: 100%;
    padding: 12px;
  }
`;

const CartLink = styled(Link)`
  position: relative;
  text-decoration: none;
  color: #e5e5e5;
  font-size: 20px;
  transition: color 0.3s ease;

  &:hover {
    color: #813e08;
  }
`;

const CartBadge = styled.span`
  position: absolute;
  top: -8px;
  right: -8px;
  background-color: #e74c3c;
  color: white;
  border-radius: 50%;
  width: 20px;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: bold;
`;

export default Header;