import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext({});

export const AppProvider = ({ children }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productModal, setProductModal] = useState(null);
  const [flyerOpen, setFlyerOpen] = useState(false);

  const openProductModal = (product) => setProductModal(product);
  const closeProductModal = () => setProductModal(null);

  const openFlyerModal = () => setFlyerOpen(true);
  const closeFlyerModal = () => setFlyerOpen(false);

  return (
    <AppContext.Provider
      value={{
        mobileMenuOpen,
        setMobileMenuOpen,
        productModal,
        openProductModal,
        closeProductModal,
        flyerOpen,
        openFlyerModal,
        closeFlyerModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
