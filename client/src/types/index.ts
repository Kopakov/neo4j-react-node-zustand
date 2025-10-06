export interface Entity {
  id: string;
  name: string;
  type: string;
  imageUrl?: string;
  properties: Record<string, any>;
}

export interface Relationship {
  id: string;
  type: string;
  startNode: Entity;
  endNode: Entity;
  properties: Record<string, any>;
}

export interface GraphData {
  entities: Entity[];
  relationships: Relationship[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  entities?: Entity[];
}

export interface ChatResponse {
  message: ChatMessage;
  entities: Entity[];
  relatedEntities: Entity[];
}

export interface AppState {
  // Chat state
  messages: ChatMessage[];
  isLoading: boolean;
  currentMessage: string;

  // Entity panel state
  selectedEntity: Entity | null;
  primaryEntities: Entity[];
  relatedEntities: Entity[];
  isEntityPanelOpen: boolean;

  // UI state
  isConnected: boolean;
  error: string | null;
}
