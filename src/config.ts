import dotenv from 'dotenv';
import { ApiConfig } from './types/config.type';

function initConfig(): ApiConfig {
    dotenv.config();

    const isProduction = process.env.NODE_ENV === 'production';
    const wsApiAccessKey = process.env.WEATHERSTACK_API_ACCESS_KEY;

    if (isProduction && (!wsApiAccessKey || wsApiAccessKey.trim() === '')) {
        throw new Error('WEATHERSTACK_API_ACCESS_KEY is required in production. Set it in your environment.');
    }

    return {
        port: Number(process.env.PORT) || 3000,
        wsApiAccessKey: wsApiAccessKey?.trim() || 'abc123',
        mongoHostname: process.env.MONGO_HOSTNAME || 'localhost',
        mongoPort: Number(process.env.MONGO_PORT) || 27017,
        mongoDbName: process.env.MONGO_DBNAME || 'propertydb'
    };
}

export const config: ApiConfig = initConfig();
