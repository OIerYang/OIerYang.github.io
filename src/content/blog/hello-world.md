---
title: "你好，世界：博客功能演示"
description: "这是博客的第一篇文章，用来展示 Markdown、代码高亮、数学公式、折叠块等功能。"
date: 2026-12-12
tags: ["博客", "开始"]
pinned: true
recommend: true
---

欢迎来到我的博客！这是一篇示例文章，用来展示博客目前支持的写作功能。之后你可以删掉它，或者把它改成你自己的文章。

## Markdown 基础

支持常见的 Markdown 语法：**加粗**、*斜体*、~~删除线~~、`行内代码`、列表、引用等。

> 把思考写下来，知识才会真正变成自己的。

### 列表

- 算法学习笔记
- 题解与总结
- 比赛记录

### 表格

| 算法 | 时间复杂度 | 备注 |
| --- | --- | --- |
| Dijkstra (堆优化) | $O((V+E)\log V)$ | 非负权图 |
| SPFA | $O(kE)$ | 可判负环 |
| Floyd | $O(V^3)$ | 多源最短路 |

## 代码高亮

代码块使用 **Maple Mono** 字体显示。下面是一段 C++ 示例：

```cpp
#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m;
    cin >> n >> m;
    vector<int> a(n);
    for (int i = 0; i < n; i++) cin >> a[i];

    sort(a.begin(), a.end());
    a.erase(unique(a.begin(), a.end()), a.end());

    cout << a.size() << "\n";
    for (int x : a) cout << x << " ";
    cout << "\n";
    return 0;
}
```

## 数学公式

支持 KaTeX 数学公式。行内公式例如 $a^2 + b^2 = c^2$，块级公式如下：

$$
\sum_{i=1}^{n} i = \frac{n(n+1)}{2}
$$

更复杂一点的公式：

$$
f[i][j] = \min_{0 \le k < j}\{ f[i-1][k] + w(k+1, j) \}
$$

## 折叠块（类似洛谷）

下面是一个可折叠的内容块，点击标题可以展开或收起：

:::collapse[点击展开：一段提示]
这里是被折叠的内容。

你可以在折叠块里放文字、代码、公式等内容。

例如一段代码：

```cpp
for (int i = 1; i <= n; i++) {
    ans += i;
}
```
:::

:::collapse[点击展开：为什么要写博客？]
写博客不是为了展示自己有多厉害，而是为了把学过的东西真正消化。

- 写题解能逼自己把思路讲清楚
- 整理模板能减少比赛时的失误
- 记录踩过的坑，以后就不会再踩
:::

## 提示块

:::tip[小提示]
这篇文章的源文件在 `src/content/blog/hello-world.md`，你可以直接修改它。
:::

::::note[关于折叠语法]
折叠块的写法是：

```md
:::collapse[标题]
这里是内容
:::
```

这和洛谷博客常见的折叠块用法很接近。
::::

## 下一步

- 在 `src/content/blog/` 里新建 `.md` 文件就能发布新文章
- 修改 `src/pages/about.astro` 来完善“关于我”页面
- 修改 `astro.config.mjs` 里的 `site` 和 `base` 为你自己的 GitHub Pages 地址
