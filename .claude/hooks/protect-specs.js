// Claude Code hook: stops Claude from editing files in specs/ with its edit tools.
let text = '';
process.stdin.on('data', (chunk) => { text += chunk; });
process.stdin.on('end', () => {
  const path = require('node:path');
  const input = JSON.parse(text);
  const file = (input.tool_input && input.tool_input.file_path) || '';
  const root = process.env.CLAUDE_PROJECT_DIR || input.cwd || process.cwd();
  const inside = path.relative(path.join(root, 'specs'), path.resolve(root, file));
  if (file && !inside.startsWith('..') && !path.isAbsolute(inside)) {
    console.error('Blocked: files in specs/ are protected. Ask the project owner first. To allow a change, the owner turns off this hook in .claude/settings.json.');
    process.exit(2);
  }
});
