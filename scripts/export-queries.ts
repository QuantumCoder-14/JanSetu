import fs from 'node:fs';
import { CIVIC_DOCUMENTS, EVALUATION_BENCHMARK } from '../src/data/civicCorpus.ts';

const byId = new Map(CIVIC_DOCUMENTS.map((d) => [d.id, d]));
const esc = (s: string) => `"${String(s).replace(/"/g, '""')}"`;

const rows = ['id,query,query_language,expected_doc_id,expected_doc_title,expected_doc_language'];
for (const c of EVALUATION_BENCHMARK) {
  const d = byId.get(c.expectedSchemeId)!;
  rows.push([c.id, esc(c.query), c.queryLanguage, c.expectedSchemeId, esc(d.title), d.documentLanguage].join(','));
}
fs.writeFileSync('evaluation/queries.csv', rows.join('\n') + '\n');
console.log('wrote', rows.length - 1, 'queries to evaluation/queries.csv');
