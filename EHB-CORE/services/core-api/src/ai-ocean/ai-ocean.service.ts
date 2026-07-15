import { BadRequestException, Injectable } from '@nestjs/common';
import { AiAgent, AiAnswer, AiRecommendation } from '@ehb/contracts';
import { UkeService } from '../uke/uke.service';
import { UneService } from '../une/une.service';
import { UaeService } from '../uae/uae.service';
import { UgeService } from '../uge/uge.service';
import { isAgent } from './agents';
import { isHumanGated } from '../uge/governance.rules';

/**
 * AI Ocean (E9) — the advisory intelligence layer (Vol 0 §2, Vol 1 §6).
 *
 * Guardrails (structural + logical):
 *  - NO direct DB access — this service injects ONLY other engines (UKE/UNE/UAE/UGE),
 *    never Prisma/Mongo. It works through the engines, exactly like Vol 1 mandates.
 *  - NO decisions — every output is advisory (`advisory: true`, `decidedBy: null`).
 *    Human-gated actions are only *recommended*; a human/DMO decides via UGE.
 *  - Reads knowledge via UKE, sends via UNE, produces insight via UAE, gated by UGE.
 */
@Injectable()
export class AiOceanService {
  constructor(
    private readonly uke: UkeService,
    private readonly une: UneService,
    private readonly uae: UaeService,
    private readonly uge: UgeService,
  ) {}

  /** Ask an agent — answers ONLY from official knowledge (UKE), always advisory. */
  async ask(agent: string, query: string): Promise<AiAnswer> {
    if (!isAgent(agent)) throw new BadRequestException('UNKNOWN_AGENT');
    const chunks = await this.uke.retrieve(query);
    const answer = chunks.length
      ? `Based on ${chunks.length} official source(s): ${chunks[0].snippet}`
      : 'No official knowledge found — cannot advise reliably.';
    return { agent, query, answer, sources: chunks.map((c) => ({ id: c.id, title: c.title, snippet: c.snippet })), advisory: true };
  }

  /**
   * Recommend an action — NEVER executes it. Governed actions come back marked
   * requiresHumanApproval and (optionally) with a PENDING UGE approval a human decides.
   */
  async recommend(agent: string, action: string, rationale: string, requestedBy?: string): Promise<AiRecommendation> {
    if (!isAgent(agent)) throw new BadRequestException('UNKNOWN_AGENT');
    const gated = isHumanGated(action);
    let approvalId: string | undefined;
    if (gated && requestedBy) {
      // AI may *request* human review; it can never decide (decidedBy stays null).
      const appr = await this.uge.requestApproval({ action, requestedBy });
      approvalId = appr.id;
    }
    return { agent, action, rationale, advisory: true, requiresHumanApproval: gated, approvalId, decidedBy: null };
  }

  /** Advisory reminder/suggestion via UNE (a notification, never a decision). */
  async suggest(recipientId: string, templateId: string): Promise<{ ok: boolean }> {
    await this.une.send({ recipientId, templateId, priority: 'low', data: { source: 'ai-ocean', advisory: true } });
    return { ok: true };
  }

  /** Insight via UAE (read-only, advisory). */
  async insight(role: string) {
    return this.uae.dashboard(role);
  }

  agents(): AiAgent[] {
    return [...(['coach', 'mentor', 'hr', 'recruiter', 'knowledge', 'career', 'manager', 'compliance', 'research', 'support'] as AiAgent[])];
  }
}
