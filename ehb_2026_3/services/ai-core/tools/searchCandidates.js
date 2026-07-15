/**
 * Tool — searchCandidates
 *
 * Searches JPS profiles for candidates matching a query.
 * In production, queries Mongo `users` collection filtered by role='service_provider' || skills match.
 * Phase 1: returns mock data with realistic shape.
 *
 * Spec: ehb-info/10-ai-system/AI-AGENT-MODE.md
 */

async function run(input = {}, ctx = {}) {
  const { q = '', industry, location, limit = 20 } = input;

  // Phase 2: replace with real Mongo query
  // const User = require('../../api/src/models/User');
  // const candidates = await User.find({
  //   $text: { $search: q },
  //   industry: industry || { $exists: true },
  //   location: location ? new RegExp(location, 'i') : { $exists: true }
  // }).limit(limit);

  // Mock data for now
  const mock = [
    { id: 'u_001', name: 'Ali Raza', stl: 7, ai: 4, skills: ['React', 'Node'], rate: 'PKR 250K', location: 'Lahore', industry: 'ITS' },
    { id: 'u_002', name: 'Sara Khan', stl: 6, ai: 3, skills: ['Design', 'Figma'], rate: 'PKR 180K', location: 'Karachi', industry: 'ITS' },
    { id: 'u_003', name: 'Hamza Iqbal', stl: 8, ai: 5, skills: ['React', 'TypeScript'], rate: 'PKR 320K', location: 'Islamabad', industry: 'ITS' },
    { id: 'u_004', name: 'Fatima Noor', stl: 5, ai: 2, skills: ['Backend', 'Python'], rate: 'PKR 200K', location: 'Lahore', industry: 'ITS' },
    { id: 'u_005', name: 'Bilal Ahmed', stl: 9, ai: 7, skills: ['Full-stack', 'AWS'], rate: 'PKR 450K', location: 'Karachi', industry: 'ITS' },
  ];

  const filtered = mock.filter((m) =>
    !q || m.skills.some((s) => s.toLowerCase().includes(q.toLowerCase())) || m.name.toLowerCase().includes(q.toLowerCase())
  );

  return {
    candidates: filtered.slice(0, limit),
    totalFound: filtered.length,
    query: q,
    industry,
    location,
  };
}

module.exports = { run };
