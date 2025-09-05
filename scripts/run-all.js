#!/usr/bin/env node

/**
 * Script to run all DSA problems and JavaScript implementations
 * This script demonstrates the breadth of problems covered in the repository
 */

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readdir, stat } from 'fs/promises';
import { spawn } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ANSI color codes
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  blue: '\x1b[34m',
  magenta: '\x1b[35m',
  cyan: '\x1b[36m'
};

const colorize = (text, color) => `${colors[color]}${text}${colors.reset}`;

// List of key files to demonstrate
const demoFiles = [
  'src/dsa-problemsolving/bestTimeToSellStock.js',
  'src/dsa-problemsolving/LongestSubstringWithoutRepeating.js',
  'src/dsa-problemsolving/pattern/dp/coin.js',
  'src/dsa-problemsolving/pattern/linkedlist/LinkedList.js',
  'src/dsa-problemsolving/pattern/sliding_window/minimumSubString.js',
  'src/Javascript/memoization.js',
  'src/pollyfill/deepClone.js'
];

console.log(colorize('\n🎯 Running DSA Problem Demonstrations', 'cyan'));
console.log(colorize('=====================================\n', 'cyan'));

// Function to run a single file
async function runFile(filePath) {
  return new Promise((resolve, reject) => {
    console.log(colorize(`\n📄 Running: ${filePath}`, 'yellow'));
    console.log(colorize('─'.repeat(50), 'blue'));
    
    const child = spawn('node', [filePath], {
      stdio: 'inherit',
      cwd: join(__dirname, '..')
    });
    
    child.on('close', (code) => {
      if (code === 0) {
        console.log(colorize(`✅ Completed: ${filePath}`, 'green'));
        resolve();
      } else {
        console.log(colorize(`❌ Error in: ${filePath} (exit code: ${code})`, 'red'));
        resolve(); // Continue with other files even if one fails
      }
    });
    
    child.on('error', (error) => {
      console.log(colorize(`❌ Failed to run: ${filePath} - ${error.message}`, 'red'));
      resolve(); // Continue with other files
    });
  });
}

// Run all demo files
async function runAllDemos() {
  console.log(colorize('Starting demonstrations...\n', 'bright'));
  
  for (const file of demoFiles) {
    await runFile(file);
    // Small delay between files for better readability
    await new Promise(resolve => setTimeout(resolve, 1000));
  }
  
  console.log(colorize('\n🎉 All demonstrations completed!', 'green'));
  console.log(colorize('Check individual files for more detailed examples.', 'yellow'));
  console.log(colorize('\nFor more problems, explore the src/ directory structure.', 'blue'));
}

// Handle command line arguments
const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  console.log(colorize('\nDSA Repository - Run All Script', 'cyan'));
  console.log(colorize('Usage: npm run run:all [options]', 'yellow'));
  console.log(colorize('\nOptions:', 'bright'));
  console.log(colorize('  --help, -h    Show this help message', 'blue'));
  console.log(colorize('  --list, -l    List all available files', 'blue'));
  console.log(colorize('\nThis script runs a selection of key problems to demonstrate', 'yellow'));
  console.log(colorize('the breadth and depth of the DSA repository.', 'yellow'));
  process.exit(0);
}

if (args.includes('--list') || args.includes('-l')) {
  console.log(colorize('\n📋 Available Files:', 'cyan'));
  demoFiles.forEach((file, index) => {
    console.log(colorize(`${index + 1}. ${file}`, 'blue'));
  });
  console.log(colorize(`\nTotal: ${demoFiles.length} demonstration files`, 'green'));
  process.exit(0);
}

// Run the demonstrations
runAllDemos().catch(console.error);
