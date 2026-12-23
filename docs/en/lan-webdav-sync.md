# LAN & WebDAV Sync Guide (Zero-Cloud Options)

ClipHelper 2.0 is designed **local-first**. You never have to trust a proprietary cloud server with your clipboard history — choose between **LAN P2P Sync**, **Self-Hosted WebDAV**, or **Optional End-to-End Encrypted Cloud Sync**.

## Option 1: LAN P2P Sync (Fastest, Zero Server)

Best when you switch between a Mac, Windows PC, and Linux workstation on the same Wi-Fi or office network.

1. Open **ClipHelper → Settings → Sync → Local Network (LAN)**.
2. Toggle **Enable LAN Discovery (mDNS)**.
3. On your second machine, click **Pair Device** and confirm the 6-digit SAS verification code (DTLS / TLS mutual auth with ephemeral session keys).
4. Optional: Set a **Size Limit** (e.g. skip binary files > 25 MB) and exclude sensitive Pinboards from LAN broadcast.

**Firewall requirements**: Allow UDP port `5353` (mDNS) and ClipHelper's local TCP sync port (configurable in Settings) on your private/LAN profile only.

## Option 2: WebDAV Sync (Nextcloud, Synology NAS, Nutstore / 坚果云, Alist)

Best if you want cross-network sync across macOS, Windows, and Linux while owning 100% of your storage.

### Tested WebDAV Providers

| Provider | Example WebDAV Endpoint | Notes |
| --- | --- | --- |
| **Nextcloud** | `https://cloud.example.com/remote.php/dav/files/<user>/ClipHelper/` | Use an App Password, not your main login password. |
| **Synology / QNAP NAS** | `https://nas.example.com:5006/ClipHelper/` | Enable WebDAV Server HTTPS package. |
| **Nutstore (坚果云)** | `https://dav.jianguoyun.com/dav/ClipHelper/` | Generate a third-party app password in Account Security. |
| **Cloudflare R2 + WebDAV Worker** | Custom worker URL | Near-zero cost for personal sync. |

### Setup Steps

1. Create a dedicated folder named `ClipHelper` on your WebDAV server.
2. Open **ClipHelper → Settings → Sync → WebDAV**.
3. Enter your **Server URL**, **Username**, and **App Password**.
4. **Recommended**: Enable **Client-Side E2E Encryption** and enter a strong Sync Passphrase.
   - All clipboard items and attachments are encrypted locally with **AES-256-GCM** (key derived via **Argon2id**) *before* leaving your device.
   - Your WebDAV provider only ever sees opaque encrypted chunks (`*.enc`) and an encrypted sync manifest.
5. Click **Test Connection** → **Sync Now**.

## Conflict Resolution

ClipHelper uses per-item monotonic Lamport timestamps + content hashes:
- New clips merge cleanly without overwriting history from other machines.
- Pinboard edits use last-writer-wins per field, while deletions are tracked via tombstones so deleted items don't resurrect on reconnect.
- **Locked Pinboards** can be configured as **Device-Only (Never Sync)** for maximum isolation.
