---
title: "计算机网络 · 应用层"
description: "梳理 DNS 域名解析、FTP 文件传输、电子邮件协议簇与 HTTP 连接模型、报文结构及状态码。"
date: 2026-12-07
category: cs
tags: ["计算机网络","应用层","DNS","HTTP"]
topic: "计算机网络"
topicSlug: "computer-networks"
order: 6
slug: cs-net-application-layer
---

## 6.1 概述

应用层建立在传输层提供的端到端通信能力之上，直接面向用户提供具体网络应用服务。主流网络应用架构分为**客户 / 服务器（C/S）模型**与**对等（P2P）模型**，其拓扑与特点对比如图 [6.1](#fig-6-1) 所示。

<figure id="fig-6-1">

![图 6.1：C/S 模型与 P2P 网络应用架构对比](/images/cs/computer-networks/fig-6-1.svg)

<figcaption>

**图 6.1**：C/S 模型与 P2P 网络应用架构对比

</figcaption>
</figure>

设待分发文件大小为 $F$，服务器上传速率为 $u_s$，共有 $N$ 个对等节点（第 $i$ 个节点上传速率 $u_i$、最慢节点下载速率 $d_{\min}$），两种模型完成全网分发的最小时间下界为：

$$
D_{\mathrm{CS}} \ge \max\!\left\{\frac{NF}{u_s},\; \frac{F}{d_{\min}}\right\}, \qquad
  D_{\mathrm{P2P}} \ge \max\!\left\{\frac{F}{u_s},\; \frac{F}{d_{\min}},\; \frac{NF}{u_s + \sum_{i=1}^{N} u_i}\right\}
$$

可见当 $N$ 增大时，C/S 分发时间线性增长，而 P2P 凭借节点协同上传显著缩短分发时间。

## 6.2 DNS（域名系统）

<strong>域名系统（DNS）</strong>用于将人类可读的域名解析为网络层 IP 地址，采用分布式层次域名空间结构：`低级标号.上级标号.顶级域名`。

- **命名规范**：标号不区分英文字母大小写，标点仅允许使用连字符 `-`；低级域名写在左侧；单个标号不超过 $63$ 个字符，完整域名不超过 $255$ 个字符；
- **顶级域名（TLD）分类**：
  1. **国家顶级域名**：例如 `.cn`、`.us`；
  2. **通用顶级域名**：例如 `.com`、`.net`、`.org`；
  3. **基础结构域名**：`.arpa`，专用于由 IP 地址反向解析域名。

DNS 解析体系由四类域名服务器协同工作（默认使用 <strong>UDP 端口 `53`</strong>，报文过长或区域传送时改用 TCP `53`；根 / 公共 DNS 广泛使用**任播**技术就近响应）：

1. **本地域名服务器**：局域网 / ISP 提供的 DNS 缓存服务器，代表主机发起解析；
2. **根域名服务器**：知晓全球所有顶级域名服务器的域名与 IP 地址；
3. **顶级域名服务器**：管理该顶级域名下注册的所有二级域名权威记录；
4. **权限域名服务器**：负责将所管辖区域内的具体主机名精确解析为 IP 地址。

客户端主机向本地域名服务器发起**递归查询**，本地域名服务器再逐级向根、顶级与权限域名服务器执行**迭代查询**，完整混合解析流程如图 [6.2](#fig-6-2) 所示。查询次数规律如下：若本机或本地 DNS **缓存命中**，向外发出的 DNS 查询最少为 <strong>$0$ 次</strong>；若全链路采用**纯递归查询**，用户主机与本地 DNS 各自仅发 <strong>$1$ 条</strong>请求；若本地 DNS 对 $k$ 级域名采用无缓存迭代查询，最多发出 <strong>$k$ 条</strong>查询报文。

<figure id="fig-6-2">

![图 6.2：DNS 域名解析典型流程（主机到本地 DNS 采用递归查询，本地 DNS 向各级服务器采用迭代查询）](/images/cs/computer-networks/fig-6-2.svg)

<figcaption>

**图 6.2**：DNS 域名解析典型流程（主机到本地 DNS 采用递归查询，本地 DNS 向各级服务器采用迭代查询）

</figcaption>
</figure>

## 6.3 FTP（文件传输协议）

<strong>文件传输协议（FTP）</strong>提供交互式文件访问服务，允许指定文件类型、格式与存取权限。FTP 采用控制信息与文件数据分离的双 TCP 连接架构，称为**带外传送**（如图 [6.3](#fig-6-3) 所示）：

1. <strong>控制连接（持久）</strong>：FTP 服务器始终监听 TCP 端口 `21`，客户端连接该端口传输登录认证、目录指令与控制命令；
2. <strong>数据连接（按需临时建立）</strong>：用于传输文件列表与文件实体（**端口 `21` 与主动模式端口 `20` 均为服务器端熟知端口**，客户端均使用临时动态端口），支持两种模式：
   1. <strong>主动模式（PORT）</strong>：客户端通过控制连接发送 `PORT` 命令与本地监听端口，服务器收到后由自身 TCP 端口 `20` 主动连接客户端传输数据；
   2. <strong>被动模式（PASV）</strong>：客户端发送 `PASV` 命令，服务器开放一个随机端口并告知客户端，由客户端主动连接该随机端口接收数据（更利于穿越防火墙 / NAT）。

<figure id="fig-6-3">

![图 6.3：FTP 的带外传送机制（控制连接与数据连接分离）](/images/cs/computer-networks/fig-6-3.svg)

<figcaption>

**图 6.3**：FTP 的带外传送机制（控制连接与数据连接分离）

</figcaption>
</figure>

FTP 若需修改远程文件，必须先完整下载、本地编辑后再重新上传，交互效率偏低；而<strong>网络文件系统（NFS）</strong>则支持直接远程挂载与在线编辑文件。

## 6.4 电子邮件（E-mail）

标准电子邮件由首部（`To`、`Subject`、`From` 等）与主体（`Body`）构成。完整的电子邮件收发体系由<strong>用户代理（UA）</strong>、**邮件服务器**及传输 / 拉取协议组成（如图 [6.4](#fig-6-4) 所示）；现代 Web 邮箱中，用户端与各自邮件服务器之间往往直接使用 HTTP/HTTPS 交互，而不同邮件服务器之间仍普遍采用 SMTP 推送。

<figure id="fig-6-4">

![图 6.4：电子邮件系统架构与核心协议流向](/images/cs/computer-networks/fig-6-4.svg)

<figcaption>

**图 6.4**：电子邮件系统架构与核心协议流向

</figcaption>
</figure>

核心电子邮件协议要点如下：

1. <strong>简单邮件传输协议（SMTP）</strong>：基于 TCP，端口 `25`，采用 C/S 模式：
   1. 建立 TCP 连接后，Server 返回 `220 Service ready`，Client 发送 `HELO <主机名>` 问候；
   2. Client 发送 `MAIL FROM` 指定发件人，Server 就绪则返回 `250 OK`；
   3. Client 发送一个或多个 `RCPT TO` 指定收件人，Server 逐一确认收件人是否存在；
   4. 确认完毕后，Client 发送 `DATA`，Server 返回 `354` 允许开始发送正文；Client 传输邮件内容并以独立一行点号 `<CRLF>.<CRLF>` 结束；
   5. 最后 Client 发送 `QUIT`，Server 返回 `221` 并释放 TCP 连接。
2. <strong>多用途互联网邮件扩展（MIME）</strong>：由于传统 SMTP 仅支持 $7$ 位 ASCII 文本，MIME 负责将图片、附件、非英文字符等二进制对象编码为 $7$ 位 ASCII 码并在接收端还原解码；
3. <strong>邮局协议（POP3）</strong>：基于 TCP，端口 `110`，C/S 模式，支持**下载并删除**与**下载并保留**两种拉取方式，且允许在**单条 TCP 连接**上连续收取多封邮件；
4. <strong>互联网报文存取协议（IMAP）</strong>：功能更强大，支持服务器端邮件文件夹管理、服务端搜索以及按需选择性获取邮件部分内容（如先仅拉取标题）。

## 6.5 HTTP（超文本传输协议）

### 万维网（WWW）与 URL

万维网（World Wide Web）是互联网上最重要的分布式信息系统规范，依托三大基石协同运转：使用<strong>统一资源定位符（URL）</strong>唯一标识任意互联网资源，采用<strong>超文本传输协议（HTTP）</strong>在客户端与服务器间通信，并借助<strong>超文本标记语言（HTML）</strong>呈现富媒体页面。URL 的标准语法为：

$$
\texttt{<协议>://<主机>:<端口>/<路径>}
$$

### HTTP 连接模型与 Cookie

HTTP 基于 TCP（默认端口 `80`），基本交互遵循「建立 TCP 连接 $\to$ 发送 HTTP 请求 $\to$ 返回 HTTP 响应」三步：

- **连接模式与 RTT 计算**：设请求 $1$ 个基础 HTML 文档及同服务器上的 $N$ 个引用小对象（忽略传输时延，每次建 TCP 占 $1\ \mathrm{RTT}$，请求响应占 $1\ \mathrm{RTT}$）：
  1. **非持久连接**（`HTTP/1.0` 默认，或 `HTTP/1.1` 显式指定请求头 `Connection: close`）：每个对象均须重建 TCP 连接；不支持并行连接时总耗时为 $2(1 + N)\ \mathrm{RTT}$；
  2. **持久非流水线连接**（`HTTP/1.1` 默认，`Connection: keep-alive`）：复用同一 TCP 连接，收到前一个响应后再发下一个请求；含初始建链共 $(N + 2)\ \mathrm{RTT}$（从已建链发出首个请求算起为 $(N + 1)\ \mathrm{RTT}$）；
  3. **持久流水线连接**：收到 HTML 后一次性连续发出全部 $N$ 个对象请求，不计拥塞窗口限制时共 $3\ \mathrm{RTT}$（若给出对象大小与 `MSS`，则须结合第三次握手捎带首个请求及 TCP 慢开始窗口逐轮核算）。
- **无状态与 Cookie**：HTTP 协议本身是**无状态**的，实际业务通过 **Cookie** 维持会话状态（典型用途包括用户身份跟踪、虚拟购物车、个性化推荐，但 **Cookie 不具备缓存加速功能，不能缩短 Web 对象响应时间**）：
  1. 用户首次访问时，服务器为其生成唯一识别码，在响应首部写入 `Set-Cookie: xxx`；
  2. 浏览器保存该 Cookie，在后续访问同一站点的请求首部自动附加 `Cookie: xxx`，服务端据此关联用户的身份与历史状态。

### HTTP 请求与响应报文结构

HTTP 请求与响应报文均由**起始行**、若干行<strong>首部字段（Header）</strong>、一个**空行**（连续两个 `\ r\ n`）以及可选的<strong>报文主体（Body）</strong>构成（如图 [6.5](#fig-6-5) 所示）。浏览器收到响应后，依据 `Content-Type`、`Content-Encoding` 等首部对 Body 解压并渲染网页或图像。

<figure id="fig-6-5">

![图 6.5：HTTP 请求报文与响应报文的通用四段式结构及典型首部字段示例](/images/cs/computer-networks/fig-6-5.svg)

<figcaption>

**图 6.5**：HTTP 请求报文与响应报文的通用四段式结构及典型首部字段示例

</figcaption>
</figure>

常用 HTTP 首部字段说明：

- **常用请求头**：
  1. `Host`：请求的目标域名（用于区分同一台服务器上托管的多个虚拟主机网站）；
  2. `User-Agent`：标识客户端类型与版本（如浏览器内核信息）；
  3. `Accept`：声明客户端可接收的媒体类型（如 `text/*`、`image/*` 或 `*/*`）；
  4. `Accept-Language`：声明客户端偏好的语言，供服务器返回对应语言版本；
  5. `Accept-Encoding`：声明支持的响应压缩算法（如 `gzip`、`deflate`、`br`）。
- **常用响应头**：
  1. `Content-Type`：指明响应主体的 MIME 类型（如 `text/html`、`image/jpeg`）；
  2. `Content-Length`：指明响应主体的精确字节长度；
  3. `Content-Encoding`：指明响应主体采用的压缩算法（如 `gzip`）；
  4. `Cache-Control`：指示客户端缓存策略（例如 `max-age=300` 表示可缓存最多 $300\ \mathrm{s}$）。

### 常见 HTTP 状态码

响应状态行中的三位数字状态码按首位分为四大常见类别：`2xx` 表示成功，`3xx` 表示重定向，`4xx` 表示客户端错误，`5xx` 表示服务端错误（表 [6.1](#tab-6-1)）。

<div id="tab-6-1" class="table-caption">

**表 6.1**：常见 HTTP 响应状态码速查表

</div>

| 状态码 | 原因短语 | 含义说明 |
| --- | --- | --- |
| `200` | `OK` | 请求成功，服务器正常返回所请求的资源 |
| `301` | `Moved Permanently` | 所请求的 URL 已被永久重定向至新地址 |
| `302` | `Found` | 所请求的 URL 需要临时重定向 |
| `304` | `Not Modified` | 资源未发生修改，客户端可直接使用本地缓存版本 |
| `400` | `Bad Request` | 客户端发送了格式或参数无效的错误请求 |
| `401` | `Unauthorized` | 客户端身份未通过验证，不允许访问该资源 |
| `403` | `Forbidden` | 服务器理解请求但因权限不足拒绝执行 |
| `404` | `Not Found` | 客户端请求的资源在服务器上不存在 |
| `405` | `Method Not Allowed` | 请求行中使用的 HTTP 方法不被该资源允许 |
| `500` | `Internal Server Error` | 服务器内部处理出错（例如数据库连接异常） |
| `503` | `Service Unavailable` | 服务器当前过载或维护，暂时无法处理请求 |
