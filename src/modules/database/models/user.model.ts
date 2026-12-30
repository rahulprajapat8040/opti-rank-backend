import { MODEL_NAME } from '@/lib/constant/model-name.constant';
import {
  AllowNull,
  Column,
  DataType,
  Default,
  DefaultScope,
  HasMany,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { DeviceInfo } from './device-info.model';
import { UserStatus } from '@/lib/constant/enum';
import { OrganizationMember } from './organization-member.model';

@DefaultScope(() => ({ attributes: { exclude: ['password'] } }))
@Table({ modelName: MODEL_NAME.USER, paranoid: true, timestamps: true })
export class User extends Model<User, Partial<User>> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column(DataType.STRING)
  declare name: string;

  @Column(DataType.STRING)
  declare email: string;

  @Default(UserStatus.ACTIVE)
  @Column(DataType.ENUM(...Object.values(UserStatus)))
  declare status: UserStatus;

  @AllowNull
  @Column(DataType.STRING)
  declare password: string | null;

  @AllowNull
  @Column(DataType.UUID)
  declare selectedOrganizationId: string | null;

  @HasMany(() => DeviceInfo)
  declare devices: DeviceInfo[];

  @HasMany(() => OrganizationMember)
  declare organizationMembers: OrganizationMember[];
}
