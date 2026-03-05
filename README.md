# VeloX - Node Server 

The `node-server` acts as the main API gateway and primary backend for the VeloX platform. It handles the user-facing operations, ensuring secure and fast communication between the client frontend and our AI microservices.

## Features
* **User Authentication & Authorization:** Secure login and user registration.
* **Source Management:** Handles file uploads and parses documents before sending them to the Python engine for embedding.
* **API Gateway:** Routes to upsert documents to `pinecone` vector database, to create Q&A with the [**`python-server`**](https://github.com/veloX-AI-org/python-server).
* **Database Integration:** Manages user metadata, source histories, and chat conversations.

## Getting Started

### Installation
1. Clone the repository:

   ```bash
   git clone [https://github.com/your-org/node-server.git](https://github.com/your-org/node-server.git)
   cd node-server
   ```

2. Install Dependencies:
    
   ```bash
   npm install
   ```

3. Set up your `.env` file.

4. Start server

   ```bash
   npm start
   ```

That's it! Now start working on it. If you did like to contribute, please open an issue and start working on it.

## Author
~Ankit Ahirwar