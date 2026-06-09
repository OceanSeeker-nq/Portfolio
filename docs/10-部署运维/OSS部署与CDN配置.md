# OSS 部署与 CDN 配置

## 阿里云 OSS 静态网站托管

### 创建 Bucket

1. 阿里云控制台 → 对象存储 OSS
2. 创建 Bucket：
   - **名称**: `portfolio-{name}`（全局唯一）
   - **地域**: 靠近目标用户
   - **存储类型**: 标准存储
   - **读写权限**: 公共读（`public-read`）

### 静态网站托管配置

- **默认首页**: `index.html`
- **默认 404 页**: `404.html`

### Bucket 策略

```json
{
  "Statement": [{
    "Effect": "Allow",
    "Action": ["oss:GetObject"],
    "Principal": ["*"],
    "Resource": ["acs:oss:*:*:portfolio-{name}/*"]
  }],
  "Version": "1"
}
```

## 自定义域名

### DNS 配置

```
类型: CNAME
主机记录: www
记录值: portfolio-{name}.oss-{region}.aliyuncs.com
```

根域名需确认 DNS 服务商是否支持根域 CNAME（Cloudflare CNAME flattening / 阿里云需 A 记录）。

### 域名绑定

OSS Bucket → 域名管理 → 绑定自定义域名。

## CDN 加速

### 添加加速域名

- **加速域名**: `www.example.com`
- **源站类型**: OSS 域名
- **源站地址**: `portfolio-{name}.oss-{region}.aliyuncs.com`

### CDN 配置

| 配置项 | 值 |
|--------|-----|
| 缓存过期时间 | HTML: 0s / 其他: 365d |
| HTTPS | 开启，强制跳转 |
| HTTP/2 | 开启 |
| Brotli 压缩 | 开启 |
| Gzip 压缩 | 开启 |
| 过滤参数 | 开启 |

## HTTPS 证书

CDN 控制台 → HTTPS 配置 → 申请免费证书（DigiCert 单域名）→ 开启强制跳转。

## 最终解析链路

```
用户 → DNS → CDN (www.example.com) → OSS (回源)
```

## 安全配置

### AccessKey 最小权限

为部署创建子账号 AccessKey，仅授予必要权限：
- `AliyunOSSFullAccess`（OSS 读写）
- `AliyunCDNFullAccess`（CDN 刷新）
- 不使用主账号 AccessKey

### CORS 配置

OSS Bucket → 数据安全 → 跨域设置：

```json
[{
  "AllowedOrigin": ["https://www.example.com"],
  "AllowedMethod": ["GET", "HEAD"],
  "AllowedHeader": ["*"],
  "MaxAgeSeconds": 3600
}]
```

### 防盗链（Referer 白名单）

CDN 控制台 → 访问控制 → 防盗链：
- 白名单：`example.com`、`*.example.com`
- 允许空 Referer（浏览器直接访问）

### CSP 头设置

CDN → 回源 HTTP 头 → 添加：

```
Content-Security-Policy: default-src 'self'; img-src 'self' data: https:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self' https://fonts.gstatic.com; connect-src 'self' https://formspree.io https://plausible.io
```

## 域名备案

使用国内 CDN 节点要求域名完成 ICP 备案：
- 在阿里云 ICP 备案系统提交申请（约 15-20 个工作日）
- 备案期间可使用海外 CDN 节点过渡（不要求备案）
- 备案完成后切换回国内节点以获得更低的延迟

## 成本估算

| 项目 | 月费用（参考） |
|------|--------------|
| OSS 存储 5GB | ≈ ¥0.6 |
| OSS 流量 100GB | ≈ ¥25 |
| CDN 流量 100GB | ≈ ¥15 |
| **合计** | **≈ ¥40/月** |
