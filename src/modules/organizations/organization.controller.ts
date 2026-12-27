import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { OrganizationService } from './organization.service';
import { CreateOrganizationDTO } from './dto/organization.dto';
import { CurrentUser } from '@/config/decorators/current-user.decorator';
import type { IAuthUser } from '@/lib/interfaces/common.interace';
import { JwtAuthGuard } from '@/config/guards/jwt-auth.guard';

@Controller('organization')
export class OrganizationController {
  constructor(private readonly organizationService: OrganizationService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  createOrganization(
    @Body() dto: CreateOrganizationDTO,
    @CurrentUser() user: IAuthUser,
  ) {
    return this.organizationService.createOrganization(dto, user);
  }
}
