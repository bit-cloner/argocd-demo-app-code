const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Environment variables
const SERVICE_NAME = process.env.SERVICE_NAME || 'unknown-service';
const CLUSTER_COLOR = process.env.CLUSTER_COLOR || 'unknown-cluster';
const SERVICE_VERSION = process.env.SERVICE_VERSION || '1.0.0';

// Middleware for logging
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
    next();
});

// Root endpoint - returns service info
app.get('/', (req, res) => {
    res.json({
        service: SERVICE_NAME,
        cluster: CLUSTER_COLOR,
        version: SERVICE_VERSION,
        message: `Hello from ${SERVICE_NAME} running on ${CLUSTER_COLOR} cluster!`,
        timestamp: new Date().toISOString()
    });
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({
        status: 'healthy',
        service: SERVICE_NAME,
        cluster: CLUSTER_COLOR,
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// Info endpoint - detailed information
app.get('/info', (req, res) => {
    res.json({
        service: {
            name: SERVICE_NAME,
            version: SERVICE_VERSION,
            cluster: CLUSTER_COLOR
        },
        environment: {
            nodeVersion: process.version,
            platform: process.platform,
            uptime: process.uptime(),
            memory: process.memoryUsage()
        },
        request: {
            headers: req.headers,
            hostname: req.hostname,
            ip: req.ip,
            path: req.path
        },
        timestamp: new Date().toISOString()
    });
});

// Start server
app.listen(port, '0.0.0.0', () => {
    console.log(`========================================`);
    console.log(`${SERVICE_NAME} started successfully!`);
    console.log(`Cluster: ${CLUSTER_COLOR}`);
    console.log(`Version: ${SERVICE_VERSION}`);
    console.log(`Port: ${port}`);
    console.log(`========================================`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
    console.log('SIGTERM signal received: closing HTTP server');
    process.exit(0);
});

process.on('SIGINT', () => {
    console.log('SIGINT signal received: closing HTTP server');
    process.exit(0);
});
