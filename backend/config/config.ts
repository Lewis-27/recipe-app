import dotenv from 'dotenv'

dotenv.config()

interface Config {
  port: number;
  nodeEnv: string;
}

const config: Config = {
  port: Number(process.env.PORT) || 5000,
  nodeEnv: process.env.NODE_ENV || 'development'
}

interface DBCredentials {
  user: string;
  password: string;
  host: string;
  port: number;
  database: string;
}

export const dbCredentials:DBCredentials = {
  user: process.env.PGUSER || 'unknown',
  password: process.env.PGPASSWORD || 'unknown',
  host: process.env.PGHOST || 'localhost',
  port: Number(process.env.PGPORT) || 5432,
  database: process.env.PGDATABASE || 'unknown'
}

export interface Recipe {
  id: number;
  name: string;
  ingredients: string;
  directions: string;
}

export interface RecipeBody {
  name: string;
  ingredients: string;
  directions: string;
}

export default config