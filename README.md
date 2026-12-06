# PSF-Bot — Bot bảo vệ máy chủ kiểu ECHO

Bot Discord chép theo **ECHO** (All-in-One Discord Bot), nhưng **chỉ giữ nhóm tính năng bảo vệ máy chủ**.
Các tính năng dùng data (cần database / API bên ngoài) đều **bỏ hết** — bot không dùng database, cấu hình chỉ lưu trong RAM, restart là reset.

---

## ✅ Tính năng đã giữ (bảo vệ máy chủ)

### 🛡️ AutoMod — Anti-Abuse (giống ECHO)
| Tính năng | Mô tả |
|---|---|
| Anti Ad | Chặn invite `discord.gg` |
| Anti Link | Chặn link `http/https` |
| Anti Swear | Chặn từ tục (tuỳ chỉnh danh sách) |
| Anti Spam | Chặn spam nhiều tin nhắn trong thời gian ngắn |
| Anti Everyone | Chặn `@everyone` / `@here` |
| Anti Ping | Chặn ping user được bảo vệ |
| Anti Ghost Ping | DM báo khi bị ghost ping (ping rồi xoá mention) |
| Anti Bot Add | Ban bot lạ do người thường thêm (chỉ owner được thêm bot) |
| Anti Compromised | Mute khi nhắn vào kênh cảnh báo tài khoản bị hack |
| Anti Emoji | Chặn spam emoji |
| Anti Caps | Chặn viết HOA toàn bộ |
| Anti Attachment | Chặn file nguy hiểm (`.exe`, `.bat`, `.js`, `.jar`...) |
| Anti Mention Spam | Chặn spam mention |
| Anti Duplicate | Chặn gửi trùng tin nhắn |

### 🚨 Chống Raid / Nuke / Alt
| Tính năng | Mô tả |
|---|---|
| Anti Raid | Nhiều join cùng lúc → lockdown toàn server |
| Anti Join Leave | Join/leave/join/leave liên tục → ban |
| Anti Alt | Tài khoản mới tạo (< số ngày cấu hình) → kick/ban |
| Anti Nuke | Ban/kick/xoá kênh/xoá role hàng loạt → ban thủ phạm + lockdown |

### 🤖 Captcha / Verification
Member mới phải bấm nút Verify → giải toán captcha → mới được cấp role vào server. Quá hạn / sai 3 lần → kick.

### 🔨 Moderation
`/ban` `/tempban` `/softban` `/unban` `/kick` `/timeout` `/untimeout` `/warn` `/warnings` `/clearwarn` `/purge` `/slowmode` `/lock` `/unlock` `/lockdown` `/unlockall`

### 📜 Logging (không lưu database)
Log vào kênh đã cấu hình: AutoMod, ban/kick/timeout/warn, join/leave, raid, nuke, captcha, audit log.

### ⚙️ Cấu hình
`/setup` (automod, logchannel, modrole, captcha, raid, antinuke, antialt, joinleave, status) • `/automod` (toggle, status, words, protecteduser) • `/protection status` • `/whitelist` (miễn AutoMod cho kênh/user)

---

## ❌ Tính năng đã bỏ (dùng data — theo yêu cầu)
Levelling/XP, Currency/Economy, Birthdays, Giveaways, Tickets/Modmail, Polls, Suggestions, Music, Memes, Counting, Games, Chat Bot AI, Invite Tracking, Server Stats, Server Backups, Statistics, Integrations (Reddit/Twitch/Twitter/YouTube/Steam), Advertising, Applications, Self Roles, Join to Create, Translation, Confessions, Voting, NQN, Quote/Word of the Day, Bump Reminder, Boost Cards, v.v.

> Lý do: các tính năng này cần lưu data (database) hoặc gọi API bên ngoài. Bot này **không dùng database** — mọi cấu hình + warn + tracker đều nằm trong RAM.

---

## 🚀 Cài đặt & chạy

### 1. Tạo bot trên Discord
1. Vào https://discord.com/developers/applications → **New Application** → **Bot** → **Reset Token** (copy token).
2. Bật **Privileged Gateway Intents**: `SERVER MEMBERS INTENT` + `MESSAGE CONTENT INTENT`.
3. Lấy **Client ID** ở trang General Information.

### 2. Cài đặt
```bash
git clone https://github.com/qptqpt199-prog/PSF-Bot.git
cd PSF-Bot
npm install
cp .env.example .env
# Mở .env điền DISCORD_TOKEN và CLIENT_ID
```

### 3. Đăng ký lệnh & chạy
```bash
npm run deploy   # đăng ký slash commands (đặt GUILD_ID trong .env để hiện ngay khi test)
npm start        # chạy bot
# hoặc: npm run dev  (tự restart khi sửa code)
```

### 4. Mời bot vào server
Dùng `/invite` trong server, hoặc mở link:
```
https://discord.com/oauth2/authorize?client_id=CLIENT_ID_BOT&permissions=8&scope=bot%20applications.commands
```
Bot cần các quyền: **Manage Messages, Moderate Members, Ban Members, Kick Members, Manage Roles, Manage Channels, View Audit Log**.

### 5. Cấu hình trong server
```
/setup logchannel channel:#log
/setup modrole role:@Moderator
/setup automod feature:Anti Ad enabled:true
/setup compromised enabled:true channel:#canh-bao
/setup raid enabled:true maxjoins:5 window:10
/setup antinuke enabled:true limit:3 window:10
/setup captcha enabled:true unverified:@ChuaVerify verified:@DaVerify channel:#verify timeout:60
/protection status
```
> ⚠️ Cấu hình chỉ lưu trong RAM — **restart bot sẽ reset về mặc định**. Đây là lựa chọn có chủ ý để không dùng database.

---

## 📁 Cấu trúc dự án
```
src/
  index.js               # entry, load commands + events
  config.js              # cấu hình chung, danh sách từ cấm mặc định
  store.js               # store cấu hình theo guild (RAM only)
  deploy-commands.js     # đăng ký slash commands
  automod/
    engine.js            # Anti Ad/Link/Swear/Spam/Everyone/Ping/GhostPing/BotAdd/Compromised/Emoji/Caps/Attachment/Mention/Duplicate
    protection.js        # Anti Raid / JoinLeave / Alt / Nuke + lockdown
    captcha.js           # Captcha / Verification
  commands/
    setup.js automod.js protection.js whitelist.js
    moderation/          # ban, kick, timeout, warn, purge, slowmode, lock, lockdown...
    utility/             # ping, help, invite
  events/                # messageCreate, messageUpdate, messageDelete, memberAdd/Remove, interactionCreate, auditLog, ready
  utils/                 # embeds, permissions, logger, time
```

## 📄 License
MIT
