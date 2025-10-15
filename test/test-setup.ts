import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Test, TestingModule } from '@nestjs/testing';
import { DataSource } from 'typeorm';
import { testConfig } from './config/test.config';

export class TestSetup {
  app: INestApplication;
  dataSource: DataSource;

  static async create(module: any) {
    const instance = new TestSetup();
    await instance.init(module);
    return instance;
  }

  private async init(module: any) {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [module],
    })
      .overrideProvider(ConfigService)
      .useValue({
        get: (key: string) => {
          if (key.includes('database')) return testConfig.database;
          if (key.includes('app')) return testConfig.app;
          if (key.includes('auth')) return testConfig.auth;
          return null;
        },
      })
      .compile();

    this.app = moduleFixture.createNestApplication();
    this.dataSource = moduleFixture.get<DataSource>(DataSource);
    await this.app.init();
    // Create the database connection
  }

  async cleanup() {
    const entities = this.dataSource.entityMetadatas;
    const tableName = entities.map((entity) => entity.tableName).join(', ');
    await this.dataSource.query(`TRUNCATE TABLE ${tableName} CASCADE`);
  }
  async teardown() {
    await this.dataSource.destroy();
    await this.app.close();
  }
}
