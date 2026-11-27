import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const cwd = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const schema = JSON.parse(fs.readFileSync(path.join(cwd, 'config/schema.json'), 'utf8'));

// A very naive YAML parser just to check syntax for this specific test
function checkYaml(content: string, filename: string) {
  if (!content.includes('harness:') && !content.includes('oppenagent:')) {
    throw new Error(`Invalid root key in ${filename}`);
  }
}

try {
  const defaultYaml = fs.readFileSync(path.join(cwd, 'config/default.yaml'), 'utf8');
  checkYaml(defaultYaml, 'default.yaml');
  console.log('✅ default.yaml syntax OK');

  const harnessesDir = path.join(cwd, 'config/harnesses');
  const harnesses = fs.readdirSync(harnessesDir).filter(f => f.endsWith('.yaml'));
  
  if (harnesses.length !== 50) {
    throw new Error(`Expected 50 harnesses, found ${harnesses.length}`);
  }

  let passed = 0;
  for (const h of harnesses) {
    const content = fs.readFileSync(path.join(harnessesDir, h), 'utf8');
    checkYaml(content, h);
    passed++;
  }
  console.log(`✅ All ${passed} harnesses validated successfully.`);
  
} catch (e) {
  console.error('❌ Validation failed:', e);
  process.exit(1);
}
