// store/modal-store.ts
import { create } from 'zustand';
import { ReactElement, ReactNode } from 'react';

type ModalComponent = React.FC<any> | ReactElement | ((props: any) => ReactElement);

interface ModalStore {
  component: ModalComponent | null;
  props: Record<string, any>;
  showModal: (component: ModalComponent, props?: Record<string, any>) => void;
  hideModal: () => void;
}

export const useDefaultModalStore = create<ModalStore>((set) => ({
  component: null,
  props: {},
  showModal: (component, props = {}) => set({ component, props }),
  hideModal: () => set({ component: null, props: {} }),
}));