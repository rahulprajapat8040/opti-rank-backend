import { AuditStatus, AuditType } from '@/lib/constant/enum';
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
import { Organization } from './organization.model';
import { Website } from './website.model';
import { CrawlSession } from './crawl-session.model';

@Table({ tableName: MODEL_NAME.Audit, paranoid: true, timestamps: true })
export class Audit extends Model<Audit, Partial<Audit>> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull
  @Column(DataType.STRING)
  declare name: string;

  @Default(AuditType.FULL)
  @Column(DataType.ENUM(...Object.values(AuditType)))
  declare type: AuditType;

  @Default(AuditStatus.PENDING)
  @Column(DataType.ENUM(...Object.values(AuditStatus)))
  declare status: AuditStatus;

  @Column(DataType.DATE)
  declare startedAt: Date;

  @Column(DataType.DATE)
  declare completedAt: Date;

  @Column(DataType.DATE)
  declare failedAt: Date;

  @Column(DataType.STRING)
  declare errorMessage: string;

  @ForeignKey(() => Organization)
  @Column(DataType.UUID)
  declare organizationId: string;

  @BelongsTo(() => Organization)
  declare organization: Organization;

  @ForeignKey(() => Website)
  @Column(DataType.UUID)
  declare websiteId: string;

  @BelongsTo(() => Website)
  declare website: Website;

  @ForeignKey(() => CrawlSession)
  @Column(DataType.UUID)
  declare crawlSessionId: string;

  @BelongsTo(() => CrawlSession)
  declare crawlSession: CrawlSession;
}
