import { DataSource } from 'typeorm';
import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import 'dotenv/config'; // ✅ এই লাইনটি যোগ করো


// const typeConfig = {};

export const typeOrmConfig = registerAs(
  'database',
  (): TypeOrmModuleOptions => ({
    type: 'postgres',
    host: process.env.DATABASE_HOST ?? 'localhost',
    port: parseInt(process.env.DATABASE_PORT ?? '5432'),
    username: process.env.DATABASE_USER ?? 'postgres',
    password: process.env.DATABASE_PASSWORD ?? 'postgres',
    database: process.env.DATABASE_NAME ?? 'tasks',
    entities: [__dirname + '/../core/entities/**/*.entity{.ts,.js}'],
    migrations: [__dirname + '/../core/migrations/**/*{.ts,.js}'],
    // synchronize: Boolean(process.env.DB_SYNC ?? false),
    synchronize: false,
    // cli: {
    //   migrationsDir: 'src/migrations',
    // },
  }),
);

console.log(process.env.DATABASE_PORT);

export const dataSource = new DataSource({
  type: 'postgres',
  host: process.env.DATABASE_HOST ?? 'localhost',
  port: parseInt(process.env.DATABASE_PORT ?? '5433'),
  username: process.env.DATABASE_USER ?? 'postgres',
  password: process.env.DATABASE_PASSWORD ?? 'postgres',
  database: process.env.DATABASE_NAME ?? 'tasks',
  entities: [__dirname + '/../core/entities/**/*.entity{.ts,.js}'],
  migrations: [__dirname + '/../core/migrations/**/*{.ts,.js}'],
  // synchronize: Boolean(process.env.DB_SYNC ?? false),
  synchronize: false,
  // cli: {
  //   migrationsDir: 'src/migrations',
  // },
});
// export const connectionSource = new DataSource(config as DataSourceOptions);
