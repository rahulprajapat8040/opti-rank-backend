import { BadRequestException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Organization, OrganizationMember, User } from '../database/models';
import { CreateOrganizationDTO } from './dto/organization.dto';
import { IAuthUser } from '@/lib/interfaces/common.interace';
import { Sequelize } from 'sequelize-typescript';
import { MemberRole } from '@/lib/constant/enum';
import { responseSender } from '@/lib/helper/function.helper';
import { RESPONSE_MESSAGE } from '@/lib/constant/response-message.constant';

@Injectable()
export class OrganizationService {
  constructor(
    @InjectModel(User) private readonly userModel: typeof User,
    @InjectModel(Organization)
    private readonly organizationModel: typeof Organization,
    @InjectModel(OrganizationMember)
    private readonly organizationMemberModel: typeof OrganizationMember,
    private readonly sequelize: Sequelize,
  ) {}

  async createOrganization(dto: CreateOrganizationDTO, user: IAuthUser) {
    const { name, slug, websiteUrl, logoUrl } = dto;

    const isSlugUsed = await this.findBySlug(slug);

    if (isSlugUsed) {
      throw new BadRequestException('Slug is alredy in use');
    }

    const res = await this.sequelize.transaction(async (tx) => {
      const organization = await this.organizationModel.create(
        {
          name,
          slug,
          websiteUrl,
          logoUrl,
        },
        { transaction: tx },
      );
      await this.organizationMemberModel.create(
        {
          organizationId: organization.id,
          role: MemberRole.OWNER,
          joinedAt: new Date(),
          userId: user.id,
        },
        { transaction: tx },
      );
      return organization;
    });

    return responseSender(
      RESPONSE_MESSAGE.DATA_ADDED,
      HttpStatus.OK,
      true,
      res,
    );
  }

  async getMembership(organizationId: string, userId: string) {
    return this.organizationMemberModel.findOne({
      where: {
        organizationId,
        userId,
      },
      attributes: ['organizationId', 'userId', 'role'],
    });
  }

  private async findBySlug(slug: string) {
    const res = await this.organizationModel.findOne({ where: { slug } });
    return res;
  }
}
