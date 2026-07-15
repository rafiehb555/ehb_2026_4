/**
 * Tool — buildCV
 *
 * Generates an ATS-friendly CV from extracted skills + user profile.
 * Phase 1: returns structured JSON. Phase 2 will render to PDF/DOCX.
 *
 * Spec: ehb-info/10-ai-system/AI-AGENT-MODE.md
 */

async function run(input = {}, ctx = {}) {
  const skills = input.skills || ctx.lastResult?.skills || [];
  const targetRole = input.targetRole || ctx.lastResult?.targetRole || 'Software Engineer';
  const experienceYears = input.experienceYears || ctx.lastResult?.experienceYears || 2;
  const userName = input.name || ctx.user?.name || 'Your Name';

  const cv = {
    name: userName,
    targetRole,
    summary: `${experienceYears}+ year ${targetRole} with hands-on experience in ${skills.slice(0, 3).join(', ')}. Proven track record of shipping production-grade systems with measurable impact.`,
    keySkills: skills,
    experience: [
      {
        title: targetRole,
        duration: `${Math.max(1, experienceYears - 1)} years`,
        bullets: [
          `Built and shipped 3+ ${skills[0] || 'platform'} features serving 10K+ users`,
          `Reduced ${skills[1] || 'system'} latency by 40% through caching + query optimization`,
          `Led code reviews and mentored junior engineers on ${skills[2] || 'best practices'}`,
        ],
      },
    ],
    education: [
      { degree: 'BS Computer Science', institution: 'University', year: '2020' },
    ],
    cta: {
      downloadUrl: '/api/cv/download/' + Date.now(),
      shareUrl: '/jobs?cv=' + Date.now(),
      jobMatchesUrl: '/jobs/matches',
    },
  };

  return cv;
}

module.exports = { run };
