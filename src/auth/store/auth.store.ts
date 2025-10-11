import type { User } from '@/interfaces/user.interface'
import { create } from 'zustand'
import { loginAction } from '../actions/login.action'
import { checkAuthAction } from '../actions/check-auth.action';
import { registerAction } from '../actions/register.action';

type AuthStatus = 'authenticated' | 'not-authenticated' | 'cheking';

type AuthState = {
    //properties
    user: User | null,
    token: string | null,
    authStatus: AuthStatus,

    // getters
    isAdmin: () => boolean,

    // actions
    login: (email: string, password: string) => Promise<boolean>,
    logout: () => void,
    CheckAuthStatus: () => Promise<boolean>
    register: (email: string, password: string, fullname: string) => Promise<boolean>
}

export const useAuthStore = create<AuthState>()((set, get) => ({
    user: null,
    token: null,
    authStatus: 'cheking',

    // getters
    isAdmin: () => {
        const roles = get().user?.roles || [];
        return roles.includes("admin")
    },

    // actions
    login: async (email: string, password: string) => {

        try {
            const data = await loginAction(email, password);
            localStorage.setItem('token', data.token);

            set({ user: data.user, token: data.token, authStatus: 'authenticated' })
            return true
        } catch (error) {
            console.log(error)
            set({ user: null, token: null, authStatus: 'not-authenticated' });
            localStorage.removeItem('token');

            return false
        }
    },
    logout: () => {
        localStorage.removeItem('token');
        set({ user: null, token: null, authStatus: 'not-authenticated' })
    },
    CheckAuthStatus: async () => {
        try {
            const { user, token } = await checkAuthAction();
            set({
                user,
                token,
                authStatus: 'authenticated'
            })
            return true
        } catch (error) {
            console.log(error)
            set({
                user: null,
                token: null,
                authStatus: 'not-authenticated'
            })
            return false
        }
    },
    register: async(email:string, password: string, fullName:string) => {
        try {
            const data = await registerAction(email, password, fullName);
            localStorage.setItem('token', data.token);
            
            set({
                user: data.user,
                token: data.token,
                authStatus: 'authenticated'
            })

            return true
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
        } catch (error) {
            set({ user: null, token: null, authStatus: 'not-authenticated' });
            localStorage.removeItem('token');
            return false
        }
    }

}))