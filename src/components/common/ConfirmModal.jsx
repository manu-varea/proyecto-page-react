import React from 'react';
import styled from 'styled-components';
import { FaExclamationTriangle, FaTimes } from 'react-icons/fa';

const ConfirmModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = '¿Estás seguro?', 
  message = 'Esta acción no se puede deshacer.',
  confirmText = 'Confirmar',
  cancelText = 'Cancelar',
  type = 'danger'
}) => {
  if (!isOpen) return null;

  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <ModalOverlay onClick={onClose}>
      <ModalContent onClick={(e) => e.stopPropagation()}>
        <CloseButton onClick={onClose}>
          <FaTimes />
        </CloseButton>
        
        <ModalHeader $type={type}>
          <IconWrapper $type={type}>
            <FaExclamationTriangle />
          </IconWrapper>
          <h3>{title}</h3>
        </ModalHeader>

        <ModalBody>
          <p>{message}</p>
        </ModalBody>

        <ModalFooter>
          <CancelButton onClick={onClose}>
            {cancelText}
          </CancelButton>
          <ConfirmButton $type={type} onClick={handleConfirm}>
            {confirmText}
          </ConfirmButton>
        </ModalFooter>
      </ModalContent>
    </ModalOverlay>
  );
};

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1050;
  animation: fadeIn 0.2s ease;

  @keyframes fadeIn {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }
`;

const ModalContent = styled.div`
  background: white;
  border-radius: 10px;
  padding: 30px;
  max-width: 500px;
  width: 90%;
  position: relative;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
  animation: slideIn 0.3s ease;

  @keyframes slideIn {
    from {
      transform: translateY(-50px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
`;

const CloseButton = styled.button`
  position: absolute;
  top: 15px;
  right: 15px;
  background: none;
  border: none;
  font-size: 20px;
  color: #888;
  cursor: pointer;
  transition: color 0.3s ease;

  &:hover {
    color: #222;
  }
`;

const ModalHeader = styled.div`
  text-align: center;
  margin-bottom: 20px;

  h3 {
    margin: 15px 0 0 0;
    font-size: 24px;
    color: ${props => {
      switch (props.$type) {
        case 'danger':
          return '#dc3545';
        case 'warning':
          return '#ffc107';
        case 'info':
          return '#17a2b8';
        default:
          return '#222';
      }
    }};
  }
`;

const IconWrapper = styled.div`
  width: 80px;
  height: 80px;
  border-radius: 50%;
  background-color: ${props => {
    switch (props.$type) {
      case 'danger':
        return 'rgba(220, 53, 69, 0.1)';
      case 'warning':
        return 'rgba(255, 193, 7, 0.1)';
      case 'info':
        return 'rgba(23, 162, 184, 0.1)';
      default:
        return 'rgba(34, 34, 34, 0.1)';
    }
  }};
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto;
  font-size: 40px;
  color: ${props => {
    switch (props.$type) {
      case 'danger':
        return '#dc3545';
      case 'warning':
        return '#ffc107';
      case 'info':
        return '#17a2b8';
      default:
        return '#222';
    }
  }};
`;

const ModalBody = styled.div`
  text-align: center;
  margin-bottom: 30px;

  p {
    font-size: 16px;
    color: #555;
    margin: 0;
  }
`;

const ModalFooter = styled.div`
  display: flex;
  gap: 10px;
  justify-content: center;
`;

const Button = styled.button`
  padding: 12px 30px;
  border: none;
  border-radius: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  min-width: 120px;
`;

const CancelButton = styled(Button)`
  background-color: #6c757d;
  color: white;

  &:hover {
    background-color: #5a6268;
  }
`;

const ConfirmButton = styled(Button)`
  background-color: ${props => {
    switch (props.$type) {
      case 'danger':
        return '#dc3545';
      case 'warning':
        return '#ffc107';
      case 'info':
        return '#17a2b8';
      default:
        return '#813e08';
    }
  }};
  color: ${props => props.$type === 'warning' ? '#222' : 'white'};

  &:hover {
    background-color: ${props => {
      switch (props.$type) {
        case 'danger':
          return '#c82333';
        case 'warning':
          return '#e0a800';
        case 'info':
          return '#138496';
        default:
          return '#5e2d06';
      }
    }};
  }
`;

export default ConfirmModal;