import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { STORE_CONSTANTS } from "@/constants";
import type { ToastItem } from "@/types/auth.types";

export interface UiState {
  sidebarCollapsed: boolean;
  mobileDrawerOpen: boolean;
  activeModal: string | null;
  toasts: ToastItem[];
}

const initialState: UiState = {
  sidebarCollapsed: false,
  mobileDrawerOpen: false,
  activeModal: null,
  toasts: [],
};

const uiSlice = createSlice({
  name: STORE_CONSTANTS.SLICE_NAMES.UI,
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarCollapsed = !state.sidebarCollapsed;
    },
    setMobileDrawerOpen(state, action: PayloadAction<boolean>) {
      state.mobileDrawerOpen = action.payload;
    },
    openModal(state, action: PayloadAction<string>) {
      state.activeModal = action.payload;
    },
    closeModal(state) {
      state.activeModal = null;
    },
    addToast(state, action: PayloadAction<Omit<ToastItem, "id"> & { id?: string }>) {
      const id =
        action.payload.id ??
        `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      state.toasts = [
        ...state.toasts.slice(-(STORE_CONSTANTS.MAX_TOASTS - 1)),
        { ...action.payload, id },
      ];
    },
    dismissToast(state, action: PayloadAction<string>) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
  },
});

export const {
  toggleSidebar,
  setMobileDrawerOpen,
  openModal,
  closeModal,
  addToast,
  dismissToast,
} = uiSlice.actions;

export const uiReducer = uiSlice.reducer;
