/**
 * Tool — verifyDocs
 *
 * Validates uploaded documents (CNIC, license, certificate).
 * Phase 1: stub returning structured validity. Phase 2: real OCR + verification.
 *
 * Spec: ehb-info/10-ai-system/AI-AGENT-MODE.md
 */

async function run(input = {}, ctx = {}) {
  const docType = input.docType || 'unknown';
  const docId = input.docId || null;

  // Phase 2: integrate real OCR / 3rd-party verification (NADRA, PMC, Bar Council, etc.)
  // For now, return mock based on docType
  const checks = {
    formatValid: true,
    metadataMatch: true,
    notExpired: true,
    notTampered: true,
    crossCheckPassed: docType !== 'unknown',
  };

  const allPassed = Object.values(checks).every(Boolean);

  return {
    verified: allPassed,
    docType,
    docId,
    checks,
    confidence: allPassed ? 0.85 : 0.4,
    nextStep: allPassed ? 'Auto-approve' : 'Send to franchise inspector',
  };
}

module.exports = { run };
