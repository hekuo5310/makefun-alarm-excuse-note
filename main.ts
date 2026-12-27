// Someone Must Lead — entry for u-crisp-walrus-32-your-alarm-clock-writes-your-excuse-8b403e85.
// The clock writes the note and takes command.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The submitted sentence, kept exactly as written.
const line = "Dear boss: I rang at seven, he negotiated like a hostage, the snooze button caved twice, and I write this note because someone in this room must show leadership.";

// Re-check the kit gate at runtime so a bad edit fails here, not later.
const cap = 200;
if ([...line].length > cap || line.includes('\n')) {
  throw new Error(`line breaks the ${cap}-character one-line gate`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
