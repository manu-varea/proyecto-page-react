import React from 'react';
import styled, { keyframes } from 'styled-components';

const LoadingSpinner = ({ size = 'medium', fullScreen = false }) => {
  if (fullScreen) {
    return (
      <FullScreenContainer>
        <Spinner $size={size} />
        <LoadingText>Cargando...</LoadingText>
      </FullScreenContainer>
    );
  }

  return (
    <SpinnerContainer>
      <Spinner $size={size} />
    </SpinnerContainer>
  );
};

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const FullScreenContainer = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: rgba(255, 255, 255, 0.9);
  z-index: 9999;
`;

const SpinnerContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 40px;
`;

const Spinner = styled.div`
  border: ${props => {
    switch (props.$size) {
      case 'small':
        return '3px';
      case 'large':
        return '6px';
      default:
        return '4px';
    }
  }} solid #f3f3f3;
  border-top: ${props => {
    switch (props.$size) {
      case 'small':
        return '3px';
      case 'large':
        return '6px';
      default:
        return '4px';
    }
  }} solid #813e08;
  border-radius: 50%;
  width: ${props => {
    switch (props.$size) {
      case 'small':
        return '30px';
      case 'large':
        return '80px';
      default:
        return '50px';
    }
  }};
  height: ${props => {
    switch (props.$size) {
      case 'small':
        return '30px';
      case 'large':
        return '80px';
      default:
        return '50px';
    }
  }};
  animation: ${spin} 1s linear infinite;
`;

const LoadingText = styled.p`
  margin-top: 20px;
  font-size: 18px;
  color: #813e08;
  font-weight: 500;
`;

export default LoadingSpinner;