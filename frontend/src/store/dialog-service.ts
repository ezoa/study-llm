import { create } from 'zustand';
import { ReactElement, ReactNode } from 'react';

export type DialogComponent = React.FC<any> | ReactElement | ((props: any) => ReactElement);

interface DialogStore {
  component: DialogComponent | null;
  props: Record<string, any>;
  openDialog: (component: DialogComponent, props?: Record<string, any>) => void;
  closeDialog: () => void;
}

export const useDialogService = create<DialogStore>((set) => ({
  component: null,
  props: {},
  openDialog: (component, props = {}) => set({ component, props }),
  closeDialog: () => set({ component: null, props: {} }),
})); 