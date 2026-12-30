import { SeoCategory, SeoIssueStatus, SeoSeverity } from '@/lib/constant/enum';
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
import { Audit } from './autdit.model';
import { CrawledPage } from './crawled-page.model';

@Table({ tableName: MODEL_NAME.SeoIssue, paranoid: true, timestamps: true })
export class SeoIssue extends Model<SeoIssue, Partial<SeoIssue>> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column(DataType.STRING)
  declare ruleId: string;

  @Column(DataType.TEXT)
  declare fingerprint: string;

  @Column(DataType.ENUM(...Object.values(SeoCategory)))
  declare category: SeoCategory;

  @Column(DataType.ENUM(...Object.values(SeoSeverity)))
  declare severity: SeoSeverity;

  @Default(SeoIssueStatus.OPEN)
  @Column(DataType.ENUM(...Object.values(SeoIssueStatus)))
  declare status: SeoIssueStatus;

  @Column(DataType.TEXT)
  declare title: string;

  @Column(DataType.TEXT)
  declare description: string;

  @Column(DataType.TEXT)
  declare recommendation: string;

  @Column(DataType.STRING)
  declare affectedUrl: string;

  @Column(DataType.JSON)
  declare details: JSON;

  @Default(DataType.NOW)
  @Column(DataType.DATE)
  declare detected: Date;

  @Column(DataType.DATE)
  declare resolvedAt: Date;

  @ForeignKey(() => Organization)
  @Column(DataType.UUID)
  declare organizationId: string;

  @BelongsTo(() => Organization)
  declare organization: Organization;

  @ForeignKey(() => Audit)
  @Column(DataType.UUID)
  declare auditId: string;

  @BelongsTo(() => Audit)
  declare audit: Audit;

  @AllowNull
  @ForeignKey(() => CrawledPage)
  @Column(DataType.UUID)
  declare crawledPageId: string;

  @BelongsTo(() => CrawledPage)
  declare crawledPage: CrawledPage;
}
