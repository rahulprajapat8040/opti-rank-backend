export interface IJwtPayload {
  userId: string;
  deviceId: string;
}

export interface IAuthUser {
  id: string;
  deviceId: string;
  email: string;
}

export interface RefreshJwtUser {
  userId: string;
  deviceId: string;
  refreshToken: string;
}
