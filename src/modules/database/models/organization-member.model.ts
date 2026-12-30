import { MODEL_NAME } from '@/lib/constant/model-name.constant';
import {
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Organization } from './organization.model';
import { User } from './user.model';
import { MemberRole } from '@/lib/constant/enum';

@Table({
  tableName: MODEL_NAME.ORGANIZATION_MEMBER,
  paranoid: true,
  timestamps: true,
})
export class OrganizationMember extends Model<
  OrganizationMember,
  Partial<OrganizationMember>
> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column(DataType.ENUM(...Object.values(MemberRole)))
  declare role: MemberRole;

  @Column(DataType.DATE)
  declare joinedAt: Date;

  @ForeignKey(() => User)
  @Column(DataType.UUID)
  declare userId: string;

  @BelongsTo(() => User)
  declare user: User;

  @ForeignKey(() => Organization)
  @Column(DataType.UUID)
  declare organizationId: string;

  @BelongsTo(() => Organization)
  declare organization: Organization;
}
