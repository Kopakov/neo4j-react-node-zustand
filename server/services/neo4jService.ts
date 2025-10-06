import neo4j, { Driver, Session } from 'neo4j-driver';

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

export class Neo4jService {
  private driver: Driver | null = null;
  private isConnectedFlag = false;

  constructor() {
    const uri = process.env.NEO4J_URI || 'bolt://localhost:7687';
    const username = process.env.NEO4J_USERNAME || 'neo4j';
    const password = process.env.NEO4J_PASSWORD || 'password';

    try {
      this.driver = neo4j.driver(uri, neo4j.auth.basic(username, password));
      console.log('Neo4j driver initialized');
    } catch (error) {
      console.error('Failed to initialize Neo4j driver:', error);
    }
  }

  async connect(): Promise<boolean> {
    if (!this.driver) {
      console.error('Driver not initialized');
      return false;
    }

    try {
      await this.driver.verifyConnectivity();
      this.isConnectedFlag = true;
      console.log('✅ Connected to Neo4j');
      return true;
    } catch (error) {
      console.error('❌ Failed to connect to Neo4j:', error);
      this.isConnectedFlag = false;
      return false;
    }
  }

  isConnected(): boolean {
    return this.isConnectedFlag;
  }

  async close(): Promise<void> {
    if (this.driver) {
      await this.driver.close();
      this.isConnectedFlag = false;
      console.log('Neo4j connection closed');
    }
  }

  async runQuery(query: string, parameters: Record<string, any> = {}): Promise<any[]> {
    if (!this.driver) {
      throw new Error('Neo4j driver not initialized');
    }

    const session = this.driver.session();
    try {
      const result = await session.run(query, parameters);
      return result.records.map(record => record.toObject());
    } catch (error) {
      console.error('Neo4j query error:', error);
      throw error;
    } finally {
      await session.close();
    }
  }

  async getEntitiesByQuery(query: string, parameters: Record<string, any> = {}): Promise<GraphData> {
    const records = await this.runQuery(query, parameters);

    const entities: Entity[] = [];
    const relationships: Relationship[] = [];
    const entityMap = new Map<string, Entity>();

    for (const record of records) {
      // Extract nodes
      Object.values(record).forEach(value => {
        if (value && typeof value === 'object' && 'identity' in value && 'labels' in value) {
          const node = value as any;
          const entityId = node.identity.toString();

          if (!entityMap.has(entityId)) {
            const entity: Entity = {
              id: entityId,
              name: node.properties.name || node.properties.title || `Entity ${entityId}`,
              type: node.labels[0] || 'Unknown',
              imageUrl: node.properties.imageUrl || node.properties.image || node.properties.photo,
              properties: node.properties
            };
            entityMap.set(entityId, entity);
            entities.push(entity);
          }
        }
      });

      // Extract relationships
      Object.values(record).forEach(value => {
        if (value && typeof value === 'object' && 'identity' in value && 'type' in value && 'start' in value && 'end' in value) {
          const rel = value as any;
          const startEntity = entityMap.get(rel.start.toString());
          const endEntity = entityMap.get(rel.end.toString());

          if (startEntity && endEntity) {
            relationships.push({
              id: rel.identity.toString(),
              type: rel.type,
              startNode: startEntity,
              endNode: endEntity,
              properties: rel.properties || {}
            });
          }
        }
      });
    }

    return { entities, relationships };
  }

  async searchEntities(searchTerm: string, limit: number = 10): Promise<Entity[]> {
    const query = `
      MATCH (n)
      WHERE toLower(n.name) CONTAINS toLower($searchTerm)
         OR toLower(n.title) CONTAINS toLower($searchTerm)
      RETURN n
      LIMIT $limit
    `;

    const records = await this.runQuery(query, { searchTerm, limit });
    return records.map(record => {
      const node = record.n;
      return {
        id: node.identity.toString(),
        name: node.properties.name || node.properties.title || `Entity ${node.identity}`,
        type: node.labels[0] || 'Unknown',
        imageUrl: node.properties.imageUrl || node.properties.image || node.properties.photo,
        properties: node.properties
      };
    });
  }

  async getEntityRelationships(entityId: string, limit: number = 20): Promise<GraphData> {
    const query = `
      MATCH (n)-[r]-(m)
      WHERE id(n) = $entityId
      RETURN n, r, m
      LIMIT $limit
    `;

    return await this.getEntitiesByQuery(query, { entityId: parseInt(entityId), limit });
  }

  async getRandomEntities(limit: number = 10): Promise<Entity[]> {
    const query = `
      MATCH (n)
      WHERE n.name IS NOT NULL OR n.title IS NOT NULL
      RETURN n
      ORDER BY rand()
      LIMIT $limit
    `;

    const records = await this.runQuery(query, { limit });
    return records.map(record => {
      const node = record.n;
      return {
        id: node.identity.toString(),
        name: node.properties.name || node.properties.title || `Entity ${node.identity}`,
        type: node.labels[0] || 'Unknown',
        imageUrl: node.properties.imageUrl || node.properties.image || node.properties.photo,
        properties: node.properties
      };
    });
  }
}
