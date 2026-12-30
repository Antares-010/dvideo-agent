---
name: dvideo-agent
description: >-
  All-in-one AI video production orchestrator combining 4 stages of open-source video skills:
  (1) Research & reverse-engineering (watch, rea-video),
  (2) Cinematic directing (shot-director, still-to-film),
  (3) Code-rendered video production (remotion-topic-explainer, comparison-video, repo-to-video,
  content-to-video, papercraft, papercraft-video, life-philosophy-video, love-psychology-video,
  cartoon-3d-short, wildworld-cutaway-short, directing-stickman-videos), and
  (4) 3D craft & visual QA (threejs-skills, webapp-testing).
  Use when the user wants to analyze a reference video, plan a storyboard, or produce vertical 9:16
  Shorts/Reels/TikTok or widescreen 16:9 YouTube videos using code (Remotion, Three.js, Canvas/SVG, Stickman).
---

# dvideo-agent — Meta-Skill điều phối sản xuất Video bằng AI & Code

`dvideo-agent` là bộ skill tổng hợp cho phép AI Agent (Google Antigravity, Claude Code, OpenAI Codex, Cursor...) tự động chọn đúng quy trình và kỹ năng con để **nghiên cứu video mẫu → lập kịch bản & góc quay → dựng video bằng code → kiểm thử khung hình & xuất file MP4**.

## Quy tắc điều phối (Skill Routing)

Khi người dùng gửi yêu cầu, **luôn đọc `SKILL.md` của skill con phù hợp nhất** bên dưới trước khi viết code:

### Giai đoạn 1 — Nghiên cứu & Mổ xẻ Video mẫu (`skills/01-research/`)
| Nhu cầu người dùng | Skill con cần đọc | Đường dẫn |
|---|---|---|
| Xem, tóm tắt, rút keyframe & transcript từ URL/file video | `watch` | `skills/01-research/watch/SKILL.md` |
| Mổ xẻ ngược từng shot, nhịp cắt, lớp overlay, âm thanh để học phong cách | `rea-video` | `skills/01-research/rea-video/SKILL.md` |

### Giai đoạn 2 — Đạo diễn góc quay & Phân cảnh (`skills/02-directing/`)
| Nhu cầu người dùng | Skill con cần đọc | Đường dẫn |
|---|---|---|
| Lập shot list, chọn 22 kiểu chuyển động camera, nhịp dựng điện ảnh | `shot-director` | `skills/02-directing/shot-director/SKILL.md` |
| Biến ảnh tĩnh thành cảnh phim có chiều sâu parallax | `still-to-film` | `skills/02-directing/still-to-film/SKILL.md` |

### Giai đoạn 3 — Sản xuất Video (`skills/03-production/`)
| Phong cách / Định dạng mong muốn | Tỷ lệ | Skill con cần đọc | Đường dẫn |
|---|---|---|---|
| Giải thích chủ đề công nghệ, tâm lý, kiến thức hiện đại (50–60s) | 9:16 | `remotion-topic-explainer` | `skills/03-production/remotion-topic-explainer/SKILL.md` |
| So sánh A vs B (công nghệ, sản phẩm, khái niệm) | 9:16 | `comparison-video` | `skills/03-production/comparison-video/SKILL.md` |
| Giới thiệu / review một GitHub repository từ URL | 9:16 | `repo-to-video` | `skills/03-production/repo-to-video/SKILL.md` |
| Biến URL bài blog / file `.txt` / kịch bản sẵn thành video ngắn | 9:16 | `content-to-video` | `skills/03-production/content-to-video/SKILL.md` |
| Video giấy 3D / mô hình pop-up / diorama có giọng đọc & phụ đề | 9:16 | `papercraft-video` + `papercraft` | `skills/03-production/papercraft-video/SKILL.md` |
| Triết lý sống, chiêm nghiệm, cắt cảnh nhanh | 16:9 | `life-philosophy-video` | `skills/03-production/life-philosophy-video/SKILL.md` |
| Tâm lý tình yêu, chữa lành, hoạt hình chibi nền đêm vàng hổ phách | 9:16 | `love-psychology-video` | `skills/03-production/love-psychology-video/SKILL.md` |
| Hoạt hình nhân vật 2D trong thế giới 3D có viền mực (Three.js + Remotion) | 9:16 / 2K | `cartoon-3d-short` | `skills/03-production/cartoon-3d-short/SKILL.md` |
| Hoạt hình cắt lớp khoa học – thiên nhiên (HUD meter, counter, so sánh ❌/✅) | 9:16 & 16:9 | `wildworld-cutaway-short` | `skills/03-production/wildworld-cutaway-short/SKILL.md` |
| Hoạt hình người que (Stickman) kể chuyện Faceless YouTube / TikTok | 9:16 / 16:9 | `directing-stickman-videos` | `skills/03-production/directing-stickman-videos/SKILL.md` |

### Giai đoạn 4 — Đồ họa 3D nâng cao & Kiểm thử (`skills/04-craft-and-qa/`)
| Nhu cầu bổ trợ | Skill con cần đọc | Đường dẫn |
|---|---|---|
| Ánh sáng, vật liệu, shader, postprocessing, React Three Fiber (18 sub-skills) | `threejs-skills` | `skills/04-craft-and-qa/threejs-skills/skills/` |
| Tự động chụp ảnh & kiểm thử giao diện render bằng Playwright | `webapp-testing` | `skills/04-craft-and-qa/webapp-testing/SKILL.md` |

---

## Quy trình chuẩn 5 bước khi nhận yêu cầu làm video mới

1. **Chốt phong cách & nguồn dữ liệu:** Hỏi nhanh (hoặc tự nhận diện) chủ đề, ngôn ngữ (Việt / Anh), tỷ lệ (9:16 hay 16:9) và chọn đúng skill ở Giai đoạn 3. Nếu người dùng gửi video mẫu, chạy `watch` / `rea-video` trước để trích xuất `STYLE_BLUEPRINT.md`.
2. **Viết kịch bản & Tạo giọng đọc + word timings (`words.json`):**
   - Dùng `starter-kit/scripts/generate-voice.py` (Edge TTS miễn phí — có sẵn timing từng từ) hoặc kết nối CIT Voice Studio offline (`.env`).
   - Khóa độ dài tối ưu cho Shorts/Reels: **50–60 giây** (~170–195 từ tiếng Anh hoặc ~140–170 từ tiếng Việt).
3. **Dựng cảnh & đồng bộ chuyển động theo `words.json`:**
   - Kết hợp `shot-director` (không giữ tĩnh khung hình `>= 4 frames`, Frame 0 luôn sáng rõ làm thumbnail) và `threejs-skills` khi có cảnh 3D.
   - Tận dụng các module có sẵn trong `starter-kit/src/kit/` (`toon.ts`, `captions.tsx`, `hud.tsx`, `camera.ts`).
4. **Kiểm tra khung hình tĩnh TRƯỚC khi render full:**
   - Chạy `node scripts/render-stills.mjs <CompositionId> ../out/<slug>/still_ 0,150,450,900 0.5` và mở xem từng ảnh tĩnh để sửa sạch lỗi chữ chồng, tràn khung, thiếu căn lề.
5. **Xuất video & QA:**
   - Render `1080×1920` (nhanh) hoặc `2K 1440×2560` (`--scale 1.3333`).
   - Chạy `python3 scripts/short_qa.py` kiểm tra frame đen/trắng/đứng hình và độ lớn âm thanh trước khi bàn giao.
