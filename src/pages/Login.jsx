import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import { FaUser, FaLock, FaEnvelope, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuth } from '../context/AuthContext';
import { validateLogin, validateRegister } from '../utils/validators';

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    confirmPassword: '',
  });
  const [errors, setErrors] = useState({});
  const { login, register, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) {
      setErrors({
        ...errors,
        [e.target.name]: '',
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLogin) {
      const validation = validateLogin(formData.email, formData.password);
      if (!validation.isValid) {
        setErrors(validation.errors);
        return;
      }

      const success = await login(formData.email, formData.password);
      if (success) {
        navigate('/');
      }
    } else {
      const validation = validateRegister(formData);
      if (!validation.isValid) {
        setErrors(validation.errors);
        return;
      }

      const success = await register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
      });
      if (success) {
        navigate('/');
      }
    }
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setFormData({
      email: '',
      password: '',
      name: '',
      confirmPassword: '',
    });
    setErrors({});
  };

  return (
    <>
      <Helmet>
        <title>{isLogin ? 'Iniciar Sesión' : 'Registrarse'} - Comercio Independiente</title>
      </Helmet>

      <LoginContainer>
        <LoginCard>
          <LoginHeader>
            <IconWrapper>
              <FaUser />
            </IconWrapper>
            <h2>{isLogin ? 'Iniciar Sesión' : 'Crear Cuenta'}</h2>
            <p>
              {isLogin 
                ? 'Ingresa tus credenciales para continuar' 
                : 'Completa el formulario para registrarte'}
            </p>
          </LoginHeader>

          <LoginForm onSubmit={handleSubmit}>
            {!isLogin && (
              <FormGroup>
                <Label>Nombre Completo</Label>
                <InputWrapper>
                  <InputIcon>
                    <FaUser />
                  </InputIcon>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Juan Pérez"
                    $hasError={!!errors.name}
                  />
                </InputWrapper>
                {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
              </FormGroup>
            )}

            <FormGroup>
              <Label>Email</Label>
              <InputWrapper>
                <InputIcon>
                  <FaEnvelope />
                </InputIcon>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="tu@email.com"
                  $hasError={!!errors.email}
                />
              </InputWrapper>
              {errors.email && <ErrorMessage>{errors.email}</ErrorMessage>}
            </FormGroup>

            <FormGroup>
              <Label>Contraseña</Label>
              <InputWrapper>
                <InputIcon>
                  <FaLock />
                </InputIcon>
                <Input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  $hasError={!!errors.password}
                />
                <PasswordToggle onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </PasswordToggle>
              </InputWrapper>
              {errors.password && <ErrorMessage>{errors.password}</ErrorMessage>}
            </FormGroup>

            {!isLogin && (
              <FormGroup>
                <Label>Confirmar Contraseña</Label>
                <InputWrapper>
                  <InputIcon>
                    <FaLock />
                  </InputIcon>
                  <Input
                    type={showPassword ? 'text' : 'password'}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    $hasError={!!errors.confirmPassword}
                  />
                </InputWrapper>
                {errors.confirmPassword && <ErrorMessage>{errors.confirmPassword}</ErrorMessage>}
              </FormGroup>
            )}

            <SubmitButton type="submit">
              {isLogin ? 'Iniciar Sesión' : 'Registrarse'}
            </SubmitButton>
          </LoginForm>

          <Divider>
            <span>O</span>
          </Divider>

          <ToggleMode>
            {isLogin ? '¿No tienes cuenta?' : '¿Ya tienes cuenta?'}
            <ToggleButton onClick={toggleMode}>
              {isLogin ? 'Regístrate' : 'Inicia Sesión'}
            </ToggleButton>
          </ToggleMode>

          {isLogin && (
            <DemoCredentials>
              <h4>Credenciales de prueba:</h4>
              <CredentialItem>
                <strong>Admin:</strong> admin@ecommerce.com / admin123
              </CredentialItem>
              <CredentialItem>
                <strong>Usuario:</strong> user@ecommerce.com / user123
              </CredentialItem>
            </DemoCredentials>
          )}
        </LoginCard>
      </LoginContainer>
    </>
  );
};

const LoginContainer = styled.div`
  min-height: 80vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
`;

const LoginCard = styled.div`
  background: white;
  border-radius: 20px;
  padding: 50px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.15);
  width: 100%;
  max-width: 500px;

  @media (max-width: 576px) {
    padding: 30px 20px;
  }
`;

const LoginHeader = styled.div`
  text-align: center;
  margin-bottom: 40px;

  h2 {
    color: #222;
    margin: 20px 0 10px;
    font-size: 28px;
  }

  p {
    color: #888;
    margin: 0;
    font-size: 14px;
  }
`;

const IconWrapper = styled.div`
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #813e08, #5e2d06);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 35px;
  color: white;
  box-shadow: 0 5px 15px rgba(129, 62, 8, 0.3);
`;

const LoginForm = styled.form`
  margin-bottom: 30px;
`;

const FormGroup = styled.div`
  margin-bottom: 25px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #222;
  font-size: 14px;
`;

const InputWrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
`;

const InputIcon = styled.div`
  position: absolute;
  left: 15px;
  color: #888;
  font-size: 18px;
  pointer-events: none;
`;

const Input = styled.input`
  width: 100%;
  padding: 14px 45px;
  border: 2px solid ${props => props.$hasError ? '#dc3545' : '#e2e9e1'};
  border-radius: 10px;
  font-size: 15px;
  transition: all 0.3s ease;

  &:focus {
    outline: none;
    border-color: ${props => props.$hasError ? '#dc3545' : '#813e08'};
    box-shadow: 0 0 0 3px ${props => props.$hasError ? 'rgba(220, 53, 69, 0.1)' : 'rgba(129, 62, 8, 0.1)'};
  }

  &::placeholder {
    color: #aaa;
  }
`;

const PasswordToggle = styled.button`
  position: absolute;
  right: 15px;
  background: none;
  border: none;
  color: #888;
  font-size: 18px;
  cursor: pointer;
  padding: 5px;
  transition: color 0.3s ease;

  &:hover {
    color: #813e08;
  }
`;

const ErrorMessage = styled.span`
  display: block;
  color: #dc3545;
  font-size: 13px;
  margin-top: 5px;
  font-weight: 500;
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 15px;
  background: linear-gradient(135deg, #813e08, #5e2d06);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 10px;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(129, 62, 8, 0.3);
  }

  &:active {
    transform: translateY(0);
  }
`;

const Divider = styled.div`
  text-align: center;
  margin: 30px 0;
  position: relative;

  &::before {
    content: '';
    position: absolute;
    top: 50%;
    left: 0;
    right: 0;
    height: 1px;
    background: #e2e9e1;
  }

  span {
    position: relative;
    background: white;
    padding: 0 15px;
    color: #888;
    font-size: 14px;
  }
`;

const ToggleMode = styled.div`
  text-align: center;
  color: #888;
  font-size: 14px;
`;

const ToggleButton = styled.button`
  background: none;
  border: none;
  color: #813e08;
  font-weight: 600;
  cursor: pointer;
  margin-left: 5px;
  transition: color 0.3s ease;
  font-size: 14px;

  &:hover {
    color: #5e2d06;
    text-decoration: underline;
  }
`;

const DemoCredentials = styled.div`
  margin-top: 30px;
  padding: 20px;
  background: #fff3cd;
  border: 1px solid #ffc107;
  border-radius: 10px;

  h4 {
    margin: 0 0 12px 0;
    font-size: 14px;
    color: #856404;
  }
`;

const CredentialItem = styled.p`
  margin: 8px 0;
  font-size: 13px;
  color: #856404;

  strong {
    font-weight: 600;
  }
`;

export default Login;