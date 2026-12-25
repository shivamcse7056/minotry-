import type { RootState } from "../index";

export const selectToasts = (state: RootState) => state.ui.toasts;
export const selectSidebarCollapsed = (state: RootState) =>
  state.ui.sidebarCollapsed;
export const selectMobileDrawerOpen = (state: RootState) =>
  state.ui.mobileDrawerOpen;
export const selectActiveModal = (state: RootState) => state.ui.activeModal;
