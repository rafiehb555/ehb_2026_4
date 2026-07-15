/**
 * kb-index queue processor
 *
 * Job payload: { docId, userId, name, mime, sizeBytes, s3Url }
 *
 * Pipeline:
 *   1. Download from s3Url
 *   2. Extract text by mime (pdf-parse / mammoth / xlsx / image OCR)
 *   3. Chunk (~1000 tokens with 100-token overlap)
 *   4. Embed each chunk (OpenAI text-embedding-3-small)
 *   5. Persist to KbDocument + KbChunk Mongo models (or pgvector)
 *   6. Update doc status to 'indexed'
 */

const CHUNK_SIZE = 1000;       // approx tokens (≈4000 chars)
const CHUNK_OVERLAP = 100;

function extractTextStub(mime, _payload) {
  // Phase 4 backend will swap with real extractors:
  //   pdf       → pdf-parse
  //   docx      → mammoth.extractRawText
  //   xlsx/csv  → SheetJS
  //   txt/md    → identity
  //   image     → tesseract.js
  //   audio/video → openai whisper
  if (mime === 'application/pdf') return 'Demo: extracted ~3200 words from PDF';
  if (mime?.includes('word'))     return 'Demo: extracted ~1800 words from DOCX';
  if (mime?.includes('sheet'))    return 'Demo: extracted ~600 cells from spreadsheet';
  if (mime?.startsWith('image/')) return 'Demo: OCR extracted ~120 words from image';
  if (mime?.startsWith('audio/')) return 'Demo: Whisper transcribed ~4 minutes';
  return 'Demo: plain text 1200 chars';
}

function chunkText(text) {
  const chunks = [];
  const charsPerChunk = CHUNK_SIZE * 4;       // approx
  const overlap = CHUNK_OVERLAP * 4;
  let start = 0;
  while (start < text.length) {
    const end = Math.min(start + charsPerChunk, text.length);
    chunks.push(text.slice(start, end));
    if (end === text.length) break;
    start = end - overlap;
  }
  return chunks;
}

async function embedStub(_chunk) {
  // Phase 4 backend: openai.embeddings.create({ model: 'text-embedding-3-small', input: chunk })
  //                  → returns 1536-dim vector
  return new Array(8).fill(0).map(() => Math.random()); // demo 8-dim placeholder
}

export default async function processKbIndex(job) {
  const { docId, userId, name, mime, sizeBytes } = job.data;

  await job.updateProgress(10);
  // 1+2. Download + extract
  const text = extractTextStub(mime, job.data);
  await job.updateProgress(40);

  // 3. Chunk
  const chunks = chunkText(text);
  await job.updateProgress(60);

  // 4. Embed each chunk
  const embeddings = [];
  for (let i = 0; i < chunks.length; i++) {
    const vec = await embedStub(chunks[i]);
    embeddings.push({ chunkId: `${docId}-c${i}`, text: chunks[i], vector: vec });
    await job.updateProgress(60 + Math.round(((i + 1) / chunks.length) * 35));
  }

  // 5+6. Persist (Phase 4 backend will write to KbChunk + update KbDocument.status)
  await job.updateProgress(100);

  return {
    docId,
    userId,
    name,
    sizeBytes,
    chunks: chunks.length,
    embeddingsStored: embeddings.length,
    indexedAt: new Date().toISOString(),
    status: 'indexed',
  };
}
