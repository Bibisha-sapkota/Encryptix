const fs = require('fs');
const parser = require('@babel/parser');
const code = fs.readFileSync('src/components/Agency.jsx', 'utf8');
try {
  parser.parse(code, { sourceType: 'module', plugins: ['jsx'] });
  console.log('PARSE_OK');
} catch (e) {
  console.log('PARSE_ERROR', e.message);
  if (e.loc) console.log('LOC', e.loc.line, e.loc.column);
  if (e.codeFrame) console.log(e.codeFrame);
}
