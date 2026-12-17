from pathlib import Path
import re

root = Path(__file__).resolve().parents[1] / 'src' / 'data'
counts = {0: 0, 1: 0, 2: 0, 3: 0, 'other': 0}
nonzero_samples = []

for path in root.rglob('*.ts'):
  text = path.read_text(encoding='utf-8')
  for match in re.finditer(r'correctIndex:\s*(\d+)', text):
    value = int(match.group(1))
    if value in counts:
      counts[value] += 1
    else:
      counts['other'] += 1
    if value != 0 and len(nonzero_samples) < 10:
      nonzero_samples.append((path.name, value))

print(counts)
print('nonzero samples', nonzero_samples)
print('total', sum(v for k, v in counts.items() if isinstance(k, int)) + counts['other'])
