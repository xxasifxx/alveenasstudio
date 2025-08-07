import { useState, useCallback } from 'react';

export const useModal = (initialModal: string | null = null) => {
  const [activeModal, setActiveModal] = useState<string | null>(initialModal);

  const openModal = useCallback((modalId: string) => {
    setActiveModal(modalId);
  }, []);

  const closeModal = useCallback(() => {
    setActiveModal(null);
  }, []);

  const isModalOpen = useCallback((modalId: string) => {
    return activeModal === modalId;
  }, [activeModal]);

  return {
    activeModal,
    openModal,
    closeModal,
    isModalOpen,
  };
};

