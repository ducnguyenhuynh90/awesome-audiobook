import { spawn } from 'child_process';
import { readFile, unlink } from 'fs/promises';
import { randomUUID } from 'crypto';
import { join } from 'path';
import { tmpdir } from 'os';

export async function synthesize(text: string, modelPath: string): Promise<Buffer> {
  const outFile = join(tmpdir(), `piper-${randomUUID()}.wav`);

  await new Promise<void>((resolve, reject) => {
    const proc = spawn('piper', ['--model', modelPath, '--output_file', outFile], {
      stdio: ['pipe', 'pipe', 'pipe'],
    });

    let stderr = '';
    proc.stderr?.on('data', (d: Buffer) => { stderr += d.toString(); });

    proc.stdin.write(text, 'utf8');
    proc.stdin.end();

    proc.on('close', (code) => {
      if (code === 0) resolve();
      else reject(new Error(`piper exited with code ${code}: ${stderr.slice(0, 300)}`));
    });
    proc.on('error', (e) => reject(new Error(`piper not found in PATH: ${e.message}`)));
  });

  const buf = await readFile(outFile);
  await unlink(outFile).catch(() => {});
  return buf;
}
