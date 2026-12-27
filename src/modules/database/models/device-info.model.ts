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
import { User } from './user.mdoel';
import { MODEL_NAME } from '@/lib/constant/model-name.constant';
import { DeviceType } from '@/lib/constant/enum';

@Table({ tableName: MODEL_NAME.DEVICE_INFO, timestamps: true, paranoid: true })
export class DeviceInfo extends Model<DeviceInfo, Partial<DeviceInfo>> {
  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @Column(DataType.STRING)
  declare deviceId: string;

  @AllowNull
  @Column(DataType.TEXT)
  declare deviceToken: string | null;

  @AllowNull
  @Column(DataType.STRING)
  declare deviceName: string | null;

  @Column(DataType.ENUM(...Object.values(DeviceType)))
  declare deviceType: DeviceType;

  @AllowNull
  @Column(DataType.STRING)
  declare browserName: string;

  @AllowNull
  @Column(DataType.STRING(6))
  declare otp: string;

  @AllowNull
  @Column(DataType.STRING)
  declare refreshHash: string;

  @ForeignKey(() => User)
  @Column(DataType.UUID)
  declare userId: string;

  @BelongsTo(() => User)
  declare user: User;
}
