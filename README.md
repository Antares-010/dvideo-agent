<div align="center">

<img src="showcase/images/hero-banner.png" alt="dvideo-agent — All-in-One AI Video Agent Skill Suite" width="100%" />

# 🎬 dvideo-agent

**Bộ Siêu Skill Tổng Hợp Sản Xuất Video Bằng AI & Code cho Google Antigravity, Claude Code & OpenAI Codex**

*Nghiên cứu video mẫu → Đạo diễn góc quay → Dựng hoạt hình 2D/3D/Giấy/Stickman bằng code → Kiểm thử & Xuất MP4 sắc nét — ngay trên máy tính cá nhân.*

[![Skills](https://img.shields.io/badge/Skills-16%20Groups%20(35%20SKILL.md)-38bdf8?style=for-the-badge)](SKILL.md)
[![Engine](https://img.shields.io/badge/Engine-Remotion%20%2B%20Three.js%20%2B%20Canvas-fde047?style=for-the-badge)](starter-kit/)
[![Agents](https://img.shields.io/badge/Compatible-Antigravity%20%7C%20Claude%20Code%20%7C%20Codex-a78bfa?style=for-the-badge)](install.sh)
[![License](https://img.shields.io/badge/License-MIT%20%2F%20Apache--2.0-34d399?style=for-the-badge)](CREDITS.md)

[Cài đặt nhanh](#-cài-đặt-nhanh-trong-60-giây) · [Kiến trúc 4 giai đoạn](#-kiến-trúc-quy-trình-4-giai-đoạn) · [Showcase & Hướng dẫn từng Skill](#-showcase--hướng-dẫn-chi-tiết-từng-skill) · [Starter Kit](#-dùng-ngay-với-starter-kit) · [Combo thực chiến](#-combo-workflow-thực-chiến) · [Ghi công](#-ghi-công--bản-quyền)

</div>

---

## ✨ Tại sao nên dùng `dvideo-agent`?

Thay vì phải cài rời rạc từng repo GitHub rồi loay hoay nối các bước thủ công, **`dvideo-agent`** gom toàn bộ hệ sinh thái **AI Video Agent Skills** tinh chọn nhất vào **1 kho duy nhất**, đi kèm:

- 🎯 **Nhân vật & phong cách nhất quán 100%:** Toàn bộ video được dựng bằng code (`Remotion`, `Three.js`, `SVG/Canvas`), không bị biến dạng mặt hay lỗi chữ như các công cụ AI Video sinh ảnh đại trà.
- 🧩 **1 Meta-Skill tổng (`SKILL.md`) tự động điều phối:** Bạn chỉ cần mô tả ý tưởng, AI Agent sẽ tự đọc đúng skill con phù hợp trong 4 giai đoạn.
- ⚡ **Cài 1 lệnh cho mọi AI Agent:** Script `install.sh` tự động cài vào **Google Antigravity**, **Claude Code**, **OpenAI Codex**, hoặc riêng từng dự án.
- 📦 **Kèm sẵn `starter-kit/` gọn nhẹ (~330 KB):** Khóa sẵn phiên bản `Remotion + Three.js + React` tương thích 100%, kèm script tạo giọng đọc miễn phí (`Edge TTS` xuất luôn timing từng từ `words.json`), chụp khung hình kiểm thử và QA tự động.
- 📸 **Đã kiểm chứng bằng sản phẩm thật:** Mọi ảnh minh họa dưới đây đều được trích xuất trực tiếp từ các video đã render thành công trên máy cá nhân.

---

## 🗺️ Kiến trúc quy trình 4 giai đoạn

```mermaid
flowchart LR
    A["01 · RESEARCH\nwatch · rea-video\n(Phân tích video mẫu)"] --> B["02 · DIRECTING\nshot-director · still-to-film\n(Lập shot list & góc quay)"]
    B --> C["03 · PRODUCTION (11 skills)\nRemotion · 3D · Papercraft\nCutaway · Stickman · Triết lý"]
    C --> D["04 · CRAFT & QA\nThree.js (18) · Playwright QA\n(Tinh chỉnh 3D & kiểm lỗi frame)"]
    D --> E["🎬 Xuất MP4 1080p / 2K\nYouTube Shorts · Reels · TikTok · 16:9"]
```

---

## 🚀 Cài đặt nhanh trong 60 giây

### Yêu cầu môi trường
- **Node.js** `>= 20` và **npm**
- **Python** `>= 3.10` *(cài thêm `pip install edge-tts numpy scipy pillow` nếu dùng script tạo giọng đọc & mix SFX)*
- **FFmpeg** và **Google Chrome / Chromium** *(để Remotion render khung hình)*

### Bước 1: Clone repo về máy
```bash
git clone https://github.com/Antares-010/dvideo-agent.git
cd dvideo-agent
```

### Bước 2: Cài toàn bộ bộ Skill bằng 1 lệnh

```bash
# Xem trước danh sách 35 skill sẽ cài (không thay đổi máy)
./install.sh --antigravity --dry-run

# Cài vào Google Antigravity (~/.gemini/config/skills/)
./install.sh --antigravity

# Hoặc cài vào Claude Code (~/.claude/skills/)
./install.sh --claude

# Hoặc tự động cài vào tất cả AI Agent đã có trên máy
./install.sh --all

# Hoặc cài cục bộ vào riêng 1 thư mục dự án
./install.sh --project /duong-dan/du-an-cua-ban
```

> 💡 **Mẹo:** Mặc định `install.sh` tạo **symlink** để khi bạn `git pull` cập nhật repo thì toàn bộ skill cũng tự cập nhật theo. Nếu muốn copy bản độc lập, thêm cờ `--copy`. Để gỡ bỏ, chạy `./install.sh --antigravity --uninstall`.

### Bước 3: Mở AI Agent và ra lệnh ngay!
Mở **Google Antigravity** (hoặc **Claude Code**) tại thư mục làm việc của bạn (ví dụ `starter-kit/`), rồi gõ:
```text
Dùng skill dvideo-agent, tạo cho tôi một video dọc 55 giây giải thích cơ chế hoạt động của loài tôm súng (Pistol Shrimp) theo phong cách cắt lớp hoạt hình.
```

---

## 📋 Danh mục toàn bộ Skills trong `dvideo-agent`

| Giai đoạn | Tên Skill | Đường dẫn | Tỷ lệ | Công dụng chính |
|---|---|---|---|---|
| **01 · Research** | `watch` | `skills/01-research/watch/` | Mọi | Xem & tóm tắt video từ URL/local, rút keyframe + transcript |
| **01 · Research** | `rea-video` | `skills/01-research/rea-video/` | Mọi | Mổ xẻ ngược video mẫu từng shot, âm thanh, overlay, nhịp dựng |
| **02 · Directing** | `shot-director` | `skills/02-directing/shot-director/` | Mọi | Đạo diễn 22 kiểu chuyển động camera, shot list & nhịp cắt |
| **02 · Directing** | `still-to-film` | `skills/02-directing/still-to-film/` | Mọi | Biến ảnh tĩnh thành chuỗi cảnh phim có chiều sâu parallax |
| **03 · Production** | `remotion-topic-explainer` | `skills/03-production/remotion-topic-explainer/` | 9:16 | Giải thích kiến thức, tâm lý, công nghệ hiện đại (50–60s) |
| **03 · Production** | `life-philosophy-video` | `skills/03-production/life-philosophy-video/` | 16:9 | Video ngang triết lý sống, chiêm nghiệm, cắt cảnh nhanh |
| **03 · Production** | `love-psychology-video` | `skills/03-production/love-psychology-video/` | 9:16 | Video chibi tối giản nền đêm vàng hổ phách (tâm lý / chữa lành) |
| **03 · Production** | `papercraft-video` + `papercraft` | `skills/03-production/papercraft-video/` | 9:16 / 16:9 | Thế giới giấy 3D pop-up / mô hình diorama thủ công |
| **03 · Production** | `wildworld-cutaway-short` | `skills/03-production/wildworld-cutaway-short/` | 9:16 & 16:9 | Hoạt hình cắt lớp khoa học – thiên nhiên + HUD meter/counter |
| **03 · Production** | `cartoon-3d-short` | `skills/03-production/cartoon-3d-short/` | 9:16 (2K) | Nhân vật 2D trong thế giới 3D có viền mực (Three.js + Remotion) |
| **03 · Production** | `directing-stickman-videos` | `skills/03-production/directing-stickman-videos/` | 9:16 / 16:9 | Hoạt hình người que (Stickman) kể chuyện Faceless |
| **03 · Production** | `comparison-video` | `skills/03-production/comparison-video/` | 9:16 | So sánh trực quan A vs B (công nghệ, sản phẩm, khái niệm) |
| **03 · Production** | `repo-to-video` | `skills/03-production/repo-to-video/` | 9:16 | Giới thiệu & review trực tiếp 1 GitHub repository |
| **03 · Production** | `content-to-video` | `skills/03-production/content-to-video/` | 9:16 | Chuyển URL bài blog / file `.txt` / kịch bản thành video ngắn |
| **04 · Craft & QA** | `threejs-skills` *(18 sub-skills)* | `skills/04-craft-and-qa/threejs-skills/` | 3D | Ánh sáng, vật liệu, shader, animation, postprocessing Three.js |
| **04 · Craft & QA** | `webapp-testing` | `skills/04-craft-and-qa/webapp-testing/` | QA | Kiểm thử và chụp ảnh tự động giao diện render bằng Playwright |

---

## 🎨 Showcase & Hướng dẫn chi tiết từng Skill

> 📸 *Tất cả ảnh dạng lưới 4 khung dưới đây đều được trích xuất trực tiếp từ các video thật đã render bằng chính bộ skill này.*

---

### 1. Nhóm Sản xuất Video (`03-production`)

#### 🔹 1.1. `remotion-topic-explainer` — Giải thích chủ đề hiện đại (9:16 · 50–60s)
<img src="showcase/images/demo-topic-explainer.jpg" alt="Showcase remotion-topic-explainer — Baader-Meinhof Phenomenon" width="100%" />

*Trích từ video đã render: **Ảo giác tần suất (Baader-Meinhof Phenomenon)** — 1080×1920, 30 fps.*

- **Khi nào dùng:** Làm video giải thích tâm lý học, công nghệ, kiến thức đời sống với giao diện dark UI tinh tế, motion typography mượt và phụ đề khớp từng câu.
- **Giọng đọc hỗ trợ:** Edge TTS hoặc CIT Voice Studio offline (cấu hình qua `TTS_PROVIDER` trong `.env`).
- **Prompt mẫu copy-paste:**
  ```text
  Dùng skill remotion-topic-explainer, tạo video dọc 55 giây tiếng Việt giải thích "Hiệu ứng Cửa sổ vỡ (Broken Windows Theory)" với hook 3 giây đầu gây tò mò, 3 ví dụ trực quan và câu hỏi thảo luận ở cuối.
  ```

---

#### 🔹 1.2. `papercraft-video` + `papercraft` — Video thế giới giấy 3D Pop-up / Diorama (9:16)
<img src="showcase/images/demo-papercraft.jpg" alt="Showcase papercraft-video — Con Tàu Theseus" width="100%" />

*Trích từ video đã render: **Nghịch lý Con Tàu Theseus** — thế giới mô hình giấy 3D dựng bằng Three.js, hiệu ứng đổ bóng tầng & tilt-shift macro.*

- **Khi nào dùng:** Kể chuyện triết học, lịch sử, giải thích khái niệm bằng thẩm mỹ **sách pop-up giấy cắt thủ công 3D** cực kỳ độc đáo và khó đụng hàng.
- **Điểm mạnh:** Tự động phối hợp `papercraft` (nguyên lý bản lề gấp giấy, viền cắt cardstock, ánh sáng ấm) với `papercraft-video` (giọng đọc + phụ đề 1 dòng).
- **Prompt mẫu copy-paste:**
  ```text
  Dùng skill papercraft-video, tạo video giấy 3D pop-up 55 giây kể về "Nghịch lý Con Tàu Theseus" với mô hình 2 con tàu gỗ A và B trên mặt biển giấy, có biển báo gỗ nhỏ và phụ đề tiếng Việt.
  ```

---

#### 🔹 1.3. `wildworld-cutaway-short` & `cartoon-3d-short` — Hoạt hình cắt lớp khoa học & 2D-trong-3D (9:16 & 16:9)
<img src="showcase/images/demo-cutaway-short.jpg" alt="Showcase wildworld-cutaway-short — The Diving Bell Spider" width="100%" />

*Trích từ video dọc 9:16 đã render: **The Diving Bell Spider** — cắt lớp hồ nước, thanh `BELL AIR / OXYGEN`, phép so sánh cốc úp ngược, bộ đếm `DAILY REFILL` và phụ đề Pop-word tiếng Anh.*

<img src="showcase/images/demo-cutaway-16x9.jpg" alt="Showcase 16:9 compilation — 5 Animal Superpowers" width="100%" />

*Trích từ video tổng hợp 16:9 đã render: **5 Animal Superpowers** — gom các tập Shorts thành video ngang YouTube dài 6+ phút có thanh tiến độ chương & bảng thông số.*

- **Khi nào dùng:** Xây kênh YouTube Shorts / Facebook Reels (tiếng Anh ăn RPM Mỹ/Âu hoặc tiếng Việt) về động vật, khoa học, lịch sử kiểu **nhân vật 2D biểu cảm trong bối cảnh cắt lớp / thế giới 3D**, sau đó ghép thành video dài 16:9 để kéo 4.000 giờ xem.
- **Điểm mạnh:** Tích hợp sẵn `toon.ts`, HUD (`MeterBadge`, `CounterPill`, `DayProgressPill`), `PopCaptions` khớp `words.json`, tổng hợp nhạc nền + SFX không bản quyền và script QA kiểm lỗi từng frame (`short_qa.py`).
- **Prompt mẫu copy-paste:**
  ```text
  Dùng skill wildworld-cutaway-short kết hợp shot-director, tạo video dọc 55 giây tiếng Anh về "The Pistol Shrimp" có mặt cắt đáy biển, đồng hồ nhiệt độ 4,800°C, bảng so sánh Claw Hit ❌ vs Cavitation Bubble ✅ và phụ đề PopCaptions.
  ```
  ```text
  Dùng skill cartoon-3d-short, dựng short 60 giây phong cách nhân vật 2D viền mực trong thị trấn 3D Three.js kể một câu chuyện lịch sử bất ngờ có thật, xuất 2K dọc 1440x2560.
  ```

---

#### 🔹 1.4. `life-philosophy-video` — Video ngang 16:9 Triết lý sống & Chiêm nghiệm
<img src="showcase/images/demo-life-philosophy.jpg" alt="Showcase life-philosophy-video — Chờ Đợi Bước Ngoặt" width="100%" />

*Trích từ video ngang 16:9 đã render: **Chờ Đợi Bước Ngoặt** — nhân vật tối giản đặc trưng, ánh sáng sâu lắng, nhịp cắt nhanh.*

- **Khi nào dùng:** Làm video YouTube ngang 16:9 dài 2–5 phút về chiêm nghiệm cuộc sống, bài học trưởng thành, chữa lành tinh thần theo nhịp kể chuyện sâu lắng (phối hợp rất mượt với CIT Voice Studio).
- **Prompt mẫu copy-paste:**
  ```text
  Dùng skill life-philosophy-video, tạo video ngang 16:9 dài 2 phút với chủ đề "Đừng chờ một bước ngoặt lớn mới bắt đầu thay đổi", nhịp cắt dứt khoát và nhân vật nhất quán từ đầu đến cuối.
  ```

---

#### 🔹 1.5. `love-psychology-video` — Video dọc Chibi Tâm lý & Chữa lành (Midnight Amber)
<img src="showcase/images/demo-love-psychology.jpg" alt="Showcase love-psychology-video — Cuối Năm Đừng So Sánh" width="100%" />

*Trích từ video dọc 9:16 đã render: **Cuối Năm Đừng So Mình Với Ai** — phong cách Midnight Amber Storybook ấm áp, chữ vàng hổ phách nổi bật.*

- **Khi nào dùng:** Series TikTok / Reels / Shorts về tâm lý tình yêu, áp lực đồng trang lứa, chữa lành cảm xúc với nhân vật chibi tối giản trên nền đêm ấm áp.
- **Prompt mẫu copy-paste:**
  ```text
  Dùng skill love-psychology-video, dựng video dọc 90 giây chủ đề "Vì sao cuối năm ta hay thấy mình chậm hơn người khác?", dùng bảng màu Midnight Amber Storybook và chia 4 hồi cảm xúc rõ ràng.
  ```

---

#### 🔹 1.6. `directing-stickman-videos` — Hoạt hình Người Que (Stickman) Faceless
<img src="showcase/images/demo-stickman-vertical.jpg" alt="Showcase directing-stickman-videos — Burnout Prehistoric" width="100%" />

<img src="showcase/images/demo-stickman-story.jpg" alt="Showcase directing-stickman-videos — Lời Dặn Lúc Nửa Đêm" width="100%" />

*Trích từ 2 video thật đã render: **Người tiền sử & Stress Deadline** (hài hước/giải thích) và **Lời Dặn Lúc Nửa Đêm** (kể chuyện kinh dị dân gian).*

- **Khi nào dùng:** Làm kênh Faceless YouTube / TikTok phong cách **người que vẽ tay tối giản** (giải thích khoa học, tâm lý đen, chuyện kể ban đêm, châm biếm công sở). Rất nhẹ máy và render nhanh.
- **Prompt mẫu copy-paste:**
  ```text
  Dùng skill directing-stickman-videos, chuyển kịch bản sau thành video dọc người que 45 giây giải thích vì sao não người hiện đại luôn stress vì thông báo điện thoại, phong cách giấy kem vẽ tay tối giản.
  ```

---

#### 🔹 1.7. 3 Skill Chuyên dụng Tech/Content *(Preview image — sample video coming soon)*

| `comparison-video` (So sánh A vs B) | `repo-to-video` (Review GitHub Repo) | `content-to-video` (Bài viết → Video) |
| :---: | :---: | :---: |
| <img src="showcase/images/preview-comparison-video.jpg" alt="Preview comparison-video" width="260" /> | <img src="showcase/images/preview-repo-to-video.jpg" alt="Preview repo-to-video" width="260" /> | <img src="showcase/images/preview-content-to-video.jpg" alt="Preview content-to-video" width="260" /> |
| *Preview image — sample video coming soon* | *Preview image — sample video coming soon* | *Preview image — sample video coming soon* |

- **`comparison-video`** — Prompt mẫu:
  ```text
  Dùng skill comparison-video, làm video dọc 50 giây so sánh "Docker vs Máy ảo (VM)" theo từng tiêu chí tốc độ, dung lượng RAM và khi nào nên chọn cái nào.
  ```
- **`repo-to-video`** — Prompt mẫu:
  ```text
  Dùng skill repo-to-video, đọc thông tin thật từ repo https://github.com/Cuongyd196/cit-voice-studio rồi làm video dọc 55 giây giới thiệu tính năng nổi bật và cách cài đặt.
  ```
- **`content-to-video`** — Prompt mẫu:
  ```text
  Dùng skill content-to-video, chuyển nội dung file script.txt (hoặc URL bài blog này) thành video ngắn 60 giây giữ đúng ý chính, có nhấn mạnh số liệu và phụ đề.
  ```

---

### 2. Nhóm Nghiên cứu & Phân tích Video (`01-research`)

#### 🔍 `watch` (`skills/01-research/watch/`)
- **Công dụng:** Cho AI Agent "xem" video từ link YouTube/TikTok hoặc file `.mp4` trên máy (tự trích keyframe + phụ đề/WhisperX, hoặc dùng Gemini Video API nếu có `GEMINI_API_KEY`).
- **Prompt mẫu:**
  ```text
  Dùng skill watch xem file references/ref-1.mp4 và tóm tắt cấu trúc mở bài 3 giây đầu, các mốc chuyển cảnh chính và cách họ giữ chân người xem.
  ```

#### 🔬 `rea-video` (`skills/01-research/rea-video/`)
- **Công dụng:** Mổ xẻ ngược (reverse-engineer) một video mẫu theo **từng shot**: phân loại cảnh quay thật / AI / 2D / 3D / code, đo thời lượng từng cú cắt, lớp chữ overlay, nhạc nền, SFX và xuất báo cáo `VIDEO.md` để AI học theo đúng nhịp dựng.
- **Prompt mẫu:**
  ```text
  Dùng skill rea-video phân tích chi tiết references/ref-1.mp4, lập bảng phân cảnh từng shot, chỉ rõ các hiệu ứng HUD/chữ nổi và rút ra file STYLE_BLUEPRINT.md để tái sử dụng cho kênh của tôi.
  ```

---

### 3. Nhóm Đạo diễn & Chuyển động Camera (`02-directing`)

#### 🎥 `shot-director` (`skills/02-directing/shot-director/`)
- **Công dụng:** Chuyển những câu mô tả mơ hồ (*"làm cho điện ảnh hơn"*) thành **lệnh quay chính xác** dựa trên 22 kỹ thuật chuyển động camera (*dolly, pedestal, crane, whip pan, dolly zoom...*), quy tắc nhịp cắt và bố cục safe-zone cho khung dọc 9:16.
- **Prompt mẫu:**
  ```text
  Dùng skill shot-director lập shot list chi tiết cho kịch bản 55 giây sau theo tỷ lệ dọc 9:16: quy định rõ cỡ cảnh, góc máy, điểm bắt đầu → kết thúc của camera và giữ Frame 0 đủ đẹp làm thumbnail.
  ```

#### 🖼️ `still-to-film` (`skills/02-directing/still-to-film/`)
- **Công dụng:** Biến các bức ảnh tĩnh / minh họa 2D thành chuỗi cảnh chuyển động có chiều sâu parallax.
- **Prompt mẫu:**
  ```text
  Dùng skill still-to-film thiết kế kế hoạch camera parallax cho 5 bức ảnh minh họa trong thư mục assets/ để dựng thành một đoạn intro 15 giây mượt mà.
  ```

---

### 4. Nhóm Đồ họa 3D nâng cao & Kiểm thử (`04-craft-and-qa`)

#### 🧊 `threejs-skills` (`skills/04-craft-and-qa/threejs-skills/` — 18 sub-skills)
- **Công dụng:** Bộ tri thức chuyên sâu cho `Three.js` và `React Three Fiber` (ánh sáng, vật liệu PBR/toon, shader, postprocessing bloom/DOF, tối ưu hiệu năng WebGL).
- **Prompt mẫu:**
  ```text
  Dùng threejs-lighting và threejs-postprocessing để nâng cấp cảnh 3D trong DemoShort.tsx: thêm ánh sáng mặt trời chiếu xiên dưới nước, sương mù chiều sâu và bloom nhẹ cho bọt khí.
  ```

#### 🧪 `webapp-testing` (`skills/04-craft-and-qa/webapp-testing/`)
- **Công dụng:** Tự động mở Remotion Studio / trang web preview bằng Playwright headless để kiểm tra console error và chụp ảnh kiểm thử tự động.
- **Prompt mẫu:**
  ```text
  Dùng skill webapp-testing khởi chạy Remotion Studio và chụp ảnh màn hình kiểm tra xem có lỗi render hay tràn khung chữ nào không.
  ```

---

## 🛠️ Dùng ngay với `starter-kit/`

Nếu bạn chưa có dự án Remotion sẵn, mở ngay thư mục **`starter-kit/`** và chạy:

```bash
cd starter-kit
cp .env.example .env
npm install
```

### Các lệnh thường dùng trong `starter-kit/`

```bash
# 1. Tạo giọng đọc tiếng Anh / tiếng Việt miễn phí + xuất timing từng từ (words.json)
#    (Cần cài 1 lần: pip install edge-tts)
python3 scripts/generate-voice.py ../out/ep1/script.txt ../out/ep1/voice en-US-BrianMultilingualNeural +10%
# Hoặc giọng tiếng Việt:
python3 scripts/generate-voice.py ../out/ep1/script.txt ../out/ep1/voice vi-VN-NamMinhNeural +10%

# 2. Mở giao diện xem trước trực quan (Remotion Studio)
npm run studio

# 3. Xuất nhanh vài khung hình tĩnh (0.8s/ảnh) để AI kiểm tra lỗi trước khi render full
node scripts/render-stills.mjs DemoShort ../out/demo_still_ 0,45 0.5

# 4. Kiểm tra lỗi TypeScript
npm run typecheck

# 5. Render video hoàn chỉnh (1080x1920 hoặc 2K 1440x2560)
npm run render:demo
npm run render:demo:2k

# 6. Chạy kiểm định chất lượng (phát hiện frame đen/trắng/đứng hình & độ lớn âm thanh)
python3 scripts/short_qa.py ../out/demo_1080p.mp4 ../out/qa
```

### Các module tái sử dụng có sẵn trong `starter-kit/src/kit/`
- `toon.ts` — Thư viện vẽ nhân vật 2D biểu cảm (viền mực đậm, nhiều biểu cảm khuôn mặt).
- `captions.tsx` — Component `PopCaptions` bật chữ động từng từ đồng bộ chuẩn theo `words.json`.
- `hud.tsx` — Các widget đồ họa giáo dục (`MeterBadge`, `DayProgressPill`, `CounterPill`).
- `camera.ts` — Toán học chuyển động camera mượt (`smootherstep`, `creepingPush`, `impactKick`).

---

## 🔥 Combo Workflow thực chiến

Đây là công thức phối hợp mạnh nhất của **`dvideo-agent`** để dựng 1 kênh YouTube Shorts / Reels từ con số 0:

1. **Bước 1 — Học phong cách đối thủ (1 lần duy nhất):**
   Bỏ 1–3 video mẫu vào `references/` → gọi **`watch`** + **`rea-video`** phân tích nhịp cắt, bảng màu, HUD → xuất thành `STYLE_BLUEPRINT.md`.
2. **Bước 2 — Lên kịch bản & giọng đọc:**
   Viết kịch bản 50–58 giây (Hook 3s đầu + 1 phép ẩn dụ đời thường + cú twist ở giây 40) → chạy `scripts/generate-voice.py` lấy `voice.mp3` + `words.json`.
3. **Bước 3 — Lập shot list & Dựng cảnh:**
   Gọi **`shot-director`** khóa chuyển động camera → gọi skill sản xuất tương ứng (**`wildworld-cutaway-short`**, **`papercraft-video`**, **`remotion-topic-explainer`**, hoặc **`directing-stickman-videos`**) dựng code khớp từng frame theo `words.json`.
4. **Bước 4 — Soi ảnh tĩnh & Xuất bản:**
   Chụp 6–8 frame bằng `scripts/render-stills.mjs` → sửa sạch mọi lỗi bố cục/chữ → render MP4 `1080×1920` (hoặc `2K`) → kiểm định bằng `short_qa.py` → đăng đồng bộ lên YouTube Shorts, Facebook Reels và TikTok!

---

## 📁 Cấu trúc thư mục

```text
dvideo-agent/
├── README.md                  # Tài liệu chính (bạn đang đọc)
├── SKILL.md                   # Meta-skill tổng tự động điều phối 4 giai đoạn
├── CREDITS.md                 # Danh sách ghi công tác giả & bản quyền upstream
├── LICENSE                    # MIT License
├── install.sh                 # Script cài nhanh 1 lệnh cho Antigravity / Claude Code / Codex
├── showcase/
│   └── images/                # Ảnh minh họa trích từ các video đã render thật + preview
├── skills/
│   ├── 01-research/           # watch, rea-video
│   ├── 02-directing/          # shot-director, still-to-film
│   ├── 03-production/         # 11 skill sản xuất video (Remotion, 3D, Papercraft, Cutaway, Stickman...)
│   └── 04-craft-and-qa/       # threejs-skills (18 sub-skills), webapp-testing
└── starter-kit/               # Khung dự án Remotion + Three.js + TTS + QA gọn nhẹ (~330 KB)
```

---

## 💡 Mẹo nhỏ khi sử dụng thực tế
- **Tiết kiệm ổ đĩa khi render Remotion:** Mỗi lần bundle Remotion có thể tạo thư mục tạm trong `/tmp`. Bạn nên cấu hình `REMOTION_TMP` trong `.env` trỏ sang ổ đĩa còn nhiều dung lượng trống và thỉnh thoảng dọn `remotion-webpack-bundle-*`.
- **Không cần card rời NVIDIA:** Toàn bộ pipeline Remotion + SVG/Canvas/Three.js đều chạy tốt trên CPU đa nhân / iGPU (nên render test ở `1080×1920` hoặc `--scale 0.5` cho ảnh tĩnh, chỉ xuất `2K` cho bản chốt cuối).
- **Giọng tiếng Việt tự nhiên 100% offline:** Kết hợp với [CIT Voice Studio](https://github.com/Cuongyd196/cit-voice-studio) bằng cách đặt `TTS_PROVIDER=cit` trong `starter-kit/.env`.

---

## 🙏 Ghi công & Bản quyền

`dvideo-agent` đứng trên vai cộng đồng mã nguồn mở tuyệt vời. Vui lòng xem chi tiết danh sách tác giả gốc và bản quyền từng skill (`MIT` / `Apache-2.0`) tại **[CREDITS.md](CREDITS.md)** và **[LICENSE](LICENSE)**.

Nếu thấy bộ skill này hữu ích cho hành trình làm nội dung của bạn, hãy tặng repo một **⭐ Star** và gửi PR chia sẻ thêm phong cách video mới nhé!
