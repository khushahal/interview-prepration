# DSA & Problem Solving Practice Repository

A comprehensive collection of Data Structures and Algorithms problems, JavaScript implementations, and system design patterns for interview preparation and skill development.

## 📚 Table of Contents

- [Overview](#overview)
- [Repository Structure](#repository-structure)
- [Problem Categories](#problem-categories)
- [Getting Started](#getting-started)
- [Code Organization](#code-organization)
- [Features](#features)
- [Contributing](#contributing)

## 🎯 Overview

This repository contains a well-organized collection of DSA problems, JavaScript implementations, and system design patterns. Each solution includes detailed explanations, complexity analysis, and test cases to help understand the underlying concepts and patterns.

## 📁 Repository Structure

```
src/
├── dsa-problemsolving/           # Core DSA problems
│   ├── bestTimeToSellStock.js
│   ├── dailyTempratures.js
│   ├── LongestSubstringWithoutRepeating.js
│   ├── groupAnagrams.js
│   ├── moveZero.js
│   └── pattern/                  # Pattern-based solutions
│       ├── array/               # Array manipulation patterns
│       ├── dp/                  # Dynamic Programming
│       ├── linkedlist/          # Linked List operations
│       ├── prefixsum/           # Prefix Sum techniques
│       ├── sliding_window/      # Sliding Window algorithms
│       ├── sweepline/           # Sweep Line algorithms
│       └── tree/                # Tree traversal and operations
├── Javascript/                   # Advanced JavaScript concepts
│   ├── memoization.js
│   ├── curryWithPlaceholder.js
│   ├── ConcurrentTaskRunner.js
│   └── BinarySubString.js
├── pollyfill/                   # JavaScript polyfills
│   ├── deepClone.js
│   ├── arrayReducer.js
│   ├── functionbind.js
│   └── promiseFinally.js
├── js-problems/                 # System design & utilities
│   ├── analytics.js
│   ├── eventEmitter.js
│   └── featureFlag.js
└── Utils/                       # Utility functions
    └── stringUtils.js
```

## 🧩 Problem Categories

### Core DSA Problems
- **Array Problems**: Best Time to Buy/Sell Stock, Daily Temperatures, Move Zeros
- **String Problems**: Longest Substring Without Repeating Characters, Group Anagrams
- **Dynamic Programming**: Form Word from Word, Coin Change Problem
- **Hash Map/Set**: Group Anagrams, Longest Consecutive Sequence

### Algorithm Patterns
- **Sliding Window**: Minimum Window Substring, Longest Substring Without Repeating
- **Two Pointers**: Move Zeros, Array manipulation
- **Dynamic Programming**: Coin Change, Form Word problems
- **Greedy Algorithms**: Best Time to Buy/Sell Stock
- **Prefix Sum**: Pivot Index, Range Sum Queries
- **Sweep Line**: Print Request Every Second

### Data Structures
- **Linked List**: Complete implementation with CRUD operations
- **Tree**: Sum of Children Tree, Tree traversal
- **Array**: Diagonal Traverse, Jagged Array Traversal

### JavaScript Concepts
- **Advanced Functions**: Memoization, Curry with Placeholders
- **Concurrency**: Concurrent Task Runner
- **Polyfills**: Deep Clone, Array methods, Promise finally
- **System Design**: Event Emitter, Analytics, Feature Flags

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd problem-solving

# Install dependencies (if any)
npm install
```

### Running Problems
Each file can be run independently using Node.js:

```bash
# Run a specific problem
node src/dsa-problemsolving/bestTimeToSellStock.js

# Run a pattern-based solution
node src/dsa-problemsolving/pattern/sliding_window/minimumSubString.js

# Run JavaScript concepts
node src/Javascript/memoization.js

# Run polyfills
node src/pollyfill/deepClone.js
```

## 📋 Code Organization

### Problem Structure
Each problem file follows a consistent structure:
- **Problem Description**: Clear explanation of the problem
- **Examples**: Input/output examples with explanations
- **Approach**: Algorithm explanation and strategy
- **Complexity Analysis**: Time and space complexity
- **Solution**: Clean, well-commented implementation
- **Test Cases**: Examples to verify the solution

### Code Quality Features
- ✅ Comprehensive comments and documentation
- ✅ Multiple test cases for each solution
- ✅ Complexity analysis (Time & Space)
- ✅ Clean, readable code structure
- ✅ Consistent naming conventions
- ✅ Error handling and edge cases

## 🌟 Features

### Algorithmic Patterns Covered
- **Sliding Window**: Efficient substring and subarray problems
- **Two Pointers**: Array manipulation and searching
- **Dynamic Programming**: Optimization problems
- **Greedy Algorithms**: Local optimization strategies
- **Hash Map/Set**: Fast lookups and counting
- **Tree Traversal**: DFS, BFS, and specialized traversals
- **Graph Algorithms**: Pathfinding and connectivity

### JavaScript-Specific Features
- **Memoization**: Performance optimization technique
- **Currying**: Function composition and partial application
- **Concurrency**: Async programming patterns
- **Polyfills**: Native method implementations
- **System Design**: Scalable architecture patterns

### Data Structure Implementations
- **Linked List**: Complete CRUD operations
- **Tree**: Traversal and manipulation
- **Hash Map**: Custom implementations
- **Stack/Queue**: Using arrays and linked lists

## 📊 Problem Difficulty Distribution

- **Easy**: 30% - Basic array/string manipulation
- **Medium**: 50% - Complex algorithms and data structures
- **Hard**: 20% - Advanced patterns and system design

## 🎯 Learning Objectives

This repository helps you master:
- **Algorithm Design**: Breaking down complex problems
- **Pattern Recognition**: Identifying common algorithmic patterns
- **Optimization**: Time and space complexity analysis
- **JavaScript Mastery**: Advanced language features
- **System Design**: Scalable architecture patterns
- **Interview Preparation**: Common coding interview problems

## 🤝 Contributing

Feel free to contribute by:
- Adding new problems with solutions
- Improving existing solutions
- Adding more test cases
- Enhancing documentation
- Suggesting new problem categories

## 📝 Notes

- All solutions are implemented in JavaScript
- Each file is self-contained and can be run independently
- Solutions include both brute-force and optimized approaches where applicable
- Code is well-documented for learning purposes
- Test cases are included for verification

---

**Happy Coding! 🚀**

*This repository is maintained for educational purposes and interview preparation.*
