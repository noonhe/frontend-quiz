import hashlib
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1] / 'src' / 'data'
files = [root / 'questions.ts', root / 'angular-ecosystem-questions.ts'] + sorted(
  (root / 'extras').glob('*.ts')
)


def difficulty_for(qid: str) -> str:
  n = int(hashlib.sha1(qid.encode('utf-8')).hexdigest()[:4], 16) % 100
  if n < 28:
    return 'junior'
  if n < 72:
    return 'mid'
  return 'senior'


pattern = re.compile(
  r"(id:\s*'([^']+)',(?:\r?\n(?:(?!\bid:\s*).)*)?\r?\n)"
  r"([ \t]*track:\s*'[^']+',)(\r?\n)"
  r"(?![ \t]*difficulty:)"
)

counts = {'junior': 0, 'mid': 0, 'senior': 0, 'files': 0, 'inserted': 0}

for path in files:
  text = path.read_text(encoding='utf-8')

  def repl(match: re.Match[str]) -> str:
    qid = match.group(2)
    diff = difficulty_for(qid)
    counts[diff] += 1
    counts['inserted'] += 1
    indent_match = re.match(r'[ \t]*', match.group(3))
    indent = indent_match.group(0) if indent_match else '    '
    return (
      f"{match.group(1)}{match.group(3)}{match.group(4)}"
      f"{indent}difficulty: '{diff}',{match.group(4)}"
    )

  new_text, n = pattern.subn(repl, text)
  if n:
    path.write_text(new_text, encoding='utf-8', newline='\n')
    counts['files'] += 1
    print(f'{path.name}: {n}')

print('TOTAL', counts)
