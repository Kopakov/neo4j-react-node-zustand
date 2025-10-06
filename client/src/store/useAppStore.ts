import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { AppState, ChatMessage, Entity } from '../types';
import { chatApi, entityApi, healthApi } from '../services/api';

interface AppStore extends AppState {
  // Actions
  setCurrentMessage: (message: string) => void;
  sendMessage: () => Promise<void>;
  addMessage: (message: ChatMessage) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearError: () => void;

  // Entity panel actions
  selectEntity: (entity: Entity | null) => void;
  setPrimaryEntities: (entities: Entity[]) => void;
  setRelatedEntities: (entities: Entity[]) => void;
  toggleEntityPanel: () => void;
  exploreEntity: (entityId: string) => Promise<void>;

  // Connection status
  checkConnection: () => Promise<void>;

  // Reset
  reset: () => void;
}

const initialState: AppState = {
  messages: [],
  isLoading: false,
  currentMessage: '',
  selectedEntity: null,
  primaryEntities: [],
  relatedEntities: [],
  isEntityPanelOpen: true,
  isConnected: false,
  error: null,
};

export const useAppStore = create<AppStore>()(
  devtools(
    (set, get) => ({
      ...initialState,

      setCurrentMessage: (message: string) => {
        set({ currentMessage: message });
      },

      sendMessage: async () => {
        const { currentMessage, messages, isLoading } = get();

        if (!currentMessage.trim() || isLoading) return;

        const userMessage: ChatMessage = {
          id: Date.now().toString(),
          role: 'user',
          content: currentMessage.trim(),
          timestamp: new Date(),
        };

        set({
          isLoading: true,
          currentMessage: '',
          error: null,
        });

        // Add user message immediately
        set((state) => ({
          messages: [...state.messages, userMessage],
        }));

        try {
          const response = await chatApi.sendMessage(currentMessage, messages);

          set((state) => ({
            messages: [...state.messages, response.message],
            primaryEntities: response.entities,
            relatedEntities: response.relatedEntities,
            isLoading: false,
          }));
        } catch (error) {
          console.error('Failed to send message:', error);
          set({
            error: error instanceof Error ? error.message : 'Failed to send message',
            isLoading: false,
          });
        }
      },

      addMessage: (message: ChatMessage) => {
        set((state) => ({
          messages: [...state.messages, message],
        }));
      },

      setLoading: (loading: boolean) => {
        set({ isLoading: loading });
      },

      setError: (error: string | null) => {
        set({ error });
      },

      clearError: () => {
        set({ error: null });
      },

      selectEntity: (entity: Entity | null) => {
        set({ selectedEntity: entity });
      },

      setPrimaryEntities: (entities: Entity[]) => {
        set({ primaryEntities: entities });
      },

      setRelatedEntities: (entities: Entity[]) => {
        set({ relatedEntities: entities });
      },

      toggleEntityPanel: () => {
        set((state) => ({
          isEntityPanelOpen: !state.isEntityPanelOpen,
        }));
      },

      exploreEntity: async (entityId: string) => {
        set({ isLoading: true, error: null });

        try {
          const graphData = await entityApi.getEntity(entityId, 20);

          set({
            selectedEntity: graphData.entities.find(e => e.id === entityId) || null,
            relatedEntities: graphData.entities.filter(e => e.id !== entityId),
            isLoading: false,
          });
        } catch (error) {
          console.error('Failed to explore entity:', error);
          set({
            error: error instanceof Error ? error.message : 'Failed to explore entity',
            isLoading: false,
          });
        }
      },

      checkConnection: async () => {
        try {
          const health = await healthApi.checkHealth();
          set({ isConnected: health.neo4j });
        } catch (error) {
          console.error('Health check failed:', error);
          set({ isConnected: false });
        }
      },

      reset: () => {
        set(initialState);
      },
    }),
    {
      name: 'neo4j-chatbot-store',
    }
  )
);
