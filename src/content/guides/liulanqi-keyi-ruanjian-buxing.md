---
title: 为什么浏览器可以联网，部分桌面软件或终端却无法联网？
description: 深度解释「系统代理 (System Proxy)」与「TUN 虚拟网卡」的作用机制差异，解决浏览器正常上网但 Git、npm、Docker、Steam 或桌面 App 无法走代理的问题。
category: 故障排查
pubDate: 2026-12-14
status: ready
quickAnswer: Chrome 和 Edge 等浏览器会自动读取操作系统的「系统代理」端口，但大量命令行工具（Git、npm、pip、curl）以及部分桌面端游戏/办公软件默认直接连接网卡、完全忽略系统代理设置。解决办法只有两个：为命令行设置代理环境变量，或在 Clash Verge Rev 中开启「TUN 模式（虚拟网卡）」。
readingMinutes: 10
---

这是软件工程师、设计师以及跨平台桌面用户最常遇到的问题之一：**浏览器里打开 Google 和 YouTube 丝滑无比，可一回到终端敲 `git clone`、`npm install`、`pip install`，或者打开某个桌面客户端（如 Discord、Notion 桌面版、Steam 客户端）却一直卡住报错 `Connection timed out`**。

出现这种「冰火两重天」的原因并非机场节点不行，而是操作系统里**应用层代理接口的遵循范围**不同。

## 一、底层原理解析：为什么软件会「无视」您的系统代理？

当您在 Clash Verge Rev 里打开 **「系统代理 (System Proxy)」** 时，软件实际上只是在 Windows 注册表或 macOS 网络偏好设置里写了一句话：「本机有一个 HTTP/SOCKS5 代理服务，地址是 `127.0.0.1`，端口是 `7897`。」

然而，这句话**只是一份礼貌的通知，并没有强制约束力**！
- **自觉遵循系统代理的软件**：Chrome、Edge、Firefox（可选跟随系统）、Safari 以及绝大多数 Electron 网页套壳应用，在发请求前会主动去问操作系统「有没有代理端口」，然后把数据送去 `127.0.0.1:7897`。
- **完全无视系统代理的软件**：Windows/Mac 的命令行终端（PowerShell、CMD、Terminal）、`git`、`curl`、`wget`、`python pip`、`go get`、`docker` 引擎、Java 虚拟机以及许多原生 C++/游戏客户端，出于跨平台极简或安全考量，默认直接向物理网卡发包，根本不看系统的 HTTP 代理设置！

## 二、解决「部分软件不走代理」的三种标准方案

### 方案 A：开启客户端的「TUN 模式（虚拟网卡）」（最彻底通用）
- **适用工具**：Clash Verge Rev、Mihomo Party、sing-box 桌面端。
- **操作方式**：
  1. 在 Windows 上先进入「设置 → Clash 设置」，点击安装 **`Service Mode`（服务模式）**；macOS 上在开启时输入开机密码授权即可。
  2. 打开 **`TUN 模式`** 开关。
- **效果**：客户端会在操作系统底层虚拟出一张网卡并接管默认路由表，任何不看系统代理的软件发出的底层 TCP/UDP 数据包都会被这张虚拟网卡「强制拦截」，送进 Mihomo/sing-box 内核按规则分流！

### 方案 B：为命令行终端单独设置临时代理变量（开发推荐，不干扰全局）
如果您不想一直开着 TUN 模式，只想让当前这一个终端窗口走代理：
- **Windows PowerShell**：
  `$env:HTTP_PROXY="http://127.0.0.1:7897"; $env:HTTPS_PROXY="http://127.0.0.1:7897"`
- **macOS / Linux Terminal**（直接点击 Clash Verge Rev 菜单里的「复制终端代理命令」）：
  `export https_proxy=http://127.0.0.1:7897 http_proxy=http://127.0.0.1:7897 all_proxy=socks5://127.0.0.1:7897`

### 方案 C：在软件自身的设置里手动填入本地代理端口
许多独立桌面软件（如 Telegram Desktop、Git、qBittorrent、VS Code）都在自己的设置菜单里单独留出了「Proxy（代理设置）」栏。您只需在软件内部填入：
- 代理类型：`HTTP` 或 `SOCKS5`
- 服务器地址：`127.0.0.1`
- 端口：`7897`（以您客户端实际显示的混合端口为准）

## 三、常见问题解答

- **问：开启 TUN 模式后，为什么我的国内局域网设备（比如 `192.168.1.x` NAS 或公司内网）连不上了？**
  答：检查规则集是否把内网保留 IP 段（`192.168.0.0/16`、`10.0.0.0/8`）加入了跳过/直连名单。正规客户端内置的 `lan` 规则默认直连内网，如遇冲突可检查「TUN 设置 → 绕过局域网地址」是否开启。
- **问：为什么打开了 TUN 模式，Docker 拉取镜像还是超时？**
  答：在 Windows WSL2 或 Docker Desktop 架构下，Docker 后台守护进程运行在独立虚拟机或系统服务里，有时需要直接在 Docker Desktop 的 `Settings → Resources → Proxies` 中填入宿主机代理地址才能稳定生效。
