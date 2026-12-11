# 境序空间（演示品牌） 官网上线指南

## 1. 上线前检查
- 打开 index.html、contact.html、privacy.html 和 terms.html 逐页核对企业名称、联系方式、案例数据与法律文本。
- 在桌面和手机浏览器测试导航、商城链接与联系表单。
- 确认 contact.html 中的表单提交地址可以从公网访问并已启用 HTTPS。

## 2. 部署
- 将 ZIP 内全部文件原样上传到网站根目录,不要只上传 index.html。
- 可部署到 Nginx、Apache、对象存储静态托管或主流云平台。
- 绑定域名后开启 HTTPS,并将 HTTP 永久重定向到 HTTPS。

## 3. 域名解析
- 在域名服务商处添加平台要求的 A 或 CNAME 记录。
- 解析生效后检查 https://example.com/sitemap.xml、https://example.com/robots.txt 和 https://example.com/llms.txt。

## 4. 中国大陆备案
- 若服务器位于中国大陆,应根据服务商要求完成 ICP 备案后再提供公开访问。
- 将真实备案号填写进生成器,确认全站页脚展示正确并链接到适用备案查询站点。

## 5. 提交收录与复测
- 在搜索引擎站长平台提交 sitemap.xml。
- 上线后重新运行 AEOrank 扫描,保存分数和页面级优化清单作为交付记录。
