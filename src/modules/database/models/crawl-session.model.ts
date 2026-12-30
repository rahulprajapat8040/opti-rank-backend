import { CrawlStatus } from '@/lib/constant/enum';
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

@Table({ tableName: MODEL_NAME.CrawlSession, paranoid: true, timestamps: true })
export class CrawlSession extends Model<CrawlSession, Partial<CrawlSession>> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column(DataType.STRING)
  startUrl: string;

  @Default(100)
  @Column(DataType.INTEGER)
  declare maxPages: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare crawledCount: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare discoveredCount: number;

  @Column(DataType.INTEGER)
  declare failedCount: number;

  @Column(DataType.DATE)
  declare startedAt: Date;

  @Column(DataType.DATE)
  declare completedAt: Date;

  @AllowNull
  @Column(DataType.STRING)
  declare errorMessage: string;

  @Default(CrawlStatus.PENDING)
  @Column(DataType.ENUM(...Object.values(CrawlStatus)))
  declare status: CrawlStatus;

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
}
