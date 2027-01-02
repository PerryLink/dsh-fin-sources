<div align="center">

# dsh-fin-sources

**DSH 0.4.x용 재무 데이터 소스 읽기 전용 연계 및 CUA SOP 거버넌스 플러그인**

DSH 0.4.x · v0.1.6 · Skill-Only · 설정 불필요

[简体中文](README.md) · [English](README-en.md) · [繁體中文](README-zh-TW.md) · [日本語](README-ja.md) · **한국어** · [हिन्दी](README-hi.md) · [Español](README-es.md) · [Português](README-pt.md) · [Français](README-fr.md) · [Deutsch](README-de.md) · [Русский](README-ru.md)

</div>

`dsh-fin-sources`(Cordis ID: `perrylink-fin-sources`)는 은행 거래내역, ERP, 전자세금계산서, Zotero 문헌의 읽기 전용 수집 우선순위("공식 내보내기 / API → 로컬 승인 파일 → 사람 승인 CUA SOP")와 승인 경계를 표준화하는 경량 skill-only 플러그인입니다. `finance-sources` 스킬과 `/finance-sources` 명령을 등록하며, 선행 도구가 없으면 명확히 "미실행"으로 보고합니다.

## 핵심 기능

- **3단계 읽기 전용 우선순위**: "공식 내보내기 / API → 로컬 승인 파일 → CUA SOP" 순서를 강제해 불필요한 화면 자동화를 방지합니다.
- **통합 데이터 소스 목록**: 은행, ERP(`dsh-kingdee`), 전자계산서(`dsh-einvoice`), Zotero(`dsh-zotero-bridge`)의 형식·승인 상태·증거 해시·누락 항목을 정리합니다.
- **엄격한 CUA SOP 게이트**: 내보내기가 불가능할 때만 수동 로그인과 G0–G3 승인 후 읽기 전용 CUA를 허용합니다.
- **명시적 미실행 보고**: 선행 플러그인이 없으면 "미실행"으로 표기하여 허위 완료를 방지합니다.

## 진입점

| 유형 | 이름 | 설명 |
| --- | --- | --- |
| Skill | `finance-sources` | 은행·ERP·계산서·Zotero 데이터의 읽기 전용 수집 우선순위와 CUA SOP 승인 경계를 규정합니다. |
| Command | `/finance-sources` | 기간별 데이터 소스 점검, 증거 해시 기록, 누락 확인을 시작합니다. |

## 설치

요구 사항: DSH `>=0.3.0-rc.4 <0.4.0-0 || >=0.4.0-alpha.1 <0.5.0-0`, Node.js `^24.22.3 || >=26.13.1` (순수 ESM, 런타임 의존성 없음).

```bash
dsh plugin --profile <name> add dsh-fin-sources
```

필요에 따라 `dsh-finops-suite`, `dsh-cua-industry-sop`, `dsh-finclose-workbench`와 함께 사용하거나 포함된 합성 샘플 `samples/bank.csv`로 흐름을 검증할 수 있습니다.

## 설정

이 플러그인은 별도 설정이 필요 없는 제로 컨피그 방식이며 Schemastery `Config` 키, 별도 환경 변수, 로컬 저장소를 사용하지 않습니다. 자세한 조합은 [docs/configuration.md](docs/configuration.md)를 참고하세요.

## 보안 및 개인정보

- **엄격한 읽기 전용 경계**: DB 쓰기, 승인/취소, 마스터 데이터 수정, 자동 송금/결제, 세무 신고, 계산서 발행을 금지하며 쓰기 의도 감지 시 즉시 중단합니다.
- **자격 증명 비접촉**: 비밀번호, OTP, UKey, CAPTCHA, API 키를 읽거나 저장·전달하지 않습니다.
- **무외부통신 및 데이터 최소화**: 자체 저장소·네트워크·모델 호출이 없으며 원본 명세는 컨텍스트·로그·스크린샷에 남기지 않습니다.

## 문서 및 라이선스

- 중국어 마켓 안내: [docs/MARKET-zh.md](docs/MARKET-zh.md)
- 영문 마켓 안내: [docs/MARKET-en.md](docs/MARKET-en.md)
- 스크린샷 스토리보드: [docs/SCREENSHOT-STORYBOARD.md](docs/SCREENSHOT-STORYBOARD.md)
- 상세 설정 및 생태계: [docs/configuration.md](docs/configuration.md) · [docs/family.md](docs/family.md)
- 라이선스: Apache-2.0, [LICENSE](LICENSE) 참조
