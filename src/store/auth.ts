import { jwtDecode } from "jwt-decode";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";


export type Role = "Backoffice" | "StationOperator" | "EVOwner";
type Decoded = { sub: string; name?: string; roles?: Role[]; exp?: number };
type User = { id: string; name?: string; roles: Role[] };

type AuthState = {
  token: string | null;
  user: User | null;
  isHydrated: boolean;
  login: (token: string) => void;
  logout: () => void;
  setHydrated: (v: boolean) => void;
  hasRole: (...r: Role[]) => boolean;
  isExpired: () => boolean;
};

function parseToken(token: string): User | null {
  try {
    const d = jwtDecode<Decoded>(token);
    return { id: d.sub, name: d.name, roles: (d.roles ?? []) as Role[] };
  } catch { return null; }
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      token: null,
      user: null,
      isHydrated: false,
      login: (token) => set({ token, user: parseToken(token) }),
      logout: () => set({ token: null, user: null }),
      setHydrated: (v) => set({ isHydrated: v }),
      hasRole: (...need) => {
        const roles = get().user?.roles ?? [];
        return need.length === 0 || need.some(r => roles.includes(r));
      },
      isExpired: () => {
        const t = get().token; if (!t) return true;
        try {
          const { exp } = jwtDecode<Decoded>(t);
          if (!exp) return false;
          return Date.now() >= exp * 1000;
        } catch { return true; }
      },
    }),
    {
      name: "auth",
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => state?.setHydrated(true),
    }
  )
);
