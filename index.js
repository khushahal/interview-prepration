#!/usr/bin/env node

/**
 * DSA Problem Solving Repository
 * Main entry point for running DSA problems and JavaScript implementations
 */

import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readdir, stat } from 'fs/promises';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// ANSI color codes for console output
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

// Helper function to get colored output
const colorize = (text, color) => `${colors[color]}${text}${colors.reset}`;

// Display welcome message
console.log(colorize('\n🚀 DSA Problem Solving Repository', 'cyan'));
console.log(colorize('=====================================', 'cyan'));
console.log(colorize('A comprehensive collection of Data Structures and Algorithms problems\n', 'yellow'));

// Display available categories
console.log(colorize('📁 Available Categories:', 'bright'));
console.log(colorize('├── Core DSA Problems', 'green'));
console.log(colorize('├── Pattern-Based Solutions', 'green'));
console.log(colorize('├── JavaScript Concepts', 'green'));
console.log(colorize('├── Polyfills', 'green'));
console.log(colorize('└── System Design & Utilities', 'green'));

console.log(colorize('\n💡 Usage Examples:', 'bright'));
console.log(colorize('npm run run:array      # Run array problems', 'blue'));
console.log(colorize('npm run run:dp         # Run dynamic programming problems', 'blue'));
console.log(colorize('npm run run:linkedlist # Run linked list implementations', 'blue'));
console.log(colorize('npm run run:memoization # Run memoization examples', 'blue'));
console.log(colorize('npm run run:polyfill   # Run polyfill implementations', 'blue'));
console.log(colorize('npm run run:all        # Run all problems', 'blue'));

console.log(colorize('\n🔧 Direct Execution:', 'bright'));
console.log(colorize('node src/dsa-problemsolving/bestTimeToSellStock.js', 'magenta'));
console.log(colorize('node src/Javascript/memoization.js', 'magenta'));
console.log(colorize('node src/pollyfill/deepClone.js', 'magenta'));

console.log(colorize('\n📚 For detailed information, check the README.md file', 'yellow'));
console.log(colorize('Happy Coding! 🎉\n', 'green'));
