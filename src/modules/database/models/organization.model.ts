import { MODEL_NAME } from '@/lib/constant/model-name.constant';
import {
  AllowNull,
  Column,
  DataType,
  Default,
  HasMany,
  Model,
  PrimaryKey,
  Table,
  Unique,
} from 'sequelize-typescript';
import { OrganizationMember } from './organization-member.model';
import { Website } from './website.model';

@Table({ tableName: MODEL_NAME.ORGANIZATION, timestamps: true, paranoid: true })
export class Organization extends Model<Organization, Partial<Organization>> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column(DataType.STRING)
  declare name: string;

  @Unique
  @Column(DataType.STRING)
  declare slug: string;

  @AllowNull
  @Column(DataType.STRING)
  declare websiteUrl: string;

  @AllowNull
  @Column(DataType.STRING)
  declare logoUrl: string;

  @HasMany(() => OrganizationMember)
  declare organizationMembers: OrganizationMember[];

  @HasMany(() => Website)
  declare websites: Website[];
}
