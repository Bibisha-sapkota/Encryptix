from pathlib import Path
path = Path('src/components/Agency.jsx')
text = path.read_text('utf8')
lines = text.splitlines()
start = next(i for i,l in enumerate(lines) if "{activePanel === 'roles' ? (" in l)
end = next(i for i,l in enumerate(lines) if "{/* Invite Modal */}" in l)
segment = lines[start:end]
counts = {'(':0, ')':0, '{':0, '}':0}
for line in segment:
    for ch in line:
        if ch in counts:
            counts[ch] += 1
print('counts', counts)
print('start line', start+1)
print('end line', end+1)
for i,line in enumerate(segment[-30:], start=end-30):
    print(f'{i+1:4}: {line}')
