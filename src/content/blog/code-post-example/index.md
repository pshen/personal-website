---
title: 示例：代码高亮和技术笔记
description: 代码块自动高亮，支持浅色/深色模式，鼠标悬停可一键复制。
date: 2026-11-05
tags: [代码, 示例]
---

写技术文章时，用三个反引号加语言名就能得到语法高亮。代码块右上角有复制按钮。

一段 Python：

```python
from pathlib import Path

def largest_files(root: str, n: int = 5):
    """找出目录里最大的 n 个文件"""
    files = (p for p in Path(root).rglob("*") if p.is_file())
    return sorted(files, key=lambda p: p.stat().st_size, reverse=True)[:n]

for f in largest_files("."):
    print(f"{f.stat().st_size / 1e6:8.1f} MB  {f}")
```

一段 Kubernetes 配置：

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: blog
spec:
  replicas: 2
  template:
    spec:
      containers:
        - name: nginx
          image: nginx:1.27
          ports:
            - containerPort: 80
```

还有 Shell、TypeScript、Go、Rust、SQL、Dockerfile、Terraform 等几百种语言都支持。行内代码像这样：`kubectl get pods -A`。

| 写法 | 效果 |
| --- | --- |
| `**粗体**` | **粗体** |
| `*斜体*` | *斜体* |
| `[链接](https://astro.build)` | [链接](https://astro.build) |
