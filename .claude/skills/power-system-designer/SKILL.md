---
name: power-system-designer
description: 재능·마법·초능력 같은 힘의 체계와 그에 맞서는 과학 기술 축의 원리, 원천, 습득, 경지, 대가, 상성, 유전을 설계하거나, 시대마다 유파와 기술이 분화·실전·금지·재발견되는 변화와 그 원인을 정하거나, 힘의 체계에서 허점을 검토할 때 쓴다. 신화적 기원은 mythology-creator, 전투 수치는 game-designer-assistant, 연표와 제도 자체는 worldbuilding-studio가 맡는다.
---

# Power System Designer

CCL 서사 작업이면 작성 전에 [ccl8-narrative](../ccl8-narrative/SKILL.md)로 [서사 작업 절차](../../../Docs/Narrative/Workflow.html#시작)의 시작 절을 마친다. CCL에서 결과를 남길 곳과 승인은 [산출물 위치와 승인](../../../Docs/AgentContextTools/SkillUsage.html#ccl-산출물-위치와-승인), 관련 스킬은 [스킬 사용 안내](../../../Docs/AgentContextTools/SkillUsage.html#게임-제작조사-스킬)의 스킬 표를 따른다. CCL의 재능 일곱 갈래와 기술 축은 [결정 84](../../../Docs/decisions/0084-world-direction-and-pillars.html)(세계 방향과 게임 기둥)에서 출발한다.

## 세 층

힘의 체계를 세 층으로 나눠 쓴다. 층마다 칸과 점검 질문은 [점검표](references/checklist.md)에 있다.

- **원리 층:** 세계의 법칙이다. 갈래와 기술 형태마다 원리표를 쓴다. 원리는 우주론급 사건으로만 바꾸고, 바꾸면 그 사건과 전후 차이를 적는다. 법칙과 세계 안 사람들의 현재 이해(틀릴 수 있음)를 나눠 적으며, 시대에 따라 바뀌는 것은 이해 쪽에만 둔다.
- **시대 상태 층:** 역사로 바뀌는 상태다. 지역과 시대마다 상태표를 쓰고, 바뀐 칸마다 원인 사건을 적는다.
- **양방향 인과 층:** 힘이 역사를 만드는 경로와 역사가 힘을 바꾸는 경로를 함께 쓴다.

연표와 사건 ID는 worldbuilding-studio의 [역사와 연표](../worldbuilding-studio/references/history.md)가 갖고, 이 스킬은 그 시대 ID와 사건 ID를 가리킨다. 정본 연표가 없으면 가정한 시대·사건을 연표 후보로 표시하고, 힘의 변화가 새 시대 경계가 될 만하면 worldbuilding-studio에 제안한다. 법, 독점, 길드 같은 제도 자체는 [정치체와 제도](../worldbuilding-studio/references/polities.md)에 쓰고, 여기에는 제도의 이름과 그 제도가 재능·기술 분포에 준 영향만 적는다.

힘의 신화적 기원은 [mythology-creator](../mythology-creator/SKILL.md), 교단과 의례는 religion-creator, 전투 수치와 성장 루프는 game-designer-assistant, 기술 고증은 reference-research, 슈트·개조 시안은 concept-art-creator가 맡는다. 갈래·유파·경지·기법·기술의 이름은 이 스킬이 짓되 conlang-creator의 이름 규칙을 따르고, 속어 충돌은 [이름 충돌 데이터](../../../Docs/Narrative/Research/data/korean-name-collisions.json)로 검사한다. 이름 규칙이 아직 없으면 임시 이름으로 표시한다.

## 결과와 확인

원리표, 시대 상태표, 양방향 인과 목록, 재능 대 기술 대응표, 상성 행렬 가운데 요청한 것을 내고, 점검표의 질문으로 확인한 범위를 적는다. 표의 각 칸에 확정, 후보, 가정을 표시하고, 실존 문화·역사에서 빌린 원리와 창작한 부분을 나눈다. 다른 작품에서는 구조와 원리만 참고하고 이름과 설정 조합은 새로 만들며, [독창성 점검표](../../../Docs/Narrative/Research/2026-12-02-originality-checklist.html)로 확인한다.
