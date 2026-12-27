import { WebsiteStatus } from '@/lib/constant/enum';
import { MODEL_NAME } from '@/lib/constant/model-name.constant';
import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Project } from './project.model';
import { Organization } from './organization.model';

@Table({ tableName: MODEL_NAME.WEBSITE, paranoid: true, timestamps: true })
export class Website extends Model<Website, Partial<Website>> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column(DataType.STRING)
  declare name: string;

  @Column(DataType.STRING)
  declare url: string;

  @Column(DataType.STRING)
  declare normalizedHost: string;

  @AllowNull
  @Column(DataType.STRING)
  declare description: string;

  @AllowNull
  @Column(DataType.STRING)
  declare faviconUrl: string;

  @Default(WebsiteStatus.PENDING)
  @Column(DataType.ENUM(...Object.values(WebsiteStatus)))
  declare status: WebsiteStatus;

  @Default(false)
  @Column(DataType.BOOLEAN)
  declare isVerified: boolean;

  @Column(DataType.DATE)
  declare verifiedAt: Date;

  @Column(DataType.JSON)
  declare settings: JSON;

  @ForeignKey(() => Project)
  @Column(DataType.UUID)
  declare projectId: string;

  @BelongsTo(() => Project)
  declare project: Project;

  @ForeignKey(() => Organization)
  @Column(DataType.UUID)
  declare organizationId: string;

  @BelongsTo(() => Organization)
  declare organization: Organization;
}
