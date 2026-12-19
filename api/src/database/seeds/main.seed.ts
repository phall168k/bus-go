import { DataSource, In } from "typeorm";
import { Seeder } from "typeorm-extension";
import { permissions } from "./permission.seed";
import { PermissionEntity } from "@/modules/admin/system/permission/entities/permission.entity";
import { RoleEntity } from "@/modules/admin/system/role/entities/role.entity";
import { roles } from "./role.seed";
import { users } from "./user.seed";
import { UserEntity } from "@/modules/admin/system/user/entities/user.entity";
import { PasswordHasher } from "@nestjs/authentication";
import { LocationEntity } from "@/modules/admin/master-data/location/entities/location.entity";
import { locations } from "./location.seed";
import { stations } from "./station.seed";
import { StationEntity } from "@/modules/admin/master-data/station/entities/station.entity";

export default class MainSeeder implements Seeder {
    private passwordHash = new PasswordHasher();
    public async run(database: DataSource): Promise<void> {
        // ===========================
        // Permission Seeding
        // ===========================
        const permissionRepository = database.getRepository(PermissionEntity);
        for (const permission of permissions) {
            let parent = await permissionRepository.findOne({
                where: {
                    name: permission.name,
                },
            });
            if (!parent) {
                parent = await permissionRepository.save(
                    permissionRepository.create({
                        name: permission.name,
                        parentId: null,
                    }),
                );
            }
            
            for(const childName of permission.children) {
                const existingChild = await permissionRepository.findOne({
                    where: {
                        name: childName,
                    },
                });
                if (!existingChild) {
                    await permissionRepository.save(
                        permissionRepository.create({
                            name: childName,
                            parentId: parent.id,
                        }),
                    );
                }
            }
        }

        // ===========================
        // Role Seeding
        // ===========================
        await database.transaction(async (manager) => {
            const roleRepository = manager.getRepository(RoleEntity);
            const permissionRepository = manager.getRepository(PermissionEntity);
    
            for (const role of roles) {
                const existingRole = await roleRepository.findOne({
                    where: { 
                        nameEn: role.nameEn 
                    },
                });
                if (existingRole) continue;
    
                const permissionNames = [...new Set(role.permissions)];
                const assignedPermissions = await permissionRepository.find({
                    where: { 
                        name: In(permissionNames) 
                    },
                });
                const foundNames = new Set(assignedPermissions.map((permission) => permission.name));
                const missingNames = permissionNames.filter((name) => !foundNames.has(name));
    
                if (missingNames.length > 0) {
                    throw new Error(
                        `Cannot seed role "${role.nameEn}": missing permissions: ${missingNames.join(', ')}`,
                    );
                }
    
                const entity = roleRepository.create({
                    nameEn: role.nameEn,
                    nameKh: role.nameKh,
                });
                entity.permissions = Promise.resolve(assignedPermissions);
                await roleRepository.save(entity);
            }
        });

        // ===========================
        // User Seeding
        // ===========================
        await database.transaction(async (manager) => {
            for (const user of users) {
                const { roles, ...userData } = user;

                // 1. Check existing user
                const existingUser = await manager.findOneBy(UserEntity, {
                    username: userData.username,
                });

                if (existingUser) {
                    console.log(`User already exists: ${userData.username}`);
                    continue;
                }

                // 2. Find roles
                const roleEntities = roles.length
                    ? await manager.findBy(RoleEntity, {
                        nameEn: In(roles),
                    })
                    : [];

                // 3. Validate roles
                const missingRoles = roles.filter(
                    (name) => !roleEntities.some(
                        (role) => role.nameEn === name,
                    ),
                );

                if (missingRoles.length) {
                    throw new Error(
                        `Roles not found: ${missingRoles.join(', ')}`,
                    );
                }

                // 6. Create user
                const userEntity = manager.create(UserEntity, {
                    ...userData,
                    password: await this.passwordHash.hash(
                        userData.password,
                    ),
                });

                // 7. Assign relationships
                userEntity.roles = Promise.resolve(roleEntities);

                // 8. Save user
                await manager.save(UserEntity, userEntity);

                console.log(`User created: ${userData.username}`);
            }
        });

        // ===========================
        // Location Seeding
        // ===========================
        await database.manager.save(LocationEntity, locations);

        // ===========================
        // Station Seeding
        // ===========================
        interface IStation {
            locationId: number;
            code: string;
            nameEn: string;
            nameKh: string;
            address: string;
            isActive: boolean;
        };
        const stationItems: IStation[] = []; 
        for (const station of stations) {
            const location = await database.manager.findOneBy(
                LocationEntity,
                {
                    code: station.location,
                },
            );

            if (!location) {
                continue;
            }

            stationItems.push({
                locationId: location.id,
                code: station.code,
                nameEn: station.nameEn,
                nameKh: station.nameKh,
                address: station.address,
                isActive: station.isActive,
            });
        }
        await database.manager.save(StationEntity, stationItems);
        
    }
}