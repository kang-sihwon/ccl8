# 벨레스 Megascans 상세·이미지 선별

**전체 2,387개 중 2,386개 판정 완료, 1개 미검토다.** 공방·나루·숲에 맞는 실제 외형을 확인한 결과만 아래 추천표에 넣었다. 2026-11-18 사용자 승인에 따라 접근 제한 1개를 미확인 예외로 남기고 조사를 종료했다. 미검토 행은 추천하지 않는다. 상세·이미지 조회 기준일은 2026-11-17이다.

B안 26개 우선 선별 이후 남은 2,096개 중 접근 가능한 2,095개의 상세 설명과 대표 이미지 판정을 마쳤다. 앞선 291개와 합쳐 총 2,386개를 판정했다. 수집과 실제 이미지 판정은 별도로 집계한다. 0316 Wooden Cigar Box는 공개 페이지가 `Mature content hidden for user`를 반환해 상세·이미지 미확인으로 남겼다. 접근 설정은 변경하지 않았다.

[26개 재검토·20개 추천 배치표](QuixelMegascansReview/B-selection-2026-11-17.md)는 첫 도입 묶음의 기록이다. 이 묶음은 기존 검토품 19개를 다시 보고 미검토품 7개를 새로 확인해 추천 20개, 수정 후 후보 2개, 보류 2개, 제외 2개로 나눴다. 선별 기준은 [결정 66](../decisions/0066-veles-b-art-direction.md)의 B안과 [공방·나루·숲 콘셉트](VelesConcepts-2026-11-17/B-scenes.md)이며, 원본 대상은 2026-11-16 전체표의 A 우선 검토 2,387개다. 아래 누적표와 검색표에 접근 가능한 전체 후보의 B안 대조 결과를 정리했다. 모든 추천을 한 장면에 함께 넣으라는 뜻은 아니다.

- [이미지와 판정을 함께 보는 검색표](QuixelMegascansReview/review.html)
- [2,387개 전체 검토 상태](QuixelMegascansReview/review.json), [집계](QuixelMegascansReview/progress.json)
- [앞선 목록 조사](QuixelMegascans-2026-11-16.md)

## 판정 기준

| 판정 | 수 | 의미 |
|---|---:|---|
| 추천 | 593 | 설명·대표 이미지에서 용도와 외형이 맞고 큰 구조 변경 없이 배치할 후보다. 재질 통일·엔진 검증은 남는다. |
| 수정 후 후보 | 329 | 팔레트 외에 구조 접합·시대감·재질 정리·용도 확인 등의 조건이 있다. |
| 보류 | 1238 | 사용 가능성이 있으나 이미 고른 후보와 겹치거나 현재 배치할 목적이 약하다. |
| 제외 | 226 | 현재 벨레스의 공방·나루·숲 구성에 맞지 않거나 복원 비용이 큰 후보다. 다른 지역의 사용 가능성까지 부정하지 않는다. |
| 미검토 | 1 | 상세 설명과 이미지 판정을 모두 마치지 않았다. |

조사는 [아트 방향](../ArtDirection.md), [첫 장 시각 기준](EtherFirstChapter.md), [세계관](../Narrative/World.md), [시나리오](../Narrative/Scenario.md)를 대조한다. 생활감 있는 목재·직물·석재, 읽기 쉬운 큰 면, 공방의 수리·제작과 나루의 운반을 우선한다. 붉은 지붕·청록 덧문·겨자색 천막, 황금 침엽·붉은 이끼·청록 개울은 아트 제안으로 사용하며 새로운 건축 문화로 확정하지 않는다.

상품마다 상세 설명의 크기·열린/닫힌 메시·포맷을 읽고, Fab에서 표시된 대표 이미지를 원본 크기로 확보해 비교했다. 여러 변형이 보이는 소개 이미지를 여러 메시 제공의 증거로 해석하지 않는다. 작은 미리보기만 잡힌 경우 원본을 다시 확인하기 전에는 판정하지 않는다. 이미지의 뒤쪽·바닥·내부가 보이지 않으면 해당 부분은 미확인이다. 대표 이미지 외 모든 갤러리·3D 뷰어를 검토했다는 뜻은 아니다.

공통으로 UE 5.8.3 임포트·실행, 실제 폴리곤·LOD·Nanite·충돌·NavMesh·성능, 재질의 실제 품질, 리그·애니메이션은 미검증이다. 열린/닫힌 메시와 물리 치수는 제공자의 설명이며 축을 임의로 바꾸지 않았다. 무료 표시는 조회 시점 표시이고 최신 라이선스·파일·사용 범위는 도입 직전에 다시 확인한다.

## 검증 범위와 이미지 보관

2,387개 행의 고유 번호·URL, 수집·판정 집계, 새 판정 2,095개의 이미지·페이지 해시·근거 경로, 검색표 데이터와 추천표 수가 일치했다. 확보한 이미지 2,170개의 파일 유효성 검사도 통과했다. 모든 갤러리 각도나 3D 뷰어를 본 결과는 아니다. 공개 상품 페이지를 직접 조회했고 Chrome 연결은 쓰지 않았다.

2026-11-30 [결정 79](../decisions/0079-docs-rewrite-and-cleanup.html)의 정리에서 `full-audit`의 보류·제외 자산 이미지 1,362개를 지웠다. 모든 자산의 판정 JSON과 추천·수정 후 후보의 이미지는 남겼다. 검색표의 해당 썸네일은 기준 커밋의 고정 링크로 열린다. 목록은 [지운 파일 색인](../RemovedFiles.html#c2-megascans-보류와-제외-자산-이미지)에 있다.

실제 채택, 모델 다운로드·구매, UE 임포트·충돌·LOD·성능 검증은 이 조사에 포함하지 않았다. 원본 서사와 UE 에셋은 수정하지 않았다.

## 이미지 검토에서 달라진 판단

목재·도구라는 이름만으로는 벨레스 적합성을 정할 수 없다. 전쟁 망치는 제작용 망치에서 제외했고, 궁전용 조각 천장·장식 문·현대적인 탁자·파손된 작업 가구도 기본 구성에서 제외했다. 모루는 받침 포함 여부, 밧줄은 실제 크기, 선반은 벽 고정 여부, 줄기는 수관이 없는 조각인지를 나누어 기록했다. 같은 역할의 변형은 보류해 첫 도입 묶음이 불필요하게 커지지 않게 했다.

## 먼저 배치해 볼 30개

접근 가능한 전체 후보를 비교해 **추천 29개와 대표 화물선 조건부 1개**를 첫 배치 묶음으로 추렸다. [시안·실제 이미지·치수·포맷·가격을 함께 보는 30개 표](QuixelMegascansReview/full-audit-priority.html)에서 확인한다. 아래 배치는 제작 제안이며 소품 좌표와 수량을 확정한 결과가 아니다. 위치 근거는 [B안 구역별 시안](VelesConcepts-2026-11-17/B-village.md)이다.

| 장소 | 번호·Fab 상품 | 배치와 사용 방법 | 남은 수정·확인 |
|---|---|---|---|
| S02 공방 | 0001 [Old Wooden Beam](https://www.fab.com/listings/60f16cdb-5683-45c7-a757-7d1e80ea1886) | 천막 지지 보와 마당의 보수용 목재. 잔교와 목재 재질을 공유한다. | 목재 색 통일, 끝단 접합과 충돌 확인 |
| S02 공방 | 0103 [Wooden Table](https://www.fab.com/listings/bbe48321-fab8-41df-8e19-b6423845aa09) | 서쪽 천막 아래 주 수리 작업대. 모루 타격대와 구분한다. | 배치 폭 확보; 젖음과 마모 통일 |
| S02 공방 | 0002 [Blacksmith Anvil](https://www.fab.com/listings/ffcfdb35-b850-48c8-8863-1c6c9c41fd41) | 남쪽 마당의 모루 자리. 화덕과 작업대 사이에 작업 공간을 둔다. | 열린 밑면을 바닥에 묻고 타격 높이·접촉 위치 확인 |
| S02 공방 | 0026 [Blacksmith Tongs](https://www.fab.com/listings/7e6a52a5-1eca-47b7-8724-2399dfe622d2) | 화덕 옆 벽걸이 또는 모루 옆에 단조 집게를 둔다. | 녹색·금속 거칠기 조정; 움직이는 턱 기능 별도 |
| S02 공방 | 0027 [Hand Plane](https://www.fab.com/listings/df7c64e3-cb02-4238-978b-c1e03b71ad76) | 목공 작업대 위 대패. 판재와 함께 두어 제작 기능을 드러낸다. | 사용 자세와 대패밥 소품 별도 |
| S02 공방 | 0043 [Mallet](https://www.fab.com/listings/7cc04d6a-4ea3-4c38-bb6b-561b71c06cad) | 대패 옆 목공 망치. 금속 타격 도구와 구분한다. | 손잡이와 머리 색 통일 |
| S02 공방 | 1761 [Historic Miscellaneous Door Wood Old 01](https://www.fab.com/listings/0b978233-17fe-4c38-a90e-b9a660f47e2a) | 기존 공방 측면 출입구의 단순 판재 문. 새 출입구를 만들지 않는다. | 문틀 치수·힌지 피벗 확인 및 나무색 통일 |
| S02 공방 | 2082 [Historic Miscellaneous Sharpener Wood Old 02](https://www.fab.com/listings/5c7b133a-b499-4fb5-8c09-5cc7f35c6796) | 보조 작업대 끝에 수동 숫돌을 둔다. 수리 중인 낫과 조합한다. | 회전 원판·손잡이 분리 및 축·충돌 확인 |
| S02 공방 | 2049 [Historic Miscellaneous Chest Wood Old 01](https://www.fab.com/listings/fdd18dc7-3757-44d9-909b-80419935ee84) | 외벽 아래 청록 보관 궤짝. 덧문과 색을 맞추고 입구를 비운다. | 뚜껑 분리·내부 확인 및 작은 잠금쇠 검토 |
| S02 공방 | 2160 [Urban Camping Gear Axe Metal Large](https://www.fab.com/listings/bbc4035b-9ff7-483f-8b65-a358825c1ed6) | 마당의 장작 작업 자리. 무기 진열 대신 생활 도구로 쓴다. | 로고·각인 유무 확인 및 목재색 통일 |
| S02 공방 | 2387 [Rusty Wedge](https://www.fab.com/listings/4e8bcc64-f7a3-4934-9d84-2e15ed382af0) | 장작 옆 낮은 받침 또는 작업대에 쪼개기 쐐기를 둔다. | 균열 정도 정리·장작 접촉 위치 확인 |
| S01 나루 | 0168 [Wooden Plank](https://www.fab.com/listings/12d653cf-91fe-44df-8fba-e0be39127594) | 약 3m 폭 잔교의 판재 모듈. 0001 보 위에 조합한다. | 반복 무늬 변주, 젖은 영역 조정 |
| S01 나루 | 0288 [Wooden Boat](https://www.fab.com/listings/44ddaeb1-fe4c-4db5-bdec-fa58d5e82622) | 잔교 옆 보조 목선. 시안의 깊고 둥근 대표 화물선과 역할을 구분한다. | B안의 둥글고 깊은 대표 화물선과는 다르므로 보조 배로 쓴다. 부력·승선·충돌·계류줄은 별도다. |
| S01 나루 | 0408 [Historic Medieval Harbour Boat Wood Old](https://www.fab.com/listings/b7ea9cbf-fd48-462b-8e7e-14eb87395739) | 대표 화물선의 형태 후보. 바닥·좌판 보강과 재질 수정 후 재검토한다. | 밝은 목재색과 바닥·좌판 보강을 검토한다. 원본 그대로 정상 운항하는 대표 배로 확정하지 않는다. |
| S01 나루 | 0004 [Historic Medieval Harbour Crate Wood Old 01](https://www.fab.com/listings/bc92a9d4-0400-4e7c-b937-c32a72f0af20) | 육지 적재 구역의 소형 봉인 화물. 승선 동선 바깥에 묶어 둔다. | 색·표식만 통일하고 에테르 전용 용기 기능은 별도 |
| S01 나루 | 0010 [Wooden Barrel](https://www.fab.com/listings/895fd4fd-2f0b-4ff4-84f2-2ba8df57b13c) | 육지 쪽 저장통 더미. 화물 상자와 크기·형태를 섞는다. | 소개 이미지의 두 배치를 두 메시 제공으로 단정하지 않음 |
| S01 나루 | 0008 [Historic Miscellaneous Oar Wood Old 01](https://www.fab.com/listings/b8793ea7-b5c2-431f-be9c-09427ebd9b24) | 작은 배 안쪽 또는 육지 거치대에 노를 보관한다. | 배 비례와 손잡이 위치 확인 |
| S01 나루 | 0009 [Rope Coil](https://www.fab.com/listings/8ec7aab4-8be8-442e-95ab-840a8fa32932) | 화물 위 예비 밧줄. 18cm 규모 소품이며 배를 묶는 긴 줄은 별도다. | 18cm 규모 기준; 대형 계류줄로 무리하게 확대하지 않음 |
| S01 나루 | 0003 [Historic Medieval Farm Wagon Wood 02](https://www.fab.com/listings/4908a992-5818-4632-ad97-3ab3ba550796) | 잔교에 올리지 않고 육지 접근로 옆에 정차한 화물 마차로 쓴다. | 정차한 소품으로 우선 사용; 구동·바퀴 회전은 별도 |
| S01 나루 | 1531 [Rocky Ground](https://www.fab.com/listings/f6b3b58d-0566-4d56-84cc-9013b0ae794a) | 강안 물선의 낮은 자갈 퇴적면. 큰 강의 흐름과 기존 강안을 유지한다. | 청회색 조절 및 열린 경계 매입과 물선 젖음 처리 |
| S08 숲 진입부 | 1529 [Rocky Forest Path](https://www.fab.com/listings/5aa6b87c-1d2e-42a3-81d8-f19896d18812) | 기존 숲길 바닥에 얇게 매입하는 흙·잔돌 패치. 새 길을 내지 않는다. | 열린 경계 매입 및 길 폭에 맞춰 연결과 충돌 검토 |
| S08 숲 진입부 | 0013 [Forest Terrain](https://www.fab.com/listings/8a8981c4-bb94-4184-84b7-6c70d7c75ef1) | 길 양옆 낙엽·잔가지 지면. 반복 경계는 흙과 식생으로 가린다. | 가장자리를 지면에 묻고 주 이동 경로의 충돌은 단순화 |
| S08 숲 진입부 | 0014 [Nordic Forest Ledge Moss Small 02](https://www.fab.com/listings/aa3c1bba-0534-46dc-99a0-1087c027f70f) | 길 옆의 낮은 둔덕. 붉은 이끼는 일부 면에만 변주한다. | 초록 이끼 일부를 붉은색으로 변주; 열린 가장자리 처리 |
| S08 숲 진입부 | 0021 [Mossy Forest Boulder](https://www.fab.com/listings/c790fa59-8a05-4d40-b645-3bc28eaf5982) | 진입로 양옆 낮은 이끼 바위. 통행과 다음 구간 시야를 확보한다. | 이끼 색 통일·반복 패턴 완화 |
| S08 숲 진입부 | 0015 [Common Fern](https://www.fab.com/listings/082e031b-c83b-47d6-b099-fcacc7792878) | 바위 뒤 그늘진 지면의 낮은 고사리 군락. 길 중앙은 비운다. | 팔레트·투과광·바람 확인; 화면을 가리지 않는 밀도 |
| S08 숲 진입부 | 0017 [Dwarf Birch](https://www.fab.com/listings/7f125b9e-32c6-4fd2-a0eb-eecab72d7701) | 저장고에서 숲으로 넘어가는 경계의 낮은 관목. 주 수관 대용이 아니다. | 실물 크기·바람 확인; 거목·주 수관으로 사용하지 않음 |
| S08 숲 진입부 | 0019 [Lingonberry](https://www.fab.com/listings/a9f7d56d-6d4c-4ae9-8b9b-f88f7e0a80fa) | 길 가장자리의 제한된 붉은 포인트. 채집 기능으로 확정하지 않는다. | 채집 대상으로 오인되지 않게 열매 배치·표시 구분 |
| S08 숲 진입부 | 0481 [Forest European Broadleaf Scatter Root M](https://www.fab.com/listings/86943776-d493-497b-a286-cbfc20df8537) | 길 밖 나무 밑동에 연결할 노출 뿌리. 단독으로 띄우지 않는다. | 줄기와 연결하거나 밑부분 매립; 통행 충돌 피하기 |
| S08 숲 진입부 | 1741 [Forest Mediterranean Ground Leafy Mixed Medium 01](https://www.fab.com/listings/aa7eda4e-e4fe-4f23-977d-60ffb9bde91e) | 숲길 가장자리의 낙엽·돌 띠. 황금빛 낙엽과 흙에 색을 맞춘다. | 열린 경계 흙과 연결 및 황금빛 낙엽 조절 |
| S08 숲 진입부 | 1855 [Palisade Spike](https://www.fab.com/listings/0a922537-32e9-46be-9a86-1bdb6eb0ac3f) | 관리로 경계의 드문 목재 말뚝. 연속 방어 목책으로 만들지 않는다. | 끝을 지면에 묻고 과도한 방어 목책 연출 금지 |

건물 외피·지붕·덧문·천막, 화덕·배기 구조, 완성 잔교·긴 계류줄, 황금 침엽수의 완전한 수관은 이 소품 묶음만으로 완성되지 않는다. 별도 제작 또는 전용 리소스 검토가 필요하다. 추천 593개는 대안 풀이고, 위 30개가 첫 비교 순서다.

## 상세·이미지를 확인한 추천 후보

모든 행은 실제 채택이 아닌 시각·설명 기준의 도입 검토 후보다. 수정 후 후보·보류·제외의 이유와 미검토 항목은 검색표에서 확인한다.

| 번호 | 상품 | 배치 용도 | 실제 이미지에서 본 근거 | 남은 작업 |
|---|---|---|---|---|
| 0001 | [Old Wooden Beam](https://www.fab.com/listings/60f16cdb-5683-45c7-a757-7d1e80ea1886) | 공방·나루 구조재 | 직선에 가까운 거친 사각 목재 보이고 장식·현대 체결부가 눈에 띄지 않는다. 약 4m 부재라 기둥·보·판자길 프레임에 조합하기 좋다. | 목재 색 통일, 끝단 접합과 충돌 확인 |
| 0002 | [Blacksmith Anvil](https://www.fab.com/listings/ffcfdb35-b850-48c8-8863-1c6c9c41fd41) | 공방 주 작업 구역 | 금속 모루와 통나무 받침이 함께 보인다. 넓은 받침과 단순한 실루엣이 장인 작업 공간을 바로 설명한다. | 열린 밑면을 바닥에 묻고 타격 높이·접촉 위치 확인 |
| 0003 | [Historic Medieval Farm Wagon Wood 02](https://www.fab.com/listings/4908a992-5818-4632-ad97-3ab3ba550796) | 나루 적재·농산물 운반 | 네 바퀴와 판재 적재함이 있는 목제 마차다. 생활 운송 맥락에 잘 맞고 현대 타이어가 보이지 않는다. | 정차한 소품으로 우선 사용; 구동·바퀴 회전은 별도 |
| 0004 | [Historic Medieval Harbour Crate Wood Old 01](https://www.fab.com/listings/bc92a9d4-0400-4e7c-b937-c32a72f0af20) | 나루 화물 더미 | 덮개와 굵은 가로 보강대가 있는 짙은 목제 상자다. 봉인된 운송 화물로 읽히며 약 0.5m 크기로 적재하기 좋다. | 색·표식만 통일하고 에테르 전용 용기 기능은 별도 |
| 0006 | [Historic Miscellaneous Book Mixed Old 10](https://www.fab.com/listings/f611a3c1-cd05-4d6b-9c1c-0ae47b1aef1a) | 공방 장부·납품 기록 | 작고 두꺼운 무지 표지 책이다. 눈에 띄는 실존 문자나 현대 인쇄가 없어 장부 소품으로 쓰기 좋다. | 기록 표지·UI 별도; 실물 크기 유지 |
| 0008 | [Historic Miscellaneous Oar Wood Old 01](https://www.fab.com/listings/b8793ea7-b5c2-431f-be9c-09427ebd9b24) | 나루 배 옆의 노 | 장식 없는 긴 목제 노다. 납작한 날과 손잡이가 읽혀 생활 나루에 바로 배치할 외형이다. | 배 비례와 손잡이 위치 확인 |
| 0009 | [Rope Coil](https://www.fab.com/listings/8ec7aab4-8be8-442e-95ab-840a8fa32932) | 공방·나루 선반의 밧줄 | 굵은 꼬임이 읽히는 작은 감긴 밧줄이다. 이미지에는 여러 배치가 보이지만 제공 메시 개수는 확인하지 않았다. | 18cm 규모 기준; 대형 계류줄로 무리하게 확대하지 않음 |
| 0010 | [Wooden Barrel](https://www.fab.com/listings/895fd4fd-2f0b-4ff4-84f2-2ba8df57b13c) | 나루 창고·마을 저장통 | 단순한 목재 통과 금속 띠가 보이며 전체 마모가 과하지 않다. 살아 있는 마을의 저장품에 적합하다. | 소개 이미지의 두 배치를 두 메시 제공으로 단정하지 않음 |
| 0011 | [Wooden Crate](https://www.fab.com/listings/c7461bce-dcd7-4b1c-8260-47cd45411236) | 공방 작업 재료·시장 상자 | 뚜껑 없는 판재 상자이고 내부가 보인다. 세로 모서리 보강대가 읽혀 재료를 담는 생활 소품으로 적합하다. | 내부 물품 별도 배치; 목재 색과 텍셀 밀도 통일 |
| 0013 | [Forest Terrain](https://www.fab.com/listings/8a8981c4-bb94-4184-84b7-6c70d7c75ef1) | 숲길 지면 덧대기 | 낙엽·잔가지가 섞인 얇은 타원형 지면 조각이다. 평평한 길의 반복을 깨는 작은 패치로 유용하다. | 가장자리를 지면에 묻고 주 이동 경로의 충돌은 단순화 |
| 0014 | [Nordic Forest Ledge Moss Small 02](https://www.fab.com/listings/aa3c1bba-0534-46dc-99a0-1087c027f70f) | 숲길 둔덕·물터 가장자리 | 낮은 둔덕 전체에 이끼와 흙이 섞여 있고 실루엣이 부드럽다. 풀만 뿌리는 것보다 바닥 단차를 만들기 좋다. | 초록 이끼 일부를 붉은색으로 변주; 열린 가장자리 처리 |
| 0015 | [Common Fern](https://www.fab.com/listings/082e031b-c83b-47d6-b099-fcacc7792878) | 그늘진 숲의 주 고사리 | 잎 크기와 방향이 다른 고사리 군락이 보이며 낮게 퍼지는 형상이다. 숲 바닥의 기본 계열로 적합하다. | 팔레트·투과광·바람 확인; 화면을 가리지 않는 밀도 |
| 0016 | [Cotton Grass](https://www.fab.com/listings/6b9ba65d-5c47-4f95-a0ca-c08dbefac066) | 물터·습지의 작은 밝은 포인트 | 가느다란 줄기 끝의 흰 솜꽃이 수변 식생으로 읽힌다. 군락을 드문드문 두면 개울 위치를 강조하기 좋다. | 개화 밀도와 잎 투명도 확인; 크기 미기재 |
| 0017 | [Dwarf Birch](https://www.fab.com/listings/7f125b9e-32c6-4fd2-a0eb-eecab72d7701) | 숲 가장자리의 낮은 관목 | 성긴 가지와 작고 둥근 잎의 낮은 관목이다. 높은 수관을 가리지 않아 숲 경계 변주에 적합하다. | 실물 크기·바람 확인; 거목·주 수관으로 사용하지 않음 |
| 0019 | [Lingonberry](https://www.fab.com/listings/a9f7d56d-6d4c-4ae9-8b9b-f88f7e0a80fa) | 붉은색 포인트가 있는 숲 관목 | 초록 잎·붉은 잎·붉은 열매의 변형이 보인다. 붉은 이끼와 황금 침엽수 팔레트를 이어 주기 좋다. | 채집 대상으로 오인되지 않게 열매 배치·표시 구분 |
| 0021 | [Mossy Forest Boulder](https://www.fab.com/listings/c790fa59-8a05-4d40-b645-3bc28eaf5982) | 숲길 낮은 바위·개울 주변 | 모서리가 둥근 낮은 바위 상부를 초록 이끼가 넓게 덮는다. 큰 색면과 낮은 실루엣이 숲길에 적합하다. | 이끼 색 통일·반복 패턴 완화 |
| 0024 | [Blacksmith Anvil](https://www.fab.com/listings/47e3c8f3-9cbe-4565-82e7-6527ba061be7) | 공방의 독립 모루 | 받침 없는 금속 모루이며 타격면·뿔·옆면이 분명하다. 자체 받침을 만드는 공방 구성에 유용하고 닫힌 메시다. | 타격면의 녹·황색 얼룩 완화; 작업대 높이 맞춤 |
| 0026 | [Blacksmith Tongs](https://www.fab.com/listings/7e6a52a5-1eca-47b7-8724-2399dfe622d2) | 모루 옆 단조 집게 | 긴 금속 손잡이와 집게 턱이 명확한 수동 집게다. 단조 작업을 설명하는 소품으로 적합하다. | 녹색·금속 거칠기 조정; 움직이는 턱 기능 별도 |
| 0027 | [Hand Plane](https://www.fab.com/listings/df7c64e3-cb02-4238-978b-c1e03b71ad76) | 목공 작업대의 긴 대패 | 큰 목제 몸통과 손잡이·날 고정 쐐기가 보인다. 목공 장인의 공방을 구체적으로 보여 주며 현대 합성재가 없다. | 사용 자세와 대패밥 소품 별도 |
| 0028 | [Historic Japanese Village Hammer Mixed Old](https://www.fab.com/listings/da1e990a-263d-4a20-a630-afd959cf6e68) | 공방의 얇은 머리 망치 | 곧은 나무 손잡이와 납작한 철제 머리의 단순한 수공구다. 실존 문양이 눈에 띄지 않아 범용 제작 도구로 활용 가능하다. | 마모·목재 색 통일 |
| 0030 | [Historic Medieval Farm Hammer Rusted 01](https://www.fab.com/listings/33bd8ecc-0a2e-4320-977e-706945800000) | 공방의 기본 금속 망치 | 밝은 나무 손잡이와 짧은 철제 머리의 단순한 망치다. 현대 고무 그립이나 상표 없이 제작 도구로 읽힌다. | 손잡이의 밝기를 주변 목재에 맞춤 |
| 0033 | [Old Bellows](https://www.fab.com/listings/ad5a2f12-201b-4c2f-99f6-2faa2fc7b003) | 공방 화덕 옆 수동 풀무 | 판재와 가죽 주름·금속 리벳이 있는 대형 풀무다. 전기 없이 작동하는 공방 설비 외형으로 잘 맞는다. | 화덕 접속·지지대 필요; 가죽 변형·풍량 기능 별도 |
| 0041 | [Chisel Tool](https://www.fab.com/listings/829153a9-3df6-4678-afc4-4ea47778d769) | 공방의 목공 끌 | 목제 손잡이와 좁은 금속 날이 분명한 끌이다. 크기가 작고 기능을 읽기 쉬워 목공 작업대에 적합하다. | 금속 날 방향과 작업 대상 배치 |
| 0042 | [Hand Plane](https://www.fab.com/listings/79201c68-1a58-4c62-97d9-fa0e97a3c9ae) | 공방의 작은 대패 | 짧고 밝은 목제 몸통과 손잡이의 대패다. 긴 대패와 역할·크기가 달라 작업대 구성을 보완한다. | 날·쐐기의 실제 메시 분리 여부 확인 |
| 0043 | [Mallet](https://www.fab.com/listings/7cc04d6a-4ea3-4c38-bb6b-561b71c06cad) | 공방의 사각 목공 망치 | 넓은 사각 목제 머리와 곧은 손잡이가 분명하다. 갈라짐이 과하지 않고 큰 색면으로 읽힌다. | 손잡이와 머리 색 통일 |
| 0061 | [Rusty Wrapped Chisel](https://www.fab.com/listings/97a73123-f63f-4b2e-9b58-eed526d4ba6c) | 공방의 감싼 금속 끌 | 두꺼운 금속 끌에 천 또는 가죽이 감겨 있고 끈으로 묶였다. 수작업으로 수리한 생활 도구처럼 읽힌다. | 감은 부분의 재질·절단면 확인 |
| 0062 | [Steel Hooped Mallet](https://www.fab.com/listings/383cf543-d4ce-4b32-95cb-da7d89a59108) | 나루의 통 제작·보수 망치 | 목제 머리 양끝을 금속 띠로 보강한 망치다. 통·상자 작업 구역의 전용 도구로 일반 망치와 차별화된다. | 금속 띠의 녹과 손잡이 색 통일 |
| 0073 | [Wooden Bench](https://www.fab.com/listings/11e09273-0eae-4f7b-85b8-f982b46d4cac) | 공방 밖의 간단한 대기 벤치 | 긴 판재 좌판과 두 판재 다리로 구성된 낡은 벤치다. 큰 면과 수작업 흔적이 생활 마을에 맞는다. | 목재 색·좌판 높이 확인 |
| 0074 | [Wooden Bench](https://www.fab.com/listings/567b357a-3d44-412d-a8ef-a3911c76518b) | 공방의 작은 보조 벤치 | 짧고 두꺼운 판재 상판과 네 다리의 단순한 가구다. 작은 작업품이나 앉는 소품을 올리기 좋다. | 큰 못자국의 대비와 실제 높이 조절 |
| 0075 | [Wooden Bench](https://www.fab.com/listings/7be35bcb-f66f-4146-b634-6ece24ab8cd6) | 나루의 긴 야외 벤치 | 길고 굵은 좌판과 큰 받침·사선 지지대로 된 거친 벤치다. 여러 사람이 기다리는 야외 나루에 어울린다. | 약 2.8m 길이의 배치 공간 확보 |
| 0079 | [Wooden Bench](https://www.fab.com/listings/f704baed-fe6b-4521-b520-49b155031fee) | 나루·공방의 기본 벤치 | 어두운 판재 좌판과 두 개의 넓은 판재 다리로 단순하게 구성됐다. 장식이 적고 생활 공간에 자연스럽다. | 73번과 반복 비율 조절 |
| 0080 | [Wooden Blanket Chest](https://www.fab.com/listings/5d281f6e-adbb-4d86-b946-c13c56d11326) | 공방 실내의 천·부품 수납함 | 장식 없는 밝은 판재와 짧은 다리의 덮개 수납함이다. 운송 상자와 구분되는 실내 수납 가구로 유용하다. | 뚜껑 개폐 기능 별도; 목재 색 통일 |
| 0081 | [Wooden Bookshelf](https://www.fab.com/listings/7c509eeb-9d01-4313-8f07-4b86a801ede5) | 공방 벽의 재료 선반 | 세 층의 판재와 세로 기둥·삼각 보강대가 있는 벽 선반이다. 구조가 읽히고 공구·책·부품을 나누어 놓기 좋다. | 벽에 고정해 배치; 적재 물품 별도 |
| 0090 | [Wooden Shelf](https://www.fab.com/listings/254cf201-9058-4faf-a1bf-1571c8ad0778) | 공방의 긴 벽 선반 | 긴 한 장 판재와 세 개의 삼각 받침으로 구성됐다. 장부·공구·부품을 올리는 벽면 구성에 적합하다. | 벽 고정·높이·물품 간격 맞춤 |
| 0092 | [Wooden Stool](https://www.fab.com/listings/131ec90d-927d-4dfe-96bf-9d140873387c) | 공방의 기본 작업 의자 | 사각 좌판·네 다리·가로 보강대의 단순한 목제 의자다. 장식 없이 작업용으로 읽히고 마모도 과하지 않다. | 좌면과 캐릭터 앉는 높이 확인 |
| 0093 | [Wooden Stool](https://www.fab.com/listings/5791197f-5c06-46dc-ab68-36c0d0c2f4f7) | 공방의 낮은 작업 받침 | 두꺼운 작은 판재와 네 개의 짧은 다리로 된 거친 의자다. 약 0.2m 규모의 낮은 받침·발판으로 유용하다. | 성인 작업 의자로 무리하게 확대하지 않음 |
| 0099 | [Wooden Table](https://www.fab.com/listings/0ab818bb-aefd-4437-ac2b-b38ec86d22c1) | 공방의 낮은 보조 탁자 | 밝은 판재 상판과 사각 다리의 단순한 작은 탁자다. 부품·도구를 놓는 보조 면으로 쓰기 좋다. | 축·높이 확인 후 작업 목적에 맞춤 |
| 0102 | [Wooden Table](https://www.fab.com/listings/b582aebb-729a-4c6f-a2bf-011f663fe192) | 공방의 기본 작업 탁자 | 넓은 낡은 상판과 판재 지지대·가로 보강대가 보인다. 생활 공방의 작업 면으로 읽기 쉽다. | 바이스·공구 고정 장치는 별도 제작 |
| 0103 | [Wooden Table](https://www.fab.com/listings/bbe48321-fab8-41df-8e19-b6423845aa09) | 나루의 긴 적재·수리 작업대 | 두껍고 긴 거친 상판과 큰 받침의 탁자다. 약 2.9m 길이로 화물을 펴 놓거나 수리하는 야외 작업 구역에 맞는다. | 배치 폭 확보; 젖음과 마모 통일 |
| 0104 | [Wooden Table With Drawer](https://www.fab.com/listings/176a4194-9754-45c7-8f83-e54de16254bd) | 공방의 작은 부품 작업대 | 열린 작은 서랍과 낡은 판재 상판이 있다. 소형 부품 보관과 세밀한 작업을 보여 주기 좋다. | 서랍은 정적 상태로 사용; 작동 기능 별도 |
| 0122 | [Modular Wooden Railing](https://www.fab.com/listings/1079f854-f547-41d5-b52d-1f72562a4c10) | 나루 판자길의 끝기둥 포함 난간 | 곧은 세로살과 단순한 끝기둥이 있는 목제 난간이다. 부재가 읽히고 약 1.5m 단위라 판자길 가장자리 구성에 유용하다. | 끝기둥 장식·색을 통일하고 반복 연결 확인 |
| 0123 | [Modular Wooden Railing](https://www.fab.com/listings/9a0cf459-db6f-4482-aa9b-ac5e6759cc47) | 나루 판자길의 난간 중간 모듈 | 양끝 장식기둥 없이 가로·세로 목재만 있는 단순 난간이다. 122번 사이를 이어 붙일 후보로 적합하다. | 실제 스냅 간격·높이·충돌은 별도 확인 |
| 0126 | [Modular Wooden Railing End Post](https://www.fab.com/listings/d827d877-1354-4941-95a8-1d276a900e80) | 나루 난간의 끝기둥 | 단순한 사각 기둥과 작은 상단 마감이다. 122·123번 난간의 모서리·끝 처리에 활용할 수 있다. | 규격·피벗 일치와 기둥 간격 확인 |
| 0131 | [Narrow Wooden Beam](https://www.fab.com/listings/533fff63-826a-495d-bc86-dd440bb75e7a) | 나루 난간·선반의 가는 목재 살 | 길고 매우 가는 사각 목재다. 표시 단면이 약 4cm로 주 기둥보다 난간살·보강재·목공 재료에 적합하다. | 주 구조 보로 과대 해석하지 않음 |
| 0132 | [Old Wooden Beam](https://www.fab.com/listings/13d1a4c3-1f5b-4e85-85bd-a5a343c1620f) | 공방·나루의 짧은 접합용 목재 | 약 1.25m 길이의 거친 사각 목재이고 끝에 단차가 보인다. 짧은 연결 부재와 쌓인 작업 재료에 유용하다. | 끝단 맞물림은 실제 치수·피벗 대조 필요 |
| 0135 | [Old Wooden Beam](https://www.fab.com/listings/222dbc0d-0e31-4e0c-b1fb-017a310d5f83) | 나루의 굵은 기둥·큰 구조재 | 길고 두꺼운 거친 목재이며 표면 요철과 큰 덩어리가 분명하다. 가는 난간살과 대비되는 주 구조 부재로 유용하다. | 스캔 형상에 맞는 접합·충돌 구성 |
| 0136 | [Old Wooden Beam](https://www.fab.com/listings/2528551a-a6f5-4a66-b1dc-e0363daef3ba) | 나루의 짧은 굵은 받침 | 약 1.5m 길이의 두꺼운 사각 목재다. 바닥 받침·짧은 기둥·작업대 받침에 쓸 형상이 분명하다. | 잘린 끝면과 지면 접점 확인 |
| 0143 | [Old Wooden Log](https://www.fab.com/listings/bd4ea419-6548-4bd2-8857-9cad3141a25d) | 나루 말뚝·목재 적재 | 굵은 통나무의 둥근 단면과 거친 표면이 수변 목재에 적합 | 세워 배치할 때 절단면과 물때 조정 |
| 0153 | [Wooden Beam](https://www.fab.com/listings/6b7559aa-79c4-4e8d-931a-6be7ab22c1a9) | 공방 지붕 보·나루 보수재 | 3m 직선 각재로 정상적인 목재 구조를 구성하기 좋음 | 새 목재와 기존 목재의 색 차이 조정 |
| 0155 | [Wooden Beam](https://www.fab.com/listings/db9d60cf-e577-437b-b67a-654cd2fefce4) | 공방 짧은 보강재 | 한쪽만 약하게 깨진 짧은 각재로 작업장 적재에 적합 | 손상 끝을 동선 밖으로 배치 |
| 0156 | [Wooden Beam](https://www.fab.com/listings/e35db83d-ae52-4cd1-b023-3705432a8a24) | 나루 반가공 목재 | 둥근 외피와 평평한 절단면이 섞여 수제 부재 느낌 | 연결부와 수변 물때 조정 |
| 0157 | [Wooden Beam](https://www.fab.com/listings/f10a3037-7ba2-49dd-a1cd-a2f72f78e726) | 나루 굵은 기둥 | 두꺼운 정방형 단면과 길이가 기둥용으로 적합 | 지면 접합부와 상부 연결부 구성 |
| 0160 | [Wooden Fireplace Mantle](https://www.fab.com/listings/d904a632-ed44-441b-8265-77a47f6b7f71) | 공방 난로 둘레 | 단순한 목재 기둥과 상판만 있어 생활 공간에 적합 | 석재 화구와 조합, 목재를 불에서 이격 |
| 0168 | [Wooden Plank](https://www.fab.com/listings/12d653cf-91fe-44df-8fba-e0be39127594) | 나루 판자길·공방 판재 | 길고 반듯한 3m 판자, 손상 적은 정상 부재 | 반복 무늬 변주, 젖은 영역 조정 |
| 0169 | [Wooden Post](https://www.fab.com/listings/f4d4e657-f1ea-4081-9279-7c857ebe59ee) | 나루 난간 기둥 | 네모 받침이 있는 단순한 목제 기둥 | 난간 높이와 접합부 조정 |
| 0171 | [Wooden Table](https://www.fab.com/listings/b18b2a91-33cf-4bc2-8171-4420163cdc2e) | 공방 수납 작업대 | 서랍 하나와 두꺼운 상판이 있는 작은 작업대 | 서랍 가동 여부 별도 확인 |
| 0172 | [Wooden Table](https://www.fab.com/listings/d69f8adb-3357-4d67-bdde-1235045a8072) | 공방 부품 분류대 | 가장자리 턱이 있는 낮은 상판이 작은 부품 보관에 적합 | 지나친 검은 오염 완화 |
| 0173 | [Wooden Tripod Stool](https://www.fab.com/listings/8cd00025-e46e-4b0c-80c6-b99b7fa0415b) | 공방 작업 의자 | 거친 원형 좌판과 세 다리의 소박한 형태 | 주요 앉는 높이 확인 |
| 0176 | [Banquet Wooden Chalice](https://www.fab.com/listings/b634666f-114a-46f0-894e-d90dd2339851) | 공방 휴식 공간 | 장식 없는 목제 잔으로 작은 생활 흔적에 적합 | 근접 배치, 내용물 별도 |
| 0177 | [Banquet Wooden Cup](https://www.fab.com/listings/5fa0d4fc-1522-40c6-8fbb-1e3a8d993581) | 공방·나루 식기 | 철띠와 굵은 손잡이가 달린 목제 머그 | 녹 표현 약화, 규모 확인 |
| 0178 | [Banquet Wooden Cup](https://www.fab.com/listings/a461fed7-1cf1-476e-95c4-a2d53d9f9636) | 공방 작은 식기 | 손잡이 없이 옹이가 남은 소박한 나무 컵 | 물기·내용물 별도 |
| 0180 | [Barrel On Stand](https://www.fab.com/listings/3655c9b4-706d-4189-a821-b35ee3a6c632) | 나루 물통 거치대 | 작은 통을 높은 나무 받침에 눕힌 형태 | 꼭지 유무 확인, 주변에 잔 배치 |
| 0183 | [Broken Wooden Piece](https://www.fab.com/listings/cc4ebb3a-a849-4d6c-a539-85cfd2abdcea) | 공방 수리 폐재 | 못이 돌출된 짧은 판자라 수리 작업 흔적을 전달 | 작업대 아래에 소량 배치 |
| 0184 | [Broken Wooden Wheel](https://www.fab.com/listings/498bf776-2560-498d-aab7-a978e3573f09) | 공방 마차 수리 | 굵은 테두리와 조각난 바퀴살의 목제 바퀴 | 정상 운행 마차에는 사용하지 않음 |
| 0185 | [Bundled Rope Coil](https://www.fab.com/listings/7d418d8c-8daf-4dd0-8fb5-3af2b94bd135) | 나루 밧줄 적재 | 두꺼운 밧줄을 한 묶음으로 감아 부피가 잘 읽힘 | 39cm 규모 유지, 끝단 뒷면 확인 |
| 0186 | [Bundled Rope Coils](https://www.fab.com/listings/546b4c29-e884-4202-b77c-4a97d8e19d6e) | 나루 밧줄 정리 | 크기가 다른 두 고리로 묶인 형태 | 바닥 접합과 열린 면 확인 |
| 0199 | [Hanging Rope Bundle](https://www.fab.com/listings/87e0a00d-e7b5-420a-8b35-525864fc3aa9) | 나루 벽걸이 밧줄 | 양쪽 고리와 늘어진 끝으로 걸린 상태가 읽힘 | 기둥 고정점과 열린 뒷면 확인 |
| 0200 | [Historic Miscellaneous Ball Wicker Old](https://www.fab.com/listings/6bf896ea-b7c4-49b8-a12a-970673f77c1e) | 공방 수제 장난감 | 작은 짜임 공으로 시대를 특정하는 장식이 없음 | 11cm 근접 소품 |
| 0201 | [Historic Miscellaneous Basket Wicker Old 01](https://www.fab.com/listings/6e4ff5ac-db78-4865-bbd3-b37ada1c1ead) | 나루 운반 바구니 | 두 손잡이와 깊은 짜임 통으로 운반 용도가 명료 | 내용물 별도 |
| 0203 | [Historic Miscellaneous Basket Wicker Old 03](https://www.fab.com/listings/2ff093a2-3380-4b64-bfb7-719600367b20) | 공방 재료 바구니 | 낮은 둥근 통에 붉은색·청록 띠가 있음 | 색을 벨레스 팔레트로 정돈 |
| 0206 | [Historic Miscellaneous Basket Wicker Old 06](https://www.fab.com/listings/b50189ff-230f-413c-bcee-a9546b8468ea) | 나루 소형 수납 | 넓은 입구의 소박한 짜임 그릇 | 내부 잔해와 내용물 확인 |
| 0207 | [Historic Miscellaneous Basket Wicker Old 07](https://www.fab.com/listings/8fe3d155-e7e8-4403-a1ad-5abe345fd59a) | 공방 부품 정리 | 사각 손잡이 바구니로 적층·정리에 적합 | 내용물 별도 |
| 0209 | [Historic Miscellaneous Crate Wood Old 01](https://www.fab.com/listings/eee3877a-be8e-4477-833b-f5cb90c4c065) | 나루 포장 작업 | 뚜껑이 열린 견고한 목제 상자 | 뚜껑 가동 여부 확인 |
| 0210 | [Historic Miscellaneous Crate Wood Old 02](https://www.fab.com/listings/501e5f98-4706-4fcd-8b18-72b3e65c4c58) | 공방 부품 상자 | 옆으로 밀린 뚜껑의 작은 목제 상자 | 가동 여부 확인 |
| 0211 | [Historic Miscellaneous Crate Wood Old 03](https://www.fab.com/listings/97941e10-431c-4f1f-a9cf-83e21ea5cf8e) | 공방 자투리 수납 | 두꺼운 보강목의 작은 열린 상자 | 채움 소품 추가 |
| 0212 | [Historic Miscellaneous Crate Wood Old 04](https://www.fab.com/listings/c80d7739-f6cf-4bba-8708-9352e5c7c25b) | 나루 적재 상자 | 긴 직사각 열린 통과 굵은 모서리 보강 | 적재 규모·충돌 확인 |
| 0214 | [Historic Miscellaneous Mat Wicker Old](https://www.fab.com/listings/8571634b-e59b-45be-b6a2-937fecdbd3ad) | 공방 잔 받침 | 장식 없는 작은 원형 짜임 매트 | 24cm 상판 소품 |
| 0215 | [Historic Miscellaneous Oar Wood Old 02](https://www.fab.com/listings/03a7f337-f060-40e9-9396-8fb2796bfddf) | 나루 노 | 길고 좁은 패들과 고리형 손잡이의 수제 형태 | 배와 치수 맞춤 |
| 0218 | [Historic Miscellaneous Rope Hemp Old 01](https://www.fab.com/listings/4ad7a032-4c07-4d7a-9cdc-6b0d29181ecd) | 공방 밧줄 재고 | 단단히 감고 가운데 묶은 짧은 밧줄 묶음 | 26cm 소품 규모 유지 |
| 0220 | [Large Wooden Spoon](https://www.fab.com/listings/4274223b-59e0-406e-908a-4cbb09340e6f) | 공방 식기 | 갈고리 손잡이의 거친 목제 국자 | 오염 완화 |
| 0222 | [Leathered Wooden Box](https://www.fab.com/listings/ac35fb44-3993-4299-b30e-e7c607e697b6) | 공방 작은 보관함 | 가죽 덮인 소박한 직사각 상자 | 17cm 근접 배치 |
| 0224 | [Modular Wooden Fence](https://www.fab.com/listings/117eb23f-f678-4419-8752-7bc15ebe9620) | 나루·숲 경계 울타리 | 두 가로 원목의 단순 조립 구조 | 모듈 연결·충돌 확인 |
| 0226 | [Old Wicker Basket](https://www.fab.com/listings/ced46ddf-404d-47c6-934c-577a85f6b27e) | 공방 작은 바구니 | 굵은 짜임과 닳은 가장자리의 단순 원형 | 내용물 별도 |
| 0227 | [Old Wood Boards](https://www.fab.com/listings/06e08a3f-2172-4bf6-92c6-d03930f35e2a) | 나루 수리 판재 | 못 구멍과 길이 차이가 있는 낡은 판재 | 개별 메시 수 확인, 손상은 국소 사용 |
| 0228 | [Old Wooden Bench](https://www.fab.com/listings/738efe36-06ed-4301-ae41-758cf402e176) | 숲 입구 쉼터 | 거친 판자와 통원목 다리의 단순 긴 의자 | 바닥 접합 확인 |
| 0230 | [Old Wooden Box](https://www.fab.com/listings/5cefa321-85ef-4d26-9fbe-9cbbbe26f908) | 공방 부품 수납 | 원목 끝을 살린 작은 열린 상자 | 내부 재료 배치 |
| 0231 | [Old Wooden Bucket](https://www.fab.com/listings/5926b83c-555d-4fa6-903a-9b2571ea996e) | 공방 덮개 통 | 뚜껑과 양쪽 돌출 손잡이가 있는 짧은 통 | 뚜껑 분리 여부 확인 |
| 0233 | [Old Wooden Bucket](https://www.fab.com/listings/e533d240-129e-4fbf-9c64-68337093d714) | 나루 물 양동이 | 철제 손잡이의 높은 목제 양동이 | 금속 녹 완화, 이미지 복수 배치가 메시 수를 보장하지 않음 |
| 0234 | [Old Wooden Carafe](https://www.fab.com/listings/4e6b7f6a-1598-48d3-9fb3-251f3a60e3f9) | 나루 운반 통 | 닫힌 뚜껑과 작은 고리가 있는 원통 화물 | 물때와 밧줄 연결 추가 |
| 0235 | [Old Wooden Chest](https://www.fab.com/listings/27d16089-3202-4a4c-a0b4-e3e7c60720df) | 공방 보관 궤짝 | 초록 칠과 둥근 뚜껑이 벨레스 색면에 어울림 | 녹색을 청록 쪽으로 조정 |
| 0236 | [Old Wooden Crate](https://www.fab.com/listings/25fcaec7-bcfe-4c8d-801e-df004ae2c958) | 나루 물품 궤짝 | 밝은 목재와 단순 잠금쇠의 둥근 뚜껑 | 뚜껑 가동 여부 확인 |
| 0237 | [Old Wooden Crate](https://www.fab.com/listings/c94e4a8b-cef5-4890-88db-974705a840a3) | 공방 공구 상자 | 두꺼운 판재와 금속 운반 손잡이의 열린 상자 | 공구 채움 |
| 0238 | [Old Wooden Crate](https://www.fab.com/listings/ce324dba-e701-4ded-8018-9c2b0393c235) | 나루 열린 화물 | 높은 뚜껑과 단순 판재 구조 | 힌지 가동 별도 확인 |
| 0241 | [Old Wooden Double Pulley](https://www.fab.com/listings/e2c3b48e-15bb-416a-9b6d-d8913cbc1a20) | 나루 하역 도르래 | 목제 바퀴 둘과 큼직한 갈고리가 명료함 | 밧줄 경로·가동 별도 구성 |
| 0242 | [Old Wooden Pot](https://www.fab.com/listings/77b5589f-5ad7-4a9f-89f1-9f7d1290d14a) | 공방 재료 통 | 단순 목제 그릇과 철제 보수판 | 재료 채움 |
| 0243 | [Old Wooden Spoon](https://www.fab.com/listings/3c999202-e181-412b-91c3-86f6dcb554a5) | 공방 식기 | 넓고 짧은 단순 나무 숟가락 | 오염 완화 |
| 0244 | [Old Wooden Trough](https://www.fab.com/listings/7a7df07d-00f2-4f07-871d-39694779ea07) | 공방 세척 통 | 통나무를 파낸 홈과 돌출 양끝 | 물 표면과 배수 별도 |
| 0246 | [Round Wooden Box](https://www.fab.com/listings/ef8ff490-17bd-4faa-882c-40f2a6bf31e4) | 공방 재료 보관 | 뚜껑이 있는 무늬 없는 작은 목통 | 표면 광택 완화 |
| 0261 | [Tangled Rope](https://www.fab.com/listings/1c93b9d5-611f-42af-84c0-fb453a70811c) | 나루 바닥 밧줄 | 풀린 고리와 작은 매듭이 하역 작업 흔적을 만듦 | 동선 밖 배치, 열린 면 확인 |
| 0265 | [Wicker Basket](https://www.fab.com/listings/04f729f5-8bc0-486f-9d5b-3add4ca27570) | 공방 작은 보관함 | 뚜껑 짜임과 나무 옆면의 소박한 작은 원통 | 14cm 근접 소품 |
| 0266 | [Wicker Basket](https://www.fab.com/listings/7c7dfb52-96c8-4a53-a005-c31886aae59f) | 나루 재료 바구니 | 무늬 없는 굵은 짜임의 넓고 낮은 용기 | 내용물 별도 |
| 0272 | [Wooden Ashtray](https://www.fab.com/listings/45b20262-ff5e-421c-b402-214ed0e16b71) | 공방 작은 부품 받침 | 무늬 없는 낮은 원형 나무 그릇 | 재떨이 기능 대신 부품 받침으로 사용 |
| 0275 | [Wooden Barrel](https://www.fab.com/listings/33945596-441a-43e5-9405-671a4517b0c2) | 나루 중형 화물 통 | 두꺼운 띠와 밝고 어두운 널의 차이가 읽힘 | 오염 대비 완화, 실제 메시 수 확인 |
| 0276 | [Wooden Barrel](https://www.fab.com/listings/51d922cf-0bfe-4db7-a19d-a89eac65ac8c) | 공방 작은 열린 통 | 44cm 크기의 열린 상단으로 내용물을 넣기 좋음 | 내용물 추가 |
| 0278 | [Wooden Barrel](https://www.fab.com/listings/a8fd9e93-837c-485c-9e72-27f64d906372) | 나루 큰 화물 통 | 95cm 밝은 나무 면이 큰 색면을 만듦 | 새 목재와 철띠의 거칠기 통일 |
| 0281 | [Wooden Beehive](https://www.fab.com/listings/1770502a-5263-43e3-8445-ebbd4852856b) | 숲 가장자리 생활 흔적 | 좁은 통나무 몸통과 작은 지붕의 벌통 | 양봉 배치가 필요한 구역에만 사용 |
| 0284 | [Wooden Block](https://www.fab.com/listings/3512c142-be3b-4bd1-8a75-84cf0bac8895) | 공방 작업 받침 | 두껍고 작은 정방형 나무 토막 | 18cm 소형 받침으로 사용 |
| 0285 | [Wooden Block](https://www.fab.com/listings/7ba7014f-a5b1-4667-94cb-ad9042b42ca9) | S02 작업대의 받침목·가공 중인 목재 | 톱질한 작은 사각 목재에 깨진 결이 보여 목공 작업 재료로 자연스럽다. | 작은 원래 크기를 유지하고 반복 회전·목재색을 조정한다. |
| 0287 | [Wooden Block](https://www.fab.com/listings/c70f618c-82e4-4034-b893-e2122ca8a992) | S02 소형 조립 받침·완성된 목재 블록 | 모서리가 정돈된 짙은 각재로 거친 0285와 가공 단계 차이를 보여 준다. | 광택을 낮추고 큰 기둥으로 확대하지 않는다. |
| 0288 | [Wooden Boat](https://www.fab.com/listings/44ddaeb1-fe4c-4db5-bdec-fa58d5e82622) | S01 잔교 옆의 보조 운반용 소형 목선 | 온전한 낮은 선체와 좌판이 보인다. 좁고 단순한 강배라 나루 생활 기능을 채우기 좋다. | B안의 둥글고 깊은 대표 화물선과는 다르므로 보조 배로 쓴다. 부력·승선·충돌·계류줄은 별도다. |
| 0289 | [Wooden Bowl](https://www.fab.com/listings/041557b4-cb3e-4836-8e9e-1260bc417334) | S02 작업대의 작은 부품 접시 | 단순한 둥근 목제 그릇이며 장식 없이 큰 면이 읽힌다. | 내부에 못·작은 부품을 별도로 놓고 붉은 목재 채도를 낮춘다. |
| 0291 | [Wooden Bowl](https://www.fab.com/listings/75090e17-bc4e-436d-8f57-072f7cd52b10) | S02 재료 분류통·주거지 작은 목제 용기 | 얇은 원형 벽과 가로 띠가 있는 용기로 다른 둥근 그릇과 형태 차이가 분명하다. | 부품이나 직물 조각을 담고 가장자리 텍셀 밀도를 맞춘다. |
| 0295 | [Wooden Bowl](https://www.fab.com/listings/ac1e776d-e67e-4465-bffa-ceada0105d68) | S02 작은 핀·못을 세워 담는 용기 | 목이 약간 벌어진 깊은 소형 용기와 얕은 가로 홈이 읽힌다. | 11cm 수준의 소품 크기를 유지하고 내부 부품은 별도로 배치한다. |
| 0298 | [Wooden Bowl](https://www.fab.com/listings/cecef29f-a4fd-4a2d-82b8-e9f17329a564) | S02 각진 부품 그릇 | 각진 바깥 면과 원형 내부의 대비가 있어 둥근 그릇의 반복을 줄일 수 있다. | 선명한 주황색과 나뭇결 대비를 낮춰 B안 목재색에 맞춘다. |
| 0300 | [Wooden Bowl](https://www.fab.com/listings/f3061d9b-f692-497e-94b5-282fef93702b) | S02 납작한 작은 부품 분류 접시 | 넓고 얕은 짙은 목제 접시라 작업대에서 부품을 펼쳐 놓기 좋다. | 짙은 자주색을 갈색으로 통일하고 표면 잔흠집 대비를 줄인다. |
| 0305 | [Wooden Caddy](https://www.fab.com/listings/30b4ecd3-e3db-4486-b566-e84d9fc3b41b) | S02 도구 운반함·S01 작은 수리 도구함 | 가로 손잡이와 열린 판재 수납부가 있어 수공구 운반 용도가 명확하다. | 내부 도구를 따로 배치하고 목재색과 손잡이 접점을 확인한다. |
| 0308 | [Wooden Chest](https://www.fab.com/listings/16473868-b679-4e07-b2bd-f4af80924b45) | S02 선반의 작은 부품 상자 | 장식이 거의 없는 직사각 목제 상자이며 열린 내부를 보여 주는 소개 이미지가 있다. | 열림·닫힘이 별도 메시인지 확인하고 뚜껑 작동은 별도 검증한다. |
| 0310 | [Wooden Chest](https://www.fab.com/listings/5938b3d3-8fc3-47e9-9943-a92dc256da10) | S02 실내 보관궤·S01 육지 화물 | 낮은 곡면 뚜껑과 단순한 철띠가 있는 낡은 목제 궤로 수공업 마을에 맞는다. | 목재색을 통일하고 뚜껑·잠금장치의 실제 분리 여부를 확인한다. |
| 0314 | [Wooden Chopping Block](https://www.fab.com/listings/8618feb4-ee01-4bcc-8a88-fb5d0b3c50da) | S02 작업대 위 작은 타격 받침목 | 둥근 통나무 절단면과 거친 껍질이 보여 작은 목공 받침으로 유용하다. | 표시 폭 약 24cm의 소품이며 장작 패는 대형 그루터기로 확대하지 않는다. |
| 0317 | [Wooden Container](https://www.fab.com/listings/06d9d47d-9c93-4cb9-813f-609f45113569) | S02 작은 부품 보관 용기 | 장식 없는 둥근 뚜껑과 낮은 목제 몸체가 부품 보관용으로 읽힌다. | 10cm 크기를 유지하고 개폐·내부 메시 제공 여부는 별도로 확인한다. |
| 0318 | [Wooden Container](https://www.fab.com/listings/17acf866-b8bc-4d18-9f36-660e2fb7351f) | S02 자투리 재료함·S01 작은 작업 용기 | 옆면이 기울어진 거친 판재 용기이며 내부와 목재 접합이 보인다. | 회백색을 따뜻한 목재색으로 조정하고 안쪽 재료는 따로 놓는다. |
| 0321 | [Wooden Crate](https://www.fab.com/listings/11ea03f3-6735-469a-9065-baf831b4c036) | S02 작업대 아래 도구 보관함 | 두꺼운 가로 보강재와 돌출 손잡이가 있는 닫힌 목제 상자라 무거운 도구 보관에 어울린다. | 목재 얼룩 대비를 줄이고 손잡이·뚜껑의 작동 여부는 별도로 확인한다. |
| 0323 | [Wooden Crate](https://www.fab.com/listings/82ceb7ff-4a2d-4616-b7a1-4dac1e89d4c2) | S01 육지 적재장의 닫힌 화물 상자 | 높은 직사각 판재 몸체와 얇은 띠가 있어 작은 0004와 다른 화물 크기를 구성한다. | 현대 인쇄 없이 운송 표식을 별도로 넣고 통행 면 밖에 적재한다. |
| 0326 | [Wooden Door Knob](https://www.fab.com/listings/7dfb0efa-7e77-4c40-b83a-c63e184db3d8) | S02 작은 수납장·서랍의 목제 손잡이 | 단순한 둥근 목재 손잡이와 짧은 목이 있어 수납 가구의 부품으로 쓰기 좋다. | 가구에 맞는 부착면·피벗을 만들고 문 여닫기 기능은 별도다. |
| 0327 | [Wooden Dough Bowl](https://www.fab.com/listings/ee9d6fa7-6d15-48a9-bce0-5c9ac51b3653) | S02 긴 부품 분류용 목제 홈통 | 긴 타원형 내부와 양끝의 작은 손잡이가 보이는 거친 목제 용기다. | 열린 밑면을 작업대 위에 숨기고 내부 도구를 별도로 배치한다. |
| 0333 | [Wooden Jar](https://www.fab.com/listings/526a19f9-f9dd-457f-9a21-93727d9a9238) | S02 선반의 작은 뚜껑 용기 | 낮은 꼭지가 있는 뚜껑과 짙은 목재 몸체가 작은 재료 보관통에 맞는다. | 목재 대비·광택을 낮추고 내용물·개폐는 별도로 구현한다. |
| 0338 | [Wooden Ladder](https://www.fab.com/listings/5f687bcb-5b9d-4b7d-a429-09286be024f2) | S02 벽에 기대 둔 수리용 사다리 | 거친 두 세로목에 넓은 가로 발판을 단 단순 구조라 수공업 마을에 잘 맞는다. | 지면·벽 접점을 맞추고 약 2m 길이에 맞는 곳에 배치한다. 등반은 별도 구현이다. |
| 0340 | [Wooden Ladder](https://www.fab.com/listings/d542aea9-717b-4939-a664-abb758f28146) | S02 처마 보수·목재 적재장의 긴 사다리 | 넓은 발판과 긴 사각 프레임이 있으며 표시 길이 약 3.56m라 높은 작업 위치에 맞는다. | 실제 높이와 기울기에 맞춰 배치하고 좁은 보행로를 가로막지 않는다. |
| 0344 | [Wooden Needle Tube](https://www.fab.com/listings/18c85ce4-95a8-4d0d-9874-8e9e740f55d4) | S02 섬세한 바늘·핀 보관 소품 | 가늘고 단순한 목제 원통과 뚜껑이 있어 작은 수공구 보관에 맞는다. | 폭 3cm의 작은 소품으로 쓰고 큰 통으로 확대하지 않는다. |
| 0345 | [Wooden Oar](https://www.fab.com/listings/4863029d-eb47-4628-b269-9d78c16e52a4) | S01 짧은 보조 노·배 옆 거치물 | 가는 자루와 길쭉한 날, 끝 손잡이가 읽히는 단순 목제 노다. | 약 1.84m 크기를 배에 맞추고 그립·노 젓기는 별도로 구성한다. |
| 0351 | [Wooden Piece](https://www.fab.com/listings/4bec6c91-faff-48e0-9567-67fdb4762b2c) | S02 두꺼운 작업용 받침·자투리 판재 | 넓고 두꺼운 직사각 목재 조각이라 작업대 위 받침과 적재 재료에 적합하다. | 절단면 방향을 맞추고 목재색을 공용 재질에 통일한다. |
| 0352 | [Wooden Piece](https://www.fab.com/listings/96b00f5e-2efb-4a66-a538-54e8d6f6dc76) | S02 해체한 접합 부재·S01 보수 재료 | 여러 홈과 금속 흔적이 있는 두꺼운 목재라 해체·수리 흔적을 보여 준다. | 온전한 구조 보 대신 수리 재료로 쓰고 날카로운 끝을 동선에서 치운다. |
| 0356 | [Wooden Plate](https://www.fab.com/listings/f9c1fa9d-09b8-4833-8afd-8df17380e385) | S02 작은 부품을 펼치는 낮은 접시 | 마모된 둥근 테두리와 넓은 바닥이 보여 실용적인 분류 접시로 맞는다. | 중심 얼룩 대비를 낮추고 내부 부품을 따로 배치한다. |
| 0357 | [Wooden Plate Rough](https://www.fab.com/listings/fef1c706-1ff2-47cb-99ea-570d54724082) | S02 작은 절단·가공 받침판 | 껍질이 남은 얇은 통나무 단면으로 자연스러운 목공 재료가 된다. | 표시 폭 약 32cm를 유지하고 바닥에 놓을 때 접촉 면을 맞춘다. |
| 0368 | [Wooden Skimmer](https://www.fab.com/listings/fe4bdf7c-f8df-4a42-894a-347023306d1a) | 주거지 조리 공간·S02 휴식 구역의 나무 국자 | 거친 손잡이와 구멍 있는 둥근 머리가 수제 조리 도구로 읽힌다. | 실제 금속 작업용 도구로 오인하지 않게 식생활 소품과 함께 배치한다. |
| 0369 | [Wooden Slab](https://www.fab.com/listings/25836ffe-4da7-4d8e-9fe7-602ee13d0bf1) | S02 가공 전 목재 판·선반 재료 | 양옆 껍질이 남은 밝은 긴 판재로 목재 가공 단계를 보여 주기 좋다. | 선반으로 쓰면 절단·지지 구조를 맞추고 목재 명암을 정돈한다. |
| 0375 | [Wooden Slab](https://www.fab.com/listings/e32b511d-8be1-4a1a-a359-fd1b8f0649f8) | S02 가공 중인 거친 판재 | 다른 밝은 판보다 껍질이 넓게 남아 있어 가공 전 재료 차이를 보여 주기 좋다. | 수리 구조물보다 적재 원재료로 쓰고 목재색을 맞춘다. |
| 0380 | [Wooden Spatula](https://www.fab.com/listings/412904a3-71c7-4f61-83f9-564a84ae4318) | 주거지 조리 공간·S02 휴식 구역 | 장식 없는 평평한 목제 주걱으로 수제 조리 소품을 구성하기 좋다. | 작은 크기를 유지하고 식기 묶음과 함께 배치한다. |
| 0381 | [Wooden Spatula](https://www.fab.com/listings/c6ca145f-cdb7-41b2-a1ed-4a54688d775b) | S02 가루 재료를 옮기는 나무 주걱 | 굽은 목과 넓고 두꺼운 머리, 거친 가공 흔적이 있어 작은 재료 삽으로 읽힌다. | 용도를 재료통과 함께 보여 주고 금속 용해 작업용으로 쓰지 않는다. |
| 0383 | [Wooden Spoon](https://www.fab.com/listings/998d9dec-e240-4a39-8125-9148c07ca8ca) | 주거지 식기·S02 휴식용 작은 숟가락 | 단순한 작은 타원 머리와 목제 손잡이가 식생활 소품에 맞는다. | 붉은 채도와 광택을 낮추고 대형 재료 삽으로 확대하지 않는다. |
| 0386 | [Wooden Spoon](https://www.fab.com/listings/e32558c4-ee1f-4e93-85fc-edc064fbacd2) | S02 가루 재료통·S01 곡물 소분용 국자 | 거칠게 파낸 큰 둥근 머리와 짧은 손잡이가 수제 재료 국자로 적합하다. | 곡물·가루 통 옆에 놓고 잔결 대비를 줄인다. |
| 0389 | [Wooden Storage Box](https://www.fab.com/listings/4416dbdb-247a-446c-bef8-695b8dd20ccb) | S02 긴 도구·부품 분류 트레이 | 길게 나뉜 얕은 칸과 추가 홈이 있어 공구를 펼쳐 정리하는 용도가 분명하다. | 도구를 별도로 담고 과하게 균일한 목재색을 정돈한다. |
| 0390 | [Wooden Storage Box](https://www.fab.com/listings/53a6cf14-0cf5-46d0-b90b-71134b7c490e) | S02 못·철물 분류 트레이 | 작은 칸이 격자로 나뉜 낮은 목제 함이라 세부 부품 분류에 적합하다. | 작은 부품을 따로 배치하고 빈 칸을 남겨 가독성을 유지한다. |
| 0393 | [Wooden Table Caddy](https://www.fab.com/listings/c2242c5f-f39f-4313-96d3-999e6131e423) | S02 자주 쓰는 부품 분류함 | 어두운 거친 목재에 소수의 칸이 나뉘어 있어 작업장 사용감이 자연스럽다. | 밑면과 내부 접점을 확인하고 밝은 부품을 넣어 읽히게 한다. |
| 0396 | [Wooden Toy Horse](https://www.fab.com/listings/97bbb64c-57fe-42c5-9161-3523f79500cf) | S02 선반의 완성 목공 소품·주거지 장난감 | 단순하게 깎은 작은 목마로 수공예 결과물을 보여 주기 좋다. | 소량만 놓고 목재 채도를 맞춘다. 새로운 인물 설정은 부여하지 않는다. |
| 0401 | [Wooden Wheel](https://www.fab.com/listings/4729643a-90cd-4050-853b-f866f5acabb4) | S02 수레 수리품·S01 예비 바퀴 | 가는 단순 바퀴살과 목제 테두리의 온전한 바퀴라 생활 수레 수리에 맞는다. | 기대 둔 정적 소품으로 우선 사용하고 축·구동은 별도 검증한다. |
| 0403 | [Wooden Wheel](https://www.fab.com/listings/90d45f43-c568-4f4c-a6f6-6c3335b41866) | S02 두꺼운 허브의 수레 바퀴 수리품 | 촘촘한 바퀴살과 크게 돌출된 허브가 보여 0401과 수리품 실루엣을 달리할 수 있다. | 표시 깊이와 실제 축 형상을 파일에서 확인하고 지면 접촉을 맞춘다. |
| 0405 | [Wooden Wheelbarrow](https://www.fab.com/listings/8f945fbe-00e4-4fc3-b363-81cdc4ad1653) | S02 자재 운반·S01 육지 화물 이동 | 목제 바퀴와 거친 판재 적재부, 긴 손잡이가 있는 외바퀴 손수레라 시안에 잘 맞는다. | 정차 소품으로 우선 배치하고 적재물·바퀴 회전·밀기 동작은 별도로 구성한다. |
| 0409 | [Historic Medieval Harbour Oar Wood Old 01](https://www.fab.com/listings/839c7e4e-3f17-40a2-9289-71a8a5663d52) | S01 나루 배 옆 노 보관 | 2.38m의 긴 목제 노로 운항 생활을 구체화한다. | 목재를 따뜻한 갈색으로 조정; 통행 폭 밖에 세우기 |
| 0411 | [Historic Medieval Harbour Thwat Wood Old](https://www.fab.com/listings/f96f6e60-9953-4b26-b3a1-35b315d4ad8c) | S01 소형 배 내부 가로 좌판 | 중앙 구멍이 있는 1.21m 판재로 단순한 배 내부 구조에 적합하다. | 선체 폭에 맞춰 조절; 구멍 용도와 결합부 제작 |
| 0413 | [Mossy Wooden Log](https://www.fab.com/listings/427b13b8-d9ae-43c6-a963-91cd05e13b1b) | S08 숲길 옆 낮은 썩은 통나무 | 낙엽 바닥과 이끼가 붙은 낮은 고사목으로 지면 연결이 자연스럽다. | 밝은 녹색 이끼를 황갈색·일부 적갈색으로 제한; 바닥 경계 매립 |
| 0414 | [Mossy Wooden Log](https://www.fab.com/listings/eb4364df-112d-4d56-91e6-cfbe7f7e89cd) | S08 전경 부식 목재 | 붉은 갈색 수피와 황토 이끼가 B안 가을 바닥에 잘 맞는다. | 미세 노멀 강도 낮추기; 반복 방향 변경 |
| 0415 | [Old Wooden Log](https://www.fab.com/listings/22dbba73-a491-4ab7-bf1b-7b755d78cacc) | S02 공방 바깥 원목 적치 | 양끝이 잘린 3m급 직선 원목으로 목재 작업의 재료를 보여준다. | 따뜻한 수피색 조정; 적치 접촉·충돌 확인 |
| 0417 | [Old Wooden Log](https://www.fab.com/listings/853ba34b-9f28-475e-a8c7-a71c4fd1900f) | S02 나루 방향 운반 대기 원목 | 수피가 벗겨진 긴 형태로 거친 원목과 가공 중 재료를 구분할 수 있다. | 목재 노출면 색 통일; 도로 밖 배치 |
| 0418 | [Old Wooden Log](https://www.fab.com/listings/8b69370d-a6d9-462d-ab76-580f91116511) | S02 굵은 원목 저장 | 굵은 직선 수피와 큰 절단면이 공방 근경에서 읽히기 좋다. | 단면 대비 완화; 한두 개만 주요 재료로 사용 |
| 0422 | [Old Wooden Log](https://www.fab.com/listings/d275756e-2241-43d3-8e09-dc064441a77e) | S08 벌목지와 숲 경계 쓰러진 줄기 | 한쪽 끝이 부러진 가는 줄기가 자연 고사목과 벌목 잔재 사이를 연결한다. | 부러진 단면을 가시 방향으로; 길 횡단 충돌 방지 |
| 0423 | [Wooden Branch](https://www.fab.com/listings/1460760c-09ad-4828-93f6-bf6b12b7f711) | S08 숲길 가장자리 굽은 고사목 | 큰 옹이와 휘어진 짧은 실루엣이 직선 원목과 구별된다. | 밝은 단면 대비 낮추고 부분 매립 |
| 0426 | [Wooden Branch](https://www.fab.com/listings/6561f0f6-015f-49cf-909f-3c4866e1805f) | S08 길 가장자리 갈라진 가지 | 1.57m의 가는 두 갈래 형태가 낮은 바닥 실루엣 변화를 준다. | 녹색 이끼 채도 완화; 길 중앙 피하기 |
| 0427 | [Wooden Branch](https://www.fab.com/listings/81fce256-6263-4374-9f56-a3925ba002a9) | S08 썩은 목재 근경 | 깊게 갈라진 수피와 밝은 내부가 부식 과정을 명확히 보여준다. | 명암·노멀 세부 완화; 1m급 근경 소량 |
| 0430 | [Wooden Branch](https://www.fab.com/listings/e52efa25-7c6e-4c40-b897-391d1ad33686) | S08 길 바깥 긴 가지 | 2.2m 길이와 가는 갈래가 숲 바닥의 방향성을 만들기 좋다. | 이끼 채도 낮추기; 길과 평행 배치 |
| 0432 | [Wooden Log](https://www.fab.com/listings/8ec9b7c5-f1ca-44d1-beb3-b27c5ed70668) | S08 숲 진입부 고사목 경계 | 약 4.8m의 탈색된 굵은 고사목이 길 가장자리 큰 형태를 잡는다. | 백색 수피를 따뜻한 회갈색으로 조정; 통행 폭 유지 |
| 0433 | [Wooden Log](https://www.fab.com/listings/bb1f5602-0ece-472d-a61d-b63818c2f5cd) | S08 숲 바닥 곡선 경계 | 낙엽 지면과 붙은 낮은 곡선 통나무로 자연스러운 길 가장자리를 만든다. | 지면 경계 매립; 낙엽을 황금·갈색 계열로 통일 |
| 0434 | [Wooden Log](https://www.fab.com/listings/d34a9418-448e-41bd-8aa4-6445efa242d3) | S08 뿌리가 드러난 쓰러진 나무 | 밝은 뿌리와 굵은 줄기의 비대칭 형태가 진입부 표지 역할을 한다. | 과도한 백색 완화; 뿌리 끝과 열린 면 숨기기 |
| 0436 | [Wooden Sticks And Twigs](https://www.fab.com/listings/1a744960-5cd2-4b3a-88f9-bc401a555f13) | S08 근경 잔가지 분산 | 여러 짧은 가지 형태가 보여 바닥 반복을 줄이는 데 유용하다. | 표시 치수 0.13m급 확인; 개별 메시 분리 여부 검증 |
| 0438 | [Wooden Stump](https://www.fab.com/listings/e189ae2e-e7ab-469a-9f7e-650203e6d6d1) | S08 숲 진입부 부러진 그루터기 | 가늘게 찢어진 수직 실루엣과 황갈색 지면이 가을 숲에 잘 맞는다. | 바닥 경계 매립; 통행 높이의 돌출부 피하기 |
| 0441 | [Forest European Broadleaf Cliff S 01](https://www.fab.com/listings/a7908761-c984-4569-ac64-8ca8f1a30859) | S08 길 옆 회색 암반 | 2.73m의 낮은 회색 암반은 B안의 읽기 쉬운 바위 덩어리와 잘 맞는다. | 지면 접합; 미세 표면 대비 완화 |
| 0442 | [Forest European Broadleaf Cliff S 02](https://www.fab.com/listings/0d1867fa-f08b-4a6c-97b2-2f5d4ea91590) | S08 숲길 경사 발치 | 돌과 흙이 붙은 낮은 경사형 덩어리로 길 가장자리 연결에 적합하다. | 흙을 현장 지면색과 맞추고 녹색 이끼 제한 |
| 0445 | [Forest European Broadleaf Cluster Rock S 02](https://www.fab.com/listings/f58643a3-268b-40e9-9143-f9b4bdd94133) | S08 숲길 경계 바위 군집 | 큰 밝은 돌과 작은 어두운 돌의 크기 대비로 큰 형태가 잘 읽힌다. | 이끼 채도 완화; 흙 경계 지면과 혼합 |
| 0447 | [Forest European Broadleaf Cluster Rock S 04](https://www.fab.com/listings/2803cf37-649f-4827-85a3-3318a75d230c) | S01 둑 또는 S08 둥근 바위 | 큰 둥근 덩어리와 단순한 균열로 B안의 명료한 바위 형태에 맞는다. | 황록색을 회갈색으로 통일; 수변은 젖음 경계 추가 |
| 0448 | [Forest European Broadleaf Embankment Riverbed M 01](https://www.fab.com/listings/82159ab9-2ed2-47ac-97b8-8528b984cd84) | S01 나루 접근로 옆 강둑 | 낮고 긴 침식 둑에 흙과 작은 식생이 붙어 강변 단차를 만들기 좋다. | 기존 강변 선형 유지; 열린 끝·밑면 매립 |
| 0449 | [Forest European Broadleaf Embankment Riverbed M 02](https://www.fab.com/listings/57591c70-0593-4b76-8ce6-31567e57b18d) | S01 나루 양옆 높은 강둑 | 뿌리가 드러난 긴 둑의 수직면이 물에 깎인 강변을 설명한다. | 부두 접근 경사는 별도 확보; 흙색과 수위 맞춤 |
| 0450 | [Forest European Broadleaf Embankment Riverbed M 03](https://www.fab.com/listings/f74e6ac5-8a4a-4193-bba4-7b9cc8e6d3dc) | S01 둑 모서리 연결 | 작고 둥글게 감긴 둑 조각으로 직선 강둑의 끝을 연결하기 좋다. | 강변 곡선에 맞춰 매립; 초록 띠 채도 완화 |
| 0453 | [Forest European Broadleaf Ledge Rock L](https://www.fab.com/listings/d3853f5f-a531-4425-9ef3-6548d1469cb0) | S08 숲 가장자리 낮은 암반 띠 | 7.24m로 길지만 낮게 퍼져 길 바깥의 지형 경계를 만들기 좋다. | 지도 길 폭 유지; 바닥·끝면 매립 |
| 0455 | [Forest European Broadleaf Ledge Rock M 02](https://www.fab.com/listings/1ee8a5d3-22d8-44d1-a78e-96b2e79db45d) | S08 숲 진입부 큰 바위 | 밝은 회색 면과 비스듬한 큰 균열이 눈에 잘 읽힌다. | 하단 매립; 밝기·미세 요철 완화 |
| 0456 | [Forest European Broadleaf Ledge Rock S 01](https://www.fab.com/listings/818aba02-adc6-48bf-a5da-3eaefac59653) | S08 길 옆 층진 암반 | 수평 층과 평평한 상면이 낮은 지형 단차를 구성하기 좋다. | 계단처럼 보이지 않게 불규칙 매립; 통행선 피하기 |
| 0458 | [Forest European Broadleaf Ledge Rock S 03](https://www.fab.com/listings/acfb496b-94ba-4436-b965-94a8d0cabb6f) | S08 길 가장자리 긴 바위 | 길쭉한 직사각 덩어리와 큰 수평 균열이 지형 테두리에 적합하다. | 일렬 반복 피하기; 열린 뒤쪽 매립 |
| 0460 | [Forest European Broadleaf Ledge Rock S 05](https://www.fab.com/listings/1c27fd5f-cd99-474d-9d01-7c0e8d0993a5) | S08 경사와 평지의 접합 | 낮은 쐐기형 바위로 지형에 절반 묻어 자연스러운 경사를 만든다. | 열린 경계 매립; 상부 흙색 통일 |
| 0464 | [Forest European Broadleaf Rock L 03](https://www.fab.com/listings/e34d7da7-49d6-4d9e-ad12-a2fc1190e4c8) | S08 숲 진입부 경사 바위 | 한쪽으로 치솟은 회색 쐐기 실루엣이 방향성을 만들기 좋다. | 미세 자갈 노멀 완화; 하단 매립 |
| 0470 | [Forest European Broadleaf Rock M 02](https://www.fab.com/listings/867baeba-a58a-4a52-a1cb-4d26e7861490) | S08 길 바깥 긴 낮은 암반 | 5.3m로 길고 낮은 회갈색 바위가 자연스러운 길 경계를 만든다. | 길 폭 유지; 열린 밑면과 뒤쪽 매립 |
| 0474 | [Forest European Broadleaf Rock S 02](https://www.fab.com/listings/925a1ad2-c667-45db-87b1-5034b02eec89) | S08 흙길과 바위 접합 | 낮은 직사각 암반 상부에 흙이 붙어 지면에 자연스럽게 이어진다. | 열린 경계 매립; 흙색 통일 |
| 0476 | [Forest European Broadleaf Rock S 04](https://www.fab.com/listings/1121b0d0-8f4e-4b55-a25d-4008eb9bd0b3) | S08 경사 발치 작은 암반 | 낮고 비대칭인 암반으로 크고 작은 돌 사이의 연결에 쓸 수 있다. | 회갈색 통일; 과도한 요철·녹색 줄이기 |
| 0479 | [Forest European Broadleaf Rock S 07](https://www.fab.com/listings/aec4b365-0c68-44d1-8db1-f77b87ba2290) | S01 또는 S08 낮은 평평한 돌 | 큰 평면과 단순한 대각 균열이 B안 바위에 잘 맞고 이끼도 적다. | 회색 기준색 통일; 열린 면 매립 |
| 0481 | [Forest European Broadleaf Scatter Root M](https://www.fab.com/listings/86943776-d493-497b-a286-cbfc20df8537) | S08 노출 뿌리 조각 | 사방으로 갈라진 갈색 뿌리가 지면에서 솟은 형태를 만들기 좋다. | 줄기와 연결하거나 밑부분 매립; 통행 충돌 피하기 |
| 0482 | [Forest European Broadleaf Ground Rock M 01](https://www.fab.com/listings/52b8ee4b-92d7-463f-b520-93d2877a257f) | S08 흙길 자갈 패치 | 작은 돌과 흙이 얇게 퍼져 큰 바위 사이의 지면 연결에 적합하다. | 열린 가장자리 매립; 지면색 통일 |
| 0483 | [Forest European Broadleaf Ground Rock M 02](https://www.fab.com/listings/7c674af2-45fa-4b1f-b08f-4d82bd3a1470) | S08 숲길 경사 발치 | 한쪽에 돌이 높고 반대쪽은 평평한 흙이라 경사 접합에 적합하다. | 초록 피복 완화; 주 통행선 바깥 배치 |
| 0484 | [Forest European Broadleaf Ground Rock M 03](https://www.fab.com/listings/ed55a91a-68cf-40de-8b1e-09779da8a22d) | S01 강둑 위 자갈길·S08 흙길 | 갈색 흙에 작은 둥근 자갈이 분산되어 가을 팔레트와 잘 맞는다. | 가장자리 혼합; 반복 얼룩 회전 변주 |
| 0486 | [Forest European Broadleaf Ground Rock S 01](https://www.fab.com/listings/fd1d3485-3dd9-45ab-aa1d-3bd20aead669) | S08 땅에 묻힌 작은 암반 | 큰 층진 돌 주변에 흙이 붙어 지면과 바위의 이음이 자연스럽다. | 녹색 완화; 바닥 경계 매립 |
| 0488 | [Forest European Broadleaf Ground Root M](https://www.fab.com/listings/5412f927-b457-4f29-ab8f-9f8d9b28ed4d) | S08 큰 나무 주변 뿌리길 | 넓은 흙 바닥에 뿌리가 방사형으로 드러나 숲의 오래된 지면을 표현한다. | 6.13m 범위 확인; 수목 뿌리와 이어 붙이고 충돌 단순화 |
| 0489 | [Forest European Broadleaf Ground Root S](https://www.fab.com/listings/7340c012-f00a-4597-a839-657d95faffe2) | S08 숲 진입부 나무 밑 | 두꺼운 뿌리와 가는 뿌리의 크기 대비가 분명한 소형 바닥 조각이다. | 녹색 이끼 완화; 줄기와 연결·경계 매립 |
| 0490 | [Old Wooden Scoop](https://www.fab.com/listings/53e60bb7-832f-4e64-baf9-a73d13c025f7) | S02 공방 분말 재료용 나무 주걱 | 21cm급 깊은 나무 스쿱은 용기에 든 분말을 옮기는 소품으로 읽힌다. | 내용물 별도; 손잡이와 용기 비례 맞춤 |
| 0493 | [Birch Bark Piece](https://www.fab.com/listings/63b6e2d2-b763-4aac-a63f-184cf78b0a01) | S02 작업대 수피 잔재 | 13cm급 넓은 황갈색 조각으로 목재 가공 흔적을 간단히 보여준다. | 원목 종류와 색 맞춤; 과도한 확대 피하기 |
| 0495 | [Birch Branch](https://www.fab.com/listings/9cc51395-bdd0-43d0-b4a8-3f491461dd79) | S08 자작 잔가지 | 46cm의 가는 흰 수피 가지가 갈색 바닥에 작은 대비를 준다. | 백색 명도 완화; 근경에 제한 |
| 0496 | [Birch Log](https://www.fab.com/listings/83e8ee1c-449a-4247-ab4b-3af3bc2e2ec4) | S08 자작 고사목 | 1.45m의 가늘고 옹이 있는 줄기로 바닥 실루엣을 자연스럽게 나눈다. | 밝은 수피 대비 완화; 길 가장자리에 배치 |
| 0498 | [Birch Log](https://www.fab.com/listings/f086e2a3-1c14-49a6-9e77-15a29fb973bb) | S08 숲 바닥 긴 자작 줄기 | 3.84m의 긴 흰 수피 줄기로 길 바깥 경계를 만들기 좋다. | 길 횡단 피하기; 과도한 백색 대비 완화 |
| 0503 | [Dead Birch Tree](https://www.fab.com/listings/112d9dd1-a447-4340-825f-31b532b6220f) | S08 부러진 가는 자작 고사목 | 휘어진 마른 줄기의 부러진 끝이 보여 수관 없는 상태도 자연스럽다. | 절단 상단 실제 형상 확인; 생목보다 낮은 비율 |
| 0505 | [Mossy Birch Log](https://www.fab.com/listings/2a94dc89-d1fd-4941-b90a-399f1539a830) | S08 이끼 낀 자작 잔재 | 낮은 썩은 줄기에 작은 버섯 같은 돌출과 이끼가 있어 근경 생활감을 준다. | 미세 돌출 노멀 완화; 이끼색 통일 |
| 0507 | [Nordic Forest Ground Patch Root](https://www.fab.com/listings/52f62a34-7159-48b8-bb26-d96b6681d67b) | S08 숲길 가장자리 뿌리 패치 | 갈색 흙 위 큰 뿌리 몇 개가 명료하게 읽혀 B안의 단순한 면과 맞는다. | 경계 매립; 이동면의 뿌리 충돌 단순화 |
| 0508 | [Nordic Forest Ledge Dirt Root Medium](https://www.fab.com/listings/1980e5a3-08c4-452e-bbca-22945a7daede) | S08 숲문을 지난 길 옆의 나무뿌리 둔덕 | 노출된 뿌리와 낮은 흙턱이 연결돼 완만한 타이가 바닥을 구성하기 좋다. | 길 중심은 비워 두고 열린 외곽을 묻는다. 뿌리 색과 지면 재질을 맞춘다. |
| 0509 | [Nordic Forest Ledge Dirt Root Medium](https://www.fab.com/listings/2e39c099-b57b-4bb1-923a-f37678baf600) | S08 흙길 옆 둔덕 | 긴 흙 단차와 드러난 뿌리가 숲의 높낮이를 자연스럽게 연결한다. | 지도 지형 높이 유지; 낙엽색 맞춤 |
| 0510 | [Nordic Forest Tree Branch Pine Small](https://www.fab.com/listings/b4452d45-8337-4b2e-b210-e0f2c5df9537) | S08 소나무 잔가지 | 적갈색의 굵은 갈래와 가는 가지가 침엽수 숲 바닥에 적합하다. | 채도 통일; 길 바깥 배치 |
| 0512 | [Nordic Forest Tree Branch Small](https://www.fab.com/listings/943dc546-eafa-417d-8607-5e7eb4afe904) | S08 긴 마른 가지 | 거의 직선인 밝은 1.93m 가지가 갈라진 가지와 실루엣을 달리한다. | 명도 완화; 길 방향과 평행 배치 |
| 0514 | [Nordic Forest Tree Fallen Medium](https://www.fab.com/listings/e33b932c-2ee5-48cd-9417-5dc320f46d20) | S08 부러져 넘어진 나무 | 그루터기에서 줄기가 쓰러진 구성이 명료해 자연 고사 과정을 보여준다. | 5.69m 길이 확보; 통로를 막지 않도록 옆에 배치 |
| 0515 | [Nordic Forest Tree Log Large](https://www.fab.com/listings/9dc88681-fdbe-4b24-bede-4c026461eb4e) | S08 가지가 남은 큰 고사목 | 많은 짧은 가지가 달린 4.73m 줄기가 침엽수 고사목으로 읽힌다. | 가는 돌출 충돌 단순화; 주요 동선 밖 사용 |
| 0517 | [Nordic Forest Tree Log Medium](https://www.fab.com/listings/4b3e31c4-bd6b-4a74-a2a7-d88d4272f496) | S08 세 갈래 이끼 고사목 | 굵은 Y형 줄기와 중앙 돌출이 숲 바닥의 방향성을 만든다. | 이끼를 황갈색 중심으로 변경; 바닥 접촉 맞춤 |
| 0518 | [Nordic Forest Tree Log Small](https://www.fab.com/listings/893d132c-4d3a-47ae-ab7c-f5d5dce6a693) | S08 길 바깥 가는 고사목 | 3.38m의 가는 줄기와 짧은 가지가 큰 고사목 사이를 보완한다. | 노출 밝기 통일; 길 가장자리에 배치 |
| 0520 | [Nordic Forest Tree Log Small](https://www.fab.com/listings/eb31e43d-46a8-4c49-9e1f-66bfad35bbe3) | S08 굽은 고사목 포인트 | 크게 휜 줄기와 찢어진 끝이 직선 고사목과 구별된다. | 부유해 보이지 않게 접지; 과한 반복 금지 |
| 0522 | [Nordic Forest Tree Stump Birch Medium](https://www.fab.com/listings/e20ae28e-3f11-46e5-bdbb-1251045b5664) | S08 낮은 자작 그루터기 | 0.84m의 부러진 밑동과 드러난 뿌리가 낮은 숲 경계에 적합하다. | 열린 면 숨기기; 수피 백색 완화 |
| 0529 | [Nordic Forest Tree Uprooted Medium](https://www.fab.com/listings/7bb8c160-19ad-48a1-ae21-8205f1cf412c) | S08 뿌리째 넘어진 나무 | 큰 뿌리판과 긴 줄기가 명확해 숲 바깥 자연 장벽을 구성한다. | 3.9m 범위 확보; 열린 바닥 매립·통로 보존 |
| 0532 | [Nordic Forest Ledge Rock Large](https://www.fab.com/listings/7ecc46cf-6b02-4976-b17d-523d3b61f180) | S08 숲길 뒤 암반 단차 | 큰 세로 면과 완만한 둥근 꼭대기가 B안의 읽기 쉬운 덩어리에 맞는다. | 이끼색 통일; 열린 뒤와 바닥 매립 |
| 0533 | [Nordic Forest Ledge Root Large](https://www.fab.com/listings/65aeab37-9ed4-43d4-9665-471c5d6be77a) | S08 숲길 옆 긴 뿌리 둔덕 | 7.87m 흙벽을 따라 굵은 뿌리가 길게 노출되어 지형 경계를 설명한다. | 기존 길 선형 유지; 토양 경계 혼합 |
| 0534 | [Beech Fern](https://www.fab.com/listings/00b15724-f11f-448d-8710-3167dab82cda) | S08 그늘진 길 가장자리 | 큰 삼각 잎과 성긴 줄기가 여러 높이로 보여 가벼운 하층 식생에 적합하다. | 크기 미기재 확인; 녹색 낮추기·바람·잎 투과 검증 |
| 0536 | [Bracken Fern](https://www.fab.com/listings/b4bf4ef7-f341-48ee-b851-c3297909485d) | S08 마른 잎이 섞인 고사리 | 성긴 녹색 잎과 갈색 마른 잎이 함께 보여 가을 숲에 자연스럽다. | 황갈색 비율 조정; 제공 변형 수와 크기 확인 |
| 0538 | [Fern](https://www.fab.com/listings/edc17ea3-2f18-41e7-85a1-e97a9f1097f3) | S08 나무 밑 드문 고사리 | 녹색 잎 사이에 말라 말린 잎이 많아 계절감과 빈 공간을 함께 만든다. | 과한 흰 잎 대비 완화; 투명도·크기 확인 |
| 0541 | [Silvery Glade Fern](https://www.fab.com/listings/981de672-418c-4e86-9c98-ebf78b9004fe) | S08 성긴 하층 고사리 | 어두운 녹색의 삼각 잎이 드문드문 갈라져 나무와 길을 가리지 않는다. | 크기와 메시 구성 확인; 가을 잎색 변주 |
| 0542 | [Mossy Forest Boulder](https://www.fab.com/listings/0035d6b5-d3fd-482c-9822-c4ccfdf41a27) | S08 낙엽 바닥의 낮은 바위 | 회색 바위 둘레에 붉은 갈색 낙엽이 붙어 B안 지면과 잘 이어진다. | 낙엽 채도 통일; 열린 가장자리 매립 |
| 0544 | [Mossy Forest Boulder](https://www.fab.com/listings/327f386b-e9cf-4c49-a8ca-a2a87c5f889c) | S01 물가 돌·S08 회색 바위 | 넓은 흰 회색 면과 단순한 모서리가 명료한 바위 형태에 맞는다. | 백색 명도 완화; 수변 젖음 추가 |
| 0548 | [Mossy Forest Boulder](https://www.fab.com/listings/5996c545-a671-4106-8495-73895c41d101) | S08 숲길 굽이 암반 | 길쭉한 능선과 넓은 경사면이 방향을 명확히 보여준다. | 황록색을 회갈색으로 통일; 길 폭 유지 |
| 0549 | [Mossy Forest Boulder](https://www.fab.com/listings/5e01af85-0b0e-4b25-9336-7bcbead545d8) | S08 큰 바위와 흙 접합 | 회색 둥근 바위의 큰 균열과 흙 받침이 지면 연결에 적합하다. | 열린 흙 경계 매립; 미세 노멀 낮추기 |
| 0550 | [Mossy Forest Boulder](https://www.fab.com/listings/63fa294a-f192-4115-a4f4-1a7c16e6123a) | S01 접근로 옆 평평한 돌 | 1.13m의 낮고 큰 평면이 길 가장자리 돌로 읽기 좋다. | 밝기 통일; 보행면과 충돌 높이 조정 |
| 0552 | [Mossy Forest Boulder](https://www.fab.com/listings/8cf6b5fa-fc74-4e00-aa37-8cb239bf9782) | S08 숲 입구 표지 바위 | 2.35m급 사각 덩어리와 굵은 균열이 시선 기준점이 된다. | 이끼색 통일; 주요 표지로 소량 배치 |
| 0554 | [Mossy Forest Boulder](https://www.fab.com/listings/9fe77d07-75a8-43eb-afed-058b157fdcf9) | S08 둥근 입구 바위 | 둥근 큰 면에 세로 균열이 단순하게 나뉘어 B안 형태에 적합하다. | 기준 회색 통일; 한쪽에만 이끼 포인트 |
| 0557 | [Mossy Forest Boulder](https://www.fab.com/listings/d3982221-5704-4ad5-8022-86175b69b966) | S01 둑 위 작은 회색 돌 | 0.84m급 둥근 직사각 덩어리로 큰 바위와 자갈의 중간 크기를 채운다. | 회색·거칠기 통일; 수변에만 젖음 추가 |
| 0559 | [Mossy Forest Boulder](https://www.fab.com/listings/dda8933f-4db9-4b1d-b224-6079dd33d7b6) | S08 작은 표지 바위 | 0.91m 규모의 둥근 사각 돌에 큰 균열이 있어 형태가 명료하다. | 초록 균열 이끼를 제한된 가을색으로 변경 |
| 0561 | [Mossy Forest Rock](https://www.fab.com/listings/1921259c-0d74-4380-9090-ccfd06ab6afe) | S01·S08 근경 자갈 | 12cm의 둥근 회갈색 돌로 큰 바위와 바닥 재질 사이를 보완한다. | 실물 크기 유지; 자갈 밀도·충돌 단순화 |
| 0564 | [Mossy Forest Rock](https://www.fab.com/listings/91e54bdc-320e-4b35-99cb-909bf8b1d40f) | S01 강안 작은 돌 | 30cm의 각진 갈색 돌로 잔자갈과 큰 돌 사이 크기를 채운다. | 회갈색으로 통일; 물가 젖음 구분 |
| 0565 | [Mossy Forest Rock](https://www.fab.com/listings/93630827-296b-4f9d-9963-24858da3c6ef) | S01 물가 낮은 판상 암반 | 1.72m의 얇고 길쭉한 돌에 큰 균열이 있어 수변 바닥에 적합하다. | 열린 밑면 매립; 수위와 젖음 경계 맞춤 |
| 0569 | [Mossy Forest Rock](https://www.fab.com/listings/c2313264-448a-4d15-ab51-ddcec411fb92) | S01 둑 위 평평한 작은 돌 | 43cm의 얇고 넓은 돌로 자갈과 판상 암반 사이를 연결한다. | 황토색을 회갈색에 맞춤; 실제 두께 유지 |
| 0573 | [Nordic Forest Cluster Medium](https://www.fab.com/listings/b10a5b93-0ef7-4eb0-acef-4d5353f0220b) | S08 숲 경계 작은 바위 군집 | 큰 수직 돌과 작은 낮은 돌의 크기 대비가 길 경계를 명료하게 만든다. | 녹색 이끼 일부 완화; 열린 바닥 매립 |
| 0574 | [Nordic Forest Cluster Rock Large](https://www.fab.com/listings/37fe30a2-d452-485e-b13a-109c12781f82) | S08 숲 입구 큰 바위 군집 | 큰 회색 돌을 작은 조각이 받치는 구성으로 단독 바위와 차별된다. | 3.28m 범위 확보; 이끼색 통일 |
| 0577 | [Nordic Forest Cluster Rock Moss](https://www.fab.com/listings/d1d80f44-2edc-4304-a7b2-e5001d68bcc1) | S01 자연 강안 돌무더기 | 여러 크기의 낮은 돌이 모여 큰 바위와 자갈길 사이를 이어 준다. | 수면 위·아래 젖음 구분; 열린 바닥 매립 |
| 0578 | [Nordic Forest Cluster Rock Small](https://www.fab.com/listings/f186c225-178a-482b-a122-5508a318a4f0) | S08 길 굽이·숲 경계, S01 자연 강안의 돌 무리 | 여러 낮은 바위가 묶인 군집으로 회색 암석과 이끼를 함께 배치할 수 있다. | 열린 밑면을 지면에 묻고 초록 이끼 비율을 낮춘다. 같은 윤곽의 반복이 드러나지 않게 돌린다. |
| 0584 | [Nordic Forest Ledge Rock Medium](https://www.fab.com/listings/034fcd08-2e37-407f-9e32-26291a8d18a3) | S08 흙길 옆 낮은 암반 | 흙이 덮인 넓은 평면과 회색 측면이 읽혀 지면과 연결하기 좋다. | 이끼 띠 완화; 열린 면 매립 |
| 0585 | [Nordic Forest Rock Large](https://www.fab.com/listings/58697649-903a-484b-b6a7-90ea78b0c131) | S08 입구 바깥 큰 바위 | 약 3m의 큰 회색 사면과 흙 상부가 입구의 큰 형태를 잡는다. | 통행선을 가리지 않게 배치; 이끼색 통일 |
| 0597 | [Aspen Branch](https://www.fab.com/listings/f5a0abed-fdbe-43d8-a55f-8d8e079e5597) | S08 숲길 옆 긴 고사 가지 | 4.41m의 굽은 가지와 벗겨진 수피가 낮은 자연 경계를 만든다. | 열린 끝 매립; 길과 평행 배치 |
| 0606 | [Bleached Branch](https://www.fab.com/listings/fb0ac9a1-f306-492a-a0dd-d8a10950e9e2) | S01 물가의 마른 유목 조각 | 50cm의 탈색된 굽은 뿌리 같은 형태가 강안 근경에 자연스럽다. | 푸른 백색을 회갈색으로 완화; 접지 맞춤 |
| 0608 | [Broken Branches](https://www.fab.com/listings/42ea354f-3c46-4d9c-9b91-cdfd70df7c3f) | S08 숲길 옆 갈라진 가지 | 중앙 줄기에서 여러 가는 가지가 불규칙하게 솟아 실루엣 변화가 크다. | 가는 가지 충돌 단순화; 이끼색 통일 |
| 0609 | [Broken Pine Stump](https://www.fab.com/listings/16cde037-00fc-4148-940e-db70ae7fc701) | S08 부러진 소나무 밑동 | 찢어진 상단과 하부 낙엽이 있어 수관 없는 자연 고사목으로 완결된다. | 열린 바닥 매립; 수피 백색 대비 완화 |
| 0610 | [Broken Stump](https://www.fab.com/listings/767f5e4d-21ca-4971-8554-aab5ebd532f1) | S08 낮은 썩은 그루터기 | 뿌리가 사방으로 뻗고 중앙이 갈라져 낮은 숲 바닥 포인트가 된다. | 38cm급 높이 확인; 이끼색 통일 |
| 0612 | [Broken Tree Bark](https://www.fab.com/listings/e8710209-bbbc-4fad-b32a-27f25071269a) | S02 공방 원목 옆 수피 | 77cm의 긴 황갈색 수피가 목재 가공 부산물로 명확히 읽힌다. | 재료 원목 색 맞춤; 작은 수피와 섞어 적치 |
| 0615 | [Broken Tree Log](https://www.fab.com/listings/93ce55ab-eab5-4301-9e2e-2a0548624576) | S08 썩은 곡선 통나무 | 속이 갈라진 1.81m 고사목으로 곡선 실루엣과 부식 단면이 읽힌다. | 암부 대비 완화; 길 가장자리 접지 |
| 0619 | [Burnt Tree Log](https://www.fab.com/listings/c4f3c0ec-12cc-4b3d-b3b7-b94a8ce3592e) | S02 화덕 옆 사용한 장작 | 90cm의 검게 탄 짧은 통나무가 공방 연료 흔적으로 적합하다. | 화덕 크기 확인; 재·숯 색과 거칠기 통일 |
| 0626 | [Chipped Bark](https://www.fab.com/listings/31864ce7-ff8d-4921-b83d-3a92b0a59dab) | S02 원목 옆 수피 파편 | 겹겹이 갈라진 적갈색 수피가 38cm급 가공 잔재로 유용하다. | 수피색 통일; 작은 군집으로 제한 |
| 0632 | [Conifer Cone](https://www.fab.com/listings/c45c8e35-3a79-46ea-8cae-3594be457dae) | S08 침엽수 밑 솔방울 | 12cm의 닫힌 길쭉한 솔방울이 침엽수 숲 바닥을 구체화한다. | 낙엽색과 조화; 실물 크기로 드문 배치 |
| 0633 | [Cracked Stump](https://www.fab.com/listings/3db02649-e9db-4985-99f0-f310a7d2abb3) | S08 벌목 경계 그루터기 | 낮고 넓은 절단면과 옆의 부식층이 공방 주변 벌목 흔적으로 읽힌다. | 열린 바닥 매립; 절단면 대비 완화 |
| 0635 | [Dead Alder Tree Trunk](https://www.fab.com/listings/bb344930-ed3c-47c2-9993-febc73791b06) | S08 속이 썩은 서 있는 고사목 | 하부가 갈라진 껍질과 가는 중심 줄기가 독특한 수직 형태를 만든다. | 상단 열린 면 처리; 주 수목보다 낮은 비율 |
| 0636 | [Dead Branches](https://www.fab.com/listings/435c3ee4-35ad-4a83-b7a2-4113fe696bff) | S08 바닥 마른 가지 변형 | 다양한 갈래의 마른 가지가 보여 바닥 실루엣 변화에 유용하다. | 45cm급 표기 확인; 제공 메시 분리 수는 별도 확인 |
| 0641 | [Dead Tree](https://www.fab.com/listings/1b9a3d2c-9b2c-4641-bd76-993a9f5b5feb) | S08 기울어진 고사목 | 4.39m 줄기가 크게 기울고 짧은 가지가 남아 자연 숲의 방향 변화를 준다. | 열린 밑면 매립; 통행·카메라 가림 피하기 |
| 0643 | [Dead Tree](https://www.fab.com/listings/c0c4ec3a-8773-4175-9136-4e505acc5140) | S08 숲 뒤 마른 나무 | 6.21m의 가지가 남은 고사목 전체 실루엣이 보여 살아 있는 나무 사이 변주에 유용하다. | 고사목 비율 낮게; 백색 대비·열린 밑면 처리 |
| 0646 | [Dead Tree Branch](https://www.fab.com/listings/d709947a-18f8-44cd-aa24-43170e694722) | S08 두 갈래 마른 가지 | 1m급 굵은 몸통과 짧은 갈래가 명료해 잔가지와 큰 고사목 사이를 채운다. | 밝기 통일; 부러진 끝 동선 밖 배치 |
| 0650 | [Dead Tree Stump](https://www.fab.com/listings/e74682c8-c1a0-4b28-bd78-2d2b1c8d4fdf) | S08 낮은 속 빈 그루터기 | 35cm 높이의 찢어진 벽과 빈 중앙이 부식된 숲 바닥을 명확히 보여준다. | 백색·암부 대비 완화; 열린 밑면 매립 |
| 0653 | [Dry Root](https://www.fab.com/listings/5de95a3a-f0ab-44fc-acc8-04bee6683587) | S01 작은 유목 뿌리 | 28cm급 곡선 뿌리와 부러진 중심이 강안의 작은 유목으로 읽힌다. | 회갈색으로 통일; 물가에 소량 |
| 0654 | [Eroded Pine Log](https://www.fab.com/listings/33625e5f-f6f0-4541-90f0-3da16858542e) | S02 가공 잔재 또는 S08 고사 목편 | 1.3m의 얇고 길게 침식된 밝은 목편으로 껍질 있는 가지와 구별된다. | 과도한 밝기 완화; 작업재와 고사목 용도 구분 |
| 0655 | [Fallen Log](https://www.fab.com/listings/8c058dd2-d70a-4f3d-b797-bf4e80730ad5) | S08 낙엽과 쓰러진 가지 | 낮은 목재와 낙엽·이끼 돌이 한 바닥에 묶여 지면 연결이 자연스럽다. | 녹색 이끼 완화; 열린 외곽 매립 |
| 0656 | [Fallen Pine Branches](https://www.fab.com/listings/0bce5364-71f2-4539-b7ea-faa0870e8d97) | S08 넓은 침엽 낙엽 바닥 | 황갈색 침엽 바닥 위 큰 가지가 퍼져 B안 가을 숲 지면에 잘 맞는다. | 4.19m 경계 매립; 밝은 가지·이끼색 통일 |
| 0658 | [Fallen Pine Tree](https://www.fab.com/listings/18dbc9ec-bc39-496a-b54f-59d08c5853a1) | S08 부러져 기댄 소나무 | 그루터기 위에 걸친 줄기와 황갈색 바닥이 자연 고사 과정을 보여준다. | 3.58m 길이 확보; 길 옆 배치·열린 경계 매립 |
| 0659 | [Fallen Pine Tree](https://www.fab.com/listings/39ae2493-34bc-4430-8b21-96ea79325a34) | S08 낮은 썩은 소나무 | 갈라진 줄기와 침엽 낙엽 바닥이 낮게 이어져 경계 소품으로 좋다. | 이끼 면적 완화; 지면색 연결 |
| 0662 | [Fallen Tree](https://www.fab.com/listings/823c168e-17da-4d93-91f6-59bf40b5d8d3) | S08 서 있는 밑동과 쓰러진 줄기 | 높은 부러진 밑동과 긴 수평 줄기가 방향과 높이 변화를 함께 만든다. | 열린 경계 매립; 길 바깥 배치 |
| 0665 | [Forest American Tree Bark Wood Small 01](https://www.fab.com/listings/30dd305b-1be5-4296-bbf0-58f2152b3c3c) | S02 작업대의 작은 목편 | 23cm의 황갈색 갈라진 조각이 작은 목재 가공 잔재로 읽힌다. | 채도 완화; 실물 크기 유지 |
| 0667 | [Forest American Tree Branch Mixed Medium 01](https://www.fab.com/listings/228d2c0e-92f6-453b-8f64-2466dcc84e13) | S08 굽은 이끼 가지 | 1.23m의 굵고 비틀린 곡선과 한쪽 이끼가 강한 방향성을 만든다. | 이끼색 통일; 바닥 접촉 맞춤 |
| 0672 | [Forest American Tree Branch Mixed Medium 06](https://www.fab.com/listings/d4b3c0d0-3dc5-4983-843f-adfd43570f6e) | S08 길게 갈라진 목편 | 1.08m의 골이 깊고 길쭉한 조각이 부식 목재의 다른 단면을 제공한다. | 미세 노멀 완화; 길 가장자리 배치 |
| 0678 | [Forest American Tree Branch Wood Large 04](https://www.fab.com/listings/445f9833-29d1-4ba6-bfa9-3b3136157cf9) | S08 부식된 짧은 목편 | 55cm의 깊이 갈라지고 벗겨진 덩어리가 짧은 고사목 단면 변화를 준다. | 암부·노멀 대비 낮추기; 근경 소량 |
| 0684 | [Forest American Tree Branch Wood Long 05](https://www.fab.com/listings/0dcd791e-8c26-4359-9aae-12444cca8fed) | S08 굽은 굵은 고사목 | 1.56m의 휘어진 굵은 줄기와 구멍 난 끝이 명료한 형태 변화를 준다. | 구멍 암부 완화; 지면 접촉 맞춤 |
| 0687 | [Forest American Tree Branch Wood Medium 03](https://www.fab.com/listings/afbf18ce-b899-4ef9-b207-9e924c9e440f) | S08 껍질 벗겨진 곡선 목편 | 넓게 벗겨진 주황갈색 면과 가는 끝이 1.46m 길이의 방향성을 준다. | 주황 채도 완화; 길 가장자리 배치 |
| 0693 | [Forest American Tree Branch Wood Medium 11](https://www.fab.com/listings/a85180f1-4e0a-4da2-9b36-6835c63b10b4) | S01 강안의 탈색된 유목 | 63cm의 밝고 비틀린 갈라진 목재가 물가의 작은 유목으로 읽힌다. | 백색 명도 낮추고 회갈색 통일 |
| 0700 | [Forest American Tree Root Mixed Large](https://www.fab.com/listings/3214d5cd-0999-4ea5-9630-6e6f94413f8e) | S08 나무 밑 뿌리 지면 | 낮은 둥근 뿌리 덩어리와 갈색 흙이 자연스럽게 연결된다. | 줄기와 접합; 열린 경계 매립 |
| 0702 | [Forest American Tree Root Mixed Medium 02](https://www.fab.com/listings/a47b9f0f-2095-4df9-a0fc-7b3cbf7e619a) | S08 숲길 옆 얕은 뿌리 패치 | 긴 흙 바닥 한쪽에 뿌리가 가늘게 뻗어 이동면을 덜 가린다. | 지면 경계 혼합; 뿌리 충돌 단순화 |
| 0705 | [Forest American Tree Root Mixed Medium 05](https://www.fab.com/listings/63c372f4-7f21-4806-aca4-c7101e4964c7) | S08 낙엽길 가장자리 | 평평한 낙엽 흙 주변을 가는 뿌리가 두르는 형태로 길 접합에 좋다. | 낙엽색 통일; 열린 경계 매립 |
| 0707 | [Forest American Tree Root Mixed Small 02](https://www.fab.com/listings/08b6a830-f8c0-45a3-a806-3d149a19af7a) | S08 굵은 뿌리 방향 강조 | 짙은 갈색 낙엽 위 굵은 뿌리 하나가 휘어 있어 시선 흐름을 만든다. | 바닥색 통일; 뿌리 양끝을 수목·지면에 연결 |
| 0713 | [Forest American Tree Stump Mixed Large 05](https://www.fab.com/listings/6a3e35d1-1127-463a-996d-f6157b017057) | S08 길 옆 썩은 밑동 | 찢어진 목질이 길게 한쪽으로 솟아 부식된 그루터기로 명료하게 읽힌다. | 어두운 대비 완화; 열린 바닥 매립 |
| 0714 | [Forest American Tree Stump Mixed Large 06](https://www.fab.com/listings/dddd82c7-9ca5-46d5-abe2-6eee34985976) | S08 작은 부러진 그루터기 | 48cm급 좁은 밑동에 찢어진 상단이 있어 낮은 바닥 소품으로 적합하다. | 이끼색 통일; 열린 바닥 매립 |
| 0720 | [Forest American Tree Stump Mixed Medium 05](https://www.fab.com/listings/7b39e155-4455-4eec-ac93-1b08db2c7827) | S08 뿌리와 썩은 목재 덩어리 | 1.42m의 크게 굽은 고사목에 잔뿌리가 붙어 낮은 바닥 변주가 된다. | 지면 접촉 확인; 미세 노멀 완화 |
| 0723 | [Forest American Tree Stump Mixed Small 03](https://www.fab.com/listings/8b47ae83-6861-4bc0-9b1f-b55c9c1ba52c) | S08 거의 썩어 사라진 밑동 | 낮은 흙 둔덕에 목재 잔재만 남아 부식 단계 변화를 자연스럽게 보여준다. | 바닥 경계 매립; 지면색 통일 |
| 0724 | [Forest American Tree Stump Mixed Small 04](https://www.fab.com/listings/5573e1b4-b9a7-4833-ab84-8b015e4ccf13) | S08 가는 속 빈 고사목 | 86cm의 가늘고 속이 갈라진 줄기가 낮은 밑동과 높이 차이를 만든다. | 열린 바닥 매립; 날카로운 끝 동선 밖 배치 |
| 0728 | [Forest American Tree Stump Wood Medium 01](https://www.fab.com/listings/896d8b1f-6362-4e19-8ead-5c6d28d79b14) | S08 속 빈 낮은 밑동 | 부서진 벽과 안쪽 목편이 명료해 숲의 자연 부식을 보여준다. | 밝은 목편 대비 완화; 열린 바닥 매립 |
| 0731 | [Forest American Tree Trunk Mixed Large 02](https://www.fab.com/listings/147d0338-e2f0-4217-a8c2-7338783fb3d1) | S08 가늘게 찢어진 고사목 | 1.47m의 가느다란 불규칙 줄기가 낮은 숲 가장자리 높이 변화를 준다. | 열린 밑면 매립; 길 옆으로 배치 |
| 0737 | [Forest Japanese Debris Twig Wood Small 03](https://www.fab.com/listings/4c201518-d655-4e38-8cdd-22becfef7e7a) | S08 작은 갈래 목편 | 23cm의 두 갈래 부식 목재로 작은 바닥 파편의 형태 변화를 준다. | 미세 구멍 대비 완화; 근경 소량 |
| 0745 | [Forest Japanese Tree Trunk Wood Damaged 01](https://www.fab.com/listings/c2b167fc-4864-4e9e-afeb-c0adfb08d0b5) | S08 가느다란 썩은 밑동 | 59cm의 얇은 벽이 찢어진 형태로 낮은 부식 단계 변화를 준다. | 명암 통일; 바닥 접촉 맞춤 |
| 0746 | [Forest Japanese Tree Trunk Wood Damaged 02](https://www.fab.com/listings/a58412b2-0336-469e-b93c-621497d7f0ac) | S08 갈라진 두 갈래 밑동 | 두 개의 빈 원통과 연결 뿌리가 다른 낮은 그루터기와 구별된다. | 열린 밑면 매립; 녹색 점 완화 |
| 0753 | [Forest Mediterranean Tree Bark Wood Medium 03](https://www.fab.com/listings/ec40e7ea-229b-4431-8754-09f51905fa88) | S02·S08 침엽수 수피 잔재 | 22cm의 굵은 조각형 수피가 기존 매끈한 목편과 다른 표면을 준다. | 흰색 명도 완화; 원목 수피와 일치 확인 |
| 0762 | [Forest Mediterranean Tree Bark Wood Small 08](https://www.fab.com/listings/20fc397e-9cf7-4aac-9526-b3cfe82dd017) | S02 목공 작업 잔재 | 37cm의 밝고 얇은 길쭉한 목편이 벗겨낸 나무 조각으로 읽힌다. | 목재색 통일; 작업대·원목 옆 소량 |
| 0768 | [Forest Mediterranean Tree Branch Wood Large 01](https://www.fab.com/listings/58ec6a22-48bd-47cc-88c7-e10cc4a0ec0d) | S08 짧고 넓게 갈라진 목편 | 58cm의 넓은 파임과 비대칭 갈래가 작은 바닥 목재의 형태 변화를 준다. | 하단 접지; 명암 통일 |
| 0770 | [Forest Mediterranean Tree Branch Wood Large 03](https://www.fab.com/listings/8b6bf015-eeac-497c-8b24-52666e744b98) | S08 수피가 남은 굵은 곡선 고사목 | 1.8m의 두꺼운 휘어진 줄기와 거친 외피가 큰 형태를 명확히 만든다. | 수피 노멀 완화; 길 바깥 배치 |
| 0774 | [Forest Mediterranean Tree Branch Wood Long 03](https://www.fab.com/listings/fbafa527-3334-4aed-966d-cc0b9d8a263c) | S08 두 갈래 탈색 고사목 | 2.51m의 굵은 몸통과 큰 갈래가 뚜렷해 숲 바닥 방향성을 만든다. | 백색 명도 완화; 길 옆 배치 |
| 0777 | [Forest Mediterranean Tree Branch Wood Long 06](https://www.fab.com/listings/c08879cc-d8de-408c-bdc8-b2068dd46dfb) | S08 가는 다갈래 가지 | 1.89m의 주 가지 끝에서 여러 갈래가 나뉘어 잔가지 실루엣 변화를 준다. | 밝은 수피 대비 낮추기; 바닥 접촉 확인 |
| 0783 | [Forest Mediterranean Tree Branch Wood Long 13](https://www.fab.com/listings/a9031d69-7e9c-43a2-bbdd-71c10b025f96) | S08 굽은 갈래 가지 | 한쪽 끝이 크게 휘고 중앙에 굵은 갈래가 내려와 비대칭 형태가 명료하다. | 주황 끝·백색 대비 완화; 접지 확인 |
| 0786 | [Forest Mediterranean Tree Branch Wood Medium 02](https://www.fab.com/listings/97e677c9-2c44-4d59-b9d3-7f9bda39a622) | S01 작은 유목 또는 S08 뿌리 조각 | 31cm의 넓은 갈래와 휜 목질이 작은 바닥 소품의 실루엣 변화를 준다. | 밝기 통일; 소량 근경 배치 |
| 0790 | [Forest Mediterranean Tree Branch Wood Medium 06](https://www.fab.com/listings/3234c53d-0cd8-413c-9c4e-5b9ae8b90c3c) | S08 길게 갈라진 고사 목편 | 1.04m 몸통에 큰 세로 균열과 짧은 가지가 있어 부식 단면이 명료하다. | 암부 대비 완화; 길 가장자리 배치 |
| 0792 | [Forest Mediterranean Tree Branch Wood Medium 09](https://www.fab.com/listings/b0b6b2ec-e5b4-467d-b278-6bdc1837e8be) | S08 굵은 Y형 고사목 | 2.1m의 넓은 갈래와 긴 부식 홈이 있어 숲 바닥의 큰 형태를 나눈다. | 백색 완화; 갈래가 길을 막지 않게 배치 |
| 0794 | [Forest Mediterranean Tree Branch Wood Medium 11](https://www.fab.com/listings/d1afdc68-430e-41d2-a7b3-24e6b2fd68bc) | S08 큰 곡선 고사 가지 | 3.15m 길이의 굴곡과 아래로 뻗은 갈래가 직선 통나무와 구별된다. | 밝기 통일; 길 바깥 접지 |
| 0798 | [Forest Mediterranean Tree Branch Wood Medium 15](https://www.fab.com/listings/8657d4a1-e76b-42c5-8f3b-7b9b1cfb1448) | S08 바닥의 부식된 큰 목편 | 95cm의 넓게 갈라진 내부와 남은 짙은 외피가 명확한 부식 단계를 보여준다. | 주황·검은 대비 완화; 접지 확인 |
| 0804 | [Forest Mediterranean Tree Stump Wood Large 01](https://www.fab.com/listings/8b545e7b-c0ff-45ae-a571-4c4aeff15c92) | S08 숲 진입부 큰 고사 밑동 | 3.34m 범위의 굵은 뿌리와 꺾인 줄기가 큰 수직 기준점이 된다. | 단독 포인트로 제한; 열린 밑면·동선 처리 |
| 0806 | [Forest Mediterranean Tree Stump Wood Medium](https://www.fab.com/listings/d69275f2-2d8e-474e-8d26-9e44a9cb69e7) | S08 뿌리 달린 수평 고사목 | 2.67m의 낮은 몸통과 굵은 갈래가 숲 바닥 경계에 적합하다. | 지면 접합; 이끼색 통일 |
| 0807 | [Forest Nordic Tree Branch Wood Small](https://www.fab.com/listings/51dc8710-5012-46e5-b353-27d2c289ad1d) | S08 찢어진 이끼 가지 덩어리 | 큰 가지가 부러져 위로 솟은 1.62m 덩어리로 낮은 고사목과 구별된다. | 초록 이끼 완화; 돌출부 동선 밖 배치 |
| 0812 | [Juniper Branch](https://www.fab.com/listings/5a4d344b-a461-4dcb-919e-92757e371b6b) | S02 잘라 놓은 작은 원목 | 55cm의 양끝 절단면과 매끈한 적갈색 몸통이 공방 재료로 읽힌다. | 작업 원목 색과 맞춤; 실물 크기 유지 |
| 0816 | [Large Fallen Tree](https://www.fab.com/listings/54720a35-daa0-4860-97be-67badb43c739) | S08 숲 바깥 큰 곡선 가지 | 5.08m의 크게 휘어진 가지가 넓은 배경 실루엣 변화를 준다. | 통로 밖 배치; 색과 이끼 통일 |
| 0821 | [Lichen Stump](https://www.fab.com/listings/0922b2df-1054-4f19-8781-5a0bcd3801bb) | S02 뒤 벌목지·S08 가장자리 | 평평한 절단면과 뿌리·흙이 이어진 50cm급 밑동으로 벌목 흔적이 명확하다. | 흙 경계 매립; 어두운 수피 대비 완화 |
| 0823 | [Linden Branch](https://www.fab.com/listings/cd8746d9-4b34-4853-a81e-b53caa62c133) | S02 잘라 놓은 가지 재료 | 양끝이 잘린 밝은 가지에 짧은 갈래가 남아 소형 목공 재료로 읽힌다. | 목재색 통일; 85cm급 크기 유지 |
| 0832 | [Mossy Branch](https://www.fab.com/listings/5c66c34a-03d1-4845-a72a-4ee2b809443d) | S08 큰 곡선 이끼 가지 | 3.63m의 크게 솟은 갈래와 곡선이 낮은 고사목과 방향을 달리한다. | 이끼를 황갈색 중심으로; 길 옆 접지 |
| 0838 | [Mossy Pine Stump](https://www.fab.com/listings/cfa4e752-52ee-4a93-9a41-2256b921b155) | S08 작은 벌목 흔적 | 황갈색 침엽 바닥에 낮은 절단 밑동이 있어 계절감과 작업 흔적을 함께 준다. | 잘린 면의 초록 완화; 바닥 경계 혼합 |
| 0839 | [Mossy Stump](https://www.fab.com/listings/022c92d0-a0c5-4d85-baee-070b269d81d8) | S08 낮은 부러진 밑동 | 넓은 뿌리와 짧은 부러진 중앙으로 큰 형태가 명료하다. | 이끼색 통일; 열린 지면 매립 |
| 0848 | [Mossy Tree Log](https://www.fab.com/listings/a0514804-5e08-428f-94be-4f725ed07157) | S08 낮고 긴 썩은 줄기 | 약 5m의 넓게 벗겨진 갈색 목질과 소량 이끼가 경계 덩어리로 읽힌다. | 밝은 이끼 완화; 열린 밑면 매립 |
| 0851 | [Mossy Tree Stump](https://www.fab.com/listings/6c32e10b-e715-4910-93a1-6d8d2fb5323c) | S08 속 빈 큰 그루터기 | 넓은 속 빈 원통과 찢어진 가장자리가 부식된 큰 밑동으로 명확하다. | 녹색·흰색 대비 완화; 열린 밑면 매립 |
| 0858 | [Oak Tree Branch](https://www.fab.com/listings/c1994f5b-4d83-4909-846f-65d60c7c8f1e) | S08 넓게 뻗은 고사 가지 | 4.03m 몸통에서 긴 가는 갈래가 크게 뻗어 비대칭 실루엣을 만든다. | 길 바깥 배치; 갈래 충돌 단순화 |
| 0861 | [Old Stump](https://www.fab.com/listings/c6a2f3a4-f51e-4d50-886f-688a4d9c0dec) | S08 공방 가까운 오래된 벌목 밑동 | 넓은 절단면과 옆의 층진 버섯 같은 돌출이 오래된 작업 흔적을 준다. | 열린 바닥 매립; 절단면 암부 완화 |
| 0865 | [Old Tree Branch](https://www.fab.com/listings/42b08ba3-6986-4cdd-8feb-e97991888651) | S01 작은 비틀린 유목 | 35cm의 크게 꼬인 밝은 가지가 강안의 독특한 근경 소품이 된다. | 흰색 명도 낮추기; 반복 없이 소량 |
| 0869 | [Old Tree Branch](https://www.fab.com/listings/7a7a1c46-c45a-4932-90d5-00b30ae6988b) | S08 넓게 갈라진 고사목 | 1.66m의 넓은 Y형 목질과 찢어진 끝이 큰 바닥 실루엣을 만든다. | 밝은 목질 대비 완화; 접지 확인 |
| 0873 | [Old Tree Branch](https://www.fab.com/listings/a2c981ac-3555-4277-b9a8-1b0109b4cc99) | S08 속이 드러난 굵은 목편 | 큰 옹이와 넓은 곡선 내부가 보이는 1.47m 목재로 실루엣이 명료하다. | 과한 암부 완화; 길 바깥 배치 |
| 0875 | [Old Tree Branch](https://www.fab.com/listings/d37279f2-7d26-4f7a-b47c-6e7f567e6766) | S08 위로 갈라진 큰 가지 | 2.94m의 굵은 갈래가 입체적으로 뻗어 평평한 고사목과 구별된다. | 길 바깥 배치; 가지 충돌 단순화 |
| 0877 | [Old Tree Stump](https://www.fab.com/listings/cae3461c-107d-4d9f-8575-4d7177efd862) | S08 낮은 속 빈 그루터기 | 52cm급 높이에 넓게 썩은 내부와 이끼 테두리가 명료하다. | 열린 지면 경계 매립; 초록 이끼 완화 |
| 0881 | [Pine Bark Piece](https://www.fab.com/listings/1bee550d-c769-4dd9-bf32-7b6e9621f342) | S02 목재 가공 잔재 | 31cm 수피 한쪽에 매끈하게 드러난 면이 있어 외피와 가공 단면을 함께 보여준다. | 주황색 단면 완화; 원목색 통일 |
| 0887 | [Pine Tree Stump](https://www.fab.com/listings/331a242b-dc24-4cef-8d29-51fb203d2ba5) | S08 낮은 소나무 그루터기 | 82cm의 여러 갈래로 찢어진 상단과 침엽 바닥이 가을 숲에 적합하다. | 바닥 경계 매립; 수피 밝기 통일 |
| 0891 | [Pine Wood Debris](https://www.fab.com/listings/829d76ed-75db-40e6-8e12-516993fa3871) | S02 원목 옆 작은 부식 목재 | 29cm의 층층이 갈라진 황갈색 단면이 버려진 목재 조각으로 읽힌다. | 채도·미세 노멀 완화; 소량 |
| 0898 | [Rotten Tree Stump](https://www.fab.com/listings/93444d1d-28e9-468c-a01c-a611a05027ab) | S08 세로로 썩은 밑동 | 1.61m의 깊은 세로 홈과 기울어진 실루엣이 낮은 밑동과 대비된다. | 열린 바닥 매립; 날카로운 끝 동선 밖 |
| 0899 | [Rotten Tree Stump](https://www.fab.com/listings/cca5d700-3338-481c-8bdb-14913590a7b9) | S08 뿌리가 들린 부식 목재 | 2.36m의 큰 뿌리 갈래와 비스듬한 줄기가 자연 장벽의 포인트가 된다. | 이끼색 조정; 통로 바깥 접지 |
| 0902 | [Small Pine Cones](https://www.fab.com/listings/e905a3b1-2bbd-439f-b17c-dc9091f491d3) | S08 침엽수 아래 작은 솔방울 | 갈색·회색의 작은 열린 솔방울 변형이 보여 숲 바닥을 구체화한다. | 7cm급 유지; 개별 메시 수·색변형 제공 확인 |
| 0903 | [Spruce Tree Stump](https://www.fab.com/listings/90bb8e19-dc60-46c6-b407-db9b5aeb1ed2) | S08 껍질이 벗겨진 고사 줄기 | 1.89m 줄기의 밝은 목질과 거친 부러진 끝이 침엽수 고사목으로 읽힌다. | 밝기 완화; 열린 밑면 매립 |
| 0914 | [Tree Bark](https://www.fab.com/listings/b762bde2-9868-4741-8736-24faf582f707) | S01 강안의 갈라진 유목 편 | 38cm의 넓은 갈래와 탈색 목질이 작은 유목 실루엣 변화를 준다. | 흰색·검은 얼룩 대비 완화; 소량 |
| 0917 | [Tree Branch](https://www.fab.com/listings/13c5011f-9e4b-41ac-88e5-94678d0be965) | S08 숲길 옆 굽은 낙지 | 약 1.28m의 꺾인 실루엣과 부분 수피가 길 가장자리 선을 만들기 좋음 | 높은 끝을 길 반대로 향하고 갈색 명도 정리 |
| 0919 | [Tree Branch](https://www.fab.com/listings/3e4d78f4-c18a-4907-ab1b-6f81436367a4) | S01 나루 접근 둔치의 긴 떠밀린 가지 | 2.62m의 가는 가지와 국소 녹색 부착물이 수변 퇴적선에 적합 | 보행로 밖 배치하고 젖음 경계 조절 |
| 0923 | [Tree Branch](https://www.fab.com/listings/7309c3c0-65fe-4265-9a71-2c647aae0dff) | S08 입구 바깥 굽은 부후목 | 약 1m의 뚜렷한 L형과 찢긴 끝으로 낮은 자연 경계 조성 가능 | 직립 끝이 입구 시야를 가리지 않게 회전 |
| 0931 | [Tree Branch](https://www.fab.com/listings/c85f9575-90a2-4b66-8e36-1442bee59437) | S08 숲 가장자리 긴 잔가지 | 2.18m의 단순한 장대형과 작은 분기가 바닥 방향성을 읽히게 함 | 길과 평행 배치하고 충돌 단순화 검토 |
| 0944 | [Tree Debris](https://www.fab.com/listings/a9aba5bf-2461-4233-bce9-b17a50efdf40) | S08 입구 근경의 부후 낙지 | 54cm의 깊게 갈라진 긴 목편으로 바닥 재질 사이 강조점 가능 | 과한 홈 대비를 줄이고 풀 사이에 일부 매입 |
| 0948 | [Tree Debris](https://www.fab.com/listings/cd35cdc5-1ce5-45e5-96c4-2b180cc286cf) | S02 장작 손질 자리의 잘린 가지 | 29cm의 선명한 둥근 톱질면과 수피가 공방 작업 흔적에 적합 | 큰 장작과 함께 소량 배치 |
| 0958 | [Tree Debris Pack](https://www.fab.com/listings/06b13fb0-a2b6-4b01-9c50-7c83c5528bc0) | S02 공방 장작통 옆 잔가지 묶음 | 여러 길이의 가는 가지가 함께 제시되어 연료 준비 자리 구성에 유용 | 개별 메시 분리 여부 확인 후 실제 크기로 배치 |
| 0972 | [Bolete Mushrooms](https://www.fab.com/listings/6c750219-c6fb-437c-8db2-209c4e90ac8a) | S08 길가 뿌리 주변 황토색 버섯 군집 | 넓고 낮은 황토색 갓이 B안의 금빛 식생과 잘 어울림 | 실제 약 12cm 크기로 소량 군집 및 색 대비 정리 |
| 0974 | [Forest American Wild Mushroom Set 01](https://www.fab.com/listings/4a0ad23c-10a3-4132-931e-282834a5ee1b) | S08 낙엽 바닥의 적갈색 버섯 | 넓은 적갈색 갓과 흰 대의 여러 형태가 작은 색 포인트에 적합 | 보라 기운 줄이고 군집 밀도 제한 및 메시 구성 확인 |
| 0976 | [Forest American Wild Mushroom Set 03](https://www.fab.com/listings/768c1e3c-5a71-4f3c-a566-919bbf2e6331) | S08 나무 뿌리 옆 황갈색 버섯 군집 | 불규칙한 깔때기형 갓이 자연스러우며 따뜻한 바닥색과 연결됨 | 실측 군집 크기 유지 및 개별 메시 여부 확인 |
| 0978 | [Forest American Wild Mushroom Set 05](https://www.fab.com/listings/d451d7c2-7f78-4fcb-a300-8c82a6f21986) | S08 고사목에 붙는 선반형 버섯 | 둥글고 낮은 여러 형태와 황갈색 층이 고사목 표면 보강에 적합 | 나무와 접합하고 그룹 메시 구성 확인 |
| 0985 | [Forest American Wild Mushroom Single 07](https://www.fab.com/listings/d8c707b9-5d93-4944-b35a-8b1004469d0b) | S08 숲길 근경의 갈색 버섯 | 10cm의 둥근 짙은 갈색 갓과 굽은 대가 단순하고 읽기 좋음 | 작은 군집에 혼합하고 과도한 확대 금지 |
| 1006 | [Forest American Wild Mushroom Single 28](https://www.fab.com/listings/7d848f21-0eae-4087-a4d4-056cd0edb626) | S08 큰 고사목 옆면의 층상 버섯 | 31cm의 두툼한 층상 형태와 낮은 갈색 채도가 고사목 근경 포인트에 적합 | 부착면을 목재에 매입하고 동일 개체 반복 제한 |
| 1008 | [Forest Japanese Mushroom Mossy Mixed Small](https://www.fab.com/listings/cd3195e6-11d0-4d81-a1c1-0f5e2f17d04c) | S08 이끼 낀 고사목의 선반형 버섯 | 39cm의 넓고 어두운 층상 덩어리와 국소 이끼가 습한 뿌리 주변에 적합 | 열린 접합부를 목재에 묻고 과한 검은 대비 축소 |
| 1014 | [Scatter Mushroom Set](https://www.fab.com/listings/b487aa43-7c30-4fdb-952e-164691c326b4) | S08 부후목 주변 황갈색 버섯 | 23cm 안팎의 넓고 불규칙한 갓 여러 형태가 근경 군집에 적합 | 갓 광택과 검은 주름 대비 축소 및 메시 구성 확인 |
| 1018 | [Mossy Embankment](https://www.fab.com/listings/65c47533-5367-41d9-bc3b-ea02ea917f78) | S08 숲길 옆 낮은 이끼 흙턱 | 2.14m의 낮고 울퉁불퉁한 둔덕이 길과 숲 바닥 경계에 적합 | 열린 테두리 매입 및 이끼를 B안의 제한된 색으로 조절 |
| 1019 | [Mossy Embankment](https://www.fab.com/listings/73fbe762-647c-46ba-b834-d0bd11d2aa02) | S01 나루 접근로 바깥 둔덕 | 5.96m의 긴 이끼 덮인 흙턱과 노출 돌이 수변 높이차 구성에 유용 | 실측 지형에 맞춰 경계 매입하고 주 통로 폭 확보 |
| 1020 | [Mossy Embankment](https://www.fab.com/listings/dc18ad21-15ab-4966-a052-b4da3ed52fa1) | S08 입구 경사와 평지의 접합 | 1.77m의 낮은 흙 경사와 드문 이끼가 완만한 길 가장자리에 적합 | 열린 경계를 지형에 묻고 바닥 재질 블렌딩 |
| 1021 | [Basket Grass](https://www.fab.com/listings/e12c2428-6d95-4272-879a-c0aa6757193e) | S01 물가 위쪽 가는 풀 군집 | 방사형 가는 잎과 다양한 성숙 형태가 수변 가장자리 리듬에 적합 | 실측 미기재로 임포트 크기 확인 및 투명도·바람 검증 |
| 1022 | [Bilberry](https://www.fab.com/listings/0fe0b0f0-c39a-4162-808a-4aafea7a1d7b) | S08 입구 바깥 낮은 관목 | 작은 잎과 성긴 갈색 가지가 금빛 숲의 하층을 채우기 적합 | 실측 확인 및 잎 일부 황금색 조절 |
| 1024 | [Bog Bilberry](https://www.fab.com/listings/3b23a3ad-6d00-4355-86c8-e9f0c8622f39) | S01 접근 둔치와 S08 습한 그늘의 낮은 관목 | 둥근 작은 잎과 불규칙한 낮은 가지가 돌 사이 식생에 적합 | 실측 확인 및 청록 기운 절제 |
| 1025 | [Burr Clover](https://www.fab.com/listings/19610a51-2f08-46b2-8ba6-bd34012c6426) | S02 공방 앞마당 흙길 가장자리 | 땅에 낮게 퍼지는 작은 잎과 가는 줄기가 생활 공간 가장자리 잡초에 적합 | 실측 확인 및 작업 동선에 밀집 금지 |
| 1029 | [Clover Varieties](https://www.fab.com/listings/8747f1bc-1309-45f1-bf82-8d82338e9e61) | S02 공방 앞마당의 낮은 지피 군집 | 세 갈래 작은 잎이 낮고 연속된 덩어리를 이루어 흙길 경계 채움에 적합 | 실측 확인 및 가장자리만 성기게 배치 |
| 1030 | [Cock's-foot Grass](https://www.fab.com/listings/237bfa58-1039-4835-8970-be9505d47e07) | S08 햇빛 드는 숲 가장자리 마른 풀 | 성긴 황갈색 이삭과 가는 잎이 B안 금빛 식생과 잘 연결됨 | 크기 확인 및 이삭 투명도·바람 점검 |
| 1031 | [Crowberry](https://www.fab.com/listings/011b1a56-1e8a-484d-9526-84619b35d666) | S08 바위 사이 낮은 관목 | 작은 좁은 잎이 붙은 가지가 낮고 촘촘한 덩어리를 만들어 바위 접합에 적합 | 실측 확인 및 녹색 채도 조절 |
| 1033 | [Dead Leaves](https://www.fab.com/listings/18413375-db4d-4dc2-8889-2b6dfc4f0b82) | S01 나루 접근로 가장자리 낙엽 | 길쭉한 황갈색 낙엽이 수변 퇴적선과 마른 흙길에 적합 | 실측 및 카드 경계 확인하고 젖음은 별도 조절 |
| 1034 | [Dead Leaves](https://www.fab.com/listings/1b8a6ba2-0883-468c-8bdf-b46b93babe59) | S08 숲 입구 바닥 낙엽 군집 | 넓고 작은 잎의 녹색·갈색 혼합이 금빛 숲 바닥 변주에 유용 | 녹색 일부를 황토색으로 정리 및 지면 접합 |
| 1036 | [Downy Willow](https://www.fab.com/listings/0e466407-d473-41e2-90ff-f6ff9275d73c) | S01 접근 둔치 바깥 관목 | 회녹색 잎과 여러 높이의 가지 덩어리가 수변 실루엣 구성에 적합 | 실측 확인 및 나루 진입 시야 확보 |
| 1038 | [Dwarf Willow](https://www.fab.com/listings/a5a85500-be52-4c50-8697-3c17b9a59dc3) | S08 뿌리·돌 사이 낮은 관목 | 낮게 퍼지는 가지와 둥근 잎이 바위 밑 틈을 자연스럽게 덮음 | 실측 확인 및 붉은 잎 비율 절제 |
| 1040 | [English Ivy](https://www.fab.com/listings/3b14e8ce-d4fe-4efa-af61-16335108b36f) | S02 공방 기단 한쪽의 낮은 덩굴 | 작은 밝은 잎이 연결된 가로형·군집형 덩굴로 생활 건물 가장자리 보강 가능 | 면적을 제한하고 벽·지면 접합 및 크기 확인 |
| 1043 | [Grass](https://www.fab.com/listings/5de49921-4107-4c05-aa2a-b98e6035585e) | S08 햇빛 드는 입구의 금빛 풀 | 굵고 밝은 황금색 이삭과 마른 잎이 B안 색과 형태에 잘 맞음 | 크기 확인 후 길 가장자리 군집 및 투명도 점검 |
| 1044 | [Grass](https://www.fab.com/listings/d6846008-fe3a-474b-9bba-85f7a174ae54) | S01 둔치의 녹색 이삭풀 | 초록 잎과 성긴 직립 이삭이 물가에서 마른 땅으로 이어지는 층에 적합 | 실측 및 바람 확인하고 포화도 절제 |
| 1046 | [Grass Clumps](https://www.fab.com/listings/3818b256-85ec-4c6c-9dcd-596f9ae56bbd) | S02 공방 기단·흙길 틈의 짧은 풀 | 짧은 녹색 잎과 불규칙한 군집 경계가 생활 공간 바닥에 적합 | 실측 확인하고 작업로 중앙은 비움 |
| 1052 | [Reed Grass](https://www.fab.com/listings/7be376a0-f032-4e45-8c6b-9d3ee80b5fb6) | S01 나루 옆 둔치의 이삭풀 | 여러 높이의 연한 갈색 이삭과 녹색 하부가 수변 가장자리 구성에 적합 | 실측 확인 후 배 접안과 접근 시야 확보 |
| 1054 | [Rough Meadow Grass](https://www.fab.com/listings/82b4a272-5e9a-4113-a393-e513772da73f) | S08 숲길 가장자리의 성긴 이삭풀 | 가늘고 길게 올라온 밝은 이삭과 낮은 잎 덩어리가 입구 리듬에 적합 | 실측 확인 및 황갈색으로 일부 변주 |
| 1057 | [Swamp Grass](https://www.fab.com/listings/528ba6d3-d7af-4287-804c-41a03664cd11) | S01 물선 위의 성긴 습지 풀 | 길게 휘는 가는 잎과 마른 잎 혼합이 물가 발치에 적합 | 실측 확인하고 물선에 맞춰 뿌리 매입 |
| 1062 | [Toad Rush](https://www.fab.com/listings/28b1be7e-9524-4548-8fff-0b3ca40b6152) | S01 둔치 위 작은 이삭 군집 | 촘촘한 작은 종자와 낮은 갈색 줄기가 수변과 흙길 사이 채움에 적합 | 실측 미기재로 크기 확인 및 밀도 절제 |
| 1067 | [Wild Grass](https://www.fab.com/listings/50d9a417-73ed-4132-9421-6be3d4f7432e) | S02 공방 앞마당 가장자리 자연 풀 군집 | 녹색·마른 잎이 섞인 넓고 낮은 덩어리가 흙길과 기단 사이 연결에 적합 | 실측 확인 및 작업 동선 중앙은 비움 |
| 1088 | [Cave African Ledge Muddy Stone Small](https://www.fab.com/listings/18536248-0096-48e5-a603-0c20450b512a) | S01 얕은 수변 바닥의 낮은 흙·돌 경계 | 2.35m의 얇고 불규칙한 판과 둔한 회갈색이 자연스러운 경계에 적합 | 열린 가장자리 매입 및 물선 젖음 블렌딩 |
| 1091 | [Cave African Ledge Plain Stone Medium 02](https://www.fab.com/listings/347be2a8-87bf-4e0d-8abb-275807f85d2c) | S01 나루 접근 둔치의 평평한 턱 | 4.37m의 얇은 판형 지형과 갈라진 단부가 낮은 수변 단차에 적합 | 황갈색을 주변 흙과 맞추고 열린 경계 매입 |
| 1093 | [Cave African Ledge Plain Stone Medium 04](https://www.fab.com/listings/cbb6d722-f6ea-49d4-9f5c-828c496ed423) | S08 입구 바깥 지면 노출 암반 | 3.52m의 낮고 비대칭인 회갈색 돌과 얕은 균열이 길 가장자리에 적합 | 열린 바닥 매입하고 과한 얼룩 대비 축소 |
| 1095 | [Cave African Ledge Plain Stone Small 01](https://www.fab.com/listings/6077af97-c4d3-4d12-9cd2-e328f32714e1) | S02 공방 앞마당 외곽의 자연 돌턱 | 1.6m의 작은 평평한 돌판과 둔한 옆면이 생활 공간 경계에 적합 | 열린 뒤쪽 매입 및 주변 회색 암석과 명도 통일 |
| 1106 | [Cave African Rock Eroded Stone Small 05](https://www.fab.com/listings/3636495f-9c4e-4114-bc70-ca9116210ee7) | S01 물선 근처 작은 회색 돌 | 26cm의 낮고 불규칙한 회색 돌과 작은 홈이 수변 자갈 사이 변주에 적합 | 검은 홈 대비를 줄이고 일부 매입 |
| 1115 | [Cave African Rock Muddy Stone Small 04](https://www.fab.com/listings/1527d437-07ea-4744-a956-ba5a94d3f148) | S01 물선 주변 낮은 돌 | 62cm의 낮고 길쭉한 회색 돌과 흙 덮인 상단이 수변 혼합 바닥에 적합 | 흙색을 주변과 맞추고 부분 매입 |
| 1128 | [Cave African Rock Plain Stone Small 13](https://www.fab.com/listings/ab4d1627-c7bb-4d5d-a8eb-775b9eede8a6) | S02 공방 앞마당 자연 돌판 | 1.13m의 평평한 윗면과 자연스럽게 부서진 단부가 작은 바닥 포인트에 적합 | 주변 회색과 명도 통일 및 열린 면 매입 |
| 1133 | [Cobble and Wood Pack](https://www.fab.com/listings/14f15af0-1caf-4399-948b-232c32664138) | S01 나루 접근 둔치의 자갈·유목 잔해 | 작은 둥근 회색 돌과 갈색 목편 조합이 수변 퇴적 흔적에 적합 | 표기 15cm 안팎 크기 유지 및 개별 메시 구성 확인 |
| 1140 | [Cobblestone Pack](https://www.fab.com/listings/40cccaea-1179-4102-a561-c235b24d4db0) | S02 공방 문턱 앞 좁은 돌포장 | 둥근 모서리의 작은 회갈색 포석 여러 형태가 생활 공간의 국소 포장에 적합 | 개별 메시 확인 및 약 10cm 크기 유지하며 넓은 도로 포장은 피함 |
| 1143 | [Cracked Rock](https://www.fab.com/listings/2aa64b21-36f3-4f9f-b523-e70d9126106f) | S08 입구 바깥 회색 바위 | 1.31m의 둔한 실루엣과 큰 균열이 B안의 명료한 암석 형태에 적합 | 붉은 얼룩 절제 및 열린 밑면 매입 |
| 1146 | [Cracked Stone](https://www.fab.com/listings/42ceca7f-f5e3-4bbd-953e-e6ea7efbbf6a) | S08 숲 입구 측면의 균열 바위 | 1.52m의 큰 덩어리와 명확한 균열이 통로 바깥 실루엣 형성에 적합 | 균열 검정 대비 절제 및 열린 밑면 매입 |
| 1147 | [Eroded Rocky Ground](https://www.fab.com/listings/fe808d77-d23b-4993-bfd3-63bedccc7f13) | S01 둔치의 노출 암반 바닥 | 7.25m의 넓고 낮은 회색 침식면이 수변 자연 바닥에 적합 | 지형 방향에 맞추고 열린 경계 매입 및 물선 재질 조절 |
| 1148 | [Flat Rock](https://www.fab.com/listings/e3eb7748-5c01-416d-9d68-a0ac7bac9b77) | S08 입구 발치의 낮은 이끼 바위 | 1.3m의 평평하고 둥근 회색 암석과 제한된 이끼가 B안에 적합 | 이끼 채도 조절 및 열린 밑면 매입 |
| 1149 | [Forest American Ground Mossy Mixed Large](https://www.fab.com/listings/1db745cc-c066-4d0a-af27-3e693d90be04) | S08 뿌리 사이 낮은 이끼 흙바닥 | 1.99m의 낮고 불규칙한 흙판이 길과 숲 바닥의 접합에 적합 | 가장자리 매입 및 이끼색 통일 |
| 1152 | [Forest American Ground Swamp Mixed Medium 01](https://www.fab.com/listings/d5c72088-88dc-4903-a849-cbb9324dcca4) | S08 숲 입구 바깥 뿌리 섞인 흙턱 | 3.51m의 낙엽·뿌리·흙 혼합 면이 길 주변의 자연스러운 층을 만듦 | 주 통로 밖 배치하고 지형 높이와 접합 |
| 1153 | [Forest American Ground Swamp Mixed Medium 02](https://www.fab.com/listings/a164f424-3923-4f6b-8720-7c4358152534) | S08 길 옆 낮은 흙둔덕 | 2.2m의 둔한 흙덩어리와 하부 이끼가 길 경계 구성에 적합 | 열린 뒤쪽 매입 및 이끼색 통일 |
| 1154 | [Forest American Ground Swamp Mixed Medium 03](https://www.fab.com/listings/9818c7b3-f06c-493b-b185-169126c54761) | S01 접근로 옆 좁은 흙·뿌리 경계 | 2.04m의 길고 얇은 흙턱이 보행로 바깥 수변 경계를 따라 배치하기 좋음 | 열린 경계 매입하고 물선 젖음 조절 |
| 1156 | [Forest American Ground Swamp Mossy Medium](https://www.fab.com/listings/c26f7942-3451-4957-b7b6-c9d0ceac468d) | S08 큰 바위·뿌리 밑 작은 이끼 둔덕 | 97cm의 불규칙한 이끼와 낙엽 덩어리가 근경 접합 틈을 가리기 좋음 | 녹색 채도를 낮추고 열린 가장자리 매입 |
| 1157 | [Forest American Rock Assembly Mixed Large](https://www.fab.com/listings/2c0386a8-5924-43cd-8720-4819194d02a4) | S08 입구 바깥 고사목·바위 접합 | 2.42m의 낮은 균열 바위와 걸친 목재가 자연스러운 숲 경계 구성에 유용 | 열린 경계 매입 및 목재가 길로 돌출하지 않게 배치 |
| 1158 | [Forest American Rock Boulder Stone Large 01](https://www.fab.com/listings/0a0f7768-e048-4437-ae93-b9c74d047957) | S08 입구 측면 큰 회색 바위 | 2.73m의 큰 균열과 넓은 덩어리가 B안의 명료한 바위 실루엣에 적합 | 열린 밑면 매입 및 낙엽색 통일 |
| 1160 | [Forest American Rock Boulder Stone Medium 01](https://www.fab.com/listings/fdf6e1a5-a504-4bc6-8fe7-32e5bf08c90e) | S01 둔치에 낮게 드러난 암반띠 | 2.99m의 길고 얇은 바위와 분절된 턱이 수변 경계에 적합 | 열린 가장자리 매입 및 밝기 통일 |
| 1162 | [Forest American Rock Boulder Stone Medium 03](https://www.fab.com/listings/3a48e881-fc2a-4a2c-9572-49499ce82014) | S08 숲길 발치의 낮은 노출 암반 | 2.69m의 얇고 긴 회색 돌과 낙엽 가장자리가 길 바닥 접합에 적합 | 열린 가장자리 매입 및 낙엽색 통일 |
| 1167 | [Forest American Rock Cluster Stone Medium](https://www.fab.com/listings/38bd35a5-4268-4d9b-89be-38681fc865e3) | S08 입구 한쪽의 분리된 바위 군집 | 2.13m의 세로 회색 바위와 낮은 조각이 입구 측면 구성에 적합 | 열린 경계 매입 및 통로를 좁히지 않게 배치 |
| 1169 | [Forest American Rock Flat Stone Medium 01](https://www.fab.com/listings/38786fb9-2131-4a01-b7d4-4123965029c2) | S01 나루 접근로 바깥 넓은 암반 바닥 | 5.25m의 완만한 평면과 큰 균열이 흙·자갈과 섞인 둔치에 적합 | 열린 경계 매입 및 주변 흙과 블렌딩 |
| 1172 | [Forest Boulder](https://www.fab.com/listings/6e49efda-c552-4f11-b677-c60a7754e266) | S01 둔치의 길쭉한 둥근 바위 | 1.36m의 단순한 긴 덩어리와 둔한 면이 수변 중형 암석에 적합 | 분홍 기운을 회갈색으로 조절 |
| 1173 | [Forest Boulder](https://www.fab.com/listings/97f473d2-8ef8-4414-a554-db85f3f1d911) | S02 공방 앞마당 외곽 자연석 | 79cm의 둥글고 단순한 덩어리가 작은 경계석으로 적합 | 따뜻한 회색 명도 통일 및 부분 매입 |
| 1175 | [Forest Japanese Ground Cluster Mixed Medium 01](https://www.fab.com/listings/66f7be72-b8df-460f-af94-f90523f0dade) | S08 숲 진입부의 뿌리·낙엽 바닥 | 3.19m의 성긴 뿌리와 갈색 낙엽 혼합 면이 길 바깥 접합에 적합 | 열린 경계 매입 및 큰 뿌리 위 충돌 확인 |
| 1176 | [Forest Japanese Ground Cluster Mixed Medium 02](https://www.fab.com/listings/29b6cc7e-48b6-460a-9413-df154bbb7543) | S08 입구 옆 습한 뿌리·이끼 돌 바닥 | 2.75m의 뿌리와 제한된 이끼 돌이 그늘진 경계 구성에 유용 | 이끼 채도 축소 및 열린 경계 매입 |
| 1178 | [Forest Japanese Ground Cluster Mixed Medium 04](https://www.fab.com/listings/a0f12e77-5267-40e3-983b-007ab70c11a3) | S08 숲 안쪽 큰 나무 밑 뿌리 바닥 | 2.85m의 굵은 뿌리가 방사형으로 퍼져 수목 밑 연결에 적합 | 수목 밑동과 연결하고 붉은 낙엽 비율 절제 |
| 1180 | [Forest Japanese Ground Ledge Mixed Medium 01](https://www.fab.com/listings/b60e7b1a-2075-4038-b897-aa9822f29817) | S08 길 옆 넓은 낙엽 흙턱 | 4.72m의 완만한 흙턱과 드문 이끼가 길의 높이 차를 자연스럽게 만듦 | 열린 뒷면 매입 및 기존 지도 지형 높이와 접합 |
| 1182 | [Forest Japanese Ground Ledge Mixed Medium 03](https://www.fab.com/listings/477df80b-b994-4aab-a524-8ca230008d11) | S08 숲길 측면의 긴 뿌리·돌 턱 | 4.54m의 낮은 뿌리와 돌이 연결된 턱이 경사 가장자리 구성에 적합 | 녹색 채도 조절 및 열린 경계 매입 |
| 1184 | [Forest Japanese Rock Cluster Mixed Medium 02](https://www.fab.com/listings/af76dcf6-821d-402e-a018-e0c75f5f84d7) | S08 입구 발치의 이끼 돌 군집 | 1.88m의 낮은 돌과 낙엽 바닥이 뿌리 주변 접합에 적합 | 이끼 면적과 녹색 채도 줄이고 경계 매입 |
| 1188 | [Forest Japanese Rock Cluster Stone Large 03](https://www.fab.com/listings/0eef5a03-8877-47de-a719-c9ced7759f29) | S08 입구 측면 낮고 넓은 이끼 바위 | 2.16m의 평평한 큰 면과 낮은 채도 이끼가 B안의 큰 형태에 적합 | 이끼 면적 절제 및 지면에 부분 매입 |
| 1190 | [Forest Japanese Rock Cluster Stone Medium 02](https://www.fab.com/listings/596c0ca1-cee7-4608-a05d-151ea5e05df0) | S08 숲 안쪽 뿌리 섞인 바위턱 | 2.91m의 낮은 돌·흙·뿌리 덩어리가 지면과 큰 바위의 접합에 적합 | 붉은 흙과 녹색 이끼를 B안으로 통일 |
| 1191 | [Forest Japanese Rock Cluster Stone Medium 03](https://www.fab.com/listings/efef18b3-c6fa-411b-b155-9b5729c4be88) | S01 나루 물선 위 자갈·이끼 돌 바닥 | 3.27m의 평평한 자갈면과 가장자리 돌이 자연 둔치 바닥에 적합 | 열린 경계 매입 및 이끼 채도·젖음 조절 |
| 1192 | [Forest Japanese Rock Cluster Stone Medium 04](https://www.fab.com/listings/e0c3500f-255b-49c1-85ac-19c8fbe9c29a) | S01 접근 둔치의 작은 돌 군집 | 2.11m의 서로 다른 크기 돌과 자갈이 물가 옆 경계에 적합 | 밝은 자갈과 이끼 대비 축소 및 열린 면 매입 |
| 1197 | [Forest Japanese Rock Cluster Stone Small 03](https://www.fab.com/listings/11827d11-49bb-4696-ab1a-dc1fb9750074) | S08 숲 입구의 금빛 낙엽·돌 바닥 | 2.72m의 낮은 돌과 붉고 황갈색인 낙엽이 B안 바닥색에 적합 | 붉은색 비율 절제 및 열린 가장자리 매입 |
| 1199 | [Forest Japanese Rock Ledge Mixed Large](https://www.fab.com/listings/d00b00a1-9728-4900-b020-02b2d0251377) | S08 경사지 바깥 긴 돌·뿌리 턱 | 3.85m의 낮고 긴 분절된 암반이 숲길 바깥 경계 구성에 적합 | 황색과 이끼 채도 축소 및 열린 뒤쪽 매입 |
| 1201 | [Forest Japanese Rock Ledge Mixed Medium 02](https://www.fab.com/listings/3f9a4635-033d-4699-bdd9-fdf812a1a02f) | S01 둔치 바깥 좁은 이끼 암반띠 | 2.55m의 얇고 긴 돌과 낙엽 가장자리가 물가 위 경계에 적합 | 열린 면 매입 및 물선에 맞춘 젖음 조절 |
| 1204 | [Forest Japanese Rock Ledge Stone Medium 01](https://www.fab.com/listings/9e21c961-c467-4b84-b75a-e2600c30571e) | S08 숲 내부의 낮은 절벽형 경계 | 4.85m의 넓고 평평한 상단과 큰 균열이 명료한 바위 덩어리로 적합 | 입구 바로 앞은 피하고 회색 명도와 지형 접합 조절 |
| 1205 | [Forest Japanese Rock Ledge Stone Medium 02](https://www.fab.com/listings/0328e019-88f4-441c-a52d-c81507212ed7) | S08 숲 내부 바위턱 경계 | 3.09m의 큰 세로 균열과 평평한 상단이 명료한 암반 덩어리로 적합 | 입구 시야 밖 배치 및 회색 명도 통일 |
| 1208 | [Forest Japanese Rock Ledge Stone Medium 05](https://www.fab.com/listings/6ef29f82-6f5a-49b5-a0bc-e47850063fb4) | S08 숲 내부 낮은 암반턱 | 4.75m의 넓고 낮은 층상 바위와 제한된 이끼가 배경 경계에 적합 | 열린 면 매입 및 길 시야 확보 |
| 1214 | [Forest Japanese Rock Plain Stone Large 05](https://www.fab.com/listings/78932228-804f-4521-a12c-4a7fce413a99) | S08 숲길 바깥 낮고 긴 바위 | 3.78m의 평평한 상단과 낮은 이끼 경계가 길 측면에 적합 | 열린 밑면 매입 및 이끼 채도 통일 |
| 1216 | [Forest Japanese Rock Plain Stone Large 07](https://www.fab.com/listings/9a998356-7ccb-4c23-ab3e-08ddb032001f) | S01 접근 둔치의 낮은 긴 바위 | 2.31m의 넓은 면과 낮은 채도의 이끼가 수변 경계에 적합 | 갈색 단면을 회색과 통일하고 물선 접합 |
| 1217 | [Forest Japanese Rock Plain Stone Medium 01](https://www.fab.com/listings/33598285-b202-4342-aaf0-bc91a49765b8) | S08 숲 안쪽 낮은 층상 바위 | 2.85m의 큰 계단형 덩어리와 얕은 높이가 배경 지면 경계에 적합 | 수평층 대비 절제 및 통로 밖 배치 |
| 1238 | [Forest Mediterranean Rock Assembly Stone Medium 01](https://www.fab.com/listings/10833402-1ff5-40ff-b359-952ffbc7f7d0) | S08 숲 안쪽 낮은 바위턱 | 4.01m의 큰 회색 덩어리와 불규칙한 균열이 숲 배경 경계에 적합 | 밝은 면 대비 절제 및 지면 접합 |
| 1239 | [Forest Mediterranean Rock Assembly Stone Medium 02](https://www.fab.com/listings/c0a9bf90-005f-4702-b352-f8de20db80b5) | S08 숲 입구 바깥 돌·흙 혼합 지면 | 3.11m의 낮은 회색 돌과 흙 연결 면이 큰 암석 발치에 적합 | 열린 경계 매입하고 흙에 낙엽 혼합 |
| 1241 | [Forest Mediterranean Rock Assembly Stone Medium 04](https://www.fab.com/listings/52632e46-52ca-42ac-8fcc-c473dbce0157) | S08 길 옆 낮고 긴 바위띠 | 2.56m의 분절된 낮은 돌과 흙 가장자리가 길 경계에 적합 | 주변 회색 명도 통일 및 부분 매입 |
| 1243 | [Forest Mediterranean Rock Assembly Stone Medium 06](https://www.fab.com/listings/bbdf60e5-3327-4265-9f5d-ad087dd16368) | S08 뿌리 옆 작은 이끼 바위 | 1.56m의 낮고 둔한 회색 돌과 작은 이끼가 근경 접합에 적합 | 구멍 대비 축소 및 열린 밑면 매입 |
| 1246 | [Forest Mediterranean Rock Boulder Stone Large 02](https://www.fab.com/listings/334b9e9c-451b-4cf3-97b1-3446727367db) | S08 숲길 바깥 갈라진 중형 바위 | 2.94m의 큰 면과 홈에 쌓인 흙이 자연스러운 지면 경계에 적합 | 밝기 통일 및 열린 면 매입 |
| 1247 | [Forest Mediterranean Rock Boulder Stone Large 03](https://www.fab.com/listings/4e49ac2d-f3df-4063-a689-92cb6e61ba2c) | S08 입구 한쪽 세로 바위 | 2.24m의 단순한 세로 덩어리와 큰 균열이 입구 프레임에 적합 | 열린 밑면 매입하고 통로 폭 확보 |
| 1249 | [Forest Mediterranean Rock Boulder Stone Medium 02](https://www.fab.com/listings/9aab144e-9f27-40f0-bd91-6392bbf2e5ec) | S01 둔치의 갈라진 낮은 돌 | 1.57m의 둘로 갈라진 낮은 회색 형태가 수변 중형 암석 변주에 적합 | 열린 면 매입 및 물선 젖음 조절 |
| 1250 | [Forest Mediterranean Rock Boulder Stone Medium 03](https://www.fab.com/listings/5c6e327a-d7e9-49ef-b652-e1e57ba2dbe9) | S02 공방 바깥 자연 경계석 | 1.86m의 둔하고 넓은 단순 형태가 생활 공간 주변 돌에 적합 | 밝기를 낮추고 일부 지면 매입 |
| 1259 | [Forest Mediterranean Rock Boulder Stone Medium 12](https://www.fab.com/listings/7ecbacc7-7946-493a-948d-7fe48fb66ccc) | S01 둔치의 작은 각진 회색 돌 | 56cm의 명료한 큰 면과 낮은 요철이 수변 돌 군집 변주에 적합 | 밝은 표면을 주변 회색과 통일 |
| 1260 | [Forest Mediterranean Rock Boulder Stone Medium 13](https://www.fab.com/listings/d3a6e35b-75be-44e0-97bb-1402f29fd74b) | S08 뿌리 옆 낮은 돌·낙엽 패치 | 1.43m의 낮게 분리된 돌과 낙엽 접합면이 바닥 틈 채움에 유용 | 열린 경계 매입 및 낙엽색 통일 |
| 1267 | [Forest Mediterranean Rock Boulder Stone Small 07](https://www.fab.com/listings/6e037b06-bcf9-4395-87cb-59ff186421e9) | S02 공방 바깥 작은 경계석 | 53cm의 둥근 큰 면과 자연스러운 깨짐이 낮은 생활 공간 경계에 적합 | 주변 회색과 밝기 통일 및 부분 매입 |
| 1277 | [Forest Mediterranean Rock Boulder Stone Small 17](https://www.fab.com/listings/da13474a-da07-4bf9-a6dc-0d66aa4e38de) | S02 공방 앞마당 가장자리 자연 돌판 | 65cm의 낮고 평평한 큰 면과 둔한 모서리가 작은 경계석에 적합 | 부분 매입 및 회색 명도 통일 |
| 1290 | [Forest Mediterranean Rock Cluster Stone Medium 01](https://www.fab.com/listings/c8665aa1-0c71-4e07-a4f1-bae4c88c083d) | S08 입구 바깥 분리된 두 바위 | 2.19m의 서로 다른 큰 면과 틈이 입구 측면 형태를 구성하기 좋음 | 열린 경계 매입하고 흰색 명도 조절 |
| 1292 | [Forest Mediterranean Rock Ledge Stone Medium 01](https://www.fab.com/listings/7acaa309-0ff6-49e1-9f97-cb1b7c3e18bf) | S08 숲 내부 흙 덮인 바위턱 | 5.17m의 평평한 흙 상단과 큰 암석 덩어리가 지면 경계에 적합 | 열린 뒤쪽 매입 및 어두운 갈색을 주변과 통일 |
| 1294 | [Forest Mediterranean Rock Ledge Stone Medium 03](https://www.fab.com/listings/6d0c3880-190b-4a17-a4fc-07285deeb3bf) | S08 숲길 바깥 낮은 바위턱 | 4.13m의 큰 면과 흙 상단·국소 이끼가 자연 경계에 적합 | 열린 뒤쪽 매입 및 길 시야 확보 |
| 1298 | [Forest Mediterranean Rock Mossy Stone Medium 02](https://www.fab.com/listings/fcd372e9-08d7-4c2a-99be-93cc38c6c55a) | S08 큰 뿌리 발치의 낮은 회색 돌군 | 1.24m의 갈라진 큰 돌과 낮은 이끼가 근경 접합에 적합 | 열린 경계 매입하고 이끼색 통일 |
| 1312 | [Forest Mediterranean Rock Mossy Stone Small 07](https://www.fab.com/listings/bfb37442-77b4-4a6e-8505-14748e845ed4) | S02 공방 외곽 낮은 자연 돌 | 84cm의 넓고 평평한 면과 부분 이끼가 생활 공간 경계에 적합 | 밝기 통일 및 일부 지면 매입 |
| 1314 | [Forest Nordic Rock Boulder Stone Large 02](https://www.fab.com/listings/59f56dd5-ee67-462e-b17b-306f50377472) | S01 먼 강둑의 낮은 회색 암반 | 8.78m의 낮고 둔한 회색 덩어리와 큰 균열이 강둑 배경에 적합 | 근경과 구분해 배치하고 열린 경계 매입 |
| 1319 | [Forest Nordic Rock Boulder Stone Medium 02](https://www.fab.com/listings/aff86ea1-6c5b-473e-abab-0f5725b7ad5e) | S01 먼 강둑의 낮고 긴 암반띠 | 9.53m의 얕고 길게 이어진 큰 면이 강둑 수평선 구성에 적합 | 황색 완화 및 물선과 열린 경계 접합 |
| 1321 | [Forest Nordic Rock Boulder Stone Medium 04](https://www.fab.com/listings/2a9dc3ff-a0ed-444c-8b13-9d4c91ac21b5) | S08 숲 내부 낮은 회색 암반 경계 | 7.89m의 명료한 큰 균열과 낮은 덩어리가 숲 뒤쪽 지면에 적합 | 열린 면 매입 및 입구 시야 밖 배치 |
| 1325 | [Forest Nordic Rock Mossy Stone Small 01](https://www.fab.com/listings/116f8f78-4d17-4762-9019-ab8f839493ae) | S01 나루 둔치의 둥근 회색 돌 | 1.21m의 둔한 큰 면과 절제된 이끼가 수변 중형 돌에 적합 | 붉은 얼룩 완화 및 부분 매입 |
| 1327 | [Forest Nordic Rock Mossy Stone Small 03](https://www.fab.com/listings/da5c25d1-5bab-4d9a-baaf-3e935ef89a51) | S02 공방 바깥 낮은 경계석 | 1.07m의 얇고 둥근 돌이 동선을 과하게 가리지 않고 가장자리 구성 가능 | 황색 완화 및 부분 매입 |
| 1329 | [Forest Nordic Rock Mossy Stone Small 05](https://www.fab.com/listings/7ada9da9-3729-4ff4-b743-2d7978f08851) | S08 입구 측면의 균열 바위 | 1.58m의 둥근 회색 덩어리와 한 줄 큰 균열이 B안 형태에 적합 | 흰 얼룩 대비 축소 및 통로 밖 배치 |
| 1332 | [Forest Nordic Rock Mossy Stone Small 08](https://www.fab.com/listings/ec777f94-bd21-445b-b738-af8262a96e2f) | S08 뿌리 옆 낮은 이끼 둔덕 | 1.9m의 낮은 흙·돌 덩어리와 국소 이끼가 숲 바닥 접합에 적합 | 이끼 면적과 녹색 채도 조절 및 열린 경계 매입 |
| 1333 | [Forest Rock](https://www.fab.com/listings/188e95eb-936f-4d3d-9021-9ba25bcdd03b) | S02 공방 외곽 자연 경계 바위 | 1.22m의 큰 회색 면과 절제된 균열이 생활 공간 주변에 적합 | 밝기 통일 및 부분 매입 |
| 1334 | [Forest Rock Formation](https://www.fab.com/listings/5896767e-ee91-41e5-8f97-28198c5911a2) | S01 나루 접근 둔치의 낮은 노출 암반 | 6.6m의 큰 판과 명료한 균열이 수변 바닥의 수평 형태에 적합 | 황색 완화 및 열린 경계 매입과 물선 블렌딩 |
| 1336 | [Forest Rock Formation](https://www.fab.com/listings/8b09cc62-a06e-4659-a709-1d75587ff1ea) | S08 숲 입구 바깥 낮은 분절 암반 | 4.4m의 얇은 판과 큰 분절이 길 가장자리의 명료한 덩어리에 적합 | 열린 경계 매입 및 주 통로 평탄성 확인 |
| 1337 | [Forest Rock Formation](https://www.fab.com/listings/963c53cf-7be2-4cde-8f73-dbd4bdc2482d) | S01 나루 접근로 옆 암반·돌 바닥 | 5.8m의 낮은 회색 판과 작은 분리 돌이 자연스러운 둔치 구성에 적합 | 열린 경계 매입하고 물선 재질 조절 |
| 1338 | [Forest Rock Formation](https://www.fab.com/listings/982d2144-5917-4b3f-abb0-89d474bee276) | S08 길 옆 좁은 암반띠 | 3.27m의 낮고 길게 이어진 바위와 작은 파편이 길 경계에 적합 | 열린 경계 매입 및 작은 돌의 보행 충돌 검토 |
| 1339 | [Forest Rock Shelf](https://www.fab.com/listings/00748ca0-8de3-45c6-a25c-2e75cd7ac3da) | S02 앞마당 바깥 넓은 자연 돌판 | 3.08m의 넓고 낮은 큰 면이 작업 공간 외곽 단차에 적합 | 지면에 부분 매입하고 열린 면 숨김 |
| 1342 | [Forest Rock Shelf](https://www.fab.com/listings/59c92552-49eb-4000-835e-a3b86fadde06) | S01 물선 위 낮은 작은 암반 | 1.86m의 낮고 불규칙한 둔한 돌판이 수변 접합 틈에 적합 | 열린 가장자리 매입 및 젖음 조절 |
| 1345 | [Forest Rock Slab](https://www.fab.com/listings/89319c20-7b3b-44eb-9134-0d858e71d682) | S01 먼 둔치의 길고 낮은 회색 판 | 7.14m의 넓은 분절 면과 낮은 높이가 강둑 수평 암반에 적합 | 열린 경계 매입하고 물선과 지형 연결 |
| 1350 | [Forest Rocky Ground](https://www.fab.com/listings/976486ee-3be9-4c78-8599-e6a5104423f6) | S01 물선 위 흙·돌 혼합 바닥 | 3.45m의 둥근 돌과 낮은 흙면이 자연 둔치 구성에 적합 | 갈색을 주변 흙과 맞추고 열린 경계 매입 |
| 1358 | [Granite Rock](https://www.fab.com/listings/3e441085-0d1d-4476-93bc-e68d184026f2) | S01 둔치의 낮은 짙은 회색 바위 | 1.54m의 둥글고 낮은 덩어리가 밝은 자갈과 대비되는 수변 암석에 적합 | 청색 기운과 작은 홈 대비 절제 및 열린 면 매입 |
| 1361 | [Granite Rock](https://www.fab.com/listings/68ea246b-6931-416f-8428-a5ab2c592ab0) | S01 둔치의 작은 회색 돌 | 43cm의 넓은 면과 둔한 상단이 수변 자갈과 큰 바위 사이 크기 연결에 적합 | 청회색과 밝기를 주변과 통일 |
| 1363 | [Granite Rock](https://www.fab.com/listings/9faf9fcc-2354-4f27-901b-78c490353620) | S08 입구 바깥 각진 회색 바위 | 91cm의 큰 균열과 둔한 면이 작은 숲 경계 바위에 적합 | 황색 얼룩 절제 및 부분 매입 |
| 1377 | [Granite Rocks](https://www.fab.com/listings/da9190e9-43a5-4823-95b9-e11a44878206) | S01 물선 위 낮은 둥근 돌 | 67cm의 넓고 낮은 회색 면이 작은 수변 바위 군집에 적합 | 청색 기운과 흰색 명도 완화 |
| 1379 | [Granite Rocky Ground](https://www.fab.com/listings/14b4ac1f-1d1d-49a0-8669-6e1fc056c20a) | S08 숲 내부 고사목·바위·낙엽 접합 | 2.98m의 낮은 바위와 부러진 목재가 한 덩어리로 숲 경계를 구성함 | 목재 돌출이 통로를 향하지 않게 하고 열린 면 매입 |
| 1382 | [Granite Rocky Ground](https://www.fab.com/listings/d72fa95a-9a0e-44f3-a2bb-452cd58e2880) | S01 둔치의 작은 각진 자갈 바닥 | 1.84m의 낮은 자갈 군집이 큰 바위와 흙 사이 빈틈 채움에 적합 | 황색 완화 및 열린 가장자리 매입 |
| 1386 | [Japanese Mossy Boulder](https://www.fab.com/listings/5609a598-ce71-49a1-b83b-5a109beb7a11) | S02 공방 외곽 작은 자연 경계석 | 87cm의 두 단계 큰 면과 낮은 이끼가 생활 공간 주변 돌에 적합 | 지의류 밝기 통일 및 부분 매입 |
| 1387 | [Japanese Mossy Boulder](https://www.fab.com/listings/73f4d998-00e7-4356-85ea-c8c1e9be1c4f) | S08 입구 발치 세로 균열 바위 | 79cm의 단순한 덩어리와 큰 균열이 작은 숲 경계석에 적합 | 이끼색 통일 및 통로 밖 배치 |
| 1388 | [Japanese Mossy Boulder](https://www.fab.com/listings/a1c491b3-a6f0-408a-981c-8a881385da7a) | S01 나루 접근 둔치의 둥근 바위 | 1.49m의 둔하고 넓은 면과 부분 이끼가 수변 중형 암석에 적합 | 상단 이끼 명도 조절 및 물선 접합 |
| 1390 | [Large Rock Shelf](https://www.fab.com/listings/76304d36-1f80-4bc6-b345-2a5faaca148c) | S08 입구 바깥 큰 둥근 바위 | 3.23m의 넓은 큰 면과 얕은 균열이 단순한 숲 경계 형태에 적합 | 열린 밑면 매입 및 주 통로 시야 확보 |
| 1398 | [Lichened Forest Boulder](https://www.fab.com/listings/710d5a75-8ae9-4ef8-8b4d-43618452ca0f) | S02 공방 바깥 둥근 경계석 | 83cm의 단순한 둥근 덩어리와 절제된 반점이 생활 공간 주변에 적합 | 따뜻한 회색 명도 통일 |
| 1401 | [Lichened Rocky Ground](https://www.fab.com/listings/5ddb2798-6805-4f83-944b-5a7c23bf1851) | S08 숲길 가장자리 낮은 돌·낙엽 바닥 | 1.98m의 낮고 성긴 돌과 낙엽이 길 접합부에 적합 | 지의류 명도 절제 및 열린 경계 매입 |
| 1419 | [Mossy Boulder](https://www.fab.com/listings/f922bf98-d52e-4f9d-99ef-93227c75fb3a) | S08 입구 발치 세로 바위 | 1.04m 안팎의 단순한 큰 면과 세로 균열이 입구 주변 소형 바위에 적합 | 연녹색을 회녹색으로 정리하고 통로 밖 배치 |
| 1423 | [Mossy Granite Rock](https://www.fab.com/listings/a358c488-9d69-4310-940d-1551ebf67af2) | S08 숲길 바깥 낮은 바위·낙엽 바닥 | 1.29m의 큰 면과 일부 이끼·낙엽이 자연 접합부에 적합 | 녹색 채도 절제 및 열린 경계 매입 |
| 1425 | [Mossy Mound](https://www.fab.com/listings/83eb077a-6d06-40de-9200-64d2e1c0e7c7) | S08 뿌리 발치의 둥근 이끼 둔덕 | 1.27m의 완만한 덩어리와 흙 노출이 작은 지면 연결에 적합 | 녹색 채도 낮추고 열린 경계 매입 |
| 1426 | [Mossy Mounds](https://www.fab.com/listings/c519643b-c8d3-4d77-b05d-2bcc7ef4c064) | S08 바위 밑 낮은 이끼 군집 | 1.36m의 여러 낮은 둔덕과 흙 틈이 바닥 변화에 적합 | 이끼색 통일 및 열린 경계 매입 |
| 1432 | [Mossy Rock](https://www.fab.com/listings/7c311bb9-d2cb-441d-bfbd-fe0d0b9ff717) | S08 큰 뿌리 옆 이끼 바위 | 1.32m의 단순한 삼각 덩어리와 흙 가장자리가 숲 경계에 적합 | 녹색 채도 절제 및 열린 경계 매입 |
| 1435 | [Mossy Rock](https://www.fab.com/listings/af7e8762-a7b1-49ae-b30e-385bb502b109) | S01 둔치의 작은 회색 바위 | 65cm의 단순한 큰 면과 국소 이끼가 작은 수변 돌로 적합 | 열린 밑면 매입 및 물선 재질 조절 |
| 1438 | [Mossy Rock](https://www.fab.com/listings/c0f1969a-308f-425c-9f2b-d81e59b8178e) | S08 길 가장자리 작은 돌·흙 접합 | 77cm의 낮은 회색 큰 면과 흙 가장자리가 바닥 연결에 적합 | 열린 경계 매입 및 미세 이끼색 통일 |
| 1441 | [Mossy Rock](https://www.fab.com/listings/e702c6bb-c1dc-4b6e-a499-a557239c1fc8) | S08 입구 측면 균열 바위 | 1.7m의 큰 균열과 둔한 회색 덩어리가 B안의 명료한 바위 형태에 적합 | 이끼 면적 절제 및 열린 밑면 매입 |
| 1448 | [Mossy Rock Formation](https://www.fab.com/listings/191a7a1c-1876-40b4-b2b3-713a3f0a5aef) | S08 입구 측면 큰 회색 바위 | 3.28m의 큰 면과 명료한 균열이 단순한 숲 경계 실루엣에 적합 | 열린 밑면 매입 및 길 시야 확보 |
| 1449 | [Mossy Rock Formation](https://www.fab.com/listings/3acf7891-dfe0-45da-b210-813fdc3d1f77) | S08 입구 바깥 분절 바위군 | 3.28m의 큰 회갈색 덩어리와 국소 이끼가 입구 한쪽 경계에 적합 | 이끼 채도 절제 및 열린 면 매입 |
| 1450 | [Mossy Rocks](https://www.fab.com/listings/5438ac62-4ae6-4063-a485-b14d1c72abdd) | S08 뿌리 주변 낮은 이끼·자갈 바닥 | 1.37m의 낮은 둥근 돌과 흙·이끼 틈이 근경 접합에 적합 | 이끼색 통일 및 열린 경계 매입 |
| 1452 | [Mossy Rocks](https://www.fab.com/listings/b56f2a31-9124-4bc6-9651-c6a26303199d) | S01 물가 위 낮은 돌 군집 | 2.32m의 둥근 돌과 국소 이끼가 자연 둔치 바닥에 적합 | 열린 경계 매입 및 물선 젖음 조절 |
| 1453 | [Mossy Rocks](https://www.fab.com/listings/bc7eac50-24f4-4fe9-b52f-a9350a0d2216) | S01 접근로 바깥 긴 돌·이끼 경계 | 3.03m의 낮고 긴 돌무더기가 수변과 길의 경계 구성에 적합 | 열린 경계 매입하고 접안 동선 밖 배치 |
| 1455 | [Mossy Rocky Ground](https://www.fab.com/listings/42765584-1f19-4086-8472-533bfd07518b) | S08 입구 발치 낙엽·작은 이끼 돌 | 1.48m의 성긴 돌과 넓은 낙엽면이 길 가장자리 채움에 적합 | 이끼 채도 절제 및 열린 경계 매입 |
| 1456 | [Mossy Rocky Ground](https://www.fab.com/listings/6a5848b1-a239-475b-a545-e4ce0179084d) | S08 숲 입구 옆 돌·낙엽 접합 | 2.01m의 중형 회색 돌과 작은 돌이 크기 연결에 적합 | 이끼색 통일 및 열린 경계 매입 |
| 1458 | [Mossy Rocky Ground](https://www.fab.com/listings/93be0faf-57d1-410d-a896-ae79f268d371) | S08 길 바깥 낮은 균열 바위·낙엽 | 1.51m의 큰 균열과 절제된 이끼가 명료한 바닥 포인트에 적합 | 열린 경계 매입 및 낙엽색 통일 |
| 1460 | [Mossy Rocky Ground](https://www.fab.com/listings/e4984541-a933-4541-8e3e-049c5746e0ec) | S08 좁은 길 가장자리 낙엽·돌띠 | 1.93m의 길고 낮은 낙엽 바닥과 드문 돌이 길 접합에 적합 | 열린 경계 매입 및 낙엽 반복 분산 |
| 1461 | [Mossy Stones Pack](https://www.fab.com/listings/68734f12-b0d6-47b2-a476-c371276b5eaa) | S01 둔치의 소형 이끼 돌 혼합 | 길쭉한 돌과 둥근 돌 여러 형태가 수변 작은 돌 변화에 적합 | 표기 36cm 안팎 크기 유지 및 개별 메시 구성 확인 |
| 1469 | [Nordic Rock](https://www.fab.com/listings/c9c9addd-33e2-465d-b244-01b9092dcf73) | S08 입구 발치 세로 회색 돌 | 96cm의 둥근 세로 덩어리와 절제된 요철이 작은 경계 바위에 적합 | 회색 명도 통일 및 부분 매입 |
| 1472 | [Quarry   Rocky Ground](https://www.fab.com/listings/38a65c8c-a173-415a-8537-1a465838138b) | S01 둔치의 작은 암석·흙 접합 | 95cm의 낮고 둔한 회갈색 돌과 흙이 바닥 작은 틈에 적합 | 황색 얼룩 절제 및 열린 경계 매입 |
| 1497 | [Quarry Rocky Ground](https://www.fab.com/listings/4227a5d1-36e4-4a50-bf41-bb7c5009e20b) | S01 나루 발치의 잔돌 바닥 | 97cm의 낮은 회색 잔돌과 큰 조각이 수변 작은 틈 채움에 적합 | 황색 절제 및 열린 경계 매입 |
| 1500 | [Rock](https://www.fab.com/listings/0af70219-c20e-4d52-a6c9-653f48cce180) | S02 공방 외곽 낮은 경계석 | 1.07m의 낮고 둔한 큰 면과 제한된 이끼가 생활 공간 경계에 적합 | 열린 밑면 매입 및 회색 명도 통일 |
| 1501 | [Rock](https://www.fab.com/listings/2341912b-38c4-4d83-aa01-b36ae5f422bb) | S08 입구 측면 세로 바위 | 1.61m의 각진 큰 면과 단순한 세로 실루엣이 입구 한쪽 경계에 적합 | 부분 매입하고 통로 폭 확보 |
| 1507 | [Rock](https://www.fab.com/listings/d97c04ce-0545-4a8a-aeab-eed90666421d) | S02 공방 외곽 낮은 돌판 | 1.22m의 낮고 넓은 어두운 회색 판이 흙길 경계에 적합 | 열린 밑면 매입 및 밝기 통일 |
| 1508 | [Rock Granite](https://www.fab.com/listings/08ad30f4-7be0-4dd2-b0cd-bb6c3a64da96) | S08 입구 발치 각진 돌 | 76cm의 큰 균열과 단순한 면이 작은 경계 바위에 적합 | 주황 얼룩 절제 및 열린 밑면 매입 |
| 1517 | [Rock Granite](https://www.fab.com/listings/a283d2ce-89c3-4dfd-ab94-44ab05c10b7e) | S08 입구 한쪽의 갈라진 돌 | 1.13m의 두 큰 면과 깊은 균열이 명료한 작은 바위군으로 적합 | 주황 얼룩 절제 및 열린 밑면 매입 |
| 1523 | [Rock Granite](https://www.fab.com/listings/e81e87d5-6f0f-4682-a268-a6ed77ba28d0) | S01 둔치의 작은 짙은 회색 바위 | 73cm의 단순한 큰 면과 어두운 색이 밝은 자갈 사이 변주에 적합 | 청색 기운 절제 및 열린 밑면 매입 |
| 1529 | [Rocky Forest Path](https://www.fab.com/listings/5aa6b87c-1d2e-42a3-81d8-f19896d18812) | S08 숲 진입부 흙길 바닥 | 3.49m의 길고 낮은 흙·잔돌 패치가 한 화면 길 구간 구성에 적합 | 열린 경계 매입 및 길 폭에 맞춰 연결과 충돌 검토 |
| 1530 | [Rocky Forest Path](https://www.fab.com/listings/74382b28-f179-4f61-a1ee-6fb6e0d4d0af) | S08 숲길 바깥 돌·이끼 바닥 | 4.94m의 넓고 낮은 돌과 흙·이끼 조합이 길 옆 지면에 적합 | 주 통로 평탄성 확보 및 열린 경계 매입 |
| 1531 | [Rocky Ground](https://www.fab.com/listings/f6b3b58d-0566-4d56-84cc-9013b0ae794a) | S01 나루 물선의 둥근 자갈 퇴적면 | 2.75m의 둥근 회색 자갈 무더기가 물가 특성을 읽히게 함 | 청회색 조절 및 열린 경계 매입과 물선 젖음 처리 |
| 1537 | [Rounded Cobble](https://www.fab.com/listings/0d1a069a-facf-4424-bbe6-b0170a03056f) | S01 물선 근경의 작은 둥근 자갈 | 13cm의 둥근 회색 돌과 얕은 깨짐이 수변 근경 변화에 적합 | 청색 기운 절제 및 실제 크기 유지 |
| 1538 | [Rounded Cobble](https://www.fab.com/listings/0e46f983-67b8-4a87-9b4e-cfef61415d6b) | S01 물선의 매끈한 타원 자갈 | 12cm의 단순하고 매끈한 회색 타원형이 거친 돌 사이 대비에 적합 | 청회색을 중립 회색으로 정리하고 실측 유지 |
| 1546 | [Rounded Cobble](https://www.fab.com/listings/7bc2386f-61c5-49e9-b197-db476f141031) | S01 나루 수면 경계의 자갈 | 14cm 매끈한 회색 돌과 가는 흰 맥이 시안의 둥근 수변석에 적합 | 물선 부근만 젖은 재질 적용 |
| 1549 | [Rounded Cobble](https://www.fab.com/listings/a44a2ed1-6470-4332-9a6c-ca72595bfbc5) | S01 선착장 아래 둥근 자갈 | 22cm 타원형 회색 돌로 단순한 실루엣과 수마된 표면 적합 | 회전·크기를 제한적으로 변주 |
| 1551 | [Rounded Cobble](https://www.fab.com/listings/ae0f0c8e-4a17-42d9-a1ef-7c5f53ff0572) | S01 얕은 물가 납작한 자갈 | 12cm 회색 타원석이 바닥에 낮게 묻기 좋음 | 수면과 지면에 부분 매입 |
| 1555 | [Rounded Cobble](https://www.fab.com/listings/be61656b-9fe8-496c-86a3-047bf759a64b) | S01 물가 강조 자갈 | 15cm 회색 장타원석의 흰 줄이 소량의 식별점이 됨 | 반복 줄무늬가 드러나지 않게 드물게 배치 |
| 1564 | [Scattered Granite Rocks](https://www.fab.com/listings/bb131665-dfd0-45d0-ad83-8d16b6d8f0ec) | S02 공방 기단 옆 작은 돌 부스러기 | 여러 회색 각진 돌 조각이 흙바닥 경계에 적합 | 개별 메시 여부 확인 후 소량 분산 |
| 1570 | [Sharp Rock](https://www.fab.com/listings/e1b8eb07-d90b-4f0c-bb98-7c8a9302cf62) | S08 숲길 바깥 낮은 암반 | 1.38m의 짙은 회색 층상석은 잎과 흙 사이 형태 대비에 유용 | 열린 면 매입 및 날카로운 면은 통행선 밖에 배치 |
| 1575 | [Small Forest Boulder](https://www.fab.com/listings/428f40c0-b102-4879-99f8-d91b5b62e489) | S08 숲 진입부 나무 아래 둥근 바위 | 96cm 회백색 큰 덩어리와 낮은 균열이 단순한 B안 형태에 적합 | 밑부분 매입 및 이끼 소량 추가 |
| 1577 | [Small Forest Rock](https://www.fab.com/listings/0bdd2442-d50f-440f-9aa4-675b5cf540d8) | S02 공방 흙마당 가장자리 납작한 돌 | 23cm 낮은 회색 판형석이 흙 속 불규칙한 작은 돌에 적합 | 문턱 포장 전체가 아닌 국소 배치 |
| 1584 | [Small Granite Rock](https://www.fab.com/listings/14267786-1574-4296-86ee-b7ccd30ae0f2) | S02 기단 옆 낮은 회색 돌 | 31cm 납작한 회백색 돌이 흙마당과 기단 연결에 적합 | 지면 매입 및 주변 흙 재질 연결 |
| 1590 | [Small Granite Rock](https://www.fab.com/listings/e647e9d7-ac66-46d9-8656-5034d0918030) | S08 숲길 바깥 둥근 바위 | 97cm 회색 바위의 큰 면과 낮은 균열이 B안에 적합 | 밑부분 매입 및 이끼 소량 |
| 1620 | [Small Limestone Rocks Pack](https://www.fab.com/listings/37de860b-e9ff-48ed-a599-03abadeae902) | S02 기단 아래 불규칙한 돌 부스러기 | 회색 각진 덩어리와 낮은 판형이 함께 있어 흙마당 변형에 적합 | 개별 메시 확인 및 작은 면적에 분산 |
| 1622 | [Small Mossy Rock](https://www.fab.com/listings/f5678c89-8b65-4ea8-bbd6-c0081051c44f) | S08 길 가장자리 작은 이끼돌 | 25cm 낮은 회갈색 돌과 부분적인 녹색 이끼가 적합 | 이끼 채도만 낮추고 일부 매입 |
| 1655 | [Small Rock](https://www.fab.com/listings/5a41c58b-9593-467f-b04d-3662ec459dc0) | S02 문턱 주변 흙 속 작은 판석 | 22cm 낮은 층상석의 넓은 회색 면이 흙마당 경계에 적합 | 부분 매입 및 노란 측면 완화 |
| 1663 | [Small Rock](https://www.fab.com/listings/79379c10-1bc2-4a60-ab09-d1825f792871) | S08 숲길 작은 회색 돌 | 29cm 회백색 둥근 덩어리와 넓은 면이 시안과 맞음 | 밑부분 매입 및 밝기 통일 |
| 1677 | [Small Rock](https://www.fab.com/listings/bb57ec0b-29d6-4b7a-9102-2d877ea8ce32) | S01 둔치의 회색 자갈 | 14cm 둥근 삼각형과 균일한 회색이 기존 타원석의 보완 변형 | 물선에 맞춰 습윤 조절 |
| 1680 | [Small Rock](https://www.fab.com/listings/ccfa96c8-a1b9-41b6-bd5f-81590f4d7082) | S01 마른 둔치의 밝은 자갈 | 20cm 회백색의 둥근 돌과 얕은 홈이 적합 | 밝기 통일 및 일부 매입 |
| 1693 | [Small Rock](https://www.fab.com/listings/fa6dd543-eca2-434b-a9e3-4a902a6d3844) | S01 얕은 물가 긴 자갈 | 10cm 회백색 길쭉한 둥근 돌이 기존 타원석 변형에 적합 | 과한 흰색 밝기만 낮춤 |
| 1699 | [Small Rocks Pack](https://www.fab.com/listings/3aeaa063-c37f-4f85-b010-73e3f65e8e59) | S02 기단 옆 흙바닥 돌 묶음 | 회색 각진 돌의 크기와 모양이 다양해 자연스러운 파편 배치에 적합 | 개별 메시 분리 여부 확인 |
| 1715 | [Small Stone](https://www.fab.com/listings/8895d8ff-0bbb-4ea1-bbd8-1536eea2238d) | S01 둔치의 둥근 회색 자갈 | 22cm 둥근 회색 돌과 약한 반점이 수변에 적합 | 반점 대비 약간 감소 |
| 1737 | [Stone Rubble Pile](https://www.fab.com/listings/046f4f4f-ffa2-4d63-ae22-4524ce10e529) | S02 공방 외벽 아래 작은 돌무더기 | 1.22m 흙과 회갈색 파편 패치가 작업장 주변 바닥에 적합 | 열린 경계 블렌딩 및 통행선 밖 배치 |
| 1738 | [Stones and Pebbles Pack](https://www.fab.com/listings/9be30f80-f513-4fac-8d67-99e338c585ba) | S01 둔치 자갈 변형 묶음 | 회색·어두운 둥근 돌 위주로 다양한 형태 제공 | 붉은 돌은 제외하고 개별 메시 분리 확인 |
| 1741 | [Forest Mediterranean Ground Leafy Mixed Medium 01](https://www.fab.com/listings/aa7eda4e-e4fe-4f23-977d-60ffb9bde91e) | S08 숲길 가장자리 낙엽·이끼돌 | 1.74m 긴 띠에 회색 돌과 갈색 낙엽이 모여 진입로 경계에 적합 | 열린 경계 흙과 연결 및 황금빛 낙엽 조절 |
| 1742 | [Forest Mediterranean Ground Leafy Mixed Medium 02](https://www.fab.com/listings/03456408-43a1-4bf4-ba59-586e1f607b0e) | S08 나무 아래 낙엽 바닥 | 2.04m 낮은 낙엽 패치와 작은 회색 돌이 시안 바닥에 적합 | 잎 대비 완화 및 경계 블렌딩 |
| 1748 | [Forest Mediterranean Pine Cone Wood Small 01](https://www.fab.com/listings/489dd786-eaee-45f8-a31d-886b8f403698) | S08 침엽수 아래 작은 솔방울 | 6cm 갈색 비늘의 짧고 단단한 실루엣이 자연스러움 | 실제 수종과 맞춰 드물게 배치 |
| 1749 | [Forest Mediterranean Pine Cone Wood Small 02](https://www.fab.com/listings/6c55eed4-0f2c-4101-a853-485d8510b78f) | S08 길가 열린 솔방울 | 10cm 갈색 열린 비늘이 1748의 형태 변형에 적합 | 낙엽 사이 소량 배치 |
| 1753 | [Forest Mediterranean Pine Cone Wood Small 07](https://www.fab.com/listings/35144a10-b381-41c4-94af-8e4e2b363ea4) | S08 근경의 큰 솔방울 | 17cm 긴 갈색 솔방울이 작은 후보와 크기 차이를 줌 | 실제 수종 일치 및 개수 제한 |
| 1761 | [Historic Miscellaneous Door Wood Old 01](https://www.fab.com/listings/0b978233-17fe-4c38-a90e-b9a660f47e2a) | S02 공방 측면 출입문 | 2.01m 단판 목문과 단순 철물·가로 보강대가 소박한 공방에 적합 | 문틀 치수·힌지 피벗 확인 및 나무색 통일 |
| 1770 | [Historic Miscellaneous Table Wood Old 07](https://www.fab.com/listings/73107ccf-d027-4829-a78a-ba1f51f5a67a) | S02 벽면 보조 작업대 | 1.27m 직사각 상판과 단순한 각재 지지가 소박한 목공 분위기에 적합 | 무거운 작업용이면 다리·상판 보강 및 높이 확인 |
| 1794 | [Broken Clay Tile](https://www.fab.com/listings/4ee6f2ef-b435-4d2a-84f8-673cb0b4a32d) | S02 자재 놓는 곳의 붉은 기와 조각 | 15cm 납작한 붉은 파편이 시안의 붉은 지붕과 연결됨 | 실제 지붕 기와 재질에 맞춰 소량 배치 |
| 1803 | [Broken Wood Piece](https://www.fab.com/listings/b0b47182-523f-457e-a579-daee68fb1a61) | S02 작업대 아래 나무 자투리 | 27cm 길쭉하고 얇은 갈색 목편이 목공 작업 잔재에 적합 | 작업대 아래 소량 분산 |
| 1830 | [Industrial Construction Tool Pickaxe Wood Worn](https://www.fab.com/listings/f0f7fc98-9e10-4414-8fae-a6b255072ea6) | S02 수리 대기 공구 또는 S01 둔치 정비 도구 | 73cm 목재 자루와 단순 양날 곡괭이로 생활 공구에 적합 | 철색·나무색 통일 및 로고 유무 실물 확인 |
| 1839 | [Mossy Stone](https://www.fab.com/listings/7ff5ca40-2217-45b7-ac75-678f38fb7226) | S08 나무 아래 낮은 이끼 바위 | 1.36m 넓고 낮은 회색 덩어리와 부분 이끼가 적합 | 밑면 매입 및 흰 반점 대비 완화 |
| 1855 | [Palisade Spike](https://www.fab.com/listings/0a922537-32e9-46be-9a86-1bdb6eb0ac3f) | S08 길가 낮은 목책 기둥 | 1.32m 수작업으로 깎은 갈색 말뚝이 목재 경계에 적합 | 끝을 지면에 묻고 과도한 방어 목책 연출 금지 |
| 1857 | [Palisade Spike](https://www.fab.com/listings/18fef94e-7788-4ca0-aba5-7ab09fbb2d3b) | S08 목책 기둥 변형 | 1.16m 자연스러운 굴곡과 깎은 끝이 1855 보완에 적합 | 뾰족한 끝은 지면에 매입 |
| 1859 | [Palisade Strut](https://www.fab.com/listings/47106894-138a-4b6f-bd1c-4b28c98c7e6c) | S08 낮은 목책 가로대 | 1.07m 불규칙한 갈색 원목 봉은 소박한 경계에 적합 | 연결부 끈·못 별도 구성 및 통행 폭 유지 |
| 1894 | [Banquet Wood Bowl](https://www.fab.com/listings/d492f426-93f8-406e-886c-2445e3b2b1c7) | S02 작업대 위 부품 분류용 나무 쟁반 | 41cm 넓고 얕은 무장식 목제 그릇이 수공예 작업에 적합 | 갈색 목재색 통일 및 내용물 별도 배치 |
| 1895 | [Banquet Wood Plate](https://www.fab.com/listings/2ba130fe-3ca6-483d-84df-20e9cc730380) | S02 작은 부품·안료 받침 | 20cm 얕은 목제 접시의 단순한 테두리가 적합 | 과한 밝기 낮추고 소품 배치 |
| 1897 | [Billhook](https://www.fab.com/listings/b94822f7-e18e-4fcb-944b-bca9569b5aa5) | S02 수리 중인 가지치기 도구 또는 S08 작업 흔적 | 34cm 굽은 철날과 소박한 목재 손잡이가 생활 공구에 적합 | 금속 녹·반사 대비 완화 |
| 1903 | [Book](https://www.fab.com/listings/634f4e59-7b7d-437a-8d87-cee551d779ed) | S02 작업대의 제작 장부 | 25cm 짙은 청록 표지와 낡은 책등이 B안 색감에 적합 | 실제 표지·책등 문구 확인 후 세계관 문자로 교체 |
| 1909 | [Burnt Firewood](https://www.fab.com/listings/462fa95f-f013-46db-9513-1da797a2573f) | S02 화덕 안의 탄 장작 | 26cm 짧은 통나무의 검은 균열과 탄 단면이 화덕 연료에 적합 | 화덕 안 소량 배치 및 재와 연결 |
| 1911 | [Burnt Firewood](https://www.fab.com/listings/96e0ed4c-5af1-463f-a28a-5c4a34c9e297) | S02 화덕 안 작은 탄 가지 | 18cm 가는 회색 장작이 큰 통나무 사이 변형에 적합 | 재 바닥에 부분 매입 |
| 1916 | [Burnt Firewood](https://www.fab.com/listings/dc84b63d-1c1f-4b83-b930-f176ea2c7b1e) | S02 화덕 입구의 갈라진 숯 | 14cm 낮은 반원형 숯과 회색 균열이 재 주변에 적합 | 소량 배치 |
| 1921 | [Burnt Firewood Pack](https://www.fab.com/listings/e64a3ffa-2395-4809-a4a2-fdcac9da716b) | S02 화덕 안 작은 숯·장작 혼합 | 짧은 원통과 가지·평평한 숯이 회색 위주라 배치 변형에 적합 | 개별 메시 확인 후 화덕 안으로 범위 제한 |
| 1923 | [Burnt Wood](https://www.fab.com/listings/b6e01745-82bc-4407-8033-a3c81935282a) | S02 화덕 입구 납작한 숯 조각 | 23cm 길고 낮은 갈라진 목편이 재 위 잔재로 적합 | 재에 부분 매입 |
| 1932 | [Candle Holder](https://www.fab.com/listings/2dce8339-795e-4b6e-8c81-79ebecb03626) | S02 장부 옆 작은 촛대 | 17cm 단순 갈색 곡선 촛대가 소박한 작업대에 적합 | 촛불·왁스 별도 구성 및 광택 완화 |
| 1938 | [Candle Holder](https://www.fab.com/listings/ac8eece8-339a-48aa-be5e-1b9a8424cea6) | S02 작업대의 작은 원통형 용기 | 8cm 단순 갈색 나뭇결 원통은 작은 부품·붓 수납에 적합 | 내부 깊이 확인 및 내용물 별도 배치 |
| 1943 | [Ceramic Bottle](https://www.fab.com/listings/bb2e9b5c-89d0-4f87-9b6b-29daf030bd2c) | S02 안료·기름 보관용 작은 병 | 16cm 붉은 갈색 도기병의 단순한 실루엣이 적합 | 용도에 맞는 마개 별도 구성 |
| 1944 | [Ceramic Bottles Pack](https://www.fab.com/listings/e5cbf324-a0bd-4f9c-8175-ec4c9edade5e) | S02 선반의 도기 보관병 묶음 | 갈색·적갈색의 무장식 병과 마개가 소박한 공방에 적합 | 개별 메시 확인 및 내용물 용도별 배치 |
| 1947 | [Ceramic Flask](https://www.fab.com/listings/c85ea6b1-34aa-485a-aa4b-b73d0389f268) | S02 선반 또는 S01 운반용 도기병 | 20cm 갈색 손잡이 병과 코르크 마개가 생활용품에 적합 | 갈색 밝기·광택 통일 |
| 1949 | [Ceramic Jar](https://www.fab.com/listings/66259c45-ceed-4487-82fb-7e31ba8ef2bb) | S02 선반의 뚜껑 저장 단지 | 20cm 무장식 회갈색 단지와 양쪽 손잡이가 소박한 수납에 적합 | Open mesh이므로 밑면·뚜껑 내부 및 분리 여부 확인 |
| 1951 | [Clay Bowl](https://www.fab.com/listings/1b7edec8-c62a-4cf3-b9d9-5d8619f6e7c1) | S02 작은 안료·부품 그릇 | 10cm 낮은 무장식 갈색 그릇이 공방 소품에 적합 | 내용물 별도 배치 |
| 1954 | [Clay Bowl](https://www.fab.com/listings/bd296854-0645-4a4b-800b-a7c4fc330367) | S02 작업대의 붉은 갈색 그릇 | 14cm 단순 둥근 형태와 도기색이 작업 재료 받침에 적합 | 광택·붉은 채도 소폭 완화 |
| 1967 | [Clay Vase](https://www.fab.com/listings/ad1e4933-8112-4e06-bdf4-e154e944275f) | S02 선반의 작은 도기 용기 | 16cm 갈색 둥근 몸체와 짧은 목이 소박한 수납 소품에 적합 | 내용물에 맞춰 마개 추가 |
| 1977 | [Decorative Stone Bowl](https://www.fab.com/listings/55566ea2-4ea0-434f-a397-e006119f0395) | S02 안료 가루를 담는 돌그릇 | 16cm 무장식 회색 반구형이 작업 재료 용기에 적합 | 광택 낮추기 및 내용물 별도 구성 |
| 1983 | [Firewood](https://www.fab.com/listings/1df6fe57-cd50-4549-9141-fd8f906c64b2) | S02 화덕 옆 장작 적치 | 18cm 갈라진 갈색 통나무와 옹이가 자연스러운 연료 형태 | 나무색 통일 및 적치 구성 |
| 1985 | [Firewood](https://www.fab.com/listings/2a384ff6-f54e-430a-bfc2-857581e26852) | S02 장작 적치의 껍질 변형 | 21cm 붉은 갈색 껍질과 반원 절단면이 갈색 목재 분위기에 적합 | 흰 껍질 무늬 대비 완화 |
| 1991 | [Firewood](https://www.fab.com/listings/9bf89b93-ca71-4bcc-8475-bc6fa22f9392) | S02 화덕 옆 가는 장작 | 31cm 길쭉한 흰 껍질 목편은 짧은 갈색 장작의 변형에 적합 | 흰 껍질 대비 완화 |
| 1992 | [Firewood](https://www.fab.com/listings/cf628645-d4fd-491b-879f-2ffb48de861c) | S02 장작 더미의 긴 쪼갠 나무 | 34cm 긴 밝은 단면과 얇은 껍질이 정돈된 연료 적치에 적합 | 단면 밝기 완화 |
| 1994 | [Firewood Pack](https://www.fab.com/listings/2a525fc4-a78f-447e-9ff9-8fc2940098bb) | S02 장작 적치 묶음 | 껍질·옹이·절단면이 다른 짧은 장작이 있어 자연스러운 적치 가능 | 개별 메시 분리 확인 및 밝기 통일 |
| 1997 | [Flower Pot](https://www.fab.com/listings/91538e1c-c9b1-4ba7-baf4-0bc9b81d044d) | S02 창가의 작은 생활 화분 | 12cm 무장식 적갈색 도기 형태가 소박한 공방에 적합 | 흙·현지 식물 별도 추가 |
| 2001 | [Flower Pot](https://www.fab.com/listings/b43136cb-de52-4306-a11b-e42348f9cdf5) | S02 창가 화분의 큰 변형 | 16cm 단순 적갈색 화분과 넓은 테두리가 적합 | 흙·식물 추가 및 흰 얼룩 완화 |
| 2007 | [Historic Medieval Farm Pitchfork Wood](https://www.fab.com/listings/fa40713b-13cf-418d-8657-e6ccbca1a3d3) | S02 수리 대기 농기구 또는 S01 운반 화물 | 1.18m 목제 삼지창의 굵은 단순 부재가 마을 생활에 적합 | 목재색 통일 및 통행선 밖 세움 |
| 2008 | [Historic Medieval Farm Scythe Wood](https://www.fab.com/listings/af97917b-cc5c-4978-a6c5-8f9b753f8953) | S02 벽면에 걸어 둔 낫 | 1.55m 긴 목재 자루와 단순 철날이 농기구 수리에 적합 | 날 방향·걸이 구성 및 금속색 통일 |
| 2009 | [Historic Medieval Farm Shovel Iron M](https://www.fab.com/listings/15acc8f0-72cb-48bd-a182-4a97aea0ced9) | S02 화덕 옆 재삽 | 48cm 철제 작은 삽과 고리 손잡이가 화덕 관리에 적합 | 그을음·반사 통일 |
| 2010 | [Historic Medieval Farm Shovel Metal](https://www.fab.com/listings/ca1c1dc2-f18a-4015-babc-b46ad869ff0d) | S01 둔치 정비 또는 S02 수리 대기 삽 | 1.22m 갈색 목재 자루와 단순 둥근 철날이 적합 | 녹 대비 완화 |
| 2011 | [Historic Medieval Farm Shovel Wood Worn](https://www.fab.com/listings/24a2a422-badd-4fe6-aadc-478913d9ddde) | S02 목제 생활 공구 전시·수리 | 1.18m 통목형 삽의 단순한 형태와 마모가 공방에 적합 | 나무색 따뜻하게 통일 |
| 2016 | [Historic Miscellaneous Book Mixed Old 03](https://www.fab.com/listings/2a0d92c7-048d-46ac-80f9-84d58f539dd6) | S02 작은 작업 수첩 | 15cm 무장식에 가까운 낡은 검은 표지가 실용적 | 글자 유무 확인 및 갈색·청록 톤과 연결 |
| 2022 | [Historic Miscellaneous Book Mixed Old 09](https://www.fab.com/listings/8351d3fa-79e4-4860-aa4d-cbeb15561868) | S02 작업대의 가죽 장부 | 26cm 짙은 갈색 단순 표지와 낡은 책등이 적합 | 실존 문자 확인 후 교체 |
| 2025 | [Historic Miscellaneous Bowl Ceramic Old](https://www.fab.com/listings/ec6baa7e-b6f6-4203-b245-3d461e4ef92e) | S02 작업 재료 담는 큰 도기 그릇 | 44cm 낮고 넓은 갈색·검정 용기가 재료 분류에 적합 | 검은 내부 대비 완화 및 내용물 추가 |
| 2028 | [Historic Miscellaneous Bowl Wood Old 03](https://www.fab.com/listings/bfae342d-e03b-47b0-8d3f-d0d3cd4e59c2) | S02 작은 부품 분류 그릇 | 24cm 단순 갈색 둥근 그릇과 넓은 면이 적합 | 광택 낮추기 |
| 2029 | [Historic Miscellaneous Bowl Wood Old 04](https://www.fab.com/listings/f40c7243-4c45-4f74-904d-1764fac08bc9) | S02 낡은 나무 재료 그릇 | 27cm 회갈색 무장식 그릇이 사용감 있는 작업대에 적합 | 나무색 따뜻하게 통일 |
| 2035 | [Historic Miscellaneous Bowl Wood Old 10](https://www.fab.com/listings/7add130d-69bd-4d61-85a4-91845757e070) | S02 작업대의 긴 부품 받침 | 31cm 투박한 목제 이중 홈이 긴 못·공구 조각 분류에 적합 | 내용물 추가 및 밝기 통일 |
| 2039 | [Historic Miscellaneous Cabinet Wood Old 01](https://www.fab.com/listings/45eb7813-770c-4d59-8ac4-7c1d3477aecf) | S02 작업대 위 작은 부품 서랍함 | 32cm 무장식 목제 서랍과 나무 손잡이가 공방에 적합 | 서랍 분리·내부 여부는 실물 확인 |
| 2049 | [Historic Miscellaneous Chest Wood Old 01](https://www.fab.com/listings/fdd18dc7-3757-44d9-909b-80419935ee84) | S02 외벽 아래 청록 보관 궤짝 | 1.38m 단순 목제 궤짝과 낮은 청록 도장이 B안에 적합 | 뚜껑 분리·내부 확인 및 작은 잠금쇠 검토 |
| 2051 | [Historic Miscellaneous Container Wood Old 01](https://www.fab.com/listings/190a7309-7cec-4396-a366-dec48b9121af) | S02 벽면의 작은 목통 | 34cm 밝은 판재와 단순 철띠가 공구·자재 보관에 적합 | 내부 깊이 확인 및 나무색 통일 |
| 2052 | [Historic Miscellaneous Container Wood Old 02](https://www.fab.com/listings/c6592afa-eb73-4f5e-828f-728882e4987b) | S01 나루에 묶어 둔 화물 통 | 59cm 둥근 갈색 통과 굵은 철띠가 수운 화물에 적합 | 마개·뚜껑 확인 및 고정 밧줄 별도 구성 |
| 2053 | [Historic Miscellaneous Container Wood Old 03](https://www.fab.com/listings/7bc0db38-3a71-4a1b-b860-fb3cfa110f8e) | S02 긴 자투리 목재·공구 수납함 | 65cm 세로형 열린 목함과 대각 보강대가 공방에 적합 | 내부 깊이·손잡이 확인 및 이끼 완화 |
| 2058 | [Historic Miscellaneous Jug Ceramic Old 01](https://www.fab.com/listings/8951a341-efc4-40bd-b550-27744090f055) | S02 물·기름을 담는 도기 주전자 | 27cm 회갈색의 소박한 손잡이와 물레 결이 적합 | 내용물 용도 구분 및 밝기 통일 |
| 2059 | [Historic Miscellaneous Jug Ceramic Old 02](https://www.fab.com/listings/dd4e5184-bffc-4409-a8e4-69c51711840a) | S01 운반 물품 또는 S02 선반의 도기병 | 23cm 황갈색 둥근 병과 작은 손잡이가 생활용기에 적합 | 노란색 완화 및 필요 시 마개 추가 |
| 2061 | [Historic Miscellaneous Jug Wood Old 02](https://www.fab.com/listings/6520ef50-37bc-4398-9bb0-ac3ad22705ab) | S02 선반의 뚜껑 달린 목제 잔 | 24cm 무장식 목재 몸체와 손잡이가 소박한 생활 소품에 적합 | 뚜껑 분리 여부·광택 확인 |
| 2064 | [Historic Miscellaneous Lid Wood Old 01](https://www.fab.com/listings/13187eed-6b6b-4a94-b14a-05026bad662e) | S02 목함 뚜껑·수리용 판재 | 1.18m 단순 판재 덮개와 마모가 작업 자재에 적합 | 맞출 함 치수·경첩 별도 구성 |
| 2066 | [Historic Miscellaneous Lid Wood Old 03](https://www.fab.com/listings/222cebd2-04cc-4ad3-89c4-0666d8a0bc0e) | S02 작은 목함 뚜껑 수리품 | 59cm 단순 목판과 고리 손잡이가 공방에 적합 | 함 크기와 철고리 형태 확인 |
| 2067 | [Historic Miscellaneous Lid Wood Old 04](https://www.fab.com/listings/330524d8-5229-452f-a301-ed9e7ea3bb0e) | S01 화물함 덮개 또는 S02 판재 자재 | 1.1m 넓은 낡은 판재 덮개가 단순한 화물함에 적합 | 함 치수와 두께 맞춤 |
| 2068 | [Historic Miscellaneous Lid Wood Old 05](https://www.fab.com/listings/ea73c134-7c31-417b-b5ae-ce4cec13b74f) | S02 수리 중인 보강 목판 | 1.09m 판재와 가로 철띠·못이 작업 흔적에 적합 | 철띠 반사 통일 및 실제 용도에 맞게 연결 |
| 2074 | [Historic Miscellaneous Pot Ceramic Old 01](https://www.fab.com/listings/495114d5-4bb2-454f-95bc-7c88d1f6245a) | S02 선반의 둥근 도기 단지 | 24cm 적갈색의 무장식 구형 단지가 재료 보관에 적합 | 입구 내부·마개 확인 |
| 2075 | [Historic Miscellaneous Pot Ceramic Old 02](https://www.fab.com/listings/0f9f39d7-97e6-4449-866e-4b80b5e9458b) | S02 작은 액체 재료 보관병 | 19cm 회갈색 무장식 긴 병과 거친 물레 결이 적합 | 마개 추가 및 내용물 구분 |
| 2080 | [Historic Miscellaneous Pouch Mixed Old](https://www.fab.com/listings/ab463402-8a21-49e1-a9f2-3dfb397075ea) | S02 걸이에 매단 작은 재료 주머니 | 29cm 끈 포함 작은 천 주머니가 수공예 재료 보관에 적합 | 끈 연결부·내용물 종류 확인 |
| 2082 | [Historic Miscellaneous Sharpener Wood Old 02](https://www.fab.com/listings/5c7b133a-b499-4fb5-8c09-5cc7f35c6796) | S02 작업대 위 수동 숫돌 | 63cm 목재 받침·돌 원판·손잡이가 공구 정비 장면에 직접 적합 | 회전 원판·손잡이 분리 및 축·충돌 확인 |
| 2088 | [Historic Miscellaneous Spoon Wood Old 01](https://www.fab.com/listings/9ac14145-b7cc-4ac5-88f5-7ba3ee6fccdd) | S02 재료를 덜어내는 목제 주걱 | 53cm 길고 무장식인 목제 숟가락이 작업 재료 취급에 적합 | 나무색 통일 및 쓰임에 맞는 내용물 배치 |
| 2094 | [Historic Miscellaneous Tray Wood Old](https://www.fab.com/listings/e2c2a543-9575-4a0e-bb1a-4a8f59ed24d1) | S02 긴 공구·자재를 담는 목제 쟁반 | 77cm 투박한 손잡이와 낮은 다리가 작업대 정리에 적합 | 실제 크기·지지점 확인 |
| 2097 | [Jute Jug](https://www.fab.com/listings/20f13445-eb4f-463a-bdf1-60df9036f39e) | S01 짚으로 감싼 운반 용기 | 43cm 굵은 섬유 싸개와 작은 손잡이가 나루 화물에 적합 | 뚜껑·내부 확인 및 묶는 끈 별도 구성 |
| 2107 | [Old Book](https://www.fab.com/listings/3fd09802-8e46-446c-9b6d-a694f9927215) | S02 오래된 제작 장부 | 26cm 무장식 짙은 적갈색 표지와 누런 종이가 적합 | 표지·책등 문구 확인 및 필요 시 교체 |
| 2112 | [Old Candle](https://www.fab.com/listings/9046b203-59c7-47cf-be0e-7266c63893ca) | S02 장부 옆 사용 중인 양초 | 26cm 긴 밀랍과 흘러내린 촛농이 작업대 생활감에 적합 | 불꽃·광원 별도 구성 및 받침 크기 확인 |
| 2114 | [Old Candle Holder](https://www.fab.com/listings/ece21955-ffb9-4c32-abfe-0f7e8d6a77a6) | S02 작은 양초 받침 또는 부품 그릇 | 8cm 무장식 낮은 회색 원통이 소박한 용기에 적합 | 내부 깊이 확인 후 용도 선택 |
| 2117 | [Old Ceramic Bottle](https://www.fab.com/listings/2f4fab86-19f5-43d0-9d0f-38ac6c100e8d) | S02 안료·접착재 보관용 작은 병 | 13cm 작은 갈색 병과 넓은 마개가 작업대에 적합 | 노란색 소폭 완화 및 내용물 용도 표시 |
| 2124 | [Old Ceramic Jar](https://www.fab.com/listings/b3589952-3454-4b68-baf8-6e420d2796e8) | S02 작은 재료 보관 단지 | 8cm 적갈색 원통과 코르크 마개가 작은 부품·안료 용기에 적합 | 마개 분리 여부 확인 |
| 2125 | [Old Clay Pitcher](https://www.fab.com/listings/75dd4c34-0e67-4b06-9272-4aa980817101) | S02 물·기름을 붓는 주전자 | 33cm 짙은 회갈색 단순 도기와 손잡이가 공방에 적합 | 내부 깊이 확인 및 용도별 내용물 구성 |
| 2129 | [Old Horseshoe](https://www.fab.com/listings/7140a7c6-0f0c-4449-87e5-31546c327a36) | S02 작업대 또는 벽걸이의 편자 | 13cm 단순 U형 철물과 못 구멍이 수리 재료에 적합 | 녹 채도 감소 및 못 별도 구성 |
| 2130 | [Old Jar](https://www.fab.com/listings/d81aa56c-924e-4f55-ae2d-1c05c41c25b1) | S01 운반용 싸개 도기병 | 30cm 손잡이 병의 섬유 싸개가 나루 생활 화물에 적합 | 마개·손잡이 연결 확인 |
| 2133 | [Old Metal Pot](https://www.fab.com/listings/782e7804-eee5-44bb-9705-6b8e4e84e6c7) | S02 화덕 옆 걸이 솥 | 38cm 둥근 검은 솥과 단순 손잡이·뚜껑이 생활 작업에 적합 | 화덕 치수·지지대 및 뚜껑 분리 확인 |
| 2135 | [Old Metal Pot](https://www.fab.com/listings/fee21dbb-0615-46d5-99a9-b3d78e6639aa) | S02 화덕 연료를 옮기는 철제 통 | 29cm 단순 손잡이와 숯이 보이는 용기가 화덕 관리에 적합 | 내용물 분리 여부·손잡이 충돌 확인 |
| 2142 | [Oval Wood Jar](https://www.fab.com/listings/d4a47e69-5213-426b-8caa-7ae9d293aab9) | S02 작은 재료 보관 목제 단지 | 12cm 무장식 원통과 목제 뚜껑이 적합 | 노란색 완화 및 뚜껑 분리 확인 |
| 2145 | [Pot Saucer](https://www.fab.com/listings/ae322b96-f145-4335-9851-bac37cf4d33e) | S02 부품·안료를 받치는 작은 도기 쟁반 | 13cm 낮고 단순한 적갈색 사각 받침이 공방에 적합 | 내용물 배치 및 밝기 통일 |
| 2150 | [Salt Bowl](https://www.fab.com/listings/257e9be2-7a67-4279-a4da-61d18985cda7) | S02 작은 가루 재료 그릇 | 16cm 투박한 갈색 둥근 그릇과 닳은 내부가 수공예에 적합 | 내용물 별도 구성 |
| 2151 | [Small Clay Jar](https://www.fab.com/listings/70505a2d-e6d6-4bd9-b843-f2fbaaf6a278) | S02 낡은 뚜껑 저장 단지 | 17cm 단순 갈색 손잡이 단지가 작업 재료 수납에 적합 | 뚜껑 분리·내부 확인 |
| 2160 | [Urban Camping Gear Axe Metal Large](https://www.fab.com/listings/bbc4035b-9ff7-483f-8b65-a358825c1ed6) | S02 장작 패는 작업 도끼 | 81cm 단순 목재 자루와 외날 철두가 생활 공구에 적합 | 로고·각인 유무 확인 및 목재색 통일 |
| 2162 | [Vintage Ceramic Bowl](https://www.fab.com/listings/1c354102-333d-4790-a302-5a4c7ab55f5d) | S02 선반의 큰 도기 그릇 | 16cm 적갈색 외부와 밝은 내부가 무장식 생활 용기에 적합 | 내부 밝기 완화 |
| 2164 | [Wax Candle](https://www.fab.com/listings/721a0743-c4ba-4c23-80c5-564d6208f558) | S02 작업대의 짧은 밀랍초 | 14cm 무장식 황갈색 원통 양초가 따뜻한 공방 분위기에 적합 | 받침·불꽃·광원 별도 구성 |
| 2169 | [Woven Chair](https://www.fab.com/listings/8f1d4ebd-f0fe-4623-82ab-b34306cd2b4c) | S02 장부 책상 의자 | 86cm 목제 등받이와 짚 좌판이 생활감 있는 공방에 적합 | 목재 갈색 통일·좌판 충돌 확인 |
| 2170 | [Woven Wood Bottle](https://www.fab.com/listings/164b1100-6447-4eec-92e6-2006269bfedf) | S01 소형 화물 병 | 23cm 갈색 엮음 외피와 나무 마개가 나루 소품에 적합 | 용기 용도 지정·거친 정도 통일 |
| 2374 | [Old Pickaxe](https://www.fab.com/listings/11f7de60-3461-467e-a3b8-18873c14f7f0) | S02 수리 대기 곡괭이 | 88cm 나무 자루와 단순 철제 양날이 수작업 도구로 명확함 | 녹 대비 완화·벽 기대기 접촉 확인 |
| 2378 | [Old Primitive Axe](https://www.fab.com/listings/77cb2244-16af-4473-a04f-86fad995c61d) | S02 장작 작업 구역 | 80cm 원목 자루와 작은 철날은 간결한 수제 도끼 외형 | 목재 붉은 기 완화·도끼날 방향 확인 |
| 2379 | [Old Scythe](https://www.fab.com/listings/40b18a1c-571e-4643-a6f9-21f39489a780) | S02 농기구 벽걸이 | 1.05m 범위의 곧은 나무 자루와 넓은 낫날이 수리 공방에 적합 | 실사용 그립 구조·벽걸이 고정 별도 |
| 2383 | [Rusty Sickle](https://www.fab.com/listings/2c22a09e-2000-4423-b261-79258fc65d22) | S02 숫돌 옆 수리 낫 | 32cm 거친 나무 손잡이와 단순 곡선 날이 작업 도구로 명확함 | 날의 녹을 줄여 사용 부위 구분 |
| 2386 | [Rusty Wedge](https://www.fab.com/listings/2e5f5249-4de4-4f8c-b357-d0f64043e8f0) | S02 작업대 금속 끌 | 18cm 길쭉한 철제 쐐기의 두드린 머리와 납작한 날이 명확함 | 날·타격부 녹 완화 |
| 2387 | [Rusty Wedge](https://www.fab.com/listings/4e8bcc64-f7a3-4934-9d84-2e15ed382af0) | S02 장작 쪼개기 쐐기 | 17cm 넓은 금속 쐐기와 두드린 머리가 목재 작업 용도를 설명 | 균열 정도 정리·장작 접촉 위치 확인 |
