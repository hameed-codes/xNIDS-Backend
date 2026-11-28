import 'dotenv/config';

const env = {
    port: process.env.PORT || 5000,
    nodeEnv: process.env.NODE_ENV || 'develpoment',
    databaseUrl: process.env.DATABASE_URL
}

export default env;