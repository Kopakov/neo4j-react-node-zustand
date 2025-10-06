import { Router, Request, Response } from 'express';
import { Neo4jService } from '../services/neo4jService';

export function entityRoutes(neo4jService: Neo4jService): Router {
  const router = Router();

  // Get entity by ID with relationships
  router.get('/:id', async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const { limit = 20 } = req.query;

      const graphData = await neo4jService.getEntityRelationships(
        id,
        parseInt(limit as string)
      );

      res.json(graphData);
    } catch (error) {
      console.error('Entity fetch error:', error);
      res.status(500).json({
        error: 'Failed to fetch entity',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Search entities
  router.get('/search/:query', async (req: Request, res: Response) => {
    try {
      const { query } = req.params;
      const { limit = 10 } = req.query;

      const entities = await neo4jService.searchEntities(
        query,
        parseInt(limit as string)
      );

      res.json({ entities });
    } catch (error) {
      console.error('Entity search error:', error);
      res.status(500).json({
        error: 'Failed to search entities',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Get random entities for discovery
  router.get('/random', async (req: Request, res: Response) => {
    try {
      const { limit = 10 } = req.query;

      const entities = await neo4jService.getRandomEntities(
        parseInt(limit as string)
      );

      res.json({ entities });
    } catch (error) {
      console.error('Random entities error:', error);
      res.status(500).json({
        error: 'Failed to fetch random entities',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  // Execute custom Cypher query (with safety checks)
  router.post('/query', async (req: Request, res: Response) => {
    try {
      const { query, parameters = {} } = req.body;

      if (!query || typeof query !== 'string') {
        return res.status(400).json({ error: 'Query is required' });
      }

      // Basic safety checks - in production, use a query parser/validator
      const dangerousPatterns = [
        /CREATE/i,
        /DELETE/i,
        /DROP/i,
        /REMOVE/i,
        /SET/i,
        /MERGE/i,
        /DETACH/i
      ];

      const isDangerous = dangerousPatterns.some(pattern => pattern.test(query));
      if (isDangerous) {
        return res.status(400).json({
          error: 'Query contains potentially dangerous operations. Only READ operations are allowed.'
        });
      }

      const result = await neo4jService.getEntitiesByQuery(query, parameters);
      res.json(result);
    } catch (error) {
      console.error('Custom query error:', error);
      res.status(500).json({
        error: 'Failed to execute query',
        message: error instanceof Error ? error.message : 'Unknown error'
      });
    }
  });

  return router;
}
