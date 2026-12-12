---
title: "Dijkstra 最短路算法笔记"
description: "从思路到实现，整理 Dijkstra 算法的核心思想、正确性直觉与堆优化写法。"
date: 2026-12-10
tags: ["算法", "图论", "最短路"]
recommend: true
---

Dijkstra 是解决**非负权图单源最短路**问题的经典算法。它的核心思想很朴素：每次从还没确定的点里，选出当前距离最小的点，把它确定下来，再用它去更新其他点。

## 问题定义

给定一张带权有向图 $G=(V,E)$，边权 $w(u,v) \ge 0$，以及源点 $s$。求 $s$ 到每个点 $v$ 的最短路径长度 $dis(v)$。

$$
dis(v) = \min_{s \rightsquigarrow v} \sum_{(u_i,u_{i+1}) \in path} w(u_i, u_{i+1})
$$

## 算法思路

维护一个数组 $dis$：

- $dis(s)=0$，其余初始化为 $+\infty$
- 每次取出未确定集合中 $dis$ 最小的点 $u$
- 对 $u$ 的每条出边 $(u,v,w)$ 做松弛：

$$
\text{if } dis(u) + w < dis(v),\quad dis(v) = dis(u) + w
$$

当一个点被取出时，它的最短路就已经确定了。

:::collapse[为什么非负权时是正确的？]
关键在于“非负权”。

假设当前取出的点是 $u$，它是未确定点中 $dis$ 最小的。如果存在另一条路径让 $u$ 更短，那么这条路径必然要经过某个还没确定的点 $x$。但因为所有边权都非负，从 $s$ 走到 $x$ 的距离已经不小于 $dis(u)$，再往后走只会更大（或不变），所以不可能得到比 $dis(u)$ 更小的值。

这也是为什么 Dijkstra 不能处理负权边：负权边会破坏这个“越走越远”的单调性。
:::

## 堆优化实现

朴素实现每次扫描最小值是 $O(V^2)$，用小根堆优化后复杂度为 $O((V+E)\log V)$，在稀疏图上更常用。

```cpp
#include <bits/stdc++.h>
using namespace std;
using ll = long long;

struct Edge {
    int to;
    int w;
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);

    int n, m, s;
    cin >> n >> m >> s;

    vector<vector<Edge>> g(n + 1);
    for (int i = 0; i < m; i++) {
        int u, v, w;
        cin >> u >> v >> w;
        g[u].push_back({v, w});
    }

    const ll INF = (1LL << 60);
    vector<ll> dis(n + 1, INF);
    vector<char> vis(n + 1, 0);
    priority_queue<pair<ll, int>, vector<pair<ll, int>>, greater<pair<ll, int>>> pq;

    dis[s] = 0;
    pq.push({0, s});

    while (!pq.empty()) {
        auto [d, u] = pq.top();
        pq.pop();
        if (vis[u]) continue;
        vis[u] = 1;

        for (auto [v, w] : g[u]) {
            if (dis[u] + w < dis[v]) {
                dis[v] = dis[u] + w;
                pq.push({dis[v], v});
            }
        }
    }

    for (int i = 1; i <= n; i++) {
        if (dis[i] == INF) cout << -1 << " ";
        else cout << dis[i] << " ";
    }
    cout << "\n";
    return 0;
}
```

:::collapse[一些实现细节]
- `vis` 数组可以避免重复扩展已经确定的点。
- 也可以不写 `vis`，改成 `if (d != dis[u]) continue;`，效果类似。
- 如果题目边权是 `int`，距离数组最好用 `long long`，避免加法溢出。
- 稠密图（比如 $V \le 5000$ 的邻接矩阵）用朴素 $O(V^2)$ 可能更稳。
:::

## 复杂度

| 实现 | 时间复杂度 | 适用场景 |
| --- | --- | --- |
| 朴素 | $O(V^2)$ | 稠密图 |
| 二叉堆优化 | $O((V+E)\log V)$ | 稀疏图，最常用 |

:::warning[注意]
Dijkstra **不能**处理负权边。遇到负权边请考虑 Bellman-Ford 或 SPFA（并注意 SPFA 可能被卡）。
:::
