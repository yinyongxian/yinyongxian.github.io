---
layout: default
title: 远程桌面卡住时退出
---

# 远程桌面卡住时退出

查询 Ip
```powershell
nslookup ServerName

```

查询 Session
```powershell
quser /server:ServerIp
```

退出
```powershell
logoff SessionID /server:ServerIp
```
  
<div class="datenote">
    <span>尹永贤</span><br>
    <span>2026-07-07</span><br>
    <span>上海</span>
</div>
