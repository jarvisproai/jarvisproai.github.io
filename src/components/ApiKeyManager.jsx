import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RiCloseLine, RiAddLine, RiDeleteBin6Line, RiKeyLine, RiEyeLine, RiEyeOffLine } from 'react-icons/ri';
import { FaCheckCircle, FaExclamationCircle } from 'react-icons/fa';
import './ApiKeyManager.css';

const ApiKeyManager = ({ isOpen, onClose }) => {
  const [apiKeys, setApiKeys] = useState([]);
  const [newKey, setNewKey] = useState('');
  const [keyName, setKeyName] = useState('');
  const [showKey, setShowKey] = useState({});
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    loadApiKeys();
  }, []);

  const loadApiKeys = () => {
    const savedKeys = localStorage.getItem('gemini_api_keys');
    if (savedKeys) {
      setApiKeys(JSON.parse(savedKeys));
    }
  };

  const saveApiKeys = (keys) => {
    localStorage.setItem('gemini_api_keys', JSON.stringify(keys));
    setApiKeys(keys);
  };

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const addApiKey = () => {
    if (!newKey.trim()) {
      showNotification('Please enter an API key', 'error');
      return;
    }

    if (!newKey.startsWith('AIzaSy')) {
      showNotification('Invalid Gemini API key format', 'error');
      return;
    }

    const keyNameToUse = keyName.trim() || `Key ${apiKeys.length + 1}`;
    const newKeyObj = {
      id: Date.now(),
      name: keyNameToUse,
      key: newKey,
      createdAt: new Date().toISOString(),
      status: 'active'
    };

    const updatedKeys = [...apiKeys, newKeyObj];
    saveApiKeys(updatedKeys);
    setNewKey('');
    setKeyName('');
    showNotification('API key added successfully!', 'success');
  };

  const deleteApiKey = (id) => {
    if (apiKeys.length === 1) {
      showNotification('You must have at least one API key', 'error');
      return;
    }

    const updatedKeys = apiKeys.filter(key => key.id !== id);
    saveApiKeys(updatedKeys);
    showNotification('API key deleted successfully!', 'success');
  };

  const toggleKeyVisibility = (id) => {
    setShowKey(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const maskApiKey = (key) => {
    if (key.length <= 10) return key;
    return key.substring(0, 6) + '•'.repeat(key.length - 10) + key.substring(key.length - 4);
  };

  if (!isOpen) return null;

  return (
    <>
      <motion.div
        className="api-key-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />

      <motion.div
        className="api-key-modal"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.8, opacity: 0 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
      >
        <div className="api-key-header">
          <div className="api-key-title">
            <RiKeyLine className="key-icon" />
            <h2>API Key Manager</h2>
          </div>
          <motion.button
            className="close-button"
            onClick={onClose}
            whileHover={{ scale: 1.1, rotate: 90 }}
            whileTap={{ scale: 0.9 }}
          >
            <RiCloseLine />
          </motion.button>
        </div>

        <div className="api-key-content">
          <div className="add-key-section">
            <h3>Add New API Key</h3>
            <div className="input-group">
              <input
                type="text"
                placeholder="Key Name (optional)"
                value={keyName}
                onChange={(e) => setKeyName(e.target.value)}
                className="name-input"
              />
              <input
                type="password"
                placeholder="Enter Gemini API Key (AIzaSy...)"
                value={newKey}
                onChange={(e) => setNewKey(e.target.value)}
                className="key-input"
              />
              <motion.button
                className="add-button"
                onClick={addApiKey}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <RiAddLine />
                Add Key
              </motion.button>
            </div>
            <p className="info-text">
              Get your Gemini API key from{' '}
              <a href="https://makersuite.google.com/app/apikey" target="_blank" rel="noopener noreferrer">
                Google AI Studio
              </a>
            </p>
          </div>

          <div className="keys-list-section">
            <h3>Saved API Keys ({apiKeys.length})</h3>
            {apiKeys.length === 0 ? (
              <div className="empty-state">
                <RiKeyLine className="empty-icon" />
                <p>No API keys saved yet</p>
                <p className="empty-subtitle">Add your first API key to get started</p>
              </div>
            ) : (
              <div className="keys-list">
                {apiKeys.map((keyObj) => (
                  <motion.div
                    key={keyObj.id}
                    className="key-item"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                  >
                    <div className="key-info">
                      <div className="key-header">
                        <span className="key-name">{keyObj.name}</span>
                        <span className={`key-status ${keyObj.status}`}>
                          {keyObj.status === 'active' ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                      <div className="key-value">
                        {showKey[keyObj.id] ? (
                          <span className="full-key">{keyObj.key}</span>
                        ) : (
                          <span className="masked-key">{maskApiKey(keyObj.key)}</span>
                        )}
                        <motion.button
                          className="toggle-visibility"
                          onClick={() => toggleKeyVisibility(keyObj.id)}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          {showKey[keyObj.id] ? <RiEyeOffLine /> : <RiEyeLine />}
                        </motion.button>
                      </div>
                      <div className="key-meta">
                        Added: {new Date(keyObj.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <motion.button
                      className="delete-button"
                      onClick={() => deleteApiKey(keyObj.id)}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      disabled={apiKeys.length === 1}
                    >
                      <RiDeleteBin6Line />
                    </motion.button>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>

        <AnimatePresence>
          {notification && (
            <motion.div
              className={`notification ${notification.type}`}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
            >
              {notification.type === 'success' ? (
                <FaCheckCircle className="notification-icon" />
              ) : (
                <FaExclamationCircle className="notification-icon" />
              )}
              <span>{notification.message}</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </>
  );
};

export default ApiKeyManager;

