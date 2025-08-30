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
   * Inicializa y configura la aplicación Express
   * @returns {express.Application} La aplicación Express configurada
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
        service: 'inventory-service',
        timestamp: new Date().toISOString(),
        uptime: process.uptime()
      });
    });

    // Middleware de manejo de errores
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
   * Detiene el servidor de forma limpia
   * @returns {Promise<void>}
   */
  async stop() {
    if (!this.server) {
      console.log("ℹ️ El servidor no está ejecutándose");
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
   * Obtiene la aplicación Express (debe estar inicializada)
   * @returns {express.Application}
   */
  getApp() {
    if (!this.app) {
      throw new Error("Aplicación no inicializada. Llama a initializeApp() primero.");
    }
    return this.app;
  }

  /**
   * Obtiene el servidor HTTP (debe estar iniciado)
   * @returns {Server}
   */
  getServer() {
    if (!this.server) {
      throw new Error("Servidor no iniciado. Llama a start() primero.");
    }
    return this.server;
  }
}
