import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

import { Request } from 'express';
import { OrganizationService } from '../organization.service';

export interface AuthenticatedRequest extends Request {
  user: {
    id: string;
  };

  organization: {
    id: string;
    role: string;
  };
}

@Injectable()
export class OrganizationGuard implements CanActivate {
  constructor(private readonly organizationsService: OrganizationService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();

    const user = request.user;

    if (!user?.id) {
      throw new UnauthorizedException('Authentication required');
    }

    const organizationId = request.params.organizationId as string;

    if (!organizationId) {
      throw new ForbiddenException('Organization ID is required');
    }

    const membership = await this.organizationsService.getMembership(
      organizationId,
      user.id,
    );

    if (!membership) {
      throw new ForbiddenException(
        'You do not have access to this organization',
      );
    }

    request.organization = {
      id: membership.organizationId,
      role: membership.role,
    };

    return true;
  }
}
