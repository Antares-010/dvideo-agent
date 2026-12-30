---
name: love-psychology-video
description: >-
  Dùng khi người dùng muốn làm video ngắn/vừa cho series tâm lý tình yêu, chữa lành, hoặc mối quan hệ theo phong cách hoạt hình chibi tối giản trên nền đêm vàng hổ phách (Midnight Amber Storybook) với giọng kể chuyện CIT Voice Studio. Use when creating love psychology, relationship reflection, or healing storytelling vertical videos narrated by CIT Voice Studio.
---

# Love Psychology Video Series (Midnight Amber Storybook + CIT Voice)

Tạo video dọc 9:16 (`1080x1920 @ 30fps`) cho series tâm lý tình yêu, chiêm nghiệm mối quan hệ và chữa lành theo phong cách hoạt hình chibi 2D tối giản trên nền đêm vàng hổ phách, kể chuyện chậm rãi với giọng **CIT Voice Studio**.

Skill này tái sử dụng bộ component dùng chung tại `src/love-psychology/`, kết hợp `scripts/generate-tts.ts` và font `public/fonts/BeVietnamPro-*.ttf`. Không chép lại các component trong `src/love-psychology/` vào thư mục của từng tập.

---

## Tổng quan DNA của series

- **Định dạng**: Dọc 9:16 (`1080x1920`, `30fps`).
- **Hai mức độ dài**:
  - **Bản chuẩn chuyên sâu (khuyến nghị)**: **12–14 cảnh** (~105–130 giây), mỗi cảnh ~8.5–10 giây, chuyển cảnh bằng fade đen ngắn ~0.2–0.33s (`10` frames).
  - **Bản gọn**: **8–10 cảnh** (~65–90 giây) khi chủ đề cô đọng hơn.
- **Không chạy phụ đề kiểu TikTok từng chữ**: Giữ khung hình sạch, giàu khoảng thở chiêm nghiệm. Chữ trên màn hình chỉ gồm: tên tập mờ ở trên cùng, tiêu đề cảnh vàng hổ phách in hoa, nhãn ẩn dụ (ví dụ tên hành tinh, bong bóng suy nghĩ), 3 thẻ trụ cột và câu quote kết thúc.
- **Ẩn dụ thị giác (Visual Metaphor)**: Mỗi cảnh chỉ tập trung vào **1 ẩn dụ chuyển động chính** kết hợp biểu cảm nhân vật chibi, không nhồi nhét bảng biểu hay nhiều khối chữ cùng lúc.

---

## Bước 1: Xác định chủ đề, tên tập & luận điểm cốt lõi

Trước khi viết kịch bản, chốt 4 yếu tố:
1. **Insight tâm lý cốt lõi**: Một cơ chế tâm lý tình yêu cụ thể (ví dụ: *đánh mất bản thân khi yêu*, *gắn bó lo âu*, *im lặng trừng phạt*, *yêu người không sẵn sàng*, *nhầm lẫn quen thuộc với bình yên*).
2. **Tên tập (`episodeTitle`)**: Ngắn gọn 4–7 từ (ví dụ: `"Đừng Biến Một Người Thành Thế Giới"`). Hiện mờ ở trên cùng mọi cảnh.
3. **`<TopicName>`**: PascalCase không dấu (ví dụ `DungBienMotNguoiThanhTheGioi` hoặc `ImLangTrungPhat`).
4. **Câu quote kết (`closingQuote`)**: Một câu đúc kết giàu dư âm. Nếu trích dẫn tư tưởng/danh ngôn của tác giả thật (ví dụ *"— Cảm hứng từ Simone de Beauvoir"*), phải kiểm chứng đúng tác giả và ngữ cảnh; nếu là câu đúc kết tự viết, **không** gắn tên tác giả giả.

---

## Bước 2: Thiết kế kịch bản 4 Hồi (Story Arc & Visual Metaphor Map)

### Cấu trúc 4 Hồi chuẩn (14 cảnh)

| Hồi | Cảnh | Nhịp cảm xúc & Mục đích | Nhiệt độ nền (`mood`) | Ẩn dụ thị giác gợi ý |
| :--- | :--- | :--- | :--- | :--- |
| **Hồi 1: Hook** | **1** | Cảnh báo / nghịch lý đánh thẳng nỗi sợ cốt lõi | `warm` | Vật thể biểu tượng rạn nứt dần khi đối phương mờ đi |
| **Hồi 2: Cơ chế rạn nứt** | **2** | Khởi nguồn êm dịu (mọi mất mát bắt đầu từ điều đẹp đẽ) | `warm` | Tắt/đặt xuống ngọn đèn riêng khi ánh mặt trời khác mọc lên |
| | **3** | Cơ chế 1: Thu hẹp thế giới cá nhân | `warm` | Quả cầu "Họ" phình to nuốt dần quỹ đạo Bạn bè / Sở thích / Ước mơ |
| | **4** | Cơ chế 2: Giao phó cảm xúc cho người khác | `warm` → `storm` | Tin nhắn đến → nắng vàng; im lặng → mây đen và mưa rơi |
| | **5** | Cơ chế 3: Đánh đổi ranh giới / tự chủ | `warm` | Tự tay trao chìa khóa ngôi nhà tâm hồn sang bóng tối phía bên kia |
| | **6** | Cơ chế 4: Áp lực vô hình lên đối phương | `cool` | Sợi dây kết nối căng dần, nứt rạn khiến đối phương mệt mỏi |
| **Hồi 3: Sụp đổ & Thức tỉnh** | **7** | Đỉnh điểm đổ vỡ | `cool` / `storm` | Nhật thực toàn phần che kín ánh sáng rồi vỡ thành mảnh nhọn |
| | **8** | Khủng hoảng bản sắc khi ở một mình | `cool` | Đèn bàn chập chờn + 3 bong bóng tự vấn (`Mình từng thích gì?`...) |
| | **9** | Bước ngoặt nhận thức (định nghĩa lại tình yêu) | `warm` | La bàn quay loạn trong sương mù rồi dừng ổn định hướng về Bắc |
| **Hồi 4: Chữa lành & Dư âm** | **10** | **Callback hình ảnh Hồi 2**: Tự chủ ánh sáng nội tâm | `warm` | Tự nhặt và thắp sáng lại chiếc đèn lồng từng đặt xuống ở Cảnh 2 |
| | **11** | **3 Trụ cột hành động** (giữ người xem lưu video) | `warm` | 3 `PillarCard` viền vàng hiện lần lượt (ví dụ: Đam mê / Kết nối / Bình yên) |
| | **12** | Hình mẫu lành mạnh mới | `warm` | Hai hành tinh tròn đầy song hành, nối với nhau bằng tia sáng dịu |
| | **13** | Nội tâm vững chãi trước đến – đi | `dawn` | Nhân vật quàng khăn ấm nhìn bình minh qua khung cửa sổ |
| | **14** | Kết đọng triết lý & quote | `dawn` | Ngôi nhà nhỏ sáng đèn trước mặt trời mọc + `ClosingQuote` |

*Khi làm bản gọn 8–10 cảnh*: Giữ đủ 4 Hồi — Cảnh 1 (Hook), Cảnh 2–4 (Khởi nguồn + 2 cơ chế chính), Cảnh 5–6 (Đổ vỡ + Thức tỉnh), Cảnh 7–9 (Callback + 3 Trụ cột + Ngôi nhà & Quote).

### Quy tắc viết lời thoại

- **Ngôi kể**: Trực diện **"bạn"** và **"họ"** (tránh xưng "tao/mày" hoặc giảng đạo khô cứng).
- **Độ dài**: Khoảng **22–28 từ tiếng Việt mỗi cảnh** (~8.5–10 giây khi đọc ở tốc độ `0.95`). Câu văn ngắn, có vế đối lập và khoảng ngừng tự nhiên.
- **Bắt buộc có Callback**: Phải có ít nhất 1 đạo cụ xuất hiện ở Hồi 2 (đèn lồng, chìa khóa, ngôi nhà, chiếc gương...) quay lại ở Hồi 4 trong trạng thái chuyển hóa tích cực.
- **Bắt buộc có 1 cảnh 3 Trụ cột (`PillarCard`)**: Ngắn gọn, mỗi thẻ gồm nhãn IN HOA 1–2 từ và dòng giải thích tối đa 4–5 từ để người xem dễ chụp màn hình lưu lại.

---

## Bước 3: Sinh giọng kể chuyện bằng CIT Voice Studio (`TTS_PROVIDER=cit`)

Series tâm lý yêu cầu giọng trầm ấm, sâu lắng, nhịp chậm hơn video công nghệ.

### 3.1. Kiểm tra trước khi sinh giọng

1. Kiểm tra `.env`: `TTS_PROVIDER=cit`. Nếu người dùng chưa bật CIT Voice Studio, script sẽ báo lỗi kết nối tới `CIT_TTS_BASE_URL` (`http://127.0.0.1:8001`). **Nhắc người dùng mở ứng dụng CIT Voice Studio**, không tự ý đổi sang `edge` hay `vbee`.
2. Đảm bảo đã tạo thư mục `src/<TopicName>/` trước khi chạy script (để `generateTopicVoices` tự xuất `src/<TopicName>/audioData.ts`).

### 3.2. Chọn giọng CIT phù hợp (Model VieNeu-TTS v3 Turbo - 48 kHz)

Tham khảo danh sách chuẩn trong `docs/cit-voice-studio.md` (hoặc gọi `GET /voices`):
- **Giọng Nam kể chuyện (gần nhất với phong cách video mẫu)**:
  - `Thiện Minh` *(Nam · Bắc · Kể chuyện)* — ấm, rõ, nhịp tự sự chuẩn.
  - `Thái Sơn` *(Nam · Nam · Kể chuyện)* — trầm ấm, tình cảm, hợp tâm lý chữa lành.
  - `Thanh Bình` *(Nam · Bắc · Kể chuyện)* — điềm đạm, sâu lắng.
  - `Thiền Tâm Đức` *(Nam · Bắc · Kể chuyện)* — chậm rãi, chiêm nghiệm.
  - `Đức Trí` *(Nam · Nam · Đọc truyện)* — nhẹ nhàng, dễ nghe.
- **Giọng Nữ kể chuyện (nếu người dùng muốn giọng nữ)**:
  - `Ngọc Linh` *(Nữ · Bắc · Kể chuyện)*, `Thục Đoan` *(Nữ · Nam · Kể chuyện)*, `Quỳnh Anh` *(Nữ · Bắc · Đọc truyện)*, `Mỹ Duyên` *(Nữ · Nam · Đọc truyện)*.

### 3.3. Nhịp đọc & Thẻ cảm xúc CIT

- **Tốc độ (`speed`)**: Truyền `speed: 0.95` (khoảng `0.92`–`1.0`) trực tiếp trong từng scene của script sinh audio (không sửa `CIT_TTS_SPEED=1.1` trong `.env` để giữ nguyên cấu hình cho các video công nghệ).
- **Thẻ nghỉ**: Dùng `[nghỉ 0.5s]` hoặc `[nghỉ 0.7s]` trước vế lật ngược cảm xúc hoặc câu chốt cuối cảnh. Không chèn sau đoạn quá ngắn 1–2 từ vì dễ bị cụt hơi.
- **Thẻ cảm xúc**: Dùng `[thở dài]` tối đa **1–2 lần cả video** (chỉ ở điểm lắng/đổ vỡ như Cảnh 7 hoặc Cảnh 8), tuyệt đối không dùng `[cười]` hay `[hắng giọng]` làm gãy mạch cảm xúc.

### 3.4. Mẫu script `scripts/generate-<topic>-audio.ts`

```typescript
import { generateTopicVoices, type SceneItem } from "./generate-tts";

const NARRATOR_VOICE = "Thiện Minh"; // hoặc Thái Sơn, Thanh Bình, Ngọc Linh...
const NARRATOR_SPEED = 0.95;

const rawScenes: Array<{ id: string; text: string }> = [
  {
    id: "scene01_hook",
    text: "Đừng bao giờ biến một người thành toàn bộ thế giới của bạn. [nghỉ 0.5s] Bởi khoảnh khắc họ quay lưng rời đi, bạn sẽ chẳng còn một nơi nào để trở về.",
  },
  // ... các cảnh tiếp theo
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

Chạy sinh audio:

```bash
mkdir -p src/<TopicName>
TTS_PROVIDER=cit npx tsx scripts/generate-<topic>-audio.ts
```

*Lưu ý*: Audio cũ cùng tên file sẽ được dùng lại từ cache. Khi sửa lời thoại hoặc đổi giọng CIT, hãy **xóa thư mục `public/audio/<TopicName>/`** (hoặc file cảnh đã sửa) trước khi chạy lại.

---

## Bước 4: Dựng video Remotion với `src/love-psychology/`

### 4.1. Cấu trúc thư mục

```text
src/<TopicName>/
├── <TopicName>.tsx          # <Series> các cảnh + <BgmTrack /> + useVietnameseFont()
├── types.ts                 # Zod schema (episodeTitle, bgmSrc?)
├── audioData.ts             # Tự sinh bởi scripts/generate-tts.ts
└── scenes/
    ├── Scene01Hook.tsx
    ├── ...
    └── Scene14Outro.tsx
```

### 4.2. Component dùng chung từ `src/love-psychology/`

Import trực tiếp từ `../love-psychology`:
- `useVietnameseFont()`, `LOVE_THEME`, `LOVE_LAYOUT`, `vietnameseFontFamily`
- `SceneShell`: Nền gradient theo `mood` (`"warm" | "cool" | "storm" | "dawn"`), hạt bụi ánh sáng bay chậm, đồi chân trời tùy chọn (`showHill`), episode kicker trên cùng, tiêu đề cảnh `#F4B83C` in hoa, và fade đen đầu/cuối cảnh.
- `ProtagonistBoy`, `PartnerGirl`: Nhân vật chibi nét viền tối `#1A1614`, tự chớp mắt, hỗ trợ `expression`: `"happy" | "shocked" | "neutral" | "worried" | "sad" | "peaceful" | "closed"`, hướng nhìn `lookX` / `lookY`, và `showScarf` cho cảnh bình minh.
- `GlowingOrb`: Quả cầu ánh sáng hỗ trợ `crackProgress` (vết nứt lan tỏa), `eclipseProgress` (nhật thực che khuất), và `label`.
- `StoryLantern`: Đèn lồng có ngọn lửa và quầng sáng điều khiển qua `litProgress` (`0..1`).
- `ThoughtBubble`: Bong bóng tự vấn xuất hiện bằng `spring`.
- `PillarCard`: Thẻ viền vàng hổ phách `#1C170B` dùng cho cảnh 3 trụ cột ở Hồi 4.
- `ClosingQuote`: Câu kết + dòng nguồn cảm hứng ở cuối video.
- `BgmTrack`: Nhạc nền nhẹ nhàng (`volume: 0.14–0.18`), tự fade-in/fade-out theo `durationInFrames`.

### 4.3. Quy tắc timing, thumbnail & chuyển động

- **Thumbnail Frame 0**: Cảnh 1 bắt buộc truyền `fadeInFrames={0}` cho `<SceneShell>` và để nhân vật/vật thể chính hiện rõ ngay từ frame 0 (chỉ giữ chuyển động nứt/rạn diễn ra mượt theo thời gian), tránh frame 0 bị đen thui trên TikTok/Reels/Shorts.
- **Thời lượng mỗi cảnh**: `audioManifest.scenes[i].durationInFrames` đã cộng sẵn `10` frame đệm (`~0.33s`) từ `generate-tts.ts`. Dùng `scene.durationInFrames + 6` cho mỗi `<Series.Sequence>` (cảnh cuối cộng thêm `+ 45` frame để giữ dư âm câu quote). Tổng thời lượng composition = tổng độ dài các sequence.
- **Audio từng cảnh**: Đặt `<Audio src={staticFile(scene.audioPath)} />` bên trong từng `<Series.Sequence>` (không gắn cứng `.wav`/`.mp3`).
- **Nhạc nền BGM**: Nếu dự án có file nhạc nhẹ không bản quyền ở `public/audio/bgm/`, truyền vào `<BgmTrack src="audio/bgm/<file>.mp3" volume={0.15} />`. Nếu chưa có file BGM, bỏ trống `bgmSrc` và nhắc người dùng có thể thêm nhạc piano/lofi nhẹ. **Không dùng SFX `pop`/`tick`/`mallet` kiểu video công nghệ**.
- **An toàn chuyển động**: Chỉ dùng `spring()` và `interpolate(..., { extrapolateLeft: "clamp", extrapolateRight: "clamp" })`; không dùng CSS transitions hay `@keyframes`.
- **An toàn TypeScript**: Tuân thủ `tsconfig.json` (`strict: true`, `noUnusedLocals: true`, `lib: ["es2015"]`).

### 4.4. Đăng ký trong `src/Root.tsx`

```tsx
<Composition
  id="<TopicName>"
  component={<TopicName>}
  durationInFrames={totalDurationFrames}
  fps={30}
  width={1080}
  height={1920}
  schema={schema}
  defaultProps={{
    episodeTitle: "<Tên tập ngắn>",
  }}
/>
```

---

## Bước 5: Kiểm tra & Render

1. Chạy `npm run lint` — bắt buộc không có lỗi ESLint hoặc TypeScript.
2. Chụp và mở xem ảnh kiểm tra:
   - Frame 0 (thumbnail): `npx remotion still <TopicName> out/<TopicName>/frame0.png --frame=0 --scale=0.5`
   - Giữa/cuối các cảnh tiêu biểu (Hồi 1, Hồi 2, Hồi 3, cảnh 3 thẻ `PillarCard`, và cảnh `ClosingQuote` cuối cùng) để chắc chắn chữ tiếng Việt đủ dấu, không tràn viền, không bị nút TikTok/Reels che ở vùng `bottom < 190px`.
3. Render video hoàn chỉnh:

```bash
npx remotion render <TopicName> out/<TopicName>.mp4
```

4. Báo cáo cho người dùng:
   - Kịch bản 4 Hồi & tên giọng CIT đã dùng (`voice`, `speed`).
   - Đường dẫn file MP4 tại `out/<TopicName>.mp4`.
   - Nhắc người dùng **nghe thử lại toàn bộ video** để kiểm tra cảm xúc ngắt nghỉ của CIT Voice Studio (vì agent không trực tiếp nghe được audio đầu ra).
