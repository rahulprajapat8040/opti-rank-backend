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
import { CrawlSession } from './crawl-session.model';

@Table({ tableName: MODEL_NAME.CrawledPage, paranoid: true, timestamps: true })
export class CrawledPage extends Model<CrawledPage, Partial<CrawledPage>> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column(DataType.STRING)
  declare url: string;

  @Column(DataType.STRING)
  declare normalizedUrl: string;

  @AllowNull
  @Column(DataType.INTEGER)
  declare statusCode: number;

  @AllowNull
  @Column(DataType.STRING)
  declare contentType: string;

  @AllowNull
  @Column(DataType.TEXT)
  declare title: string;

  @AllowNull
  @Column(DataType.TEXT)
  declare metaDescription: string;

  @AllowNull
  @Column(DataType.TEXT)
  declare canonicalUrl: string;

  @AllowNull
  @Column(DataType.TEXT)
  declare h1: string;

  @Default(0)
  @Column(DataType.INTEGER)
  declare h1Count: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare h2Count: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare wordCount: number;

  @Column(DataType.TEXT)
  declare robots: string;

  @Default(true)
  @Column(DataType.BOOLEAN)
  declare isIndexable: boolean;

  @Default(0)
  @Column(DataType.INTEGER)
  declare depth: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare internalLinksCount: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare externalLinksCount: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare imageCount: number;

  @Default(0)
  @Column(DataType.INTEGER)
  declare missingAltCount: number;

  @Default([])
  @Column(DataType.ARRAY(DataType.STRING))
  declare schemaTypes: string[];

  @Column(DataType.JSON)
  declare headings: JSON;

  @Column(DataType.JSON)
  declare images: JSON;

  @Column(DataType.INTEGER)
  declare responseTimeMs: number;

  @Column(DataType.INTEGER)
  declare htmlSizeBytes: number;

  @AllowNull
  @Column(DataType.DATE)
  declare fetchedAt: Date;

  @ForeignKey(() => CrawlSession)
  @Column(DataType.UUID)
  declare crawlSessionId: string;

  @BelongsTo(() => CrawlSession)
  declare crawlSession: CrawlSession;
}
