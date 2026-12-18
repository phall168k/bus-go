import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateRoleRequestDto } from './dto/create-role-request.dto';
import { UpdateRoleRequestDto } from './dto/update-role-request.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { RoleEntity } from './entities/role.entity';
import { DataSource, In, Repository } from 'typeorm';
import { RoleResponseDto } from './dto/role-response.dto';
import { handleError } from '@/common/utils/handle-error.util';
import { PermissionEntity } from '../permission/entities/permission.entity';
import { RoleMapper } from './role.mapper';
import { BasePaginationService } from '@/common/services/base-pagination.service';
import { RoleSelectOptionResponseDto } from './dto/role-select-option-response.dto';

@Injectable()
export class RoleService extends BasePaginationService<RoleEntity, RoleResponseDto> {
  protected SEARCHABLE_COLUMNS = ['nameEn', 'nameKh'];
  protected RELATIONSHIP_FIELDS = ['permissions'];
  constructor(
    @InjectRepository(RoleEntity)
    private readonly roleRepository: Repository<RoleEntity>,
    @InjectRepository(PermissionEntity)
    private readonly permissionRepository: Repository<PermissionEntity>,
    private readonly dataSource: DataSource,
  ) {
    super();
  }

  protected get repository(): Repository<RoleEntity> {
    return this.roleRepository;
  }

  protected getMapperResponseEntityField(
    entity: RoleEntity,
  ): Promise<RoleResponseDto> {
    return RoleMapper.toDto(entity);
  }

  public async create(dto: CreateRoleRequestDto): Promise<RoleResponseDto> {
    try {
      return await this.dataSource.transaction(async (manager) => {
        const roleRepository = manager.getRepository(RoleEntity);
        const permissionRepository =
            manager.getRepository(PermissionEntity);

        // 1. Get unique permission IDs
        const permissionIds = [...new Set(dto.permissions)];

        // 2. Find existing permissions
        const permissions = await permissionRepository.findBy({
            id: In(permissionIds),
        });

        // 3. Validate permission IDs
        if (permissions.length !== permissionIds.length) {
            const foundIds = new Set(
                permissions.map((permission) => permission.id),
            );

            const invalidIds = permissionIds.filter(
                (id) => !foundIds.has(id),
            );

            throw new BadRequestException({
                message: 'One or more permissions do not exist',
                invalidPermissionIds: invalidIds,
            });
        }

        // 4. Create role
        let entity = RoleMapper.toCreateEntity(dto);

        // 5. Save role
        entity = await roleRepository.save(entity);

        // 6. Insert role-permission relationships
        if (permissionIds.length > 0) {
            await manager
                .createQueryBuilder()
                .relation(RoleEntity, 'permissions')
                .of(entity.id)
                .add(permissionIds);
        }

        // 7. Reload role with permissions
        const role = await roleRepository.findOneOrFail({
            where: {
                id: entity.id,
            },
            relations: {
                permissions: true,
            },
        });

        // 8. Return response
        return await RoleMapper.toDto(role);
      });
    } catch (error) {
      handleError(error);
    }
  }

  public async findAllForSelectOptions(): Promise<RoleSelectOptionResponseDto[]> {
    try {
      const entities = await this.roleRepository.find();
      const items = Promise.all(
        entities.map((item) => RoleMapper.toSelectOptionDto(item)),
      );
      return items;
    } catch (error) {
      handleError(error);
    }
  }

  public async findOne(id: number): Promise<RoleResponseDto> {
    try {
      const entity = await this.roleRepository.findOne({
        where: {
          id: id,
        },
        relations: {
          permissions: true,
        },
      });
      if (!entity) throw new NotFoundException('Role not found');
      return RoleMapper.toDto(entity);
    } catch (error) {
      handleError(error);
    }
  }

  public async update(
    id: number,
    dto: UpdateRoleRequestDto,
  ): Promise<RoleResponseDto> {
    try {
        return await this.dataSource.transaction(async (manager) => {
            const roleRepository = manager.getRepository(RoleEntity);
            const permissionRepository =
                manager.getRepository(PermissionEntity);

            // 1. Find existing role
            let entity = await roleRepository.findOne({
                where: { id },
                relations: {
                    permissions: true,
                },
                lock: {
                    mode: 'pessimistic_write',
                    tables: ['roles'],
                },
            });

            if (!entity) {
                throw new NotFoundException('Role not found');
            }

            // 2. Update role permissions
            if (dto.permissions != null) {
                const permissionIds = [...new Set(dto.permissions)];

                // Validate requested permissions
                const permissions = await permissionRepository.findBy({
                    id: In(permissionIds),
                });

                const foundIds = new Set(
                    permissions.map((permission) => permission.id),
                );

                const invalidPermissionIds = permissionIds.filter(
                    (id) => !foundIds.has(id),
                );

                if (invalidPermissionIds.length > 0) {
                    throw new BadRequestException({
                        message: 'One or more permissions do not exist',
                        invalidPermissionIds,
                    });
                }

                // Get current permission IDs
                const currentPermissions = await entity.permissions;

                const currentIds = currentPermissions.map(
                    (permission) => permission.id,
                );

                const currentIdSet = new Set(currentIds);
                const requestedIdSet = new Set(permissionIds);

                // Identify permissions to add
                const permissionsToAdd = permissionIds.filter(
                    (id) => !currentIdSet.has(id),
                );

                // Identify permissions to remove
                const permissionsToRemove = currentIds.filter(
                    (id) => !requestedIdSet.has(id),
                );

                // Update junction table
                if (
                    permissionsToAdd.length > 0 ||
                    permissionsToRemove.length > 0
                ) {
                    await manager
                        .createQueryBuilder()
                        .relation(RoleEntity, 'permissions')
                        .of(entity.id)
                        .addAndRemove(
                            permissionsToAdd,
                            permissionsToRemove,
                        );
                }
            }

            // 3. Update role information
            entity = RoleMapper.toUpdateEntity(entity, dto);

            // Save scalar fields only to avoid persisting stale relations
            await roleRepository.update(entity.id, {
                nameEn: entity.nameEn,
                nameKh: entity.nameKh,
            });

            // 4. Reload updated role
            const updatedRole = await roleRepository.findOneOrFail({
                where: { id: entity.id },
                relations: {
                    permissions: true,
                },
            });

            // 5. Return response
            return await RoleMapper.toDto(updatedRole);
        });
    } catch (error) {
        handleError(error);
        throw error;
    }
  }

  public async remove(id: number): Promise<void> {
    try {
      const entity = await this.roleRepository.findOneBy({ id });
      if (!entity) throw new NotFoundException('Role not found');
      await this.roleRepository.softDelete(id);
    } catch (error) {
      handleError(error);
    }
  }
}
