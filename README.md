# U4A Workspace Plugins

U4A Workspace에서 사용하는 공식 **로컬 AI 및 확장 플러그인** 배포 저장소입니다.  
별도 Python·npm 설치 없이 Windows 설치 파일(`.exe`) 실행만으로 독립 설치되며, 모든 데이터는 **로컬 PC 내부에서만 처리**됩니다.

[🌐 번역 플러그인](#-1-로컬-영한-번역-플러그인-translator) · [🧩 추가 확장 플러그인](#-2-추가-플러그인-카테고리-확장-예시) · [📂 설치 안내](#-설치-안내) · [📦 전체 릴리즈](https://github.com/u4aide/u4a-ws-plugins/releases)

---

## 🌐 1. 로컬 영한 번역 플러그인 (`translator`)

PC 사양과 용도에 맞춰 원하는 플러그인을 선택 설치하세요. *(두 플러그인을 함께 설치해 전환 사용 가능)*

| 플러그인 | 추천 대상 및 특징 | 버전 · 용량 | 다운로드 |
| :--- | :--- | :---: | :---: |
| **⚡ 경량 번역 (OPUS-MT)** | 저사양 PC · 빠른 단문/화면 번역 *(CPU 전용, RAM 4GB+)* | `v4.0.0`<br>325 MB | [**다운로드 (.exe)**](https://github.com/u4aide/u4a-ws-plugins/releases/download/translator-opus-v4.0.0/U4A-WS-PRD-En2Ko-Translator-Plugin-Setup-v4.0.0.exe) |
| **✨ 고품질 번역 (Hy-MT2)** | SAP Help · 기술 문서 · 용어집 대응 *(최소 RAM 8GB / 권장 GPU 2GB+)* | `v4.0.0`<br>1.1 GB | [**다운로드 (.exe)**](https://github.com/u4aide/u4a-ws-plugins/releases/download/translator-hymt2-v4.0.0/U4A-WS-PRD-En2Ko-HyMT2-Plugin-Setup-v4.0.0.exe) |

<details>
<summary><b>📌 번역 플러그인 상세 사양 및 설치 폴더 보기</b></summary>

<br>

- **경량 번역 (OPUS-MT)** — `u4a-en2ko-translator`
  - **최소 사양**: Windows 10/11 64-bit, RAM 4GB+, 여유공간 500MB+
  - **엔진/모델**: `onnxruntime-node` + `Helsinki-NLP/opus-mt-tc-big-en-ko` (INT8)
  - **설치 경로**: `%APPDATA%\com.u4a.ws\plugins\local-llms\translator\u4a-en2ko-translator`
- **고품질 번역 (Hy-MT2)** — `u4a-en2ko-translator-hymt2`
  - **최소 사양**: Windows 10/11 64-bit, RAM 8GB+, 여유공간 1.5GB+ *(외장 GPU 없어도 CPU 자동 폴백)*
  - **권장 사양**: RAM 16GB+, Vulkan 지원 GPU (NVIDIA / AMD / Intel, VRAM 2GB+)
  - **엔진/모델**: `llama.cpp` (Vulkan/CPU) + `tencent/Hy-MT2-1.8B` (Q4_K_M)
  - **설치 경로**: `%APPDATA%\com.u4a.ws\plugins\local-llms\translator\u4a-en2ko-translator-hymt2`

</details>

---

## 🧩 2. 추가 플러그인 카테고리 *(확장 예시 · 준비 중)*

> 앞으로 새로운 기능의 플러그인이 추가되면 아래처럼 카테고리 섹션만 하나씩 추가됩니다.

| 플러그인 | 추천 대상 및 특징 | 버전 · 용량 | 상태 |
| :--- | :--- | :---: | :---: |
| **📝 문서 요약 (Summarizer)** | SAP Help / 기술 문서 핵심 요약 *(로컬 LLM 기반)* | `예정` | 준비 중 |

---

## 📂 설치 안내

1. 위 표에서 원하는 플러그인의 **다운로드 (.exe)** 를 클릭해 설치 파일을 받습니다.
2. **U4A Workspace를 종료**한 상태에서 `.exe`를 실행해 설치합니다.
3. 설치 경로: `%APPDATA%\com.u4a.ws\plugins\local-llms\<카테고리>\<플러그인폴더>`
4. 이전 버전이 필요하면 [**Releases**](https://github.com/u4aide/u4a-ws-plugins/releases) 페이지에서 태그별로 내려받을 수 있습니다.

---

## 📋 앱 연동용 매니페스트 & 라이선스

- **카탈로그 JSON**: [`manifest.json`](https://raw.githubusercontent.com/u4aide/u4a-ws-plugins/main/manifest.json)
- **오픈소스 라이선스**: OPUS-MT (`CC-BY-4.0`) · ONNX Runtime (`MIT`) · Hy-MT2 (`Apache-2.0`) · llama.cpp (`MIT`)
