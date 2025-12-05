import dotenv from "dotenv"
dotenv.config()

/**
 * @desc For development you must host the index.html (client) to a port.
 * The backend is configured to accept requests from the port defined in the
 * FRONTEND_PORT environment variable (defaulting to 5500 for vscode live server extension).
 * Ensure this value matches your frontend server port if using a different method.
 */
const DEV_PORT = process.env.FRONTEND_PORT || '5500';

let allowedOrigins;
let clientUrl;

if (process.env.NODE_ENV !== "production") {
    allowedOrigins = [
        `http://localhost:${DEV_PORT}`,
        `http://127.0.0.1:${DEV_PORT}`
    ];

    clientUrl = `http://localhost:${DEV_PORT} (or 127.0.0.1)`;
} else {
    const productionUrl = 'https://zenpedia.netlify.app';
    allowedOrigins = [productionUrl];
    clientUrl = productionUrl;
};

/**
 * @desc    Cors options utilizing the allowedOrigins logic
 */

const corsOptions = {
    origin: (origin, callback) => {
        if (!origin) return callback(null, true);

        if (allowedOrigins.includes(origin)) {
            callback(null, true);
        } else {
            callback(new Error(`Not allowed by CORS. Origin: ${origin}`), false);
        }
    },
    methods: ['GET', 'POST', 'OPTIONS', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'X-Requested-With', 'Authorization'],
    // credentials: true,
};

const config = {
    port: process.env.PORT || 3000,
    nodeEnv: process.env.NODE_ENV || "development",
    client: clientUrl,
    corsOptions: corsOptions,
};

export default config;