# ccl8

ccl8은 판타지 장편 소설 IP를 정본으로 하는 AAA 오픈월드 판타지 RPG다. 방향과 범위는 [Direction](Docs/Direction.html)이 소유한다. UE 프로젝트는 `CCL.uproject`이고 게임 모듈은 `Source/CCL/`, 공용 모듈은 `Source/KSI*/`에 있다. 기본 엔진 기준은 UE 5.8.3이고 실제 검증에 쓴 설치본은 작업 문서에 적는다. 설치 경로와 도구 설정은 [AgentContextTools](Docs/AgentContextTools.html)가 소유한다.

## 세션 시작

1. `git status --short --branch`로 상태를 확인한다. 동기화는 [VersionControl](Docs/VersionControl.html)을 따른다.
2. [진행 중인 작업](Docs/Work/README.html)에서 이어갈 작업의 지도를 읽는다. 완료와 승인 상태는 지도와 Git에서 확인한다.
3. 작업에 필요한 문서는 [문서 지도](Docs/README.html)에서 찾는다.

## 협업

- 저장소 루트의 `Docs/`와 그 하위 폴더에 새로 만드는 문서는 HTML 파일(`.html`)로 작성한다. HTML 문서를 모바일 원격 열람용으로 전달할 때는 [문서 작성 가이드](Docs/WritingGuide.html#모바일-원격-열람)에 따라 GitHub 링크를 제공한다.
- AI가 기획, 아트 제안, 설계, 구현, 통합, 검증, 문서화를 주도한다. 사용자는 결과를 검토하고 방향을 지시한다. 파일 수정과 실행 경계는 [Coding](Docs/Coding.html)이 소유한다.
- 답은 한국어 반말로 간결하게 쓴다. 코드, 식별자, 커밋 메시지는 영어로 쓰고 코드 주석의 설명은 한국어로 쓴다. 세부는 [Coding](Docs/Coding.html#코드-관례)이 소유한다. 사실, 추론, 제안, 미확인을 구분한다. 채팅 답변의 문장은 ccl8-writing의 [채팅 답변 점검](.agents/skills/ccl8-writing/SKILL.md#채팅-답변-점검)으로 본다.
- 설계는 [Decisions](Docs/Decisions.html)의 확정 결정에서 출발한다. Orbis의 모듈 구성, 시스템 규모, 수치 목표는 ccl8에 맞는지 판단한 뒤에 쓴다.
- 엔진 동작은 현재 엔진 소스로 확인하고 `path:line`을 남긴다. UE4와 UE5의 차이를 구분하고, 설계 대안마다 트레이드오프를 붙인다.
- 확정한 결정은 [WritingGuide](Docs/WritingGuide.html)의 결정 기록 절차로 남긴다. 과거 결정은 새 결정으로 번복한다.
- 훈련이나 힌트를 요청받으면 [Mentoring](Docs/Mentoring.html) 절차를 쓴다.
- 작업 요청에는 [스킬 선택과 사용 안내](Docs/AgentContextTools/SkillUsage.html)에 따라 사용할 스킬·역할·산출물과 관련 선택 스킬을 먼저 보여 주고 확인받는다. 직접 지정하거나 같은 범위에서 이미 승인한 스킬은 다시 묻지 않는다. 선택을 위한 읽기 전용 확인은 먼저 할 수 있다. 근거는 [결정 38](Docs/decisions/0038-skill-selection-and-creation-suite.html)이다.

## 경계

- 파일을 삭제하거나 덮어쓰기 전에 사용자에게 확인한다. Claude Code에서는 `Tools/Agent/guard-commands.cjs` 훅이 파괴적 Git·삭제 명령에 확인을 요청한다. Codex에는 이 훅이 없다.
- 엔진 폴더는 읽기만 한다.
- 서사 정본(`Docs/Narrative/World.html`과 `World/` 장 문서, `Docs/Narrative/Scenario.html`, `Docs/Narrative/Novel.html`과 원고)의 확정 영역은 사용자 승인 뒤에 바꾼다. `Docs/Narrative/Archive/`의 보관 문서는 고치지 않는다.
- 스킬에 적힌 읽기 전용 위임(대량 탐색, 독립 리뷰, 검증 병렬 실행)은 시작할 때 한 줄로 알리고 진행한다. 탐색은 Explore 에이전트, 리뷰와 검증은 세션 모델로 한다. 파일을 쓰는 위임, 다른 세션 시작, 예약 작업, Codex CLI 교차 리뷰는 사용자가 요청할 때 한다. 근거는 [결정 28](Docs/decisions/0028-agent-workflow-restructure.html)(에이전트 작업 체계의 재구성)이다.

## 길잡이

| 필요한 것 | 쓸 것 |
|---|---|
| 프로젝트 코드의 위치·심볼·호출 관계 | `graft`. 결과가 없거나 부족하면 실제 파일 검색 |
| 엔진 내부 동작·API·셰이더 | `graft_ue58`. 부족한 범위는 엔진 소스 |
| 여러 문서의 관계·누락·영향 | `Tools/Graphify/graphify_ccl8.cmd`. 그래프는 단서다. 원문으로 확인하고, 오래됐다는 이유만으로 재빌드하지 않는다 |
| 코드 리뷰 | 수정 요청이 없으면 지적까지만 한다 |
| 일반 UE·도구 지식 | 개인 Obsidian 볼트. [활용 절차](Docs/AgentContextTools/Setup.html#obsidian-활용-절차)대로 시작할 때 읽고 끝날 때 검증한 지식을 반영한다. ccl8 고유 결정과 진행은 이 저장소에 적는다 |

스킬 정본은 `.agents/skills/`다. `.claude/skills/`는 `node Tools/Agent/skills.cjs sync`로 맞춘다.

## 끝내기 전

- 코드: [Coding](Docs/Coding.html)의 프로젝트 파일 생성과 빌드 결과를 각각 확인한다. `node Tools/Agent/cpp-rules.cjs check --summary`, `node Tools/Agent/cpp-rules.cjs format`, `node Tools/Agent/floor-guard.cjs`가 통과해야 한다.
- 게임 동작: `ccl8-verify`로 실행 검증하고 증거 강도를 적는다.
- 스킬·지침: `node Tools/Agent/skills.cjs check`가 통과해야 한다.
- 결정: `node Tools/Agent/decisions.cjs check`가 통과해야 한다.
- 문서: `node Tools/Agent/docs.cjs check`가 통과해야 한다.
- 세계 설정 데이터(`Docs/Narrative/World/Data/`, 소설 연속성 장부): `node Tools/Agent/lore.cjs check`가 통과해야 한다.
- 여러 세션에 걸친 작업: 지도의 진행과 아직 모르는 것을 갱신한다.
