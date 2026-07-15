/**
 * EHB AI Core — Main Router (the brain)
 *
 * Spec: ehb-info/10-ai-system/AI-ARCHITECTURE-PREMIUM.md
 *
 * Receives every AI request, detects intent, routes to right module.
 * Single source of routing for the entire AI system.
 */

const { detectContext } = require('./context');
const { loadMemory, saveMemory } = require('./memory');
const { canAccess } = require('./stl-check');
const { logEvent } = require('./learning');
const { runAgent } = require('./agentEngine');
const { forwardToModule, isRemoteEnabled } = require('./moduleForwarder');

// Lazy-load modules to avoid circular requires
const MODULE_REGISTRY = {
  WMS: () => require('../ai-modules/diagnosis'),
  OLS: () => require('../ai-modules/lawyer'),
  HPS: () => require('../ai-modules/tutor'),
  JPS: () => require('../ai-modules/resume'),
  GSM: () => require('../ai-modules/business'),
  FRANCHISE: () => require('../ai-modules/franchise'),
};

/**
 * Main entry point.
 * @param {Object} req - { text, userId, userType, userStl, currentPage, mode='assistant' }
 * @returns {Promise<Object>} - { result, module, confidence, suggestedNext, smartBoxes, error? }
 */
async function route(req) {
  const start = Date.now();
  const { text, userId, userType = 'buyer', userStl = 1, currentPage = '/', mode = 'assistant' } = req;

  if (!text || typeof text !== 'string' || text.trim().length < 2) {
    return { error: 'invalid_input', reason: 'Query must be at least 2 characters' };
  }

  try {
    // 1. Context detection
    const ctx = detectContext({ text, currentPage, userType, userStl });
    // ctx = { industry, suggestedModule, crossIndustryHints, confidence }

    // 2. Memory load (last 5 messages for continuity)
    const memory = await loadMemory(userId, { limit: 5 });

    // 2b. Agent / Robot mode — multi-step task execution
    if (mode === 'agent' || mode === 'robot') {
      const intent = ctx.industry?.toLowerCase() === 'jps' ? 'hire' : (ctx.industry || 'unknown').toLowerCase();
      const inferredIntent =
        /hire|candidate|employee/.test(text.toLowerCase()) ? 'hire' :
        /cv|resume/.test(text.toLowerCase()) ? 'resume' :
        /price|pricing/.test(text.toLowerCase()) ? 'pricing' :
        /verify|cnic|license/.test(text.toLowerCase()) ? 'verify' :
        intent;

      const agentOut = await runAgent({
        user: { id: userId, aiLevel: req.userAiLevel || 0, confirmed: req.confirmed || false },
        intent: inferredIntent,
        text,
        mode,
        ctx: { memory, industry: ctx.industry, userType, userStl },
      });

      // Save to memory
      await saveMemory(userId, {
        role: 'user', text, mode, industry: ctx.industry, timestamp: Date.now(),
      });
      await saveMemory(userId, {
        role: 'ai', text: JSON.stringify(agentOut.plan || {}), mode, industry: ctx.industry, timestamp: Date.now(),
      });

      logEvent({ userId, event: 'ai_agent', mode, intent: inferredIntent, durationMs: Date.now() - start });

      return { ok: agentOut.ok, mode, ...agentOut, durationMs: Date.now() - start };
    }

    // 3. Pick module (fallback to GSM if unsure) — assistant mode
    const targetIndustry = ctx.industry || 'GSM';
    const moduleLoader = MODULE_REGISTRY[targetIndustry];
    if (!moduleLoader) {
      return { error: 'unknown_industry', industry: targetIndustry };
    }
    const module = moduleLoader();

    // 4. Access check
    const access = canAccess({
      userType,
      service: module.service,
      userStl,
      userIndustry: ctx.industry,
    });
    if (!access.allowed) {
      return {
        error: 'access_denied',
        reason: access.reason,
        upgrade: access.upgradeHint,
      };
    }

    // 5. Execute module
    const moduleCtx = {
      userId,
      userType,
      userStl,
      industry: targetIndustry,
      memory,
      mode,
      crossIndustryHints: ctx.crossIndustryHints,
    };

    let response;
    let executedRemote = false;

    // Phase 4: try remote microservice first if feature flag enabled.
    if (isRemoteEnabled(targetIndustry) && mode !== 'agent') {
      try {
        const remoteData = await forwardToModule(targetIndustry, {
          query: text,
          profile: req.profile || null,
          mode,
          ctx: { userId, userType, userStl, industry: targetIndustry, memory },
        });
        if (remoteData) {
          response = {
            result: remoteData.answer,
            sources: remoteData.sources || [],
            confidence: remoteData.confidence ?? 0.85,
            suggestedNext: remoteData.suggestedFollowUps || [],
            disclaimers: remoteData.disclaimer ? [remoteData.disclaimer] : [],
            type: remoteData.type,
            _remote: true,
          };
          executedRemote = true;
        }
      } catch (remoteErr) {
        // Soft-fall back to in-process if microservice fails
        console.warn(`[ai-core/router] remote ${targetIndustry} failed, falling back:`, remoteErr.message);
        logEvent({ userId, event: 'ai_module_remote_fallback', industry: targetIndustry, error: remoteErr.message });
      }
    }

    if (!executedRemote) {
      if (mode === 'agent' && typeof module.agentPlan === 'function') {
        response = await module.agentPlan(text, moduleCtx);
      } else {
        response = await module.handle(text, moduleCtx);
      }
    }

    // 6. Save to memory
    await saveMemory(userId, {
      query: text,
      response,
      industry: targetIndustry,
      timestamp: Date.now(),
    });

    // 7. Log event for learning
    logEvent({
      userId,
      event: 'ai_query',
      industry: targetIndustry,
      service: module.service,
      durationMs: Date.now() - start,
    });

    // 8. Return enriched response
    return {
      ok: true,
      result: response.result,
      module: targetIndustry.toLowerCase(),
      service: module.service,
      confidence: response.confidence ?? ctx.confidence,
      sources: response.sources || [],
      disclaimers: response.disclaimers || [],
      suggestedNext: response.suggestedNext || [],
      crossIndustryHints: ctx.crossIndustryHints || [],
      executedVia: executedRemote ? 'microservice' : 'in-process',
      durationMs: Date.now() - start,
    };
  } catch (err) {
    console.error('[ai-core/router] error:', err);
    logEvent({
      userId,
      event: 'ai_error',
      error: err.message,
      durationMs: Date.now() - start,
    });
    return { error: 'internal_error', reason: err.message };
  }
}

/**
 * Get smart-box suggestions for current page (right-side cards).
 * Called periodically by frontend Smart Boxes component.
 */
async function suggestBoxes(req) {
  const { userId, userType = 'buyer', userStl = 1, currentPage = '/' } = req;
  const ctx = detectContext({ text: '', currentPage, userType, userStl });
  const targetIndustry = ctx.industry || 'GSM';
  const moduleLoader = MODULE_REGISTRY[targetIndustry];
  if (!moduleLoader) return { boxes: [] };

  const module = moduleLoader();
  if (typeof module.suggest !== 'function') return { boxes: [] };

  const boxes = await module.suggest({
    userId,
    userType,
    userStl,
    industry: targetIndustry,
    currentPage,
  });
  return { boxes: boxes.slice(0, 3) }; // max 3 per spec
}

module.exports = { route, suggestBoxes, MODULE_REGISTRY };
