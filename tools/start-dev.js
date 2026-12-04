const { spawn } = require('node:child_process');
const path = require('node:path');

const projectDir = path.resolve(__dirname, '..');
const backendDir = path.resolve(projectDir, '..', 'backend');
const children = [];
let stopping = false;

function stopAll(exitCode = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) {
    if (!child.killed) child.kill('SIGTERM');
  }
  setTimeout(() => process.exit(exitCode), 300);
}

function launch(name, args, cwd) {
  const child = spawn(process.execPath, args, { cwd, stdio: 'inherit' });
  children.push(child);
  child.on('error', (error) => {
    console.error(`[${name}] No se pudo iniciar: ${error.message}`);
    stopAll(1);
  });
  child.on('exit', (code) => {
    if (!stopping) {
      console.error(`[${name}] Terminó con código ${code ?? 'desconocido'}.`);
      stopAll(code || 1);
    }
  });
}

launch('backend', ['server.js'], backendDir);
launch('angular', [path.join(projectDir, 'node_modules', '@angular', 'cli', 'bin', 'ng.js'), 'serve'], projectDir);

process.on('SIGINT', () => stopAll(0));
process.on('SIGTERM', () => stopAll(0));
