#!/usr/bin/env node

// lorem - Lorem ipsum generator
// Usage: lorem [words|sentences|paragraphs] [count]

const args = process.argv.slice(2);

if (args.includes('--help')) {
  console.log(`lorem 📝 - Lorem ipsum generator

Usage: lorem [type] [count]

Types:
  words        (default: 30)
  sentences    (default: 3)
  paragraphs   (default: 1)

Examples:
  lorem
  lorem words 50
  lorem sentences 5
`);
  process.exit(0);
}

const words = [
  'lorem', 'ipsum', 'dolor', 'sit', 'amet', 'consectetur', 'adipiscing', 'elit',
  'sed', 'do', 'eiusmod', 'tempor', 'incididunt', 'ut', 'labore', 'et', 'dolore',
  'magna', 'aliqua', 'enim', 'ad', 'minim', 'veniam', 'quis', 'nostrud',
  'exercitation', 'ullamco', 'laboris', 'nisi', 'aliquip', 'ex', 'ea', 'commodo',
  'consequat', 'duis', 'aute', 'irure', 'in', 'reprehenderit', 'voluptate',
  'velit', 'esse', 'cillum', 'fugiat', 'nulla', 'pariatur', 'excepteur', 'sint',
  'occaecat', 'cupidatat', 'non', 'proident', 'sunt', 'culpa', 'qui', 'officia',
  'deserunt', 'mollit', 'anim', 'id', 'est', 'laborum'
];

const type = args[0] || 'words';
const count = parseInt(args[1]) || (type === 'words' ? 30 : type === 'sentences' ? 3 : 1);

function generateLorem(n, what) {
  if (what === 'words') {
    const arr = [];
    for (let i = 0; i < n; i++) {
      arr.push(words[Math.floor(Math.random() * words.length)]);
    }
    return arr.join(' ');
  } else if (what === 'sentences') {
    const arr = [];
    for (let i = 0; i < n; i++) {
      let sentence = [];
      const wordCount = 8 + Math.floor(Math.random() * 8);
      for (let j = 0; j < wordCount; j++) {
        sentence.push(words[Math.floor(Math.random() * words.length)]);
      }
      sentence[0] = sentence[0].charAt(0).toUpperCase() + sentence[0].slice(1);
      arr.push(sentence.join(' ') + '.');
    }
    return arr.join(' ');
  } else {
    const arr = [];
    for (let i = 0; i < n; i++) {
      let para = [];
      const sentCount = 5 + Math.floor(Math.random() * 5);
      for (let j = 0; j < sentCount; j++) {
        let sentence = [];
        const wordCount = 10 + Math.floor(Math.random() * 10);
        for (let k = 0; k < wordCount; k++) {
          sentence.push(words[Math.floor(Math.random() * words.length)]);
        }
        sentence[0] = sentence[0].charAt(0).toUpperCase() + sentence[0].slice(1);
        para.push(sentence.join(' ') + '.');
      }
      arr.push(para.join(' '));
    }
    return arr.join('\n\n');
  }
}

console.log('\n' + generateLorem(count, type) + '\n');