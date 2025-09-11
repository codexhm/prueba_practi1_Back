import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './models/usuario.entity';
import { CreateUsuarioDto } from './models/create-usuario.dto';
import { UpdateUsuarioDto } from './models/update-usuario.dto';
import { UsuarioResponseDto } from './models/usuario-response.dto';

/**
 * Service for managing users
 */
@Injectable()
export class UsuariosService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  /**
   * Create a new user
   * @param createUsuarioDto - User creation data
   * @returns Created user
   */
  async create(createUsuarioDto: CreateUsuarioDto): Promise<UsuarioResponseDto> {
    await this.validateEmailUniqueness(createUsuarioDto.email);
    
    const usuario = this.usuarioRepository.create(createUsuarioDto);
    const savedUsuario = await this.usuarioRepository.save(usuario);
    
    return new UsuarioResponseDto(savedUsuario);
  }

  /**
   * Find all users
   * @returns Array of users
   */
  async findAll(): Promise<UsuarioResponseDto[]> {
    const usuarios = await this.usuarioRepository.find({
      order: { createdAt: 'DESC' },
    });
    
    return usuarios.map(usuario => new UsuarioResponseDto(usuario));
  }

  /**
   * Find user by ID
   * @param id - User ID
   * @returns User if found
   */
  async findOne(id: string): Promise<UsuarioResponseDto> {
    this.validateUuid(id);
    
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
    });
    
    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }
    
    return new UsuarioResponseDto(usuario);
  }

  /**
   * Find user by email (for authentication)
   * @param email - User email
   * @returns User with password if found
   */
  async findByEmail(email: string): Promise<Usuario | null> {
    return this.usuarioRepository.findOne({
      where: { email },
      select: ['id', 'nombre', 'apellido', 'email', 'password', 'isActive', 'rolUser', 'createdAt', 'updatedAt'],
    });
  }

  /**
   * Update user by ID
   * @param id - User ID
   * @param updateUsuarioDto - User update data
   * @returns Updated user
   */
  async update(id: string, updateUsuarioDto: UpdateUsuarioDto): Promise<UsuarioResponseDto> {
    this.validateUuid(id);
    
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
    });
    
    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    if (updateUsuarioDto.email && updateUsuarioDto.email !== usuario.email) {
      await this.validateEmailUniqueness(updateUsuarioDto.email);
    }

    Object.assign(usuario, updateUsuarioDto);
    const updatedUsuario = await this.usuarioRepository.save(usuario);
    
    return new UsuarioResponseDto(updatedUsuario);
  }

  /**
   * Remove user by ID (soft delete)
   * @param id - User ID
   */
  async remove(id: string): Promise<void> {
    this.validateUuid(id);
    
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
    });
    
    if (!usuario) {
      throw new NotFoundException(`Usuario con ID ${id} no encontrado`);
    }

    await this.usuarioRepository.update(id, { isActive: false });
  }

  /**
   * Validate email uniqueness
   * @param email - Email to validate
   */
  private async validateEmailUniqueness(email: string): Promise<void> {
    const existingUsuario = await this.usuarioRepository.findOne({
      where: { email },
    });
    
    if (existingUsuario) {
      throw new ConflictException('El email ya está registrado');
    }
  }

  /**
   * Validate UUID format
   * @param id - ID to validate
   */
  private validateUuid(id: string): void {
    const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
    
    if (!uuidRegex.test(id)) {
      throw new BadRequestException('ID de usuario inválido');
    }
  }
}
