import { ProjectStatus } from '@/lib/constant/enum';
import { MODEL_NAME } from '@/lib/constant/model-name.constant';
import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  HasMany,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Organization } from './organization.model';
import { Website } from './website.model';

@Table({ tableName: MODEL_NAME.PROJECT, timestamps: true, paranoid: true })
export class Project extends Model<Project, Partial<Project>> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column(DataType.STRING)
  declare name: string;

  @Column(DataType.STRING)
  declare slug: string;

  @AllowNull
  @Column(DataType.STRING)
  declare description: string;

  @Default(ProjectStatus.ACTIVE)
  @Column(DataType.ENUM(...Object.values(ProjectStatus)))
  declare status: ProjectStatus;

  @ForeignKey(() => Organization)
  @Column(DataType.UUID)
  declare organizationId: string;

  @BelongsTo(() => Organization)
  declare organization: Organization;

  @HasMany(() => Website)
  declare websites: Website[];
}
