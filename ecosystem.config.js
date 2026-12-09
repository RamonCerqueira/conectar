module.exports = {
  apps: [
    {
      name: "conectar-backend",
      script: "dist/main.js",
      cwd: "./apps/backend",
      env: {
        NODE_ENV: "production",
        PORT: 5101,
        BACKEND_PORT: 5101,
        HOST: "127.0.0.1"
      }
    },
    {
      name: "conectar-frontend",
      script: "node_modules/next/dist/bin/next",
      args: "start --hostname 127.0.0.1 --port 5202",
      cwd: "./apps/frontend",
      env: {
        NODE_ENV: "production"
      }
    },
    {
      name: "conectar-landingpage",
      script: "node_modules/next/dist/bin/next",
      args: "start --hostname 127.0.0.1 --port 5303",
      cwd: "./apps/landingpage",
      env: {
        NODE_ENV: "production"
      }
    },
    {
      name: "conectar-ai-service",
      script: "node",
      args: "index.js",
      cwd: "./apps/ai-service",
      env: {
        NODE_ENV: "production",
        PORT: 8003
      }
    },
    {
      name: "conectar-whatsapp-service",
      script: "node",
      args: "index.js",
      cwd: "./apps/whatsapp-service",
      env: {
        NODE_ENV: "production",
        PORT: 8002
      }
    }
  ]
};
