// Starts the TypeScript compiler (watch mode) and the PHP built-in web server.
// Usage: npm start   ->   open http://localhost:8000
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';

const PORT = process.env.PORT ?? '8000';
const HOST = process.env.HOST ?? 'localhost'; // Docker sets 0.0.0.0
const tscBin = 'node_modules/typescript/bin/tsc';

if (!existsSync(tscBin)) {
  console.error('TypeScript not found. Please run "npm install" once.');
  process.exit(1);
}

const tsc = spawn(process.execPath, [tscBin, '--watch', '--preserveWatchOutput'], { stdio: 'inherit' });
const php = spawn('php', ['-S', `${HOST}:${PORT}`, '-t', 'public'], { stdio: 'inherit' });

php.on('error', () => {
  console.error('Could not start PHP. Is PHP (>= 8.1) installed and on your PATH?');
  tsc.kill();
  process.exit(1);
});

console.log(`\n  App: http://localhost:${PORT}\n  Stop with Ctrl+C\n`);

const stop = () => {
  tsc.kill();
  php.kill();
  process.exit(0);
};
process.on('SIGINT', stop);
process.on('SIGTERM', stop);
