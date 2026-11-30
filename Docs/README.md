# ccl8 문서 지도

작업에 맞는 문서를 여기서 고른다. 큰 문서는 부모 지도가 되어 하위 문서를 "읽는 때"와 함께 가리키므로 아래 문서부터 연다. 구조 규칙은 [문서 구조](WritingGuide.md#문서-구조)가, 진입점과 협업 규칙은 [AGENTS.md](../AGENTS.md)가 소유한다.

이 문서가 말하는 `Campaign`과 실험장 맵은 2026-11-24 리셋으로 지웠다. 코드는 남아 있고 맵 기반 검증 기록은 그때의 증거다. 범위는 [맵 리셋 이후](EnvironmentPlan.md#맵-리셋-이후)에 있다.

## 방향과 기획

| 읽는 때 | 문서 |
|---|---|
| 제작 목표, 확정 범위, 역할 분담을 확인할 때 | [Direction](Direction.md) |
| 플레이 흐름, 전투, 콘텐츠 기획을 다룰 때 | [GameDesign](GameDesign.md) |
| 그래픽 스타일, 지도 제작 기준과 채택 시안을 다룰 때 | [ArtDirection](ArtDirection.md) |
| 벨레스·타르넬·로덴의 길별 몬스터, 세력권과 권장 레벨을 찾을 때 | [테른 강 유역 몬스터 분포도와 배치표](ArtDirection/EtherWorldMap/Atlas/VelesTarnelRoden-v1/EncounterAtlas/index.html) |
| 세계관과 시나리오를 다룰 때 | [NarrativeConcept](NarrativeConcept.md) |

## 시스템

| 읽는 때 | 문서 |
|---|---|
| 스폰, 이동, 카메라, 사망, 재도전 | [MultiplayerFoundation](MultiplayerFoundation.md) |
| 일반 몹과 최소 전투 | [CombatFoundation](CombatFoundation.md) |
| 마을, 일반 적, 보스, 승리 흐름 | [CampaignFoundation](CampaignFoundation.md) |
| 시작·접속 메뉴, 저장, 설정, 플레이어 복원 | [SessionFoundation](SessionFoundation.md) |
| 적·보스 패턴, NPC, 상점, 퀘스트, 튜토리얼 | [ContentFoundation](ContentFoundation.md) |
| 인벤토리, 장비, 성장, 스킬 UI | [ProgressionFoundation](ProgressionFoundation.md) |
| 공용 UI 관리자, 화면, 입력 문맥, 레이어 | [UIFoundation](UIFoundation.md) |
| 주민의 삶, 기억, 목표, Actor·Mass 수명 | [AgentFoundation](AgentFoundation.md) |
| 천체, 날씨, 지형, 눈, 물, 불, 생태계, 실험장 | [EnvironmentPlan](EnvironmentPlan.md) |
| Windows 패키지 생성과 실행 | [Packaging](Packaging.md) |

## 코드 구조

| 읽는 때 | 문서 |
|---|---|
| 공용 모듈의 후보, 명명, 분리 단계와 현재 위치를 찾을 때 | [FrameworkPlan](FrameworkPlan.md) |
| 2026-10-11 설계 검토의 결함과 세계 소유권 개선을 다룰 때 | [CodeStructurePlan](CodeStructurePlan.md) |

## 결정, 계획, 기록

| 읽는 때 | 문서 |
|---|---|
| 이어서 할 작업을 고를 때 | [진행 중인 작업](Work/README.md) |
| 현재 유효한 결정을 찾을 때 | [Decisions](Decisions.md), [결정 파일](decisions/) |
| 작업 순서와 일정 초안을 볼 때 | [StudyRoadmap](StudyRoadmap.md) |
| 단계 하나를 생성·빌드·제출할 때 | [StudyRoadmap](StudyRoadmap.md) |
| 초기 구성 범위를 확인할 때 | [Setup](https://github.com/kang-sihwon/ccl8/blob/2a95af4c674f816fdc3f55796714def2936abfd8/Docs/Setup.md) |
| 지난 실행 검증의 시점 기록을 찾을 때 | [QA 보고서](QA/README.md) |
| 정리로 지운 파일을 찾을 때 | [지운 파일 색인](RemovedFiles.html) |

## 규칙

| 읽는 때 | 문서 |
|---|---|
| 코드 파일을 고치거나 빌드·리뷰할 때 | [Coding](Coding.md) |
| 저장소에 남는 글을 쓰거나 결정을 기록할 때 | [WritingGuide](WritingGuide.md) |
| 시스템 학습 문서를 쓸 때 | [시스템 학습 문서 작성 규칙](SystemExplanationGuide.md) |
| Git, LFS, 커밋 주체와 동기화를 확인할 때 | [VersionControl](VersionControl.md) |
| 훈련이나 힌트를 요청받았을 때 | [Mentoring](Mentoring.md) |

## 도구

| 읽는 때 | 문서 |
|---|---|
| 도구를 설치, 설정, 복구, 진단하거나 검사 명령을 찾을 때 | [AgentContextTools](AgentContextTools.md) |
| AI 제작 도구의 후보와 도입 근거를 찾을 때 | [AgentToolingResearch](AgentToolingResearch.md) |
| Tripo로 콘셉트 이미지를 모델링하고 UE 반입을 검토할 때 | [Tripo 개발자 문서 전체 분석](AgentToolingResearch/Tripo-2026-11-18.md) |
| 컨셉 이미지 도구의 비교 조건과 결과를 찾을 때 | [컨셉 이미지 도구 비교 테스트](ConceptImageToolTest.md) |

## 학습

| 읽는 때 | 문서 |
|---|---|
| 현재 학습 과제와 수행 증거를 볼 때 | [LearningLog](LearningLog.md) |
| 시스템별 학습 문서를 찾을 때 | [시스템 학습 문서 목록](Learning/README.md) |
