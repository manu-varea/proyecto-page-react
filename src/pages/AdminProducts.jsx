import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import styled from 'styled-components';
import { FaPlus, FaEdit, FaTrash, FaTimes } from 'react-icons/fa';
import { toast } from 'react-toastify';
import mockApiService from '../services/mockApiService';
import ProductForm from '../components/products/ProductForm';
import LoadingSpinner from '../components/common/LoadingSpinner';
import ConfirmModal from '../components/common/ConfirmModal';
import { formatPrice, getShortTitle } from '../utils/formatters';

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [showConfirmDelete, setShowConfirmDelete] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await mockApiService.getAllCustomProducts();
      setProducts(data);
    } catch (error) {
      toast.error('Error al cargar productos');
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateProduct = async (productData) => {
    try {
      await mockApiService.createProduct(productData);
      toast.success('Producto creado exitosamente');
      setShowForm(false);
      loadProducts();
    } catch (error) {
      toast.error('Error al crear producto');
      console.error('Error:', error);
    }
  };

  const handleUpdateProduct = async (productData) => {
    try {
      await mockApiService.updateProduct(productData.id, productData);
      toast.success('Producto actualizado exitosamente');
      setShowForm(false);
      setEditingProduct(null);
      loadProducts();
    } catch (error) {
      toast.error('Error al actualizar producto');
      console.error('Error:', error);
    }
  };

  const handleDeleteProduct = async () => {
    try {
      await mockApiService.deleteProduct(productToDelete.id);
      toast.success('Producto eliminado exitosamente');
      setProductToDelete(null);
      loadProducts();
    } catch (error) {
      toast.error('Error al eliminar producto');
      console.error('Error:', error);
    }
  };

  const openCreateForm = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const openEditForm = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  const confirmDelete = (product) => {
    setProductToDelete(product);
    setShowConfirmDelete(true);
  };

  return (
    <>
      <Helmet>
        <title>Administrar Productos - Comercio Independiente</title>
      </Helmet>

      <AdminContainer className="section-p1">
        <Header>
          <div>
            <PageTitle>Gestión de Productos</PageTitle>
            <Subtitle>Administra el catálogo de productos personalizados</Subtitle>
          </div>
          <CreateButton onClick={openCreateForm}>
            <FaPlus /> Crear Producto
          </CreateButton>
        </Header>

        {loading ? (
          <LoadingSpinner />
        ) : products.length === 0 ? (
          <EmptyState>
            <h3>No hay productos personalizados</h3>
            <p>Comienza creando tu primer producto</p>
            <CreateButton onClick={openCreateForm}>
              <FaPlus /> Crear Primer Producto
            </CreateButton>
          </EmptyState>
        ) : (
          <ProductsTable>
            <thead>
              <tr>
                <th>Imagen</th>
                <th>Nombre</th>
                <th>Precio</th>
                <th>Categoría</th>
                <th>Descripción</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <ProductImage src={product.image} alt={product.title} />
                  </td>
                  <td>{getShortTitle(product.title)}</td>
                  <td>{formatPrice(product.price)}</td>
                  <td>
                    <CategoryBadge>
                      {product.category?.charAt(0).toUpperCase() + product.category?.slice(1)}
                    </CategoryBadge>
                  </td>
                  <td>
                    <Description>
                      {product.description?.substring(0, 80)}
                      {product.description?.length > 80 && '...'}
                    </Description>
                  </td>
                  <td>
                    <ActionButtons>
                      <EditButton onClick={() => openEditForm(product)}>
                        <FaEdit />
                      </EditButton>
                      <DeleteButton onClick={() => confirmDelete(product)}>
                        <FaTrash />
                      </DeleteButton>
                    </ActionButtons>
                  </td>
                </tr>
              ))}
            </tbody>
          </ProductsTable>
        )}
      </AdminContainer>

      {showForm && (
        <Modal>
          <ModalOverlay onClick={closeForm} />
          <ModalContent>
            <ModalHeader>
              <h2>{editingProduct ? 'Editar' : 'Crear'} Producto</h2>
              <CloseButton onClick={closeForm}>
                <FaTimes />
              </CloseButton>
            </ModalHeader>
            <ModalBody>
              <ProductForm
                product={editingProduct}
                onSubmit={editingProduct ? handleUpdateProduct : handleCreateProduct}
                onCancel={closeForm}
                isEditing={!!editingProduct}
              />
            </ModalBody>
          </ModalContent>
        </Modal>
      )}

      <ConfirmModal
        isOpen={showConfirmDelete}
        onClose={() => setShowConfirmDelete(false)}
        onConfirm={handleDeleteProduct}
        title="Eliminar Producto"
        message={`¿Estás seguro de que deseas eliminar "${productToDelete?.title}"? Esta acción no se puede deshacer.`}
        confirmText="Eliminar"
        cancelText="Cancelar"
        type="danger"
      />
    </>
  );
};

const AdminContainer = styled.div`
  max-width: 1400px;
  margin: 0 auto;
  min-height: 70vh;
`;

const Header = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40px;
  flex-wrap: wrap;
  gap: 20px;
`;

const PageTitle = styled.h1`
  color: #222;
  margin-bottom: 5px;
  font-size: 2.5rem;

  @media (max-width: 768px) {
    font-size: 2rem;
  }
`;

const Subtitle = styled.p`
  color: #888;
  margin: 0;
  font-size: 16px;
`;

const CreateButton = styled.button`
  background-color: #813e08;
  color: white;
  padding: 12px 25px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 0.3s ease;

  &:hover {
    background-color: #5e2d06;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(129, 62, 8, 0.3);
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 80px 20px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);

  h3 {
    color: #222;
    margin-bottom: 15px;
  }

  p {
    color: #888;
    margin-bottom: 30px;
  }
`;

const ProductsTable = styled.table`
  width: 100%;
  background: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  border-collapse: collapse;

  thead {
    background-color: #f8f9fa;
    border-bottom: 2px solid #e2e9e1;

    th {
      padding: 15px;
      text-align: left;
      font-weight: 700;
      text-transform: uppercase;
      font-size: 13px;
      color: #222;
      letter-spacing: 0.5px;
    }
  }

  tbody {
    tr {
      border-bottom: 1px solid #e2e9e1;
      transition: background-color 0.3s ease;

      &:hover {
        background-color: #f8f9fa;
      }

      td {
        padding: 15px;
        vertical-align: middle;
      }
    }
  }

  @media (max-width: 992px) {
    display: block;
    overflow-x: auto;
    white-space: nowrap;
  }
`;

const ProductImage = styled.img`
  width: 60px;
  height: 60px;
  object-fit: contain;
  border-radius: 8px;
  background: #f8f9fa;
  padding: 5px;
`;

const CategoryBadge = styled.span`
  background-color: #813e08;
  color: white;
  padding: 5px 12px;
  border-radius: 15px;
  font-size: 12px;
  font-weight: 600;
  display: inline-block;
`;

const Description = styled.p`
  font-size: 14px;
  color: #555;
  margin: 0;
  max-width: 300px;
  line-height: 1.4;
`;

const ActionButtons = styled.div`
  display: flex;
  gap: 10px;
`;

const ActionButton = styled.button`
  width: 36px;
  height: 36px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
`;

const EditButton = styled(ActionButton)`
  background-color: #17a2b8;
  color: white;

  &:hover {
    background-color: #138496;
    box-shadow: 0 3px 10px rgba(23, 162, 184, 0.3);
  }
`;

const DeleteButton = styled(ActionButton)`
  background-color: #dc3545;
  color: white;

  &:hover {
    background-color: #c82333;
    box-shadow: 0 3px 10px rgba(220, 53, 69, 0.3);
  }
`;

const Modal = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 1050;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const ModalOverlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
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
  position: relative;
  background: white;
  border-radius: 15px;
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  overflow-y: auto;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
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

const ModalHeader = styled.div`
  padding: 25px;
  border-bottom: 1px solid #e2e9e1;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: sticky;
  top: 0;
  background: white;
  z-index: 1;

  h2 {
    margin: 0;
    font-size: 24px;
    color: #222;
  }
`;

const CloseButton = styled.button`
  background: none;
  border: none;
  font-size: 24px;
  color: #888;
  cursor: pointer;
  padding: 5px;
  transition: color 0.3s ease;

  &:hover {
    color: #222;
  }
`;

const ModalBody = styled.div`
  padding: 25px;
`;

export default AdminProducts;