import React, { createContext, useContext, useState } from 'react';

// ==================== MODAL CONTEXT ====================
const ModalContext = createContext();

export const useModal = () => {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModal must be used within ModalProvider');
  }
  return context;
};

// ==================== CONTENT RENDERERS ====================

const TextModalContent = ({ content }) => {
  if (!content) {
    return (
      <div className="alert alert-error">
        ⚠️ No content provided
      </div>
    );
  }
  
  return (
    <div style={{ whiteSpace: 'pre-wrap', lineHeight: '1.6' }}>
      {content}
    </div>
  );
};

const TableModalContent = ({ data, columns }) => {
  if (!data || data.length === 0) {
    return (
      <div className="alert alert-warning">
        ⚠️ No data available
      </div>
    );
  }
  
  const tableColumns = columns || Object.keys(data[0]).map(key => ({
    id: key,
    label: key.charAt(0).toUpperCase() + key.slice(1),
    field: key
  }));
  
  return (
    <div className="table-container">
      <table className="data-table">
        <thead>
          <tr>
            {tableColumns.map((column) => (
              <th key={column.id}>{column.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, index) => (
            <tr key={index}>
              {tableColumns.map((column) => (
                <td key={column.id}>{row[column.field]}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const FormModalContent = ({ fields, formData, setFormData, errors }) => {
  if (!fields || fields.length === 0) {
    return (
      <div className="alert alert-error">
        ⚠️ No form fields provided
      </div>
    );
  }
  
  const handleChange = (fieldName, value) => {
    setFormData(prev => ({ ...prev, [fieldName]: value }));
  };
  
  return (
    <div className="modal-form">
      {fields.map((field) => (
        <div key={field.name} className="form-group">
          <label htmlFor={field.name}>
            {field.label} {field.required && <span className="required">*</span>}
          </label>
          
          {field.type === 'textarea' ? (
            <textarea
              id={field.name}
              name={field.name}
              rows={field.rows || 4}
              value={formData[field.name] || ''}
              onChange={(e) => handleChange(field.name, e.target.value)}
              required={field.required}
              disabled={field.disabled}
              className={errors[field.name] ? 'error' : ''}
            />
          ) : field.type === 'select' ? (
            <select
              id={field.name}
              name={field.name}
              value={formData[field.name] || ''}
              onChange={(e) => handleChange(field.name, e.target.value)}
              required={field.required}
              disabled={field.disabled}
              className={errors[field.name] ? 'error' : ''}
            >
              <option value="">Select {field.label}</option>
              {field.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          ) : (
            <input
              id={field.name}
              name={field.name}
              type={field.type || 'text'}
              value={formData[field.name] || ''}
              onChange={(e) => handleChange(field.name, e.target.value)}
              required={field.required}
              disabled={field.disabled}
              className={errors[field.name] ? 'error' : ''}
            />
          )}
          
          {errors[field.name] && (
            <span className="error-message">{errors[field.name]}</span>
          )}
        </div>
      ))}
    </div>
  );
};

// ==================== DYNAMIC MODAL COMPONENT ====================
const DynamicModal = ({ config, open, onClose }) => {
  const [formData, setFormData] = useState({});
  const [formErrors, setFormErrors] = useState({});
  
  if (!config || !open) return null;
  
  const {
    type = 'text',
    size = 'md',
    title = 'Modal',
    message = '',
    content = '',
    data = [],
    columns = [],
    fields = [],
    showCloseButton = true,
    buttons = [],
    onSubmit,
  } = config;
  
  const renderContent = () => {
    switch (type) {
      case 'text':
        return <TextModalContent content={content || message} />;
      case 'table':
        return <TableModalContent data={data} columns={columns} />;
      case 'form':
        return (
          <FormModalContent
            fields={fields}
            formData={formData}
            setFormData={setFormData}
            errors={formErrors}
          />
        );
      default:
        return (
          <div className="alert alert-error">
            ⚠️ Invalid modal type: {type}
          </div>
        );
    }
  };
  
  const handleSubmit = () => {
    if (type === 'form' && onSubmit) {
      const errors = {};
      fields.forEach(field => {
        if (field.required && !formData[field.name]) {
          errors[field.name] = `${field.label} is required`;
        }
      });
      
      if (Object.keys(errors).length > 0) {
        setFormErrors(errors);
        return;
      }
      
      onSubmit(formData);
      setFormData({});
      setFormErrors({});
      onClose();
    }
  };
  
  const defaultButtons = type === 'form'
    ? [
        { label: 'Cancel', onClick: onClose, variant: 'secondary' },
        { label: 'Submit', onClick: handleSubmit, variant: 'primary' }
      ]
    : [{ label: 'Close', onClick: onClose, variant: 'primary' }];
  
  const modalButtons = buttons.length > 0 ? buttons : defaultButtons;
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className={`modal-container ${size}`} 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-header">
          <h2>{title}</h2>
          {showCloseButton && (
            <button className="close-btn" onClick={onClose}>×</button>
          )}
        </div>
        
        <div className="modal-content">
          {message && type !== 'text' && (
            <p className="modal-message">{message}</p>
          )}
          {renderContent()}
        </div>
        
        <div className="modal-footer">
          {modalButtons.map((button, index) => (
            <button
              key={index}
              onClick={button.onClick || onClose}
              className={`btn btn-${button.variant || 'secondary'}`}
            >
              {button.label}
            </button>
          ))}
        </div>
      </div>
      
      <style>{`
        .modal-overlay {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 1000;
          animation: fadeIn 0.2s;
        }
        
        .modal-container {
          background: white;
          border-radius: 8px;
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
          max-height: 90vh;
          display: flex;
          flex-direction: column;
          animation: slideIn 0.3s;
        }
        
        .modal-container.sm { width: 400px; max-width: 90%; }
        .modal-container.md { width: 600px; max-width: 90%; }
        .modal-container.lg { width: 800px; max-width: 90%; }
        .modal-container.xl { width: 1000px; max-width: 95%; }
        
        .modal-header {
          padding: 20px 24px;
          border-bottom: 1px solid #e0e0e0;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .modal-header h2 {
          margin: 0;
          font-size: 20px;
          font-weight: 600;
          color: #1976d2;
        }
        
        .close-btn {
          background: none;
          border: none;
          font-size: 28px;
          cursor: pointer;
          color: #666;
          padding: 0;
          width: 32px;
          height: 32px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 4px;
          transition: all 0.2s;
        }
        
        .close-btn:hover {
          background: #f5f5f5;
          color: #333;
        }
        
        .modal-content {
          padding: 24px;
          overflow-y: auto;
          flex: 1;
        }
        
        .modal-message {
          color: #666;
          margin-bottom: 16px;
          line-height: 1.5;
        }
        
        .modal-footer {
          padding: 16px 24px;
          border-top: 1px solid #e0e0e0;
          display: flex;
          gap: 12px;
          justify-content: flex-end;
        }
        
        .btn {
          padding: 8px 20px;
          border-radius: 4px;
          border: none;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          transition: all 0.2s;
        }
        
        .btn-primary {
          background: #1976d2;
          color: white;
        }
        
        .btn-primary:hover {
          background: #1565c0;
        }
        
        .btn-secondary {
          background: #f5f5f5;
          color: #333;
        }
        
        .btn-secondary:hover {
          background: #e0e0e0;
        }
        
        .btn-error {
          background: #d32f2f;
          color: white;
        }
        
        .btn-error:hover {
          background: #c62828;
        }
        
        .alert {
          padding: 12px 16px;
          border-radius: 4px;
          margin-bottom: 16px;
        }
        
        .alert-error {
          background: #ffebee;
          color: #c62828;
          border-left: 4px solid #d32f2f;
        }
        
        .alert-warning {
          background: #fff8e1;
          color: #f57c00;
          border-left: 4px solid #ff9800;
        }
        
        .table-container {
          overflow-x: auto;
        }
        
        .data-table {
          width: 100%;
          border-collapse: collapse;
        }
        
        .data-table th,
        .data-table td {
          padding: 12px;
          text-align: left;
          border-bottom: 1px solid #e0e0e0;
        }
        
        .data-table th {
          background: #f5f5f5;
          font-weight: 600;
          color: #333;
        }
        
        .data-table tr:hover {
          background: #f9f9f9;
        }
        
        .modal-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }
        
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        
        .form-group label {
          font-size: 14px;
          font-weight: 500;
          color: #333;
        }
        
        .required {
          color: #d32f2f;
        }
        
        .form-group input,
        .form-group select,
        .form-group textarea {
          padding: 10px 12px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
          font-family: inherit;
          transition: all 0.2s;
        }
        
        .form-group input:focus,
        .form-group select:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #1976d2;
          box-shadow: 0 0 0 3px rgba(25, 118, 210, 0.1);
        }
        
        .form-group input.error,
        .form-group select.error,
        .form-group textarea.error {
          border-color: #d32f2f;
        }
        
        .error-message {
          color: #d32f2f;
          font-size: 12px;
        }
        
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        
        @keyframes slideIn {
          from { 
            opacity: 0;
            transform: translateY(-20px);
          }
          to { 
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

// ==================== MODAL PROVIDER ====================
export const ModalProvider = ({ children }) => {
  const [modalConfig, setModalConfig] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  
  const openModal = (config) => {
    setModalConfig(config);
    setIsOpen(true);
  };
  
  const closeModal = () => {
    setIsOpen(false);
    setTimeout(() => setModalConfig(null), 200);
  };
  
  return (
    <ModalContext.Provider value={{ openModal, closeModal }}>
      {children}
      <DynamicModal config={modalConfig} open={isOpen} onClose={closeModal} />
    </ModalContext.Provider>
  );
};

// ==================== DEMO COMPONENT ====================
export default function App() {
  return (
    <ModalProvider>
      <ModalDemo />
    </ModalProvider>
  );
}

function ModalDemo() {
  const { openModal } = useModal();
  
  const handleTextModal = () => {
    openModal({
      type: 'text',
      size: 'sm',
      title: 'Welcome Message',
      content: 'This is a simple text modal. You can display any text content here.\n\nMultiple paragraphs are supported!',
    });
  };
  
  const handleTableModal = () => {
    openModal({
      type: 'table',
      size: 'lg',
      title: 'User List',
      message: 'Here are all registered users',
      data: [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin' },
        { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User' },
        { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User' },
      ],
      columns: [
        { id: 'id', label: 'ID', field: 'id' },
        { id: 'name', label: 'Name', field: 'name' },
        { id: 'email', label: 'Email', field: 'email' },
        { id: 'role', label: 'Role', field: 'role' },
      ]
    });
  };
  
  const handleLoginModal = () => {
    openModal({
      type: 'form',
      size: 'md',
      title: 'Login Form',
      message: 'Please enter your credentials',
      fields: [
        { name: 'email', label: 'Email', type: 'email', required: true },
        { name: 'password', label: 'Password', type: 'password', required: true },
        { 
          name: 'userType', 
          label: 'User Type', 
          type: 'select', 
          required: true,
          options: [
            { value: 'tenant', label: 'Tenant' },
            { value: 'owner', label: 'Property Owner' },
          ]
        },
      ],
      onSubmit: (data) => {
        console.log('Form submitted:', data);
        alert(`Login successful!\nEmail: ${data.email}\nUser Type: ${data.userType}`);
      }
    });
  };
  
  const handleCustomButtons = () => {
    openModal({
      type: 'text',
      size: 'sm',
      title: 'Confirm Action',
      content: 'Are you sure you want to delete this item? This action cannot be undone.',
      showCloseButton: false,
      buttons: [
        { label: 'Cancel', variant: 'secondary' },
        { 
          label: 'Delete', 
          variant: 'error',
          onClick: () => {
            alert('Item deleted!');
          }
        }
      ]
    });
  };
  
  return (
    <div style={{ padding: '40px', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <h1 style={{ marginBottom: '8px', color: '#1976d2' }}>Dynamic Modal System</h1>
      <p style={{ color: '#666', marginBottom: '32px' }}>
        Click the buttons below to see different modal types
      </p>
      
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <button 
          onClick={handleTextModal}
          style={{
            padding: '10px 24px',
            background: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          Text Modal
        </button>
        <button 
          onClick={handleTableModal}
          style={{
            padding: '10px 24px',
            background: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          Table Modal
        </button>
        <button 
          onClick={handleLoginModal}
          style={{
            padding: '10px 24px',
            background: '#1976d2',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          Form Modal (Login)
        </button>
        <button 
          onClick={handleCustomButtons}
          style={{
            padding: '10px 24px',
            background: '#d32f2f',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
            fontWeight: '500'
          }}
        >
          Custom Buttons
        </button>
      </div>
    </div>
  );
}