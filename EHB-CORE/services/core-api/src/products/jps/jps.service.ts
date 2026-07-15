import { Injectable } from '@nestjs/common';
import { EmploymentType, PassportView } from '@ehb/contracts';
import { UideService } from '../../uide/uide.service';
import { WorkspaceService } from '../../platform/workspace.service';
import { UgeService } from '../../uge/uge.service';
import { UweService } from '../../uwe/uwe.service';
import { UseService } from '../../use/use.service';
import { UcreService } from '../../ucre/ucre.service';
import { UppeService } from '../../uppe/uppe.service';
import { UpreService } from '../../upre/upre.service';
import { UkeService } from '../../uke/uke.service';

/**
 * JPS (Job & Professional System) — PRODUCT layer (Phase P1). A thin orchestration
 * over the engines (Vol 1 §7 plug-in contract). It owns NO identity/money/trust
 * logic — it composes UIDE·UPPE·UPRE·UWE·USE·UCRE·UKE·UGE into the professional
 * lifecycle flow. Human gates are enforced by UGE; money by USE; etc.
 */
@Injectable()
export class JpsService {
  constructor(
    private readonly uide: UideService,
    private readonly workspaces: WorkspaceService,
    private readonly uge: UgeService,
    private readonly uwe: UweService,
    private readonly use: UseService,
    private readonly ucre: UcreService,
    private readonly uppe: UppeService,
    private readonly upre: UpreService,
    private readonly uke: UkeService,
  ) {}

  // ---- Stage 1–2: Signup + Profile (professional) ----
  async registerProfessional(name: string, region = 'PK') {
    const { id, serial } = await this.uide.mint({ type: 'USR', region });
    await this.uppe.ensure(id, serial);
    await this.uppe.appendRecord(id, { section: 'identity', record: { name } });
    return { professionalId: id, serial };
  }

  // ---- Stage 3: Verification (PSS attaches) ----
  async verify(professionalId: string, pssLevel: number) {
    await this.uppe.appendRecord(professionalId, { section: 'pss_status', record: { pssLevel } });
    return { ok: true, pssLevel };
  }

  // ---- Stage: Learning ----
  async enrollLearning(professionalId: string, courseTitle: string, authoredBy: string) {
    const ku = await this.uke.index({ sourceClass: 'ehb_curated', kind: 'lesson', title: courseTitle, content: courseTitle, authoredBy });
    await this.uppe.appendRecord(professionalId, { section: 'learning', record: { course: courseTitle } });
    return { courseId: ku.id, title: courseTitle };
  }

  // ---- Employer signup + workspace (company) ----
  async registerEmployer(region = 'PK') {
    const org = await this.uide.mint({ type: 'ORG', region });
    const ws = await this.workspaces.create({ orgId: org.id, region, type: 'company' });
    return { employerId: org.id, workspaceId: ws.id };
  }

  /** An officer's human approval for a governed action (Vol 2 §9). */
  async approveGate(officerId: string, action: string, workspaceId?: string): Promise<string> {
    const appr = await this.uge.requestApproval({ action, requestedBy: officerId, workspaceId });
    await this.uge.decideApproval(appr.id, { outcome: 'approved', decidedBy: officerId });
    return appr.id;
  }

  // ---- Stage: Post Job (human-gated: job_publish) ----
  async postJob(employerId: string, workspaceId: string, officerId: string) {
    const approvalId = await this.approveGate(officerId, 'job_publish', workspaceId);
    const job = await this.uwe.create({ kind: 'job', workspaceId, ownerId: employerId });
    return { job, approvalId };
  }

  // ---- Stage: Apply (candidate assigned to the job work item) ----
  async apply(jobId: string, candidateId: string) {
    return this.uwe.assign(jobId, candidateId);
  }

  // ---- Stage: Offer / Hire (human-gated: offer) ----
  async hire(candidateId: string, employerId: string, workspaceId: string, type: EmploymentType, officerId: string) {
    const emp = await this.uwe.createEmployment({ workerId: candidateId, employerId, workspaceId, type });
    const offerApproval = await this.approveGate(officerId, 'offer', workspaceId);
    const withOffer = await this.uwe.advanceStage(emp.id, 'offer', offerApproval);
    await this.workspaces.addMember(workspaceId, candidateId);
    await this.uppe.appendRecord(candidateId, { section: 'employment', record: { employerId, employmentId: emp.id, stage: 'offer' } });
    return withOffer;
  }

  // ---- Stage: Onboarding (human-gated: joining → payroll trigger startedOn) ----
  async onboard(employmentId: string, officerId: string, workspaceId: string) {
    const approval = await this.approveGate(officerId, 'joining', workspaceId);
    return this.uwe.advanceStage(employmentId, 'onboarding', approval);
  }

  // ---- Stage: Payroll (USE, human-gated: financial) ----
  async runPayroll(subjectId: string, employerId: string, workspaceId: string, amount: number, officerId: string) {
    const settlement = await this.use.createSettlement({ subjectId, payerId: employerId, type: 'monthly', amount });
    const approval = await this.approveGate(officerId, 'financial', workspaceId);
    const released = await this.use.release(settlement.id, approval);
    return released;
  }

  // ---- Stage: Performance / work completion (fires USE→UPRE→UPPE→UAE→UNE chain) ----
  async completeWork(workId: string) {
    return this.uwe.approve(workId);
  }

  // ---- Stage: Dispute (UCRE) ----
  async openDispute(kind: 'payroll' | 'contract_violation' | 'freelance' | 'promotion_appeal', openedBy: string, againstId?: string, workRef?: string) {
    return this.ucre.open({ kind, openedBy, againstId, workRef });
  }

  // ---- Reads ----
  async passport(professionalId: string, view: PassportView = 'public') {
    return this.uppe.getPassport(professionalId, view);
  }
  async reputation(professionalId: string) {
    return this.upre.getReputation(professionalId);
  }
}
