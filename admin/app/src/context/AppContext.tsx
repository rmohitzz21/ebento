import { createContext, useContext, useReducer, type ReactNode } from 'react';
import type { Notification } from '@/types';

interface AppState {
  sidebarCollapsed: boolean;
  notifications: Notification[];
  isLoading: boolean;
}

type AppAction =
  | { type: 'TOGGLE_SIDEBAR' }
  | { type: 'SET_SIDEBAR_COLLAPSED'; payload: boolean }
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'MARK_NOTIFICATION_READ'; payload: string }
  | { type: 'SET_LOADING'; payload: boolean };

const initialState: AppState = {
  sidebarCollapsed: false,
  notifications: [
    {
      id: 'notif1',
      title: 'New Vendor Registration',
      message: 'Emily Rodriguez has registered as a Florist',
      type: 'info',
      timestamp: new Date().toISOString(),
      read: false,
    },
    {
      id: 'notif2',
      title: 'Withdrawal Request',
      message: 'Sarah Johnson requested $4,250 withdrawal',
      type: 'warning',
      timestamp: new Date(Date.now() - 3600000).toISOString(),
      read: false,
    },
    {
      id: 'notif3',
      title: 'New Booking',
      message: 'Booking #BK-2024-013 received for $1,800',
      type: 'success',
      timestamp: new Date(Date.now() - 7200000).toISOString(),
      read: true,
    },
  ],
  isLoading: false,
};

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed };
    case 'SET_SIDEBAR_COLLAPSED':
      return { ...state, sidebarCollapsed: action.payload };
    case 'ADD_NOTIFICATION':
      return {
        ...state,
        notifications: [action.payload, ...state.notifications],
      };
    case 'REMOVE_NOTIFICATION':
      return {
        ...state,
        notifications: state.notifications.filter(n => n.id !== action.payload),
      };
    case 'MARK_NOTIFICATION_READ':
      return {
        ...state,
        notifications: state.notifications.map(n =>
          n.id === action.payload ? { ...n, read: true } : n
        ),
      };
    case 'SET_LOADING':
      return { ...state, isLoading: action.payload };
    default:
      return state;
  }
}

interface AppContextType {
  state: AppState;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
  addNotification: (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => void;
  removeNotification: (id: string) => void;
  markNotificationRead: (id: string) => void;
  setLoading: (loading: boolean) => void;
  unreadCount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const toggleSidebar = () => dispatch({ type: 'TOGGLE_SIDEBAR' });
  const setSidebarCollapsed = (collapsed: boolean) =>
    dispatch({ type: 'SET_SIDEBAR_COLLAPSED', payload: collapsed });
  const addNotification = (notification: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const newNotification: Notification = {
      ...notification,
      id: `notif${Date.now()}`,
      timestamp: new Date().toISOString(),
      read: false,
    };
    dispatch({ type: 'ADD_NOTIFICATION', payload: newNotification });
  };
  const removeNotification = (id: string) =>
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  const markNotificationRead = (id: string) =>
    dispatch({ type: 'MARK_NOTIFICATION_READ', payload: id });
  const setLoading = (loading: boolean) =>
    dispatch({ type: 'SET_LOADING', payload: loading });

  const unreadCount = state.notifications.filter(n => !n.read).length;

  return (
    <AppContext.Provider
      value={{
        state,
        toggleSidebar,
        setSidebarCollapsed,
        addNotification,
        removeNotification,
        markNotificationRead,
        setLoading,
        unreadCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
