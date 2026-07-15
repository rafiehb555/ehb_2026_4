import { Body, Controller, Get, Param, Post, UseGuards } from '@nestjs/common';
import { CreateWorkspaceInput, WorkspaceType } from '@ehb/contracts';
import { WorkspaceService } from './workspace.service';
import { TenancyGuard } from './tenancy.guard';
import { WorkspaceScoped, Principal } from './decorators';

class CreateWorkspaceDto implements CreateWorkspaceInput {
  orgId!: string;
  region!: string;
  type?: WorkspaceType;
  parentId?: string;
}
class AddMemberDto {
  principalId!: string;
}

/** Workspace API — under /api/v1/workspace. */
@Controller('workspace')
export class WorkspaceController {
  constructor(private readonly workspaces: WorkspaceService) {}

  @Post()
  create(@Body() body: CreateWorkspaceDto) {
    return this.workspaces.create(body);
  }

  @Get(':id')
  resolve(@Param('id') id: string) {
    return this.workspaces.resolve(id);
  }

  @Post(':id/member')
  addMember(@Param('id') id: string, @Body() body: AddMemberDto) {
    return this.workspaces.addMember(id, body.principalId);
  }

  /** Demonstrates isolation: requires a workspace the caller belongs to. */
  @Get(':id/whoami')
  @WorkspaceScoped()
  @UseGuards(TenancyGuard)
  whoami(@Param('id') id: string, @Principal() principalId?: string) {
    return { workspaceId: id, principalId, member: true };
  }
}
