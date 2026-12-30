export enum DeviceType {
  ANDROID = 'ANDROID',
  IOS = 'IOS',
  DESKTOP = 'DESKTOP',
}

export enum AuthType {
  LOGIN = 'LOGIN',
  SIGNUP = 'SIGNUP',
}

export enum UserStatus {
  ACTIVE = 'ACTIVE',
  IN_ACTIVE = 'IN_ACTIVE',
  BLOCKED = 'BLOCKED',
}

export enum MemberRole {
  OWNER = 'OWNER',
  ADMIN = 'ADMIN',
  MANAGER = 'MANAGER',
  ANALYST = 'ANALYST',
  VIEWER = 'VIEWER',
}

export enum ProjectStatus {
  ACTIVE = 'ACTIVE',
  ARCHIVED = 'ARCHIVED',
}

export enum WebsiteStatus {
  PENDING = 'PENDING',
  ACTIVE = 'ACTIVE',
  PAUSED = 'PAUSED',
  ERROR = 'ERROR',
}

export enum VerificationMethod {
  DNS = 'DNS',
  HTML_FILE = 'HTML_FILE',
  META_TAG = 'META_TAG',
  GOOGLE_SEARCH_CONSOLE = 'GOOGLE_SEARCH_CONSOLE',
}

export enum VerificationStatus {
  PENDING = 'PENDING',
  VERIFIED = 'VERIFIED',
  FAILED = 'FAILED',
}

export enum AuditStatus {
  PENDING = 'PENDING',
  QUEUED = 'QUEUED',
  RUNNING = 'RUNNING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
}

export enum AuditType {
  FULL = 'FULL',
  TECHNICAL = 'TECHNICAL',
  ON_PAGE = 'ON_PAGE',
  PERFORMANCE = 'PERFORMANCE',
  CONTENT = 'CONTENT',
}

export enum CrawlStatus {
  PENDING = 'PENDING',
  QUEUED = 'QUEUED',
  RUNNING = 'RUNNING',
  COMPLETED = 'COMPLETED',
  FAILED = 'FAILED',
  CANCELLED = 'CANCELLED',
}

export enum SeoCategory {
  TECHNICAL = 'TECHNICAL',
  ON_PAGE = 'ON_PAGE',
  PERFORMANCE = 'PERFORMANCE',
  CONTENT = 'CONTENT',
  SECURITY = 'SECURITY',
  STRUCTURED_DATA = 'STRUCTURED_DATA',
  INTERNAL_LINKING = 'INTERNAL_LINKING',
}

export enum SeoSeverity {
  CRITICAL = 'CRITICAL',
  HIGH = 'HIGH',
  MEDIUM = 'MEDIUM',
  LOW = 'LOW',
  INFO = 'INFO',
}

export enum SeoIssueStatus {
  OPEN = 'OPEN',
  FIXED = 'FIXED',
  IGNORED = 'IGNORED',
}
