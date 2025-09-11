import { ApiProperty } from '@nestjs/swagger';
import { Exclude, Expose } from 'class-transformer';
import { RolUser } from '../../../shared/enums/rol-user.enum';

/**
 * DTO for user response (excludes sensitive information)
 */
export class UsuarioResponseDto {
  @ApiProperty({
    description: 'User unique identifier',
    example: '123e4567-e89b-12d3-a456-426614174000',
    format: 'uuid',
  })
  @Expose()
  id: string;

  @ApiProperty({
    description: 'User first name',
    example: 'Juan',
  })
  @Expose()
  nombre: string;

  @ApiProperty({
    description: 'User last name',
    example: 'Pérez',
  })
  @Expose()
  apellido: string;

  @ApiProperty({
    description: 'User email address',
    example: 'juan.perez@example.com',
  })
  @Expose()
  email: string;

  @ApiProperty({
    description: 'User active status',
    example: true,
  })
  @Expose()
  isActive: boolean;

  @ApiProperty({
    description: 'User role',
    enum: RolUser,
    example: RolUser.USER,
  })
  @Expose()
  rolUser: RolUser;

  @ApiProperty({
    description: 'User creation date',
    example: '2023-01-01T00:00:00.000Z',
    format: 'date-time',
  })
  @Expose()
  createdAt: Date;

  @ApiProperty({
    description: 'User last update date',
    example: '2023-01-01T00:00:00.000Z',
    format: 'date-time',
  })
  @Expose()
  updatedAt: Date;

  @Exclude()
  password: string;

  constructor(partial: Partial<UsuarioResponseDto>) {
    Object.assign(this, partial);
  }
}
