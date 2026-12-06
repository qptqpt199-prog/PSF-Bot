# Bộ bảo vệ Wiki Chan (tách từ PSF-Bot)

Thư mục này chứa **bản đã gộp sẵn** để đưa vào repo `wiki-chan`. Nó chỉ gồm các file mới + 3 file đã sửa, giữ nguyên cấu trúc `src/` của Wiki Chan.

## Cách nhanh nhất: không cần tải/copy thư mục

Nếu GitHub không cho tải thư mục lên, dùng file `install-protection.yml` đi kèm:

1. Trong repo `wiki-chan`, bấm **Add file → Create new file**.
2. Đặt tên file: `.github/workflows/install-protection.yml`.
3. Dán toàn bộ nội dung file `install-protection.yml` ở đây vào.
4. Bấm **Commit changes**.
5. Vào tab **Actions** → **Cai bo bao ve tu PSF-Bot** → **Run workflow**.

GitHub sẽ tự tải bộ bảo vệ từ PSF-Bot, copy vào `src/` và commit. Sau lần chạy đầu, workflow tự cập nhật và **tự đồng bộ mỗi 5 phút**: khi nào PSF-Bot có thay đổi, wiki-chan sẽ tự nhận. Xong thì làm theo mục **Sau khi copy** bên dưới.

---

## Cách đưa vào `wiki-chan` (thủ công)

1. Mở thư mục gốc của repo `wiki-chan` (nơi đang có `src/`, `public/`, `package.json`).
2. **Copy toàn bộ thư mục `src` trong thư mục này** vào thư mục gốc của `wiki-chan`, chọn **Merge/Replace** khi được hỏi.
   - Trên Windows: copy `src` → dán vào `wiki-chan\` → chọn "Replace the files in the destination".
   - Trên macOS/Linux: `cp -R src /đường-dẫn/wiki-chan/`
3. Không cần cài thêm package, không cần sửa `package.json`.

## File mới và file bị ghi đè

### Thư mục mới (chỉ việc thêm vào)

| Trong thư mục này | Đặt vào `wiki-chan` |
|---|---|
| `src/protection/` | `wiki-chan/src/protection/` — engine AutoMod, Anti Raid/Nuke/Alt, Captcha, lưu cấu hình MongoDB |
| `src/models/ProtectionConfig.js` | `wiki-chan/src/models/ProtectionConfig.js` — model lưu cấu hình bảo vệ |
| `src/commands/protection/` | `wiki-chan/src/commands/protection/` — `/setup`, `/automod`, `/protection`, `/whitelist` |
| `src/events/protection/` | `wiki-chan/src/events/protection/` — message, member join/leave, audit log |

### 3 file đã sửa (sẽ ghi đè file cũ)

| File | Thay đổi |
|---|---|
| `src/index.js` | Thêm intents + partials cho bảo vệ, loader events hỗ trợ thư mục con |
| `src/commands/index.js` | Loader commands hỗ trợ thư mục con |
| `src/events/interactionCreate.js` | Thêm xử lý nút/modal Captcha, vẫn giữ toàn bộ handler game cũ |

> Nếu `wiki-chan` đã thay đổi 3 file này sau thời điểm tách, hãy so sánh và gộp thủ công thay vì ghi đè.

## Sau khi copy

1. Vào **Discord Developer Portal → Bot → Privileged Gateway Intents**, bật:
   - `SERVER MEMBERS INTENT`
   - `MESSAGE CONTENT INTENT`
2. Cấp quyền cho bot bằng link mời **Administrator** (gồm mọi quyền AutoMod): dùng `/invite` hoặc mở lại link mời bot. Discord không cho bot tự nâng quyền sau khi đã vào server.
3. Chạy bot: `npm start`.
4. Trong server, dùng `/setup` để bật từng lớp bảo vệ, ví dụ:

```text
/setup logchannel channel:#log
/setup modrole role:@Moderator
/setup automod feature:Anti Ad enabled:true
/setup raid enabled:true maxjoins:5 window:10
/setup antinuke enabled:true limit:3 window:10
/setup captcha enabled:true unverified:@ChuaVerify verified:@DaVerify channel:#verify timeout:60
/protection status
```

## Ghi chú

- Game/kinh tế và cấu hình bảo vệ cùng dùng MongoDB của Wiki Chan.
- Cấu hình bảo vệ chỉ lưu **phần khác mặc định** và gộp nhiều thay đổi thành 1 lần ghi; Tracker/captcha pending vẫn là dữ liệu tạm trong RAM.
- Tổng sau khi gộp: 25 slash commands, 11 events. Moderation dùng chức năng mặc định của Discord.
