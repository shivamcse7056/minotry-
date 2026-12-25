"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { QUERY_KEYS, ROLES, type UserRole } from "@/constants";
import { userService } from "@/services/user.service";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setUser } from "@/store/slices/auth.slice";
import { setWishlistIds } from "@/store/slices/cart.slice";
import { addToast } from "@/store/slices/ui.slice";
import {
  selectCurrentUser,
  selectIsAuthenticated,
  selectUserRole,
} from "@/store/selectors/auth.selectors";
import { selectWishlistIds } from "@/store/selectors/cart.selectors";
import type { User } from "@/types/auth.types";
import type { Product } from "@/types/storefront.types";
import { extractErrorMessage } from "@/utils/error";

export function useUsersQuery() {
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const role = useAppSelector(selectUserRole);

  return useQuery({
    queryKey: QUERY_KEYS.USERS.LIST(),
    queryFn: () => userService.listUsers(),
    enabled: isAuthenticated && role === ROLES.ADMIN,
  });
}

/**
 * Optimistic profile update:
 * Updates Redux auth.user & React Query auth.me immediately, rolls back on error.
 */
export function useUpdateProfileMutation() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();
  const currentUser = useAppSelector(selectCurrentUser);

  return useMutation({
    mutationFn: (name: string) => userService.updateProfile(name),
    onMutate: async (nextName) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.AUTH.ME() });
      const previousMe = queryClient.getQueryData<User>(QUERY_KEYS.AUTH.ME());
      const previousReduxUser = currentUser;

      if (currentUser) {
        const optimisticUser: User = { ...currentUser, name: nextName.trim() };
        dispatch(setUser(optimisticUser));
        queryClient.setQueryData(QUERY_KEYS.AUTH.ME(), optimisticUser);
      }

      return { previousMe, previousReduxUser };
    },
    onError: (error, _name, context) => {
      if (context?.previousReduxUser) {
        dispatch(setUser(context.previousReduxUser));
      }
      if (context?.previousMe) {
        queryClient.setQueryData(QUERY_KEYS.AUTH.ME(), context.previousMe);
      }
      dispatch(
        addToast({
          title: "Profile update failed",
          description: extractErrorMessage(error),
          variant: "emphasis",
        })
      );
    },
    onSuccess: (updatedUser) => {
      dispatch(setUser(updatedUser));
      queryClient.setQueryData(QUERY_KEYS.AUTH.ME(), updatedUser);
      dispatch(
        addToast({
          title: "Profile updated",
          description: "Your display name has been saved.",
          variant: "primary",
        })
      );
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.AUTH.ME() });
    },
  });
}

export function useChangePasswordMutation() {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: { currentPassword: string; newPassword: string }) =>
      userService.changePassword(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.SESSIONS.ALL });
      dispatch(
        addToast({
          title: "Password updated",
          description: "Other active devices have been signed out automatically.",
          variant: "primary",
        })
      );
    },
    onError: (error) => {
      dispatch(
        addToast({
          title: "Password update failed",
          description: extractErrorMessage(error),
          variant: "emphasis",
        })
      );
    },
  });
}

/**
 * Optimistic role change (Admin RBAC):
 * Updates the user's role badge instantly in users.list cache, rolls back on error.
 */
export function useUpdateUserRoleMutation() {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(selectCurrentUser);

  return useMutation({
    mutationFn: ({ userId, role }: { userId: string; role: UserRole }) =>
      userService.updateRole(userId, role),
    onMutate: async ({ userId, role }) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.USERS.LIST() });
      const previousUsers = queryClient.getQueryData<User[]>(QUERY_KEYS.USERS.LIST());
      const previousSelf = currentUser;

      queryClient.setQueryData<User[]>(QUERY_KEYS.USERS.LIST(), (users) =>
        users ? users.map((u) => (u.id === userId ? { ...u, role } : u)) : []
      );

      if (currentUser && currentUser.id === userId) {
        dispatch(setUser({ ...currentUser, role }));
      }

      return { previousUsers, previousSelf };
    },
    onError: (error, _vars, context) => {
      if (context?.previousUsers) {
        queryClient.setQueryData(QUERY_KEYS.USERS.LIST(), context.previousUsers);
      }
      if (context?.previousSelf) {
        dispatch(setUser(context.previousSelf));
      }
      dispatch(
        addToast({
          title: "Role update failed",
          description: extractErrorMessage(error),
          variant: "emphasis",
        })
      );
    },
    onSuccess: (updatedUser) => {
      dispatch(
        addToast({
          title: "Role updated",
          description: `${updatedUser.name} is now assigned ${updatedUser.role}.`,
          variant: "primary",
        })
      );
    },
    onSettled: () => {
      void queryClient.invalidateQueries({ queryKey: QUERY_KEYS.USERS.ALL });
    },
  });
}

/**
 * Optimistic wishlist toggle:
 * Immediately updates Redux wishlistIds, auth.user.wishlist & React Query cache;
 * rolls back cleanly if the server request fails.
 */
export function useToggleWishlistMutation() {
  const queryClient = useQueryClient();
  const dispatch = useAppDispatch();
  const currentUser = useAppSelector(selectCurrentUser);
  const currentWishlist = useAppSelector(selectWishlistIds);

  return useMutation({
    mutationFn: ({
      product,
      removing,
    }: {
      product: Product;
      removing: boolean;
    }) =>
      removing
        ? userService.removeFromWishlist(product.id)
        : userService.addToWishlist(product.id),
    onMutate: async ({ product, removing }) => {
      await queryClient.cancelQueries({ queryKey: QUERY_KEYS.USERS.WISHLIST() });
      const previousIds = [...currentWishlist];
      const nextIds = removing
        ? previousIds.filter((id) => id !== product.id)
        : Array.from(new Set([...previousIds, product.id]));

      dispatch(setWishlistIds(nextIds));
      queryClient.setQueryData<string[]>(QUERY_KEYS.USERS.WISHLIST(), nextIds);
      if (currentUser) {
        dispatch(setUser({ ...currentUser, wishlist: nextIds }));
      }

      dispatch(
        addToast({
          title: removing ? "Removed from wishlist" : "Saved to wishlist",
          description: product.name,
          variant: removing ? "neutral" : "primary",
        })
      );

      return { previousIds, previousUser: currentUser };
    },
    onError: (error, _vars, context) => {
      if (context?.previousIds) {
        dispatch(setWishlistIds(context.previousIds));
        queryClient.setQueryData<string[]>(
          QUERY_KEYS.USERS.WISHLIST(),
          context.previousIds
        );
      }
      if (context?.previousUser) {
        dispatch(setUser(context.previousUser));
      }
      dispatch(
        addToast({
          title: "Wishlist update failed",
          description: extractErrorMessage(error),
          variant: "emphasis",
        })
      );
    },
    onSuccess: (serverWishlist) => {
      dispatch(setWishlistIds(serverWishlist));
      queryClient.setQueryData<string[]>(
        QUERY_KEYS.USERS.WISHLIST(),
        serverWishlist
      );
      if (currentUser) {
        dispatch(setUser({ ...currentUser, wishlist: serverWishlist }));
      }
    },
  });
}
