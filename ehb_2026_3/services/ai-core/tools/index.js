/**
 * AI Core — Tools Layer (Agent Mode actions)
 *
 * Tools are real DB/API actions, NOT LLM text generation.
 * Each tool has a `run(input, ctx)` function that returns structured data.
 *
 * Spec: ehb-info/10-ai-system/AI-AGENT-MODE.md
 *
 * AUTO-SAVE: Any change here MUST update AI-AGENT-MODE.md.
 */

const searchCandidates = require('./searchCandidates');
const rankCandidates = require('./rankCandidates');
const shortlist = require('./shortlist');
const extractSkills = require('./extractSkills');
const buildCV = require('./buildCV');
const pricingSuggest = require('./pricingSuggest');
const verifyDocs = require('./verifyDocs');

module.exports = {
  searchCandidates,
  rankCandidates,
  shortlist,
  extractSkills,
  buildCV,
  pricingSuggest,
  verifyDocs,
};
