import { VerificationMethod } from '@/lib/constant/enum';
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
import { Website } from './website.model';

@Table({
  tableName: MODEL_NAME.WebsiteVerification,
  timestamps: true,
  paranoid: true,
})
export class WebsiteVerification extends Model<
  WebsiteVerification,
  Partial<WebsiteVerification>
> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column(DataType.TEXT)
  declare token: string;

  @AllowNull
  @Column(DataType.DATE)
  declare verfiedAt: Date;

  @Column(DataType.DATE)
  declare expiresAt: Date;

  @Column(DataType.ENUM(...Object.values(VerificationMethod)))
  declare method: VerificationMethod;

  @ForeignKey(() => Website)
  @Column(DataType.UUID)
  declare websiteId: string;

  @BelongsTo(() => Website)
  declare website: Website;
}
