import { MigrationInterface, QueryRunner, Table } from "typeorm";
import * as bcrypt from "bcrypt";

export class CreateAdminUser1699123456793 implements MigrationInterface {
  public async up(queryRunner: QueryRunner): Promise<void> {
    // Insertar usuario admin con password encriptado bcrypt
    const hashedPassword = await bcrypt.hash("Password123!", 10);

    await queryRunner.query(
      `INSERT INTO usuarios (nombre, apellido, email, password, rol_user)
       VALUES ($1, $2, $3, $4, $5)`,
      ["Silvana", "Herrera", "Silvana.herrera@example.com", hashedPassword, "admin"]
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DELETE FROM usuarios WHERE email = 'juan.perez@example.com'`);
  }
}
