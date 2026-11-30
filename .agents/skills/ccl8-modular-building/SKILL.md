---
name: ccl8-modular-building
description: 레퍼런스 건물을 벽·지붕·기둥·문·창 같은 모듈 건축 부재로 UE 레벨에 조립하거나 이미 조립한 건물을 고쳐 다시 조립할 때 쓴다. 부재 치수 측정, 건물별 조립 명세 작성, Unreal MCP 캡처로 조립 결과를 검사할 때도 쓴다. 양식 조사는 reference-research, 건물 콘셉트는 concept-art-creator, 배치 도안은 map-maker, 플레이 검증은 ccl8-verify가 맡는다.
---

# ccl8 모듈 건물 조립

레퍼런스 사례를 부재 목록으로 분해하고, 측정한 부재 치수로 조립 명세를 만들고, 스크립트로 전용 맵에 배치한 뒤 검사한다. 명세와 스크립트가 정본이라 같은 건물을 언제든 다시 조립할 수 있어야 한다. 결과를 남길 곳과 승인은 [산출물 위치와 승인](../../../Docs/AgentContextTools/SkillUsage.html#ccl-산출물-위치와-승인)을 따른다. 여러 세션에 걸치면 [ccl8-work](../ccl8-work/SKILL.md)로 작업 지도를 둔다. 이미 조립한 건물을 고칠 때는 명세를 먼저 고치고 5단계부터 다시 실행한다.

## 1. 대상과 자료

건물마다 레퍼런스 사례, 쓸 부재 묶음, 놓을 위치를 정한다.

- **양식:** [중세 주거 건축 도감](../../../Docs/ArtDirection/MedievalDwellings-2026-11-26/README.html)의 사례 번호로 출처를 남긴다. 도감에 없는 양식은 reference-research로 먼저 조사한다.
- **부재:** [MedievalEnvironment 리소스](../../../Docs/ArtDirection/MedievalEnvironmentResourceSurvey-2026-11-24.html)의 `/Game/ExternalPackage/BuildingParts`와 [UE5_5 석조 부재](../../../Docs/ArtDirection/UE55ResourceSurvey-2026-11-24.html)에서 고른다. 벨레스 건물은 [결정 66](../../../Docs/decisions/0066-veles-b-art-direction.html)의 화풍과 [건축 키트 비교](../../../Docs/ArtDirection/VelesBuildingKits-2026-11-18.html)의 시험 순서를 따른다. K01을 먼저 시험하고 K02를 조립 대안으로 비교하며, K13 석벽은 석조 하부·화덕 주변에만 쓴다. [결정 67](../../../Docs/decisions/0067-veles-building-kit-exclusions.html)에서 남은 키트 안에서 고른다.
- **위치:** [결정 55](../../../Docs/decisions/0055-map-art-reference-handoff.html)대로 기존 좌표 도안을 배치 초안으로 쓴다. 좌표는 [벨레스 블록아웃](../../../Docs/Work/VelesBlockout.html)의 규칙(로컬 X는 동쪽, Y는 북쪽, 미터를 UE 센티미터로 변환)을 이어 쓴다. 문·창 크기는 같은 문서의 공방 기준(출입문 폭 2.08m·높이 2.70m)을 출발점으로 삼는다.

완료 조건: 건물마다 사례 번호, 부재 경로 묶음, 배치 좌표와 방향이 정해져 있다.

## 2. 실행 수단 확인

[ccl8-verify](../ccl8-verify/SKILL.md)의 Doctor 단계로 에디터 실행과 `http://127.0.0.1:8000/mcp` 연결을 확인한다. Unreal MCP는 기본적으로 도구 검색 방식이라 클라이언트에는 `list_toolsets`·`describe_toolset`·`call_tool`만 보인다. `list_toolsets`로 툴셋을 찾고 `describe_toolset`으로 인자를 확인한다.

엔진의 EditorToolset이 이 작업에 주는 도구(`Engine/Plugins/Experimental/Toolsets/EditorToolset/Content/Python/editor_toolset/toolsets/`):

| 툴셋 | 쓰는 도구 |
|---|---|
| SceneTools (`scene.py`) | `load_level`, `add_to_scene_from_asset`, `remove_from_scene`, `set_actor_folder`, `merge_actors`, `create_level_instance`, `save_actor` |
| ActorTools (`actor.py`) | `set_label`, `add_tag`, `get_actor_bounds` |
| StaticMeshTools (`static_mesh.py`) | `get_bounds`, `get_material_slots`, `is_nanite_enabled` |
| ProgrammaticToolset (`programmatic.py:906`) | `execute_tool_script`: 여러 도구 호출을 한 스크립트로 묶는다. `unreal` 모듈은 쓸 수 없다 |
| C++ EditorAppToolset·LogsToolset | 뷰포트·에셋 캡처, 카메라, 액터 선택, PIE 시작·종료, 로그 |

부재 수가 적으면 `execute_tool_script`로 배치한다. 부재가 많거나 `unreal` API가 필요하면 `Tools/WorldBuilding/`의 에디터 Python 스크립트를 `-ExecutePythonScript`로 실행한다(선례: [configure_surface_appearance.py](../../../Tools/Validation/configure_surface_appearance.py)). 어느 쪽도 쓸 수 없으면 사용자에게 에디터 Python 콘솔 실행을 요청하고 그 단계를 미실행으로 기록한다.

완료 조건: 측정·배치·검사·캡처 단계마다 쓸 도구 이름이나 스크립트 경로가 적혀 있다.

## 3. 부재 측정

쓸 부재를 모두 측정해 `Saved/WorldBuilding/<작업>/kit.json`에 적는다. 측정 스크립트를 커밋하므로 이 파일은 언제든 다시 만들 수 있다. 부재마다 에셋 경로, 바운드 크기, 피벗과 바운드 원점의 차이, 정면 방향, 연결면(바운드 면 기준, 메시에 소켓이 있으면 소켓도), 콜리전 유무, 머티리얼 슬롯, Nanite 여부, LOD 수를 남긴다. 측정값에서 격자 단위를 정하고, 격자에 맞지 않는 부재는 보정값과 함께 표시한다. 원본 부재 에셋은 읽기만 한다.

완료 조건: 명세에 쓸 모든 부재가 kit.json에 측정값으로 있고, 격자 단위와 예외 부재가 적혀 있다.

## 4. 조립 명세

건물마다 레퍼런스를 평면 칸 수, 층수·층고, 지붕 형식·경사, 문·창 위치, 벽·지붕 재료로 분해하고, 각 요소를 부재와 격자 좌표·회전으로 바꾼다. 명세에는 다음도 정한다.

- **스케일:** 부재마다 허용하는 스케일. 기존 [refine_veles.py](../../../Tools/WorldBuilding/refine_veles.py)는 키트 지붕을 비균등 스케일로 건물 폭에 맞췄다. 늘인 부재는 질감 왜곡을 캡처로 확인한다.
- **재사용 단위:** 개별 액터, Level Instance(`create_level_instance`), Packed Level Actor, 병합 메시(`merge_actors`) 중 하나. 대상이 월드 파티션 맵이면 반드시 정한다. 인스턴싱·조명·라이트맵은 작업마다 정한다.

명세 JSON의 위치는 산출물 표의 건물 조립 행을 따른다. 키트에 없는 형태는 대체 부재와 차이, 또는 누락 부재 목록으로 남긴다.

완료 조건: 건물마다 명세 JSON이 있고, 레퍼런스의 각 요소가 부재·대체·누락 중 하나로 연결돼 있으며, 스케일과 재사용 단위가 적혀 있다.

## 5. 조립

[create_veles_blockout.py](../../../Tools/WorldBuilding/create_veles_blockout.py)의 방식을 따른다.

- 전용 맵에 소유 메타데이터 태그(`BlockoutOwner`)를 달고, 그 맵에서만 액터를 만들거나 갱신한다.
- 액터는 작업 접두사가 붙은 라벨로 찾고 갱신한다. 같은 스크립트를 다시 실행하면 같은 결과가 나와야 한다.
- 건물마다 아웃라이너 폴더를 두고, 부재 수·누락·오류를 결과 JSON에 적은 뒤 맵을 저장한다.
- 시작 전후에 다른 맵의 SHA-256을 비교한다([VelesBlockout](../../../Docs/Work/VelesBlockout.html) 기준). 월드 파티션 맵은 `.umap`과 그 맵의 `__ExternalActors__`·`__ExternalObjects__` 폴더를 함께 해싱한다.

완료 조건: 명세의 모든 부재가 배치됐고, 결과 JSON의 부재 수가 명세와 같으며, 다른 맵의 해시가 같다.

## 6. 검사

읽기 전용 검사와 MCP 캡처를 함께 낸다.

- **맞물림:** 인접 부재 사이의 틈과 겹침, 격자 이탈, 바닥 접지, 지붕이 벽 윗면에 맞닿는 선을 허용 오차와 함께 판정한다.
- **통행:** 프로젝트 캐릭터의 캡슐 크기와 `MaxStepHeight`·`WalkableFloorZ`를 측정해 문 폭·층고·계단 단 높이·경사가 통과 가능한지 본다. 엔진 기본값은 45cm와 0.71이다(`Engine/Source/Runtime/Engine/Private/Components/CharacterMovementComponent.cpp:682`, `:689`). 걸어야 할 면에 콜리전이 있는지 확인한다.
- **외형:** MCP로 정면·측면·조감 구도를 캡처해 레퍼런스 사진과 나란히 비교한다. 레퍼런스와 다른 부분은 키트 한계인지 명세 오류인지 구분한다.

실제 보행과 시야는 [ccl8-verify](../ccl8-verify/SKILL.md)의 MCP PIE 절차로 확인한다. 증거는 `Saved/Tests/MCP-<주제>-<날짜>/`에 두고 증거 강도를 적는다.

완료 조건: 검사 JSON의 위반이 0건이거나 위반마다 위치와 원인이 적혀 있고, 건물마다 세 구도의 캡처가 있다.

## 7. 기록

배치·저장, 검사 통과, 플레이 확인을 서로 다른 상태로 적는다. 여러 세션 작업이면 작업 지도에 진행과 아직 모르는 것을 갱신한다. 유료 에셋 구매와 원본 키트 수정은 사용자의 별도 지시로 한다.
