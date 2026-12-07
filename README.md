# U4A Workspace Plugins

U4A Workspace에서 사용하는 공식 **로컬 AI 및 확장 플러그인** 배포 저장소입니다.  
별도 Python·npm 설치 없이 Windows 설치 파일(`.exe`) 실행만으로 독립 설치되며, 모든 데이터는 **로컬 PC 내부에서만 처리**됩니다.

> 🚀 **공식 다운로드 포털(웹페이지)**: **https://u4aide.github.io/u4a-ws-plugins/**  
> *(카테고리·버전 드롭다운 필터, 검색, 한국어/영어 전환 지원)*

---

## 플러그인 목록

<details open>
<summary><h3>🧩 로컬 영한 번역 플러그인 (Local EN→KO Translator)</h3></summary>

PC 사양과 용도에 맞춰 원하는 플러그인을 선택 설치하세요. *(두 플러그인을 함께 설치해 전환 사용 가능)*

| 플러그인 | 추천 대상 및 PC 사양 | 버전 · 용량 | 다운로드 |
| :--- | :--- | :---: | :---: |
| **⚡ 경량 번역 (OPUS-MT)** | 저사양 PC · 빠른 단문/화면 번역<br><sub>최소: Win 10/11 64-bit, CPU 전용, RAM 4GB+, 여유공간 500MB+</sub> | `v4.0.0`<br>325 MB | [**다운로드 (.exe)**](https://github.com/u4aide/u4a-ws-plugins/releases/download/translator-opus-v4.0.0/U4A-WS-PRD-En2Ko-Translator-Plugin-Setup-v4.0.0.exe) |
| **✨ 고품질 번역 (Hy-MT2)** | SAP Help · 기술 문서 · 용어집(Glossary) 대응<br><sub>최소: RAM 8GB+, 1.5GB+ (CPU 폴백) / 권장: RAM 16GB+, Vulkan GPU 2GB+</sub> | `v4.0.0`<br>1.1 GB | [**다운로드 (.exe)**](https://github.com/u4aide/u4a-ws-plugins/releases/download/translator-hymt2-v4.0.0/U4A-WS-PRD-En2Ko-HyMT2-Plugin-Setup-v4.0.0.exe) |

</details>

<details>
<summary><h3>🧩 문서 요약 플러그인 (Summarizer · 준비 중)</h3></summary>

| 플러그인 | 추천 대상 및 PC 사양 | 버전 · 용량 | 상태 |
| :--- | :--- | :---: | :---: |
| **📝 문서 요약 (Summarizer)** | SAP Help / 기술 문서 핵심 요약 *(로컬 LLM 기반)* | `예정` | 준비 중 |

</details>

---

## 설치 및 이전 버전 안내

- **설치 방법**: **U4A Workspace를 종료**한 상태에서 `.exe` 설치 파일을 실행하면 자동으로 적용됩니다.
- **이전 버전 다운로드**: [**Releases**](https://github.com/u4aide/u4a-ws-plugins/releases) 페이지에서 버전 태그별로 내려받을 수 있습니다.
- **카탈로그 JSON**: [`manifest.json`](https://raw.githubusercontent.com/u4aide/u4a-ws-plugins/main/manifest.json)
- **오픈소스 라이선스**: OPUS-MT (`CC-BY-4.0`) · ONNX Runtime (`MIT`) · Hy-MT2 (`Apache-2.0`) · llama.cpp (`MIT`)
