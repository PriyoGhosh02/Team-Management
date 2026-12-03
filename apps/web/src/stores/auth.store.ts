'use client';

import { create } from 'zustand';
import { OrganizationDto, UserDto } from '@strata/shared';

interface AuthState {
  // Access & CSRF tokens live strictly in memory (never localStorage)
  accessToken: string | null;
  csrfToken: string | null;
  user: UserDto | null;
  organizations: OrganizationDto[];
  activeOrgId: string | null;
  bootstrapped: boolean;
  sidebarCollapsed: boolean;

  setSession: (payload: {
    accessToken: string;
    csrfToken?: string;
    user: UserDto;
  }) => void;
  setUser: (user: UserDto) => void;
  setOrganizations: (orgs: OrganizationDto[]) => void;
  setActiveOrgId: (orgId: string | null) => void;
  setBootstrapped: (bootstrapped: boolean) => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  clearSession: () => void;
}

const ACTIVE_ORG_STORAGE_KEY = 'strata_active_org_id';
const SIDEBAR_STORAGE_KEY = 'strata_sidebar_collapsed';

function readUiPref(key: string): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeUiPref(key: string, value: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (value === null) {
      window.localStorage.removeItem(key);
    } else {
      window.localStorage.setItem(key, value);
    }
  } catch {
    // Ignore storage errors
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: null,
  csrfToken: null,
  user: null,
  organizations: [],
  activeOrgId: readUiPref(ACTIVE_ORG_STORAGE_KEY),
  bootstrapped: false,
  sidebarCollapsed: readUiPref(SIDEBAR_STORAGE_KEY) === 'true',

  setSession: ({ accessToken, csrfToken, user }) =>
    set((state) => ({
      accessToken,
      csrfToken: csrfToken ?? state.csrfToken,
      user,
    })),

  setUser: (user) => set({ user }),

  setOrganizations: (organizations) => {
    const validOrgs = organizations.filter((o): o is OrganizationDto => Boolean(o && o.id));
    const currentActive = get().activeOrgId;
    const stillValid = validOrgs.some((o) => o.id === currentActive);
    const nextActiveId = stillValid ? currentActive : validOrgs[0]?.id ?? null;
    writeUiPref(ACTIVE_ORG_STORAGE_KEY, nextActiveId);
    set({ organizations: validOrgs, activeOrgId: nextActiveId });
  },

  setActiveOrgId: (orgId) => {
    writeUiPref(ACTIVE_ORG_STORAGE_KEY, orgId);
    set({ activeOrgId: orgId });
  },

  setBootstrapped: (bootstrapped) => set({ bootstrapped }),

  setSidebarCollapsed: (sidebarCollapsed) => {
    writeUiPref(SIDEBAR_STORAGE_KEY, String(sidebarCollapsed));
    set({ sidebarCollapsed });
  },

  clearSession: () => {
    writeUiPref(ACTIVE_ORG_STORAGE_KEY, null);
    set({
      accessToken: null,
      csrfToken: null,
      user: null,
      organizations: [],
      activeOrgId: null,
    });
  },
}));
