import { MODEL_NAME } from "@/lib/constant/model-name.constant";
import { Column, DataType, Default, Model, PrimaryKey, Table } from "sequelize-typescript";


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
}