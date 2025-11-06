#!/usr/bin/env node

const args = process.argv.slice(2);

function printHelp() {
  console.log('contexto-mcp CLI placeholder');
  console.log('Usage: contexto-mcp <command>');
  console.log('Commands:');
  console.log('  init   Print placeholder init message');
  console.log('  run    Print placeholder run message');
}

if (args.includes('init')) {
  console.log('contexto-mcp placeholder: init called. No action in v1 skeleton.');
  process.exit(0);
} else if (args.includes('run')) {
  console.log('contexto-mcp placeholder: run called. No action in v1 skeleton.');
  process.exit(0);
} else if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  printHelp();
  process.exit(0);
} else {
  printHelp();
  process.exit(0);
}
