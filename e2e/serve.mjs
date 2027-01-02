import { execSync, spawn } from 'node:child_process';
import { rmSync } from 'node:fs';

const [port, state] = process.argv.slice(2);
const run = (cmd) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, CI: '1' } });

rmSync(state, { recursive: true, force: true });
run('npm run build');
run(`npx wrangler d1 migrations apply sawatdi-db --local --persist-to ${state}`);
spawn(`npx wrangler pages dev ./dist --ip 127.0.0.1 --port ${port} --persist-to ${state} --binding GOOGLE_CLIENT_ID=test-client --binding GOOGLE_CLIENT_SECRET=test-secret --binding "ADMIN_EMAIL=first@example.com,owner@example.com" --binding GOOGLE_TOKEN_URL=http://127.0.0.1:8800/token --binding RESEND_API_KEY=test-mail-key --binding RESEND_URL=http://127.0.0.1:8801/emails`, { stdio: 'inherit', shell: true });
