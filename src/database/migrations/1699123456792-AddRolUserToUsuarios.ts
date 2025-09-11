import { MigrationInterface, QueryRunner } from 'typeorm';

/**
 * Migration to add rolUser field to usuarios table
 */
export class AddRolUserToUsuarios1699123456792 implements MigrationInterface {
  name = 'AddRolUserToUsuarios1699123456792';

  /**
   * Run the migration
   */
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Create enum type
    await queryRunner.query(`
      CREATE TYPE "public"."usuarios_roluser_enum" AS ENUM('admin', 'user');
    `);

    // Add rolUser column to usuarios table
    await queryRunner.query(`
      ALTER TABLE "usuarios" 
      ADD COLUMN "rolUser" "public"."usuarios_roluser_enum" NOT NULL DEFAULT 'user';
    `);

    // Create index for rolUser
    await queryRunner.query(`
      CREATE INDEX "IDX_usuarios_rolUser" ON "usuarios" ("rolUser");
    `);

    // Update existing users - set first user as admin if exists
    await queryRunner.query(`
      UPDATE "usuarios" 
      SET "rolUser" = 'admin' 
      WHERE "id" = (
        SELECT "id" 
        FROM "usuarios" 
        ORDER BY "createdAt" ASC 
        LIMIT 1
      );
    `);
  }

  /**
   * Revert the migration
   */
  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "IDX_usuarios_rolUser";`);
    await queryRunner.query(`ALTER TABLE "usuarios" DROP COLUMN "rolUser";`);
    await queryRunner.query(`DROP TYPE "public"."usuarios_roluser_enum";`);
  }
}
