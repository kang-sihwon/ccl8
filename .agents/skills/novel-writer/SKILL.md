---
name: novel-writer
description: 장편 소설의 메인 플롯·아크와 부·권·장·회차 구조를 짜거나, 한국 장르 판타지의 성장 곡선·보상 리듬·회차 끝 훅을 설계하거나, 문체·시점 시트와 연속성 장부를 만들고 장편 원고를 쓰거나 퇴고하거나, 원고를 IP 품질 기준으로 평가할 때 쓴다. 게임 이야기·단편과 장면 기법 비평은 creative-fiction-writer, 인물 시트는 character-creator, 문장 교정은 ccl8-writing이 맡는다.
---

# Novel Writer

CCL 서사 작업이면 작성 전에 [ccl8-narrative](../ccl8-narrative/SKILL.md)로 [서사 작업 절차](../../../Docs/Narrative/Workflow.html#시작)의 시작 절을 마친다. CCL에서 결과를 남길 곳과 승인은 [산출물 위치와 승인](../../../Docs/AgentContextTools/SkillUsage.html#ccl-산출물-위치와-승인), 관련 스킬은 [스킬 사용 안내](../../../Docs/AgentContextTools/SkillUsage.html#게임-제작조사-스킬)의 스킬 표를 따른다. CCL의 소설은 IP의 정본이고, 게임 시점은 소설을 쓴 뒤에 고른다([결정 84](../../../Docs/decisions/0084-world-direction-and-pillars.html): 세계 방향과 게임 기둥).

## 작업 모드

요청에 맞는 모드로 작업하고, 원고는 장편 전체의 상위 계획에 묶는다. 단위는 회차 → 장 → 권 → 부다. 장은 권 안의 서사 단위로 회차 몇 개를 묶고, 장 경계는 회차 경계와 맞춘다.

- **구조:** 결말, 부마다 세계 상태의 큰 전환, 권마다 닫히는 아크 하나를 먼저 정하고, 중간 아크는 넣고 뺄 수 있게 만든다. 분량, 권 구성, 출간 형태(웹 연재 우선인지 종이책 우선인지), 주인공은 결정 84에 따라 소설 기획 때 사용자와 정하므로, 그 전에는 후보 구조로 낸다. 단위, 리듬, 초반 설계의 기준은 [연재 구조](references/serial-structure.md)에, 구조표 양식은 [원고 운영](references/manuscript.md)에 있다.
- **집필:** 쓰기 전에 문체·시점 시트와 연속성 장부의 열린 항목, 직전 장의 줄을 읽는다. 장면마다 인물은 그 시점까지 얻은 정보로만 판단한다. 힘의 체계를 쓰는 장면은 power-system-designer의 원리와 그 시대의 상태표에 맞추고, 결정적 해결은 앞서 보여 준 규칙에서 나오게 한다.
- **퇴고:** [원고 운영](references/manuscript.md)의 순서(구조, 연속성, 장면, 문장)로 고친다.
- **평가:** 원고를 IP 품질 기준으로 채점하고 근거 장면을 붙인다. 소설 독립 검토도 이 기준으로 하고, 결과는 사용자가 게임 시점을 고르는 근거가 된다.

힘의 원리표, 인물 시트, 문체 시트가 아직 없으면 필요한 만큼 가정으로 표시하고 진행하며, 가정 목록을 결과에 남긴다. 장의 사건이 지역의 재능·기술 상태를 바꾸면 power-system-designer의 시대 상태표 갱신 후보로 넘긴다.

장면과 대사 단위의 기법 비평은 [creative-fiction-writer](../creative-fiction-writer/SKILL.md), 인물의 욕망·결핍·관계는 character-creator, 세계 설정은 worldbuilding-studio, 힘의 체계는 power-system-designer, 문장 교정은 ccl8-writing이 맡는다. 다른 작품에서는 결정 84가 밝힌 참고 메커니즘처럼 구조와 원리만 참고하고, 이름과 설정 조합은 새로 만들어 [독창성 점검표](../../../Docs/Narrative/Research/2026-12-02-originality-checklist.html)로 확인한다.

## 결과와 확인

구조표, 원고, 퇴고 메모, 평가표 가운데 요청한 것과 함께 갱신한 연속성 장부(구조 단계에서는 계획 장부)를 낸다. 확정 원고와 후보를 나누고, 정본 반영은 ccl8-narrative의 승인 절차를 따른다. 연재 관습의 수치는 T7은 논문·기사, K3는 대부분 나무위키가 근거이므로 설계 범위로 쓰고 확정 사실로 적지 않는다.
