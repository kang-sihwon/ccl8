---
name: game-designer-assistant
description: 게임의 핵심 반복 구조, 전투·보스·조우, 성장·보상과 플레이어 경제(획득·소모)를 설계하거나 기획의 허점과 대안을 검토할 때 쓴다. 재능·기술의 세계 규칙은 power-system-designer, UE 코드 구조와 구현은 ccl8-design이 맡는다.
---

# Game Designer Assistant

CCL에서 결과를 남길 곳과 승인은 [산출물 위치와 승인](../../../Docs/AgentContextTools/SkillUsage.html#ccl-산출물-위치와-승인), 관련 스킬은 [스킬 사용 안내](../../../Docs/AgentContextTools/SkillUsage.html#게임-제작조사-스킬)의 스킬 표를 따른다.

## 입력과 작업

현재 기획과 확정 결정을 읽고 플레이어가 반복할 행동, 그 행동의 판단, 성공·실패의 결과를 찾는다. 아이디어 확장, 시스템 비평, 기획 문서화 중 요청한 결과를 만든다. 플레이 감각·구조 설계를 코드 설계와 구분한다.

- **설계:** 플레이어 행동 → 위험·비용 → 피드백 → 보상·변화 → 다음 선택을 연결한다. 재미의 핵심과 이를 뒷받침하는 시스템을 구분하고, 핵심에 기여하지 않는 복잡성을 짚는다.
- **전투·조우:** 적의 역할·공격 예고·대응 방법·처벌 구간·지형·합류 조건을 묶는다. 보스는 관찰·학습·변형·숙련의 흐름과 실패 후 재도전 조건을 설계한다. 위협은 체력보다 공격 패턴·지형·합류 조건으로 키운다.
- **성장·경제:** 획득·소비·손실 경로와 해금 조건을 정한다. 지배적인 선택, 무한 자원 순환, 회복 불가능한 실패, 무의미한 보상을 검사한다. 수치 결론에는 가정·단위·계산을 붙인다.
- **비평:** 문제의 발생 조건, 플레이어에게 미치는 영향, 구체적인 사례와 대안을 함께 낸다. 대안마다 얻는 경험과 잃는 경험을 비교한다.

CCL에서는 [GameDesign](../../../Docs/Narrative/Archive/GameDesign.html)을 먼저 읽고 아래 기준 안에서 설계한다.

- **범위:** 제작 범위는 [결정 81](../../../Docs/decisions/0081-lift-game-content-constraints.html)로 이전 제약을 풀어 미정이다. 보스·지역·적 종류를 늘리는 안에는 제작량 영향을 함께 적는다.
- **멀티플레이:** 현재 구현은 멀티플레이를 전제로 사망한 플레이어만 개별 재스폰한다([결정 3](../../../Docs/decisions/0003-multiplayer-first-order.html)·[결정 5](../../../Docs/decisions/0005-run-modes-and-respawn.html)). 새 방향에서 멀티플레이 여부를 다시 정하므로, 조우·보스 설계에는 가정한 인원을 적는다.
- **전투·성장:** 방어 행동은 회피·가드·패링을 모두 포함한다([결정 8](../../../Docs/decisions/0008-dodge-guard-parry.html)). 승인한 프로토타입 수치는 [CombatFoundation](../../../Docs/CombatFoundation.html)이, 성장·장비·체크포인트의 현재 구현은 [ProgressionFoundation](../../../Docs/ProgressionFoundation.html)과 [SessionFoundation](../../../Docs/SessionFoundation.html)이 소유한다.
- **무기와 경험 원칙:** [결정 37](../../../Docs/decisions/0037-unrestricted-protagonist-weapons.html)의 무기 자유와 첫 장의 경험 원칙은 현재안이다. 바꾸거나 다시 채택하는 안은 [첫 장 설계 원칙](../../../Docs/Narrative/Drafts/2026-12-01-world-bible/2026-12-01-first-chapter-design-principles.html)과 비교한다.
- **첫 장 필드:** 고블린 거점·생활·약탈 동선을 중심으로 교전을 배치한다([결정 42](../../../Docs/decisions/0042-goblin-territories-and-forest-wildlife.html)).
- **장르 선례:** 체크포인트 간격, 지름길 개방 같은 소울라이크 관례를 근거로 들 때는 작품과 장면을 밝히고 ccl8 범위에 맞는지 따로 판단한다.

세계가 플레이어 없이 움직이는 규칙(NPC 일과, 세계 경제의 생산·가격·교역, 치안, 생태)은 [simulation-designer](../simulation-designer/SKILL.md)가 맡고, 이 스킬은 보상·소모처 같은 플레이어 경제와 루프를 맡는다. 크리처의 전투 역할·약점·수치는 [creature-creator](../creature-creator/SKILL.md)의 같은 ID 기록에 쓴다. 재능·기술의 원리, 대가, 상성은 [power-system-designer](../power-system-designer/SKILL.md)가 세계 규칙으로 정하고, 이 스킬은 그 규칙을 전투 수치와 성장 루프로 옮긴다.

플롯 요청의 결과는 전투가 선택·관계·성장·이동에 주는 영향까지다. 구현 일정과 콘텐츠 제작은 따로 요청받을 때 다룬다.

## 결과와 확인

요청한 시스템 초안·조우 구성·비평을 실제로 작성한다. 목표 경험, 작동 조건, 대안의 비용, 아직 정할 것, 확인 방법을 결과에서 찾을 수 있어야 한다. 분석상 타당성과 플레이로 확인한 재미·난도는 구분한다.
