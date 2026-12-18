// Uso: node --env-file=.env.local scripts/upload-cycle-audio.mjs
import { readFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { join } from 'node:path';

import { createScriptAdmin } from './lib/supabase-admin.mjs';

const { client: supabase } = createScriptAdmin();
const audioDir = process.env.WELEARN_CYCLE_AUDIO_DIR?.trim() || join(homedir(), 'Downloads');

const FILES = [
  'a1-1', 'a1-2', 'a1-3',
  'a2-1', 'a2-2', 'a2-3',
  'b1-1', 'b1-2', 'b1-3',
];

async function upload() {
  for (const id of FILES) {
    const localPath = join(audioDir, `${id}.mp3`);
    const storagePath = `textos/${id}.mp3`;

    console.log(`Uploading ${id}.mp3...`);
    const buffer = readFileSync(localPath);

    const { error } = await supabase.storage
      .from('cycle-audio')
      .upload(storagePath, buffer, {
        contentType: 'audio/mpeg',
        upsert: true,
      });

    if (error) {
      console.error(`  ERROR ${id}`);
      process.exitCode = 1;
    } else {
      console.log(`  OK → ${storagePath}`);
    }
  }
  console.log('\nDone.');
}

await upload();
