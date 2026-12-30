import { AuditSummary } from './audit-summary.model';
import { Audit } from './autdit.model';
import { CrawlSession } from './crawl-session.model';
import { CrawledPage } from './crawled-page.model';
import { DeviceInfo } from './device-info.model';
import { OrganizationMember } from './organization-member.model';
import { Organization } from './organization.model';
import { Project } from './project.model';
import { SeoIssue } from './seo-issue.model';
import { User } from './user.model';
import { Website } from './website.model';

export const models = [
  DeviceInfo,
  User,
  Organization,
  OrganizationMember,
  Project,
  Website,
  Audit,
  AuditSummary,
  CrawlSession,
  CrawledPage,
  SeoIssue,
];

export {
  DeviceInfo,
  User,
  Organization,
  OrganizationMember,
  Project,
  Website,
  Audit,
  AuditSummary,
  CrawlSession,
  CrawledPage,
  SeoIssue,
};
