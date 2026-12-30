import { MODEL_NAME } from '@/lib/constant/model-name.constant';
import {
  AllowNull,
  Column,
  DataType,
  Default,
  ForeignKey,
  Model,
  PrimaryKey,
  Table,
} from 'sequelize-typescript';
import { Audit } from './autdit.model';

@Table({ tableName: MODEL_NAME.AuditSummary, paranoid: true, timestamps: true })
export class AuditSummary extends Model<AuditSummary, Partial<AuditSummary>> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column(DataType.FLOAT)
  declare overallScore: number;

  @AllowNull
  @Column(DataType.FLOAT)
  declare technicalScore: number;

  @AllowNull
  @Column(DataType.FLOAT)
  declare onPageScore: number;

  @AllowNull
  @Column(DataType.FLOAT)
  declare performanceScore: number;

  @AllowNull
  @Column(DataType.FLOAT)
  declare contentScore: number;

  @AllowNull
  @Column(DataType.FLOAT)
  declare securityScore: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare totalPages: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare totalIssues: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare criticalIssues: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare highIssues: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare mediumIssues: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare lowIssues: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare passedChecks: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare failedChecks: number;

  @AllowNull
  @Column(DataType.JSON)
  declare extraData: JSON;

  @Default(DataType.NOW)
  @Column(DataType.DATE)
  declare generatedAt: Date;

  @ForeignKey(() => Audit)
  @Column(DataType.UUID)
  declare auditId: string;
}
