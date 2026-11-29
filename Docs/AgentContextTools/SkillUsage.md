# 스킬 선택과 사용 안내

작업을 요청하면 에이전트가 사용할 스킬과 역할을 제안하고 사용자 확인 뒤에 진행한다. 선택 안내에는 관련 스킬도 함께 보여 준다. 사용자가 스킬 이름을 기억하거나 먼저 지정할 필요는 없다. 이 절차는 CCL 저장소의 신규·기존 스킬과 해당 작업에 필요한 세션 스킬에 적용한다. 근거는 [결정 38](../decisions/0038-skill-selection-and-creation-suite.md)이다.

## 작업 시작 시 확인

1. 요청과 현재 작업 기록·스킬 설명을 읽고 필요한 산출물과 스킬 후보를 고른다. 선택에 필요한 읽기 전용 확인은 먼저 할 수 있다.
2. **이번에 사용할 스킬**의 이름·역할, **만들거나 확인할 결과**, **관련 선택 스킬**의 용도를 짧게 보여 준다. 관련 목록은 요청과 실제로 연결되는 항목을 고르며 전체 목록은 이 문서로 연결한다.
3. 사용자의 선택을 아직 받지 않은 조합이면 “이 조합으로 진행해도 될까?”라고 묻고 답을 기다린다. 질문 도구가 있으면 사용하고, 없으면 최종 응답으로 질문한다. 무응답이나 시간 경과를 동의로 취급하지 않는다. 확인 전에는 본 작업의 생성·수정·실행을 시작하지 않는다.
4. 사용자가 스킬을 직접 지정했으면 그 선택은 이미 동의한 것으로 다룬다. 사용 스킬과 관련 후보를 알리고 요청한 범위를 진행한다. 새로 추가할 전문 스킬이나 범위가 있다면 그 부분을 확인한다.
5. 승인한 조합과 범위로 작업을 이어가는 동안에는 다시 묻지 않는다. “계속해줘”는 같은 범위의 진행으로 다룬다. 새로운 과제, 산출물 확대, 승인하지 않은 전문 스킬의 추가·교체가 필요할 때 다시 제안한다. 승인 기록이 없으면 이전 동의를 추정하지 않는다.

제안 단계에서 문서화·검토·실행 검증에 필요한 보조 스킬까지 함께 포함한다. 관련 선택 스킬은 소개한 것만으로 실행하지 않는다. 범위 밖 스킬이 불필요해지면 이유를 알리고 제외할 수 있다. 스킬을 사용할 필요가 없는 단순 질문에는 “별도 스킬 없이 답할게”라고 알리고 답한다.

스킬 선택 동의는 삭제·외부 전송·유료 작업·서사 정본 승인 등의 권한을 대신하지 않는다. 권한은 원래 요청과 해당 프로젝트 규칙을 따른다. 이 확인은 사용자가 2026-11-04에 직접 요청한 작업 방식이다.

### 안내 예시

> 이번 작업에는 `creative-fiction-writer`로 사건 흐름을, `game-designer-assistant`로 몬스터 조우와 보스전의 판단을 구성하고, `ccl8-narrative`로 후보를 기록할게. 결과는 로덴 구간의 사건·전투·동료 변화·성장·다음 지역의 계기를 연결한 플롯 초안이야.
>
> 관련 스킬은 `character-creator`(동료 동기), `mythology-creator`(괴물 기원), `map-maker`(이동 공간)야. 이번 조합에는 포함하지 않았어. 이 조합으로 진행해도 될까?

같은 결과를 여러 스킬이 만들 수 있으면 주 담당 하나를 고르고 나머지는 다른 관점이 필요한 경우에만 제안한다. 내부 검색·파일 읽기마다 새 승인을 요청하지 않는다.

## 직접 사용하는 방법

일반 문장으로 작업을 요청해도 된다. 직접 고르려면 Codex에서는 `$스킬이름`, Claude Code에서는 `/스킬이름`을 붙인다. 예: `$game-designer-assistant 모든 무기 선택을 유지하면서 보스전의 관찰·대응·성장 흐름을 짜줘.`

스킬은 자동 발견 가능한 상태로 유지한다. 선택 확인은 협업 지침으로 수행하며 `allow_implicit_invocation: false`로 목록에서 숨기는 방식이 아니다. 현재 세션 목록에 새 스킬이 아직 표시되지 않으면 아래 정본 링크를 직접 읽어 사용할 수 있다. 새 세션에서의 자동 발견 여부와 실제 과제 수행 품질은 별도로 확인한다.

정본은 `.agents/skills/`, Claude용 사본은 `.claude/skills/`다. `node Tools/Agent/skills.cjs sync --write`로 맞추고 `node Tools/Agent/skills.cjs check`로 검사한다. 이 스킬 묶음은 프로젝트 범위이며 다른 저장소의 전역 지침을 바꾸지 않는다.

## 게임 제작·조사 스킬 15개

기존 Worldbuilding Studio·Map Maker와 신규 13개를 함께 안내한다. Jenova의 Deep Research를 참고한 스킬은 세션 스킬 `anthropic-skills:deep-research`와 이름이 겹치지 않게 `reference-research`로 부른다. C++ Coding Assistant는 사용자 요청에 따라 포함하지 않았다. 공개 설명의 조사 근거는 [Jenova 전체 조사](../AgentToolingResearch/2026-11-04-jenova-resources.md)에, 도구별 원본 주소는 [도구별 용도](../AgentToolingResearch/2026-11-04-jenova-resources/tools.md)에 있다. 각 스킬의 관련 스킬은 아래 표가 정본이다. 스킬 본문은 이 표를 가리키며 같은 목록을 따로 두지 않는다.

| 분야·스킬 | 맡길 일과 요청 예 | 관련 스킬과 맡길 부분 |
|---|---|---|
| [Game Designer Assistant](../../.agents/skills/game-designer-assistant/SKILL.md) | 전투·성장·조우·보상·경제. “무기를 고정하지 않고 지역의 보스전과 성장 흐름을 짜줘” | 사건의 인과관계는 Creative Fiction Writer, 공간은 Map Maker, 배경의 제약은 Worldbuilding Studio, 구현 설계는 ccl8-design, 실제 플레이 검증은 ccl8-verify |
| [Creative Fiction Writer](../../.agents/skills/creative-fiction-writer/SKILL.md) | 사건·장면·대사·복선. “벨레스에서 로덴으로 이어지는 전투 중심 플롯을 구체화해줘” | 배경 규칙은 Worldbuilding Studio, 인물 동기는 Character Creator, 전투 판단은 Game Designer Assistant, 선택의 모의 진행은 Roleplay Game Master, 기록·승인은 ccl8-narrative |
| [Worldbuilding Studio](../../.agents/skills/worldbuilding-studio/SKILL.md) | 세계 규칙·도시·세력·문화·생활의 인과관계. “세계수가 물류와 권력에 미치는 영향을 정리해줘” | 지도 배치는 Map Maker, 신앙 제도는 Religion Creator, 명명 규칙은 Conlang Creator, 전체 플롯·장면은 Creative Fiction Writer, 인물 동기는 Character Creator, 전투 규칙은 Game Designer Assistant |
| [Map Maker](../../.agents/skills/map-maker/SKILL.md) | 세계·지역·정착지·던전 지도와 부분 수정. “상위 지도를 유지하면서 로덴 평면도를 만들어줘” | 정착·세력·갈등 도출은 Worldbuilding Studio, 전투 공간은 Game Designer Assistant |
| [Character Creator](../../.agents/skills/character-creator/SKILL.md) | 주인공·동료·적대자의 동기·결점·관계·말투. “동료의 욕망과 두려움이 충돌하는 선택을 만들어줘” | 사건·장면은 Creative Fiction Writer, 시각 설계는 Concept Art Creator, 전투상의 역할은 Game Designer Assistant |
| [Mythology Creator](../../.agents/skills/mythology-creator/SKILL.md) | 창세·신계·전승·괴물 기원. “지역의 환경과 역사에서 보스의 기원과 금기를 도출해줘” | 사회적 영향은 Worldbuilding Studio, 신앙 조직은 Religion Creator, 전투는 Game Designer Assistant, 외형은 Concept Art Creator |
| [Religion Creator](../../.agents/skills/religion-creator/SKILL.md) | 가상 종교의 교리·의례·교단·분파. “같은 세계수 신앙이 도시마다 갈라지는 이유와 생활 의례를 짜줘” | 신화는 Mythology Creator, 도시·세력은 Worldbuilding Studio, 성직자·신도는 Character Creator, 의례 장면은 Creative Fiction Writer |
| [Conlang Creator](../../.agents/skills/conlang-creator/SKILL.md) | 가상 언어·문자·어원·명명 규칙. “기존 이름을 유지하면서 북부 지명의 공통 어근을 만들어줘” | 화자 문화는 Worldbuilding Studio, 의례 문구는 Religion Creator, 지도 표기는 Map Maker, 문자 시각 체계는 Graphic Designer |
| [Roleplay Game Master](../../.agents/skills/roleplay-game-master/SKILL.md) | 사용자 선택에 따른 NPC 반응·분기 모의 진행. “내가 주인공을 맡아 협상 장면을 시험할게” | 전체 구성은 Creative Fiction Writer, NPC는 Character Creator, 조우 규칙은 Game Designer Assistant, 후보 기록은 ccl8-narrative |
| [Concept Art Creator](../../.agents/skills/concept-art-creator/SKILL.md) | 캐릭터·괴물·환경·장비의 형태·재질·기능 시안. “보스의 이동 방식이 읽히는 실루엣 시안을 만들어줘” | 인물 설정은 Character Creator, 괴물 기원은 Mythology Creator, 공간 배치는 Map Maker, 연속 장면은 Storyboard Artist, 이미지·3D 제작은 세션의 제작 도구 스킬 |
| [Graphic Designer](../../.agents/skills/graphic-designer/SKILL.md) | 로고·문장·아이콘·홍보물·시각 체계. “세력 문장을 작은 아이콘에서도 구별되게 만들어줘” | 게임 환경·사물은 Concept Art Creator, 사용성은 UI/UX Reviewer, 문자 규칙은 Conlang Creator, 세력 상징의 의미는 Worldbuilding Studio, 이미지 제작은 세션의 제작 도구 스킬 |
| [Storyboard Artist](../../.agents/skills/storyboard-artist/SKILL.md) | 컷신·보스 등장·추격의 숏·카메라·연속성. “보스 등장부터 조작권 반환까지 보드로 짜줘” | 장면·대사는 Creative Fiction Writer, 시각 기준은 Concept Art Creator, 전투로의 연결은 Game Designer Assistant |
| [UI/UX Reviewer](../../.agents/skills/ui-ux-reviewer/SKILL.md) | HUD·메뉴·인벤토리의 정보·상태·입력 흐름 검토. “패드로 장비를 바꾸는 화면 흐름을 검토해줘” | 시각 제작은 Graphic Designer, 정보·규칙 구조는 Game Designer Assistant, 실제 입력·플레이 확인은 ccl8-verify, UE 구조는 ccl8-design |
| [Music Composition Assistant](../../.agents/skills/music-composition-assistant/SKILL.md) | 지역·인물·보스 모티프·화성·편성·악보. “탐험 테마를 보스전에서 변주하는 구조를 짜줘” | 문화·정서는 Worldbuilding Studio, 장면 흐름은 Storyboard Artist, 전투 단계는 Game Designer Assistant |
| [Reference Research](../../.agents/skills/reference-research/SKILL.md) | 역사·건축·무기·생태·기술과 게임 에셋의 다중 출처 조사. “하천 도시의 물류·방어 사례를 출처와 함께 비교해줘” | 세계관 적용은 Worldbuilding Studio, 규칙 설계는 Game Designer Assistant, 신화 비교는 Mythology Creator, 일반 문서 저장은 ccl8-docs, 서사 조사 기록은 ccl8-narrative |

### 역할이 겹칠 때의 선택

| 요청의 중심 | 주 담당 | 나머지 역할 |
|---|---|---|
| 지역 사건과 주인공의 선택을 미리 설계 | Creative Fiction Writer | Game Designer Assistant가 전투 판단을, Character Creator가 동기를 보완 |
| 사용자가 선택하며 장면을 진행 | Roleplay Game Master | 모의 결과를 플롯 후보로 남길 때 Creative Fiction Writer와 ccl8-narrative 제안 |
| 도시·세력의 성립과 변화(설정 결과물이 중심) | Worldbuilding Studio | 지도 배치 자체는 Map Maker, 그 변화가 만드는 장면은 Creative Fiction Writer |
| 신·괴물의 기원과 전승 | Mythology Creator | 교리·성직·분파·의례 제도는 Religion Creator |
| 캐릭터·환경의 형태와 재료 | Concept Art Creator | 로고·아이콘·홍보물의 시각 구성은 Graphic Designer |
| 화면을 읽고 사용하는 데 생긴 문제 | UI/UX Reviewer | 레이아웃 시안은 Graphic Designer, 화면 구조·위젯 설계는 ccl8-design, 실제 동작은 ccl8-verify |
| 전투 규칙·성장·보상의 기획 | Game Designer Assistant | UE 책임·수명·인터페이스는 ccl8-design |
| 몬스터의 전투 역할과 조우 | Game Designer Assistant | 서식·분포는 Worldbuilding Studio와 Map Maker, 기원·전승은 Mythology Creator, 외형은 Concept Art Creator |
| 레퍼런스 건물을 UE 레벨에 조립 | ccl8-modular-building | 양식 조사는 Reference Research, 건물 콘셉트는 Concept Art Creator, 배치 위치는 Map Maker, 보행·시야 확인은 ccl8-verify |
| 게임 화면 만들기 | ccl8-design(화면 구조·위젯 설계와 구현) | 레이아웃 시안·아이콘·표기 체계는 Graphic Designer, 사용성 검토는 UI/UX Reviewer, 실제 동작은 ccl8-verify |
| 장면·대사 결과물이 중심이고 세계 설정도 바뀜 | Creative Fiction Writer | 세력·생활·지리의 인과와 변경 영향은 Worldbuilding Studio |

스킬은 작업 방법을 제공한다. 이미지·악보·3D·게임 동작을 요청하면 현재 세션에서 실제 도구를 확인하고 그 도구의 스킬도 선택 안내에 포함한다. 콘셉트 그림은 완성 메시가 아니며, 악보는 최종 음원이 아니고, 역할극은 실제 전투 테스트가 아니다. 사용할 도구가 없으면 가능한 범위와 미실행 항목을 알린다.

## CCL 산출물 위치와 승인

제작·조사 스킬의 결과를 CCL에 남길 때 이 표로 위치와 승인 절차를 정한다. 저장소 루트의 `Docs/` 아래 새 문서는 [HTML로 작성](../WritingGuide.md#새-문서의-파일-형식)하고, 문서 지도 등록과 소유는 [ccl8-docs](../../.agents/skills/ccl8-docs/SKILL.md)가 맡는다. 대화로 답하는 요청은 대화로 끝낸다.

| 결과 | 남길 곳 | 시작과 승인 |
|---|---|---|
| 세계관·인물·플롯·장면·대본·신화·종교·언어·주민 기록 | `Docs/Narrative/` 아래 [서사 작업 절차](../Narrative/Workflow.md)가 정한 초안·검토·조사 위치 | 작성 전에 [ccl8-narrative](../../.agents/skills/ccl8-narrative/SKILL.md)로 [서사 작업 절차](../Narrative/Workflow.md#시작)의 시작 절을 마친다. 정본 반영은 사용자 승인 뒤에 한다 |
| 콘셉트 아트·인물 시안 | `Docs/ArtDirection/<주제>-<YYYY-MM-DD>/`에 이미지와 `index.html` 갤러리를 두고, 재생성에 쓸 입력문이 있으면 함께 둔다. [ArtDirection](../ArtDirection.md)의 하위 문서 표에 등록한다 | 최종 룩과 캐릭터 디자인은 사용자 검토가 필요하다. 채택한 화풍은 결정으로 기록한다(예: [결정 66](../decisions/0066-veles-b-art-direction.md)) |
| 지도·배치 도안 | `Docs/ArtDirection/EtherWorldMap/`의 좌표 자료와 `Atlas/` 뷰어. 생성·검사 스크립트는 `Tools/WorldBuilding/` | 화풍·UI는 [결정 46](../decisions/0046-unified-map-v2-adoption.md), 이미지 추가 제작 중단과 좌표 도안 활용은 [결정 55](../decisions/0055-map-art-reference-handoff.md)·[결정 56](../decisions/0056-map-reference-cleanup.md)을 따른다 |
| 전투·조우·성장·보상 기획 | 초안은 [GameDesign](../GameDesign.md), 승인한 규칙·수치는 해당 Foundation 문서 | GameDesign에서 확정이라 적지 않은 규칙은 AI 초안이다. 확정은 사용자 승인 뒤 결정으로 기록한다 |
| 화면·사용 흐름 검토 | 대화의 지적 목록. 기준은 [UIFoundation](../UIFoundation.md) | 화면 수정은 수정 요청이 있을 때 한다 |
| UE 건물 조립 | 조립 명세 JSON과 레퍼런스·캡처 비교는 `Docs/ArtDirection/<주제>-<YYYY-MM-DD>/` 세트에 두고 `index.html`로 보인다. 측정·조립·검사 스크립트는 `Tools/WorldBuilding/`, 측정값·실행 결과는 다시 만들 수 있는 `Saved/WorldBuilding/<작업>/`, 검증 증거는 `Saved/Tests/` | 건물 외형은 사용자 검토가 필요하다. 레벨 반영 범위는 [Coding](../Coding.md)의 파일 경계를 따른다 |
| 다중 출처 조사 | 서사 레퍼런스는 `Docs/Narrative/Research/`, 시각·에셋 조사는 `Docs/ArtDirection/`, 도구 조사는 `Docs/AgentToolingResearch/`. 여러 세션에 걸친 진행은 `Docs/Work/` 지도 | 조사는 판단 근거다. 채택은 해당 분야의 승인 절차를 따른다 |
| 음악·스토리보드 등 정한 위치가 없는 결과 | [ccl8-docs](../../.agents/skills/ccl8-docs/SKILL.md)로 소유 문서와 위치를 먼저 정한다 | 소유 문서가 정한 절차 |

## 기존 프로젝트 스킬과 함께 사용

| 작업 | 함께 사용할 기존 스킬 | 관계 |
|---|---|---|
| 서사 초안·기록·검토·정본 | [ccl8-narrative](../../.agents/skills/ccl8-narrative/SKILL.md) | 새 창작 스킬은 창작 방법을, 이 스킬은 기록·검토·승인 절차를 맡음 |
| UE 코드 설계 | [ccl8-design](../../.agents/skills/ccl8-design/SKILL.md) | Game Designer Assistant의 규칙을 구현 구조로 옮길 때 제안 |
| 버그 원인 추적 | [ccl8-debug](../../.agents/skills/ccl8-debug/SKILL.md) | 재현·가설·수정 확인 |
| 코드 검토 | [ccl8-review](../../.agents/skills/ccl8-review/SKILL.md) | 규칙·사양에 맞는지 검토 |
| 실제 게임 실행 확인 | [ccl8-verify](../../.agents/skills/ccl8-verify/SKILL.md) | 화면·코드만으로 확인할 수 없는 동작 검증 |
| 모듈 부재로 건물 조립 | [ccl8-modular-building](../../.agents/skills/ccl8-modular-building/SKILL.md) | 부재 측정·조립 명세·전용 맵 조립·검사 |
| 일반 문서 저장·정리 | [ccl8-docs](../../.agents/skills/ccl8-docs/SKILL.md), [ccl8-writing](../../.agents/skills/ccl8-writing/SKILL.md) | 문서 소유·등록과 문장 검토 |
| 코드 위치·호출 관계 | [graft](../../.agents/skills/graft/SKILL.md) | 해당 코드 작업의 읽기 도구 |
| 스킬·에이전트 지침 작성 | [writing-for-agents](../../.agents/skills/writing-for-agents/SKILL.md) | 선택 조건과 실행 지침을 명료하게 작성 |

그 밖의 직접 호출 스킬은 [ccl8-help](../../.agents/skills/ccl8-help/SKILL.md)에서 찾는다. 외부 제작 플러그인이나 세션 전용 스킬은 실제 사용 가능 여부를 확인한 뒤 관련 후보로 소개한다.
