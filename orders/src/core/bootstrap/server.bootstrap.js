import express from "express";

export class ServerBootstrap {
  static instance = null;

  constructor() {
    this.app = null;
    this.server = null;
  }

  static getInstance() {
    if (!this.instance) {
      this.instance = new ServerBootstrap();
    }
    return this.instance;
  }

  /**
   * Initializes and configures the Express application
   * @returns {express.Application} The configured Express application
   */
  initializeApp() {
    if (this.app) {
      return this.app;
    }

    this.app = express();
    
    // Middlewares 
    this.app.use(express.json({ limit: '10mb' }));
    this.app.use(express.urlencoded({ extended: true }));
    
    // Middleware de logging
    this.app.use((req, res, next) => {
      console.log(`📝 ${new Date().toISOString()} - ${req.method} ${req.path}`);
      next();
    });

    // Health check endpoint
    this.app.get('/health', (req, res) => {
      res.status(200).json({
        status: 'OK',
        service: 'orders-service',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
      });
    });

    // Error handling middleware
    this.app.use((err, req, res, next) => {
      console.error(`❌ Error en ${req.method} ${req.path}:`, err);
      res.status(500).json({
        error: 'Internal Server Error',
        message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
      });
    });

    console.log("✅ Aplicación Express inicializada");
    return this.app;
  }

  /**
   * Inicia el servidor en el puerto especificado
   * @param {number} port - Puerto en el que iniciar el servidor
   * @param {Function} callback - Callback a ejecutar cuando el servidor esté listo
   * @returns {Promise<Server>} El servidor HTTP
   */
  async start(port = 4000, callback) {
    if (this.server) {
      console.log(`ℹ️ Servidor ya está ejecutándose en puerto ${port}`);
      return this.server;
    }

    if (!this.app) {
      this.initializeApp();
    }

    return new Promise((resolve, reject) => {
      try {
        this.server = this.app.listen(port, () => {
          console.log(`🚀 Servidor iniciado en puerto ${port}`);
          if (callback) callback();
          resolve(this.server);
        });

        this.server.on('error', (error) => {
          console.error(`❌ Error iniciando servidor:`, error);
          reject(error);
        });

      } catch (error) {
        console.error(`❌ Error configurando servidor:`, error);
        reject(error);
      }
    });
  }

  /**
   * Stops the server gracefully
   * @returns {Promise<void>}
   */
  async stop() {
    if (!this.server) {
      console.log("ℹ️ Server not running");
      return;
    }

    return new Promise((resolve) => {
      this.server.close(() => {
        console.log("✅ Servidor detenido correctamente");
        this.server = null;
        resolve();
      });
    });
  }

  /**
   * Gets the Express application (must be initialized)
   * @returns {express.Application}
   */
  getApp() {
    if (!this.app) {
      throw new Error("Application not initialized. Call initializeApp() first.");
    }
    return this.app;
  }

  /**
   * Gets the HTTP server (must be started)
   * @returns {Server}
   */
  getServer() {
    if (!this.server) {
      throw new Error("Server not started. Call start() first.");
    }
    return this.server;
  }
}
