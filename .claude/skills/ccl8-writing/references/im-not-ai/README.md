# im-not-ai: 한국어 AI 문체 분류와 낱말 목록

`upstream/`의 파일은 [im-not-ai](https://github.com/epoko77-ai/im-not-ai)(epoko77-ai, MIT) 커밋 `382d899`(2026-12-05)의 `skills/humanize-korean/references/`와 `LICENSE`를 바이트 그대로 옮긴 것이다. 원본 링크는 원래 저장소 기준이라 이 폴더에서는 열리지 않는 것이 있다. 원본의 Python 스크립트와 다중 에이전트 파이프라인은 가져오지 않았다. 적용 범위와 우선순위는 상위 스킬의 `SKILL.md`가 정한다.

## 파일

| 파일 | 내용 | 열 때 |
|---|---|---|
| `upstream/quick-rules.md` | 패턴마다 정의 한 줄과 처방 한 줄. 서법 보존, 과윤문 가드 같은 원칙이 앞에 있다 | 초안 점검마다 먼저 |
| `upstream/ai-tell-taxonomy.md` | A-J 10개 분류, 85개 패턴의 근거, 예문, 오탐 방지 원칙 | quick-rules만으로 판정이 갈릴 때 해당 ID를 찾아서 |
| `upstream/lexicon.json` | 읽다가 걸리는 낱말 115개. 낱말마다 바꿀 때, 둘 때, 방식 | 직접 읽지 않고 `scripts/lexicon-hints.cjs`로 |
| `upstream/taxonomy-candidates.md` | 아직 정식 패턴이 아닌 후보 | 읽지 않아도 된다 |
| `supplement.md` | 이 분류에 없어 humanizer(DaleSeo)에서 옮긴 품사 패턴 | 명사화가 많은 표와 설정 문서를 볼 때 |

## 쓰는 법

1. 초안을 다 쓴 뒤 낱말 후보를 뽑는다: `node .agents/skills/ccl8-writing/scripts/lexicon-hints.cjs <파일> --genre 보고서`. 설계·규범 문서는 `보고서`, 원고와 로어는 `일반`으로 본다.
2. 후보마다 "둘 때"에 해당하는지 문맥으로 판정한다. 게임 안 실물(몬스터의 숨결, 재능 갈래 같은 설정 용어)은 둔다. 목록은 후보일 뿐이고 일괄 치환하지 않는다.
3. `quick-rules.md`로 문장과 구조의 패턴을 본다. 심각도는 S1(한 번이라도 고친다), S2(반복될 때), S3(다른 신호와 겹칠 때)다.
4. 고친 글이 원문과 사실, 수치, 주장의 강도, 서법("-해야 한다", "-일 수 있다")에서 같은지 대조한다. 원본의 변경률 가드(30% 경고, 50% 중단)는 남의 글을 고칠 때 기준으로 쓴다.

## ccl8에서 다르게 쓰는 것

- 원본은 "AI가 쓴 글을 사람 글처럼"이 목표다. ccl8의 목표는 처음 읽는 사람이 한 번에 이해하는 글이다. 그래서 AI 신호를 피하려고 맞춤법을 일부러 어기거나 어조를 흔드는 처방은 쓰지 않는다.
- 표기 규칙은 `Docs/WritingGuide/Style.html`이 우선한다. 원본의 줄표·괄호·따옴표 처방이 Style.html과 어긋나면 Style.html을 따른다.
- 결정 파일 제목의 em dash, `결정 N`과 커밋 해시 인용은 WritingGuide의 예외라 패턴으로 지적하지 않는다.
