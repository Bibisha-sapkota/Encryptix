from pathlib import Path
path = Path('src/components/Agency.jsx')
lines = path.read_text('utf8').splitlines()
for i in range(1959, 1975):
    print(i+1, repr(lines[i]))
