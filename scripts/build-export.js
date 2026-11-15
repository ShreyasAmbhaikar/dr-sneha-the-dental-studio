#!/usr/bin/env node
const { execSync } = require('child_process');

process.env.OUTPUT_EXPORT = 'true';

console.log('Building Next.js Static Export for Cloudflare Pages (output directory: out)...');
try {
  execSync('npx next build', {
    stdio: 'inherit',
    env: { ...process.env, OUTPUT_EXPORT: 'true' }
  });
  console.log('\n✓ Cloudflare Pages static export built successfully into /out directory.');
} catch (err) {
  process.exit(err.status || 1);
}
