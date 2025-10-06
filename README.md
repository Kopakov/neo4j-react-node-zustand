# Neo4j Chatbot with Interactive Entity Visualization

A modern React-based chatbot application powered by Neo4j that allows users to explore knowledge graphs through natural language queries and interactive entity visualization.

## Features

- 🤖 **Intelligent Chatbot**: Natural language processing for knowledge graph queries
- 🎨 **Interactive Entity Panel**: Visual exploration of entities and relationships
- 🔍 **Dynamic Graph Navigation**: Click entities to explore their connections
- 📱 **Responsive Design**: Modern UI with TailwindCSS and Framer Motion
- ⚡ **Real-time Updates**: Live entity discovery and relationship mapping
- 🔒 **Secure Queries**: Parameterized Cypher queries with safety checks

## Tech Stack

### Frontend
- **React 18** with TypeScript
- **Zustand** for state management
- **TailwindCSS** for styling
- **Framer Motion** for animations
- **Vite** for build tooling
- **Axios** for API calls

### Backend
- **Node.js** with Express
- **Neo4j Driver** for database connectivity
- **TypeScript** for type safety
- **CORS** and **Helmet** for security

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Neo4j database (local or cloud)
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd neo4j-react-node-zustand
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Set up environment variables**
   ```bash
   cd server
   cp env.example .env
   ```
   
   Edit `.env` with your Neo4j credentials:
   ```env
   NEO4J_URI=bolt://localhost:7687
   NEO4J_USERNAME=neo4j
   NEO4J_PASSWORD=your_password
   PORT=3001
   NODE_ENV=development
   ```

4. **Set up Neo4j database**
   
   Connect to your Neo4j instance and run the sample data script:
   ```cypher
   // Create sample music industry data
   CREATE (cardi:Artist {name: "Cardi B", type: "Artist", imageUrl: "https://via.placeholder.com/150/FF6B6B/FFFFFF?text=Cardi+B"})
   CREATE (nicki:Artist {name: "Nicki Minaj", type: "Artist", imageUrl: "https://via.placeholder.com/150/4ECDC4/FFFFFF?text=Nicki"})
   CREATE (migos:Artist {name: "Migos", type: "Artist", imageUrl: "https://via.placeholder.com/150/45B7D1/FFFFFF?text=Migos"})
   CREATE (offset:Artist {name: "Offset", type: "Artist", imageUrl: "https://via.placeholder.com/150/96CEB4/FFFFFF?text=Offset"})
   
   CREATE (atlantic:Label {name: "Atlantic Records", type: "Label", imageUrl: "https://via.placeholder.com/150/FFEAA7/FFFFFF?text=Atlantic"})
   CREATE (republic:Label {name: "Republic Records", type: "Label", imageUrl: "https://via.placeholder.com/150/DDA0DD/FFFFFF?text=Republic"})
   
   CREATE (feud:Event {name: "Cardi B vs Nicki Minaj Feud", type: "Event", description: "Public feud between the two rappers"})
   CREATE (collab:Event {name: "Migos Collaboration", type: "Event", description: "Collaboration between artists"})
   
   // Create relationships
   CREATE (cardi)-[:SIGNED_TO]->(atlantic)
   CREATE (nicki)-[:SIGNED_TO]->(republic)
   CREATE (cardi)-[:FEUDED_WITH]->(nicki)
   CREATE (nicki)-[:FEUDED_WITH]->(cardi)
   CREATE (cardi)-[:COLLABORATED_WITH]->(migos)
   CREATE (cardi)-[:MARRIED_TO]->(offset)
   CREATE (offset)-[:MEMBER_OF]->(migos)
   CREATE (migos)-[:SIGNED_TO]->(atlantic)
   ```

5. **Start the development servers**
   ```bash
   npm run dev
   ```

   This will start:
   - Backend server on http://localhost:3001
   - Frontend development server on http://localhost:5173

6. **Open the application**
   
   Navigate to http://localhost:5173 in your browser.

## Usage

### Basic Chat Interface

1. **Ask Questions**: Type natural language questions about the knowledge graph
2. **Explore Entities**: The right panel shows discovered entities with images
3. **Click to Explore**: Click any entity to see its relationships
4. **Navigate Connections**: Discover new entities through the graph

### Example Queries

- "What was the feud between Cardi B and Nicki Minaj about?"
- "Who are the most connected artists?"
- "Show me all the record labels"
- "What events happened in the music industry?"

### Entity Panel Features

- **Primary Entities**: Main entities found in your query
- **Related Entities**: 1-hop connections from primary entities
- **Entity Details**: Click to see properties and relationships
- **Visual Navigation**: Click any entity to explore its connections

## Project Structure

```
neo4j-react-node-zustand/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API services
│   │   ├── store/          # Zustand store
│   │   └── types/          # TypeScript types
│   └── package.json
├── server/                 # Node.js backend
│   ├── routes/             # Express routes
│   ├── services/           # Neo4j service
│   └── package.json
└── package.json           # Root package.json
```

## API Endpoints

### Chat
- `POST /api/chat/message` - Send a message to the chatbot
- `GET /api/chat/history/:id` - Get conversation history

### Entities
- `GET /api/entities/:id` - Get entity with relationships
- `GET /api/entities/search/:query` - Search entities
- `GET /api/entities/random` - Get random entities
- `POST /api/entities/query` - Execute custom Cypher query

### Health
- `GET /api/health` - Check server and Neo4j connection status

## Customization

### Adding New Entity Types

1. **Update the backend** to handle new entity types in `neo4jService.ts`
2. **Add icons** for new types in `EntityCard.tsx`
3. **Update types** in `types/index.ts` if needed

### Styling

- **Colors**: Modify `tailwind.config.js` for custom color schemes
- **Components**: Update individual component files for styling changes
- **Animations**: Adjust Framer Motion animations in components

### Query Processing

- **Entity Extraction**: Modify `extractEntityNames()` in `chatRoutes.ts`
- **Response Generation**: Update `generateResponse()` for custom logic
- **Safety Checks**: Add more patterns to `dangerousPatterns` in `entityRoutes.ts`

## Security Considerations

- All Cypher queries are parameterized to prevent injection
- Dangerous operations (CREATE, DELETE, etc.) are blocked
- CORS is configured for development and production
- Input validation on all API endpoints

## Performance Optimization

- **Entity Caching**: Consider implementing Redis for entity caching
- **Query Optimization**: Use Neo4j query profiling for complex queries
- **Image Optimization**: Implement lazy loading for entity images
- **Bundle Splitting**: Use React.lazy() for code splitting

## Troubleshooting

### Common Issues

1. **Neo4j Connection Failed**
   - Check Neo4j is running
   - Verify credentials in `.env`
   - Ensure firewall allows connection

2. **No Entities Found**
   - Verify sample data is loaded
   - Check entity extraction logic
   - Review Neo4j query logs

3. **Frontend Not Loading**
   - Check if backend is running on port 3001
   - Verify proxy configuration in `vite.config.ts`
   - Check browser console for errors

### Debug Mode

Enable debug logging by setting `NODE_ENV=development` in your `.env` file.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For questions or issues:
- Check the troubleshooting section
- Review the API documentation
- Open an issue on GitHub

---

Built with ❤️ using React, Neo4j, and modern web technologies.
