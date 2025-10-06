import { Router, Request, Response } from 'express';
import { Neo4jService } from '../services/neo4jService';

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  entities?: any[];
}

export interface ChatResponse {
  message: ChatMessage;
  entities: any[];
  relatedEntities: any[];
}

export function chatRoutes(neo4jService: Neo4jService): Router {
  const router = Router();

  // Simple chatbot logic - in production, this would integrate with an LLM
  router.post('/message', async (req: Request, res: Response) => {
    try {
      const { message, conversationHistory = [] } = req.body;

      if (!message || typeof message !== 'string') {
        return res.status(400).json({ error: 'Message is required' });
      }

      // Extract potential entity names from the message
      const entityNames = extractEntityNames(message);

      // Search for entities in Neo4j
      const foundEntities = [];
      for (const name of entityNames) {
        const entities = await neo4jService.searchEntities(name, 5);
        foundEntities.push(...entities);
      }

      // Generate a simple response based on found entities
      const response = generateResponse(message, foundEntities, conversationHistory);

      // Get related entities for the found entities
      const relatedEntities = [];
      for (const entity of foundEntities.slice(0, 3)) {
        const relationships = await neo4jService.getEntityRelationships(entity.id, 5);
        relatedEntities.push(...relationships.entities);
      }

      const chatResponse: ChatResponse = {
        message: {
          id: generateId(),
          role: 'assistant',
          content: response,
          timestamp: new Date(),
          entities: foundEntities
        },
        entities: foundEntities,
        relatedEntities: [...new Map(relatedEntities.map(e => [e.id, e])).values()]
      };

      res.json(chatResponse);
    } catch (error) {
      console.error('Chat error:', error);
      res.status(500).json({
        error: 'Failed to process message',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Get conversation history (placeholder)
  router.get('/history/:conversationId', async (req: Request, res: Response) => {
    try {
      const { conversationId } = req.params;
      // In a real app, you'd fetch from a database
      res.json({ messages: [] });
    } catch (error) {
      res.status(500).json({ error: 'Failed to fetch conversation history' });
    }
  });

  return router;
}

function extractEntityNames(message: string): string[] {
  // Simple entity extraction - in production, use NLP libraries
  const words = message.toLowerCase()
    .replace(/[^\w\s]/g, ' ')
    .split(/\s+/)
    .filter(word => word.length > 2);

  // Look for capitalized words and common entity patterns
  const capitalizedWords = message.match(/\b[A-Z][a-z]+\b/g) || [];
  const allWords = [...words, ...capitalizedWords];

  return [...new Set(allWords)].slice(0, 5); // Limit to 5 entities
}

function generateResponse(message: string, entities: any[], history: ChatMessage[]): string {
  const lowerMessage = message.toLowerCase();

  if (entities.length === 0) {
    return "I'd be happy to help you explore the knowledge graph! Could you provide more specific details about what you're looking for?";
  }

  const entityNames = entities.map(e => e.name).join(', ');

  if (lowerMessage.includes('feud') || lowerMessage.includes('conflict') || lowerMessage.includes('dispute')) {
    return `I found information about ${entityNames}. Based on the knowledge graph, there appears to be a relationship or interaction between these entities. Let me show you the related information and connections.`;
  }

  if (lowerMessage.includes('who') || lowerMessage.includes('what is')) {
    return `I found ${entityNames} in the knowledge graph. These entities have various connections and properties. Click on any of the images to explore their relationships further.`;
  }

  if (lowerMessage.includes('relationship') || lowerMessage.includes('connected')) {
    return `I can see connections involving ${entityNames}. The knowledge graph shows several relationships between these entities. Explore the visual panel to see how they're connected.`;
  }

  return `I found information about ${entityNames} in the knowledge graph. These entities have interesting connections and properties. You can explore their relationships by clicking on the images in the right panel.`;
}

function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}
