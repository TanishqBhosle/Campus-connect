import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import api from '../api/axios';
import { auth } from '../config/firebase';
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  signOut,
  updateProfile
} from 'firebase/auth';

const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isAuthenticated: false,
      
      login: async (email, password) => {
        try {
          // 1. Firebase Login
          const userCredential = await signInWithEmailAndPassword(auth, email, password);
          const firebaseToken = await userCredential.user.getIdToken();
          
          // 2. Sync with Backend
          const response = await api.post('/auth/sync', { 
            idToken: firebaseToken 
          });
          
          const { user, token } = response.data;
          localStorage.setItem('token', token);
          set({ user, token, isAuthenticated: true });
          return { success: true };
        } catch (error) {
          console.error('Firebase Login Error:', error);
          return { 
            success: false, 
            message: error.code?.replace('auth/', '').replace(/-/g, ' ') || 'Login failed' 
          };
        }
      },
      
      register: async ({ email, password, name, role }) => {
        try {
          // 1. Firebase Register
          const userCredential = await createUserWithEmailAndPassword(auth, email, password);
          await updateProfile(userCredential.user, { displayName: name });
          const firebaseToken = await userCredential.user.getIdToken();
          
          // 2. Sync with Backend (Create profile)
          const response = await api.post('/auth/sync', { 
            idToken: firebaseToken,
            name,
            role 
          });
          
          const { user, token } = response.data;
          localStorage.setItem('token', token);
          set({ user, token, isAuthenticated: true });
          return { success: true };
        } catch (error) {
          console.error('Firebase Register Error:', error);
          return { 
            success: false, 
            message: error.code?.replace('auth/', '').replace(/-/g, ' ') || 'Registration failed' 
          };
        }
      },
      
      logout: async () => {
        try {
          await signOut(auth);
          localStorage.removeItem('token');
          set({ user: null, token: null, isAuthenticated: false });
        } catch (err) {
          console.error('Logout failed', err);
        }
      },
      
      updateUser: (updatedUser) => {
        set({ user: { ...get().user, ...updatedUser } });
      }
    }),
    {
      name: 'college-connect-auth',
    }
  )
);

export default useAuthStore;
