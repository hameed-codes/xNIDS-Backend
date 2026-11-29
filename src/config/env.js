import 'dotenv/config';

const env = {
    port: process.env.PORT || 5000,
    nodeEnv: process.env.NODE_ENV || 'develpoment',
    databaseUrl: process.env.DATABASE_URL,
    jwtSecret: process.env.JWT_SECRET,
    jwtExpiresIn: process.env.JWT_EXPIRES_IN || '8h',
    adminUsername: process.env.ADMIN_USERNAME,
    adminEmail: process.env.ADMIN_EMAIL,
    adminPassword: process.env.ADMIN_PASSWORD,
    ingestApiKey: process.env.INGEST_API_KEY,
    clientOrigin: process.env.CLIENT_ORIGIN || 'http://localhost:5173'
}

if (!env.databaseUrl || !env.jwtSecret || !env.ingestApiKey) {
  throw new Error('Missing required environment variables');
}

export default env;