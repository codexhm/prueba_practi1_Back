import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Migration to create usuarios table
 */
export class CreateUsuariosTable1699123456789 implements MigrationInterface {
  name = 'CreateUsuariosTable1699123456789';

  /**
   * Run the migration
   */
  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`
      CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
    `);

    await queryRunner.query(`
      CREATE TABLE "usuarios" (
        "id" uuid NOT NULL DEFAULT uuid_generate_v4(),
        "nombre" character varying(100) NOT NULL,
        "apellido" character varying(100) NOT NULL,
        "email" character varying(255) NOT NULL,
        "password" character varying(255) NOT NULL,
        "isActive" boolean NOT NULL DEFAULT true,
        "createdAt" TIMESTAMP NOT NULL DEFAULT now(),
        "updatedAt" TIMESTAMP NOT NULL DEFAULT now(),
        CONSTRAINT "UQ_usuarios_email" UNIQUE ("email"),
        CONSTRAINT "PK_usuarios_id" PRIMARY KEY ("id")
      );
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_usuarios_email" ON "usuarios" ("email");
    `);

    await queryRunner.query(`
      CREATE INDEX "IDX_usuarios_isActive" ON "usuarios" ("isActive");
    `);
  }

  /**
   * Revert the migration
   */
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "IDX_usuarios_isActive";`);
    await queryRunner.query(`DROP INDEX "IDX_usuarios_email";`);
    await queryRunner.query(`DROP TABLE "usuarios";`);
  }
}
