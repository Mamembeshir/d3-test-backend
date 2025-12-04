/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-argument */
import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Param,
  Body,
  Req,
  ForbiddenException,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from '@thallesp/nestjs-better-auth';
import { db } from '../db';
import { outline, member } from '../drizzle/schema';
import { and, eq } from 'drizzle-orm';

@Controller('org/:orgId/outlines')
@UseGuards(AuthGuard)
export class OutlineController {
  // Ensure user is a member of the org
  private async requireMember(userId: string, orgId: string) {
    const m = await db
      .select()
      .from(member)
      .where(and(eq(member.userId, userId), eq(member.organizationId, orgId)))
      .limit(1);
    if (!m[0]) throw new ForbiddenException('Not a member');
    return m[0];
  }

  @Post()
  async create(
    @Req() req: any,
    @Param('orgId') orgId: string,
    @Body()
    body: {
      header: string;
      sectionType:
        | 'Table of Contents'
        | 'Executive Summary'
        | 'Technical Approach'
        | 'Design'
        | 'Capabilities'
        | 'Focus Document'
        | 'Narrative';
      status?: 'Pending' | 'In-Progress' | 'Completed';
      target: number;
      limit: number;
      reviewer: 'Assim' | 'Bini' | 'Mami';
    },
  ) {
    console.log('Req keys:', Object.keys(req));
    console.log('Req user:', req.user);
    console.log('Req headers:', req.headers);
    await this.requireMember(req.user?.id, orgId);

    const [result] = await db
      .insert(outline)
      .values({
        id: crypto.randomUUID(),
        organizationId: orgId,
        status: 'Pending',
        ...body,
      })
      .returning();

    return result;
  }

  @Get()
  async list(@Req() req: any, @Param('orgId') orgId: string) {
    await this.requireMember(req.user.id, orgId);
    return db.select().from(outline).where(eq(outline.organizationId, orgId));
  }

  @Get(':id')
  async get(
    @Req() req: any,
    @Param('orgId') orgId: string,
    @Param('id') id: string,
  ) {
    await this.requireMember(req.user.id, orgId);
    const [o] = await db
      .select()
      .from(outline)
      .where(and(eq(outline.organizationId, orgId), eq(outline.id, id)));
    if (!o) throw new ForbiddenException('Outline not found');
    return o;
  }

  @Patch(':id')
  async update(
    @Req() req: any,
    @Param('orgId') orgId: string,
    @Param('id') id: string,
    @Body()
    body: Partial<{
      header: string;
      sectionType:
        | 'Table of Contents'
        | 'Executive Summary'
        | 'Technical Approach'
        | 'Design'
        | 'Capabilities'
        | 'Focus Document'
        | 'Narrative';
      status: 'Pending' | 'In-Progress' | 'Completed';
      target: number;
      limit: number;
      reviewer: 'Assim' | 'Bini' | 'Mami';
    }>,
  ) {
    await this.requireMember(req.user.id, orgId);

    await db
      .update(outline)
      .set(body)
      .where(and(eq(outline.id, id), eq(outline.organizationId, orgId)));

    return { success: true };
  }

  @Delete(':id')
  async remove(
    @Req() req: any,
    @Param('orgId') orgId: string,
    @Param('id') id: string,
  ) {
    const mem = await this.requireMember(req.user.id, orgId);

    if (mem.role !== 'owner')
      throw new ForbiddenException('Only owner can delete');

    await db
      .delete(outline)
      .where(and(eq(outline.id, id), eq(outline.organizationId, orgId)));

    return { success: true };
  }
}
