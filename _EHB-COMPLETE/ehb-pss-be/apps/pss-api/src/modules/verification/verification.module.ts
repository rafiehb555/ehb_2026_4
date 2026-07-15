import { Module } from '@nestjs/common';
import { VerificationController } from './verification.controller';
import { VerificationService } from './verification.service';
import { VaultService } from './vault.service';
import { EngineRegistry } from './engines/engine.registry';
import { ManualReviewEngine } from './engines/manual-review.engine';
import { EhbUserGuard } from '../auth/ehb-user.guard';
import { CriteriaModule } from '../criteria/criteria.module';
import { AuthModule } from '../auth/auth.module';

/**
 * Verification Apps module — active-proof verification with verify-once / reuse.
 *
 * Owns:
 *   verification_apps (registry) · user_verifications (the Vault) · verification_requests (queue)
 *
 * Endpoints (verification.controller):
 *   admin (AdminKeyGuard): app registry CRUD · review queue · approve/reject · vault view/revoke
 *   platform (PlatformKeyGuard): POST /verification/preflight
 *   user (EhbUserGuard): start · submit · me
 *
 * Imports CriteriaModule (preflight resolves required apps from criteria) and
 * AuthModule (AdminKeyGuard + PlatformKeyGuard). Exports VaultService so
 * SqEngineModule can pre-fetch the vault during scoring (vault-aware criteria).
 */
@Module({
  imports: [CriteriaModule, AuthModule],
  controllers: [VerificationController],
  providers: [
    VerificationService,
    VaultService,
    EngineRegistry,
    ManualReviewEngine,
    EhbUserGuard,
  ],
  exports: [VaultService, VerificationService],
})
export class VerificationModule {}
