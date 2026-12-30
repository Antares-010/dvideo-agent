---
name: life-philosophy-video
description: >-
  Dùng khi người dùng muốn làm video ngang 16:9 triết lý sống, chiêm nghiệm sai lầm, chữa lành bản thân theo phong cách và nhịp điệu cắt cảnh nhanh kiểu kênh "Phát Biểu Lung Tung" với nhân vật tóc nhọn mắt lờ đờ và giọng kể chuyện CIT Voice Studio. Use when creating 16:9 widescreen life-philosophy storytelling videos with hard-cut rhythmic montage and CIT Voice Studio narration.
---

# Life Philosophy Video (Phong cách "Phát Biểu Lung Tung" + CIT Voice)

Tạo video ngang 16:9 (`1920x1080 @ 30fps`) dài khoảng `90–120 giây` về triết lý sống, tự tha thứ, vượt qua hối tiếc và trưởng thành, học theo phong cách hình ảnh và nhịp điệu dựng của kênh **Phát Biểu Lung Tung**.

Skill này tái sử dụng bộ component dùng chung tại `src/life-philosophy/`, kết hợp `scripts/generate-tts.ts` và font `public/fonts/BeVietnamPro-*.ttf`. Không chép lại các component trong `src/life-philosophy/` vào thư mục của từng video.

---

## Tổng quan DNA phong cách & nhịp điệu

Điểm khác biệt cốt lõi so với video dọc 9:16:
- **Khung hình ngang 16:9 (`1920x1080 @ 30fps`)**: Bố cục điện ảnh rộng (toa tàu đêm, sân ga hoàng hôn, ngã rẽ, con đường tối, cửa sổ bình minh).
- **Nhịp cắt cứng nhanh (Hard-Cut Montage)**: Trung bình **2–5 giây mỗi shot** (~18–26 shot trong 105 giây). Các shot nối nhau bằng **hard cut** (`fadeInFrames={0}`, `fadeOutFrames={0}`), chỉ fade đen nhẹ ở đầu video (`0.5s`) và cuối video (`1s`).
- **Không tiêu đề cảnh & không phụ đề chạy chữ**: Chỉ giữ watermark tên kênh căn giữa sát mép trên (`brandName` trắng viền đen). Chữ trên màn hình chỉ là đạo cụ trong thế giới (*GA ĐÀ NẴNG*, *BẢNG GIỜ TÀU*, *VÉ LỠ*), `ThoughtPill`, `LessonBanner`, và thẻ `VignetteCard`.
- **Motif neo lặp lại (Anchor Motif)**: Có ít nhất 1 bối cảnh chủ đạo (ví dụ: *con đường tối đầy ổ gà dẫn về ngôi nhà* hoặc *sân ga*) quay lại **3–4 lần** xuyên suốt video và biến đổi dần từ u tối sang thắp sáng.
- **Nhân vật đặc trưng (`TravelerCharacter`)**: Tóc nâu chĩa nhọn 5 gai, đôi mắt mí sụp điềm tĩnh/hơi mỏi (`weary` / `sad` / `determined` / `smile`), 3 trang phục có ý nghĩa tâm lý:
  - `coat`: Áo khoác dạ xanh xám + khăn kem (bản thân hiện tại).
  - `whiteShirt`: Áo sơ mi trắng có túi ngực (bản thân trong quá khứ).
  - `sweater`: Toàn thân đi lại, bước qua sân ga/cầu gỗ.

---

## Bước 1: Chốt chủ đề & Ẩn dụ trung tâm

1. **Chủ đề triết lý**: Một nút thắt tâm lý đời thường (ví dụ: *chọn sai đường*, *so sánh tuổi 25*, *sợ làm lại*, *cô đơn khi trưởng thành*, *hối tiếc một lời nói*).
2. **Ẩn dụ đời sống trung tâm (Extended Metaphor)**: Một tình huống rất thật ai cũng từng gặp (ví dụ: *ngủ quên lỡ ga trên chuyến tàu đêm*, *lạc trong con hẻm mưa*, *lật lại cuốn sổ cũ*).
3. **Tên composition (`<TopicName>`)**: PascalCase không dấu (ví dụ `ChonSaiThiDaChonRoi`).
4. **Watermark (`brandName`)**: **Tuyệt đối không gắn sẵn tên kênh mẫu** (`"PHÁT BIỂU LUNG TUNG"`). Mặc định để trống (`""`) để khung hình sạch, hoặc chỉ điền tên kênh riêng khi người dùng cung cấp rõ.

---

## Bước 2: Kịch bản 4 Phần & Nhịp câu (Voice Cadence)

| Phần | Thời lượng gợi ý | Nhịp tâm lý & Nội dung | Hình ảnh bắt buộc / gợi ý |
| :--- | :--- | :--- | :--- |
| **1. Chạm thẳng hối tiếc** | `18–22s` (4–5 shot) | Mở bằng 1 câu tuyên bố thẳng thắn; vòng lặp 3–4 vế *"Giá như..."*; cảnh đứng yên giữa bế tắc | Nhân vật cầm đạo cụ (`TicketSlip`) → lật trang cũ → `ThoughtPill` (*giá như...*) → Anchor Motif (con đường đầy hố) |
| **2. Giải oan cho quá khứ** | `15–20s` (4–5 shot) | Phản biện nhẹ: không ai chưa từng chọn nhầm; không thể mang cái đầu hôm nay quay về quá khứ; lúc đó chỉ có ngần ấy vốn sống | Ngã rẽ trong sương → đồng hồ quay ngược bị `CrossOverlay` đỏ → quá khứ `whiteShirt` → 3 `VignetteCard` (*hiểu biết / vết thương / nỗi sợ*) |
| **3. Ẩn dụ đời sống** | `28–35s` (7–9 shot) | Kể chậm rãi câu chuyện ẩn dụ (lỡ ga tàu đêm → xuống ga lạ → uống cốc nước ấm → đi chuyến ngược lại về nhà) → **đúc kết 3 quy tắc ngắn** | Cắt shot nhanh `2–3.5s/shot` theo từng hành động trên tàu/sân ga → bản đồ lộ trình → 3 `VignetteCard` giải pháp (*Sai / Lạc / Mệt*) |
| **4. Tha thứ & Điệp khúc** | `25–35s` (6–8 shot) | Bác bỏ phán xét → **cái ôm với chính mình ngày xưa** → đường tối thắp sáng → liệt kê 3 bài học → nhìn bình minh + **điệp khúc 3 câu ngắn 3–4 từ** | Búa phán xét bị `CrossOverlay` đỏ → `HuggingSelf` → Anchor Motif thắp chấm sáng vàng → 3 `LessonBanner` → `BẢNG GIỜ TÀU` → cửa sổ bình minh |

### Quy tắc viết lời thoại kiểu Phát Biểu Lung Tung

- **Câu mở đầu đinh**: Ngắn gọn, chấp nhận thực tế ngay giây đầu (*"Chọn sai, thì cũng đã chọn rồi."*, *"Muộn, thì cũng đã muộn rồi."*).
- **Nhịp câu song song (Parallel Triplets)**: Luôn chia cụm 3 vế ngắn nhịp đều để cắt shot hoặc bật thẻ ăn khớp từng nhịp nói:
  - *"Giá như hôm ấy... Giá như mình... Giá như..."*
  - *"Sai thì xuống ga tiếp theo. Lạc thì hỏi đường mà đi tiếp. Mệt thì ngồi lại sân ga một lúc."*
  - *"Bạn không chậm trễ. Bạn không hỏng. Bạn vẫn đang trở thành."*
- **Giọng văn**: Điềm tĩnh, đời thường, không sáo rỗng, không lên gân dạy đời.

---

## Bước 3: Sinh giọng kể chuyện bằng CIT Voice Studio (`TTS_PROVIDER=cit`)

### 3.1. Kiểm tra kết nối
Kiểm tra `GET /health` tại `CIT_TTS_BASE_URL` (`http://127.0.0.1:8001`). Nếu chưa kết nối được, **nhắc người dùng mở app CIT Voice Studio**, không tự đổi sang provider khác.

### 3.2. Chọn giọng & Tốc độ
- **Giọng Nam phù hợp (Model VieNeu-TTS v3 Turbo - 48 kHz)**:
  - `Thái Sơn` *(Nam · Nam · Kể chuyện)* hoặc `Thiện Minh` *(Nam · Bắc · Kể chuyện)* — gần nhất với chất tự sự trầm, đời, điềm tĩnh.
  - `Thanh Bình` *(Nam · Bắc · Kể chuyện)*, `Thiền Tâm Đức` *(Nam · Bắc · Kể chuyện)*.
- **Giọng Nữ (khi được yêu cầu)**: `Thục Đoan`, `Ngọc Linh`, `Mỹ Duyên`.
- **Tốc độ**: Truyền `speed: 0.96` đến `1.0` trực tiếp trong từng scene của script sinh audio (không sửa `.env` toàn cục).
- **Ngắt nhịp CIT**: Dùng `[nghỉ 0.3s]`–`[nghỉ 0.5s]` giữa các vế điệp khúc hoặc trước câu chốt. Tránh đặt thẻ nghỉ sau cụm quá ngắn 1–2 từ dễ bị hụt hơi; với câu 3–4 từ liên tiếp như *"Bạn không chậm trễ. Bạn không hỏng."*, viết liền thành 1 đoạn có dấu chấm câu để giọng giữ mạch liền lạc.

### 3.3. Mẫu script `scripts/generate-<topic>-audio.ts`

```typescript
import { generateTopicVoices, type SceneItem } from "./generate-tts";

const NARRATOR_VOICE = "Thái Sơn"; // hoặc Thiện Minh, Thanh Bình...
const NARRATOR_SPEED = 0.98;

const rawScenes: Array<{ id: string; text: string }> = [
  {
    id: "part01_opening",
    text: "Chọn sai, thì cũng đã chọn rồi. Đừng ngồi lật lại từng trang cũ rồi tự hỏi...",
  },
  // Chia theo từng đoạn ~6-15s (hoặc theo từng shot lớn), bên trong dùng micro-shot theo tỷ lệ ký tự/frame
];

const scenes: SceneItem[] = rawScenes.map((s) => ({
  ...s,
  voice: NARRATOR_VOICE,
  speed: NARRATOR_SPEED,
}));

generateTopicVoices("<TopicName>", scenes).catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
```

Chạy sinh audio (tạo thư mục `src/<TopicName>/` trước để tự sinh `audioData.ts`):

```bash
mkdir -p src/<TopicName>
TTS_PROVIDER=cit npx tsx scripts/generate-<topic>-audio.ts
```

*Lưu ý*: Khi đổi lời thoại hoặc đổi giọng, xóa `public/audio/<TopicName>/` trước khi chạy lại.

---

## Bước 4: Dựng video ngang 16:9 với `src/life-philosophy/`

### 4.1. Cấu trúc thư mục

```text
src/<TopicName>/
├── <TopicName>.tsx          # <Series> các đoạn audio + <BgmTrack /> + useVietnameseFont()
├── types.ts                 # Zod schema (brandName, bgmSrc?)
├── audioData.ts             # Tự sinh bởi scripts/generate-tts.ts
└── shots/                   # Các component shot ngang 1920x1080
```

### 4.2. Component dùng chung từ `src/life-philosophy/`

Import từ `../life-philosophy`:
- `useVietnameseFont()`, `LIFE_THEME`, `LIFE_LAYOUT`, `vietnameseFontFamily`, `BgmTrack`
- `WidescreenShell`: Khung `1920x1080`, watermark `brandName` trên cùng, 5 mood (`"vignette" | "night" | "twilight" | "dawn" | "meadow"`), `showStars`, mặc định **không fade** (`fadeInFrames={0}`, `fadeOutFrames={0}`) để tạo nhịp cắt cứng dứt khoát.
- `TravelerCharacter`, `HuggingSelf`: Nhân vật tóc nhọn mắt lờ đờ với 3 trang phục (`"coat"`, `"whiteShirt"`, `"sweater"`), 7 biểu cảm, và cảnh ôm bản thân quá khứ.
- `VignetteCard`: Thẻ tối 3 cột (rộng `390px`, cao `490px`, hợp khung 16:9).
- `ThoughtPill`: Bong bóng suy nghĩ hình oval kèm 2 chấm nhỏ.
- `LessonBanner`: Thẻ giấy kem rút ra bài học tuần tự.
- `TicketSlip`, `CrossOverlay`, `StationSign`: Vé tàu, dấu `X` đỏ gạch chéo, biển báo sân ga.

### 4.3. Đồng bộ nhịp cắt nhanh (Micro-Shot Sync)

Để đạt nhịp `2–5 giây/shot` khớp lời thoại mà vẫn giữ audio liền mạch:
- Mỗi phân đoạn audio trong `audioManifest.scenes` (`8–15s`) có thể chứa **2–4 micro-shot** bằng `<Sequence from={...} durationInFrames={...}>` tính theo vị trí ký tự của cụm từ khóa trong `scene.text` (tương tự cơ chế căn mốc thời gian theo độ dài ký tự):
  ```tsx
  const at = scene.text.indexOf(phrase);
  const startFrame = Math.round((at / scene.text.length) * (scene.durationInFrames - 10));
  ```
- Nhờ vậy, chỉ cần nhắc *"đồng hồ"* là cắt sang shot đồng hồ, vừa nói *"không ai được quay về"* là gạch `CrossOverlay` đỏ hiện ngay đúng nhịp!
- **Thumbnail Frame 0**: Shot 1 đặt `fadeInFrames={0}` (hoặc nhân vật & biển báo hiện rõ ở frame 0–15) để thumbnail 16:9 rõ nhân vật chính.
- **Thời lượng & Audio**: Dùng `scene.durationInFrames` (đoạn cuối cộng `+ 35` frames để nhạc nền fade out êm). Đặt `<Audio src={staticFile(scene.audioPath)} />` trong từng đoạn, kèm `<BgmTrack src={bgmSrc} volume={0.14} />`.
- **An toàn Remotion & TypeScript**: Không dùng CSS transitions; mọi `interpolate` đều kèm `extrapolateLeft: "clamp", extrapolateRight: "clamp"`; tuân thủ `tsconfig.json` (`strict: true`, `noUnusedLocals: true`, `lib: ["es2015"]`).

### 4.4. Đăng ký trong `src/Root.tsx`

```tsx
<Composition
  id="<TopicName>"
  component={<TopicName>}
  durationInFrames={totalDurationFrames}
  fps={30}
  width={1920}
  height={1080}
  schema={schema}
  defaultProps={{
    brandName: "",
  }}
/>
```

---

## Bước 5: Kiểm tra & Render

1. Chạy `npm run lint` — bắt buộc `0` lỗi ESLint và TypeScript.
2. Chụp và mở xem kiểm tra tối thiểu:
   - Frame 0 (thumbnail 16:9), 1 cảnh Anchor Motif, 1 cảnh 3 `VignetteCard`, cảnh `HuggingSelf`, và cảnh bình minh cuối.
   - Đảm bảo không lỗi chính tả tiếng Việt, không tràn chữ trên thẻ, watermark không đè lên biển báo hay đầu nhân vật.
3. Render video 16:9:

```bash
npx remotion render <TopicName> out/<TopicName>.mp4
```

4. Báo cáo cho người dùng đường dẫn `out/<TopicName>.mp4`, tóm tắt 4 phần kịch bản, giọng CIT đã dùng, và nhắc người dùng nghe thử lại toàn bộ để kiểm tra nhịp cắt & cảm xúc giọng đọc.
