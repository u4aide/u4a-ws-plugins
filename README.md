# U4A Workspace Plugins

U4A Workspace에서 사용하는 공식 로컬 AI 및 확장 플러그인 배포 저장소입니다.  
Official plugins and local AI extensions distribution hub for **U4A Workspace**.

> 모든 플러그인은 별도 Python·npm 설치 없이 Windows 설치 파일(`.exe`) 실행만으로 독립 설치되며, 데이터는 외부 서버로 전송되지 않고 로컬 PC 내부에서만 동작합니다.

---

## 🌐 로컬 영한 번역 플러그인 (Local EN→KO Translator)

사용자 PC 사양과 용도에 맞춰 원하는 플러그인을 선택해 설치할 수 있습니다. (두 플러그인 모두 동시 설치 가능)

| 플러그인 | 추천 용도 | PC 최소 / 권장 사양 | 설치 파일 크기 | 최신 버전 | 다운로드 |
| :--- | :--- | :--- | :---: | :---: | :---: |
| **경량 번역 (OPUS-MT)**<br>`u4a-en2ko-translator` | 저사양 PC, 빠른 단문·화면 번역 | **최소**: Win 10/11 64-bit, CPU 전용, RAM 4GB+ | ~325 MB | `v4.0.0` | [다운로드 (.exe)](https://github.com/u4aide/u4a-ws-plugins/releases/download/translator-opus-v4.0.0/U4A-WS-PRD-En2Ko-Translator-Plugin-Setup-v4.0.0.exe) |
| **고품질 번역 (Hy-MT2)**<br>`u4a-en2ko-translator-hymt2` | SAP Help, 기술 문서, 용어집(Glossary) 번역 | **최소**: Win 10/11 64-bit, RAM 8GB+, 여유공간 1.5GB+<br>**권장**: RAM 16GB+, Vulkan GPU (VRAM 2GB+) | ~1.1 GB | `v4.0.0` | [다운로드 (.exe)](https://github.com/u4aide/u4a-ws-plugins/releases/download/translator-hymt2-v4.0.0/U4A-WS-PRD-En2Ko-HyMT2-Plugin-Setup-v4.0.0.exe) |

- 전체 릴리즈 목록 보기: [Releases](https://github.com/u4aide/u4a-ws-plugins/releases)

---

## 📂 설치 경로 안내

설치 파일 실행 시 아래 경로에 자동으로 설치됩니다. (`translator` 폴더가 없으면 자동 생성)

```text
%APPDATA%\com.u4a.ws\plugins\local-llms\translator\<플러그인폴더>
```

---

## 📋 카탈로그 매니페스트 (`manifest.json`)

U4A Workspace 앱에서 설치 가능한 플러그인 목록과 최신 버전을 자동 조회할 때 아래 JSON을 사용합니다.

```text
https://raw.githubusercontent.com/u4aide/u4a-ws-plugins/main/manifest.json
```

---

## 📄 오픈소스 모델 및 엔진 라이선스

- **OPUS-MT (`Helsinki-NLP/opus-mt-tc-big-en-ko`)**: CC-BY-4.0
- **ONNX Runtime (`onnxruntime-node`)**: MIT
- **Hy-MT2 (`tencent/Hy-MT2-1.8B-GGUF`)**: Apache-2.0
- **llama.cpp**: MIT
