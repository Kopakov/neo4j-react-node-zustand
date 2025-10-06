// Neo4j Sample Data for Music Industry Knowledge Graph
// Run this script in Neo4j Browser or Cypher Shell

// Clear existing data (optional)
// MATCH (n) DETACH DELETE n;

// Create Artists
CREATE (cardi:Artist {
  name: "Cardi B", 
  type: "Artist", 
  imageUrl: "https://via.placeholder.com/150/FF6B6B/FFFFFF?text=Cardi+B",
  genre: "Hip-Hop",
  debutYear: 2017,
  followers: 150000000
})

CREATE (nicki:Artist {
  name: "Nicki Minaj", 
  type: "Artist", 
  imageUrl: "https://via.placeholder.com/150/4ECDC4/FFFFFF?text=Nicki",
  genre: "Hip-Hop",
  debutYear: 2009,
  followers: 180000000
})

CREATE (migos:Artist {
  name: "Migos", 
  type: "Artist", 
  imageUrl: "https://via.placeholder.com/150/45B7D1/FFFFFF?text=Migos",
  genre: "Hip-Hop",
  debutYear: 2011,
  followers: 50000000
})

CREATE (offset:Artist {
  name: "Offset", 
  type: "Artist", 
  imageUrl: "https://via.placeholder.com/150/96CEB4/FFFFFF?text=Offset",
  genre: "Hip-Hop",
  debutYear: 2011,
  followers: 25000000
})

CREATE (quavo:Artist {
  name: "Quavo", 
  type: "Artist", 
  imageUrl: "https://via.placeholder.com/150/FFEAA7/FFFFFF?text=Quavo",
  genre: "Hip-Hop",
  debutYear: 2011,
  followers: 20000000
})

CREATE (takeoff:Artist {
  name: "Takeoff", 
  type: "Artist", 
  imageUrl: "https://via.placeholder.com/150/DDA0DD/FFFFFF?text=Takeoff",
  genre: "Hip-Hop",
  debutYear: 2011,
  followers: 15000000
})

CREATE (drake:Artist {
  name: "Drake", 
  type: "Artist", 
  imageUrl: "https://via.placeholder.com/150/98D8C8/FFFFFF?text=Drake",
  genre: "Hip-Hop",
  debutYear: 2006,
  followers: 200000000
})

CREATE (travis:Artist {
  name: "Travis Scott", 
  type: "Artist", 
  imageUrl: "https://via.placeholder.com/150/F7DC6F/FFFFFF?text=Travis",
  genre: "Hip-Hop",
  debutYear: 2012,
  followers: 120000000
})

// Create Record Labels
CREATE (atlantic:Label {
  name: "Atlantic Records", 
  type: "Label", 
  imageUrl: "https://via.placeholder.com/150/FFEAA7/FFFFFF?text=Atlantic",
  founded: 1947,
  headquarters: "New York"
})

CREATE (republic:Label {
  name: "Republic Records", 
  type: "Label", 
  imageUrl: "https://via.placeholder.com/150/DDA0DD/FFFFFF?text=Republic",
  founded: 1995,
  headquarters: "New York"
})

CREATE (quality:Label {
  name: "Quality Control Music", 
  type: "Label", 
  imageUrl: "https://via.placeholder.com/150/85C1E9/FFFFFF?text=QC",
  founded: 2013,
  headquarters: "Atlanta"
})

// Create Events
CREATE (feud:Event {
  name: "Cardi B vs Nicki Minaj Feud", 
  type: "Event", 
  description: "Public feud between the two rappers that escalated in 2018",
  date: "2018-09-07",
  location: "New York Fashion Week"
})

CREATE (collab:Event {
  name: "Migos Collaboration", 
  type: "Event", 
  description: "Collaboration between Cardi B and Migos on various tracks",
  date: "2017-06-16",
  location: "Recording Studio"
})

CREATE (awards:Event {
  name: "BET Awards 2018", 
  type: "Event", 
  description: "Awards show where the feud became public",
  date: "2018-06-24",
  location: "Los Angeles"
})

CREATE (fashion:Event {
  name: "New York Fashion Week", 
  type: "Event", 
  description: "Fashion event where altercation occurred",
  date: "2018-09-07",
  location: "New York"
})

// Create Songs
CREATE (bodak:Song {
  name: "Bodak Yellow", 
  type: "Song", 
  imageUrl: "https://via.placeholder.com/150/FF6B6B/FFFFFF?text=Bodak",
  releaseDate: "2017-06-16",
  chartPosition: 1
})

CREATE (motor:Song {
  name: "MotorSport", 
  type: "Song", 
  imageUrl: "https://via.placeholder.com/150/4ECDC4/FFFFFF?text=Motor",
  releaseDate: "2017-10-27",
  chartPosition: 6
})

CREATE (miguel:Song {
  name: "I Like It", 
  type: "Song", 
  imageUrl: "https://via.placeholder.com/150/45B7D1/FFFFFF?text=Like+It",
  releaseDate: "2018-05-25",
  chartPosition: 1
})

// Create Relationships - Record Label Signings
CREATE (cardi)-[:SIGNED_TO {since: 2017}]->(atlantic)
CREATE (nicki)-[:SIGNED_TO {since: 2009}]->(republic)
CREATE (migos)-[:SIGNED_TO {since: 2013}]->(quality)
CREATE (drake)-[:SIGNED_TO {since: 2009}]->(republic)
CREATE (travis)-[:SIGNED_TO {since: 2012}]->(republic)

// Create Relationships - Group Memberships
CREATE (offset)-[:MEMBER_OF {role: "Rapper"}]->(migos)
CREATE (quavo)-[:MEMBER_OF {role: "Rapper"}]->(migos)
CREATE (takeoff)-[:MEMBER_OF {role: "Rapper"}]->(migos)

// Create Relationships - Feuds
CREATE (cardi)-[:FEUDED_WITH {startDate: "2018-09-07", reason: "Fashion Week altercation"}]->(nicki)
CREATE (nicki)-[:FEUDED_WITH {startDate: "2018-09-07", reason: "Fashion Week altercation"}]->(cardi)

// Create Relationships - Collaborations
CREATE (cardi)-[:COLLABORATED_WITH {song: "MotorSport", year: 2017}]->(migos)
CREATE (migos)-[:COLLABORATED_WITH {song: "MotorSport", year: 2017}]->(cardi)
CREATE (cardi)-[:COLLABORATED_WITH {song: "I Like It", year: 2018}]->(drake)
CREATE (drake)-[:COLLABORATED_WITH {song: "I Like It", year: 2018}]->(cardi)

// Create Relationships - Personal
CREATE (cardi)-[:MARRIED_TO {married: "2017-09-20"}]->(offset)
CREATE (offset)-[:MARRIED_TO {married: "2017-09-20"}]->(cardi)

// Create Relationships - Song Releases
CREATE (cardi)-[:RELEASED]->(bodak)
CREATE (cardi)-[:RELEASED]->(miguel)
CREATE (cardi)-[:RELEASED]->(motor)
CREATE (migos)-[:RELEASED]->(motor)

// Create Relationships - Event Participation
CREATE (cardi)-[:PARTICIPATED_IN]->(feud)
CREATE (nicki)-[:PARTICIPATED_IN]->(feud)
CREATE (cardi)-[:PARTICIPATED_IN]->(collab)
CREATE (migos)-[:PARTICIPATED_IN]->(collab)
CREATE (cardi)-[:PARTICIPATED_IN]->(awards)
CREATE (nicki)-[:PARTICIPATED_IN]->(awards)
CREATE (cardi)-[:PARTICIPATED_IN]->(fashion)
CREATE (nicki)-[:PARTICIPATED_IN]->(fashion)

// Create Relationships - Influences
CREATE (cardi)-[:INFLUENCED_BY]->(nicki)
CREATE (cardi)-[:INFLUENCED_BY]->(drake)
CREATE (migos)-[:INFLUENCED_BY]->(drake)
CREATE (travis)-[:INFLUENCED_BY]->(drake)

// Create Relationships - Friendships
CREATE (cardi)-[:FRIENDS_WITH]->(drake)
CREATE (drake)-[:FRIENDS_WITH]->(cardi)
CREATE (migos)-[:FRIENDS_WITH]->(travis)
CREATE (travis)-[:FRIENDS_WITH]->(migos)

// Create some additional entities for richer exploration
CREATE (kanye:Artist {
  name: "Kanye West", 
  type: "Artist", 
  imageUrl: "https://via.placeholder.com/150/FF9FF3/FFFFFF?text=Kanye",
  genre: "Hip-Hop",
  debutYear: 1996,
  followers: 30000000
})

CREATE (kim:Person {
  name: "Kim Kardashian", 
  type: "Person", 
  imageUrl: "https://via.placeholder.com/150/F8B500/FFFFFF?text=Kim",
  occupation: "Reality TV Star"
})

CREATE (kanye)-[:MARRIED_TO {married: "2014-05-24", divorced: "2021-02-19"}]->(kim)
CREATE (kim)-[:MARRIED_TO {married: "2014-05-24", divorced: "2021-02-19"}]->(kanye)
CREATE (kanye)-[:SIGNED_TO {since: 2002}]->(republic)

// Add some random connections to make the graph more interesting
CREATE (cardi)-[:MENTIONED_IN_SONG]->(nicki)
CREATE (nicki)-[:MENTIONED_IN_SONG]->(cardi)
CREATE (cardi)-[:INSPIRED_BY]->(kanye)
CREATE (migos)-[:INSPIRED_BY]->(kanye)

// Create indexes for better performance
CREATE INDEX artist_name IF NOT EXISTS FOR (a:Artist) ON (a.name);
CREATE INDEX label_name IF NOT EXISTS FOR (l:Label) ON (l.name);
CREATE INDEX event_name IF NOT EXISTS FOR (e:Event) ON (e.name);
CREATE INDEX song_name IF NOT EXISTS FOR (s:Song) ON (s.name);

// Return some sample data to verify
MATCH (n) 
RETURN n 
LIMIT 10;
