<!-- slide -->
---
id: "ch07-p066"
title: "课后作业第 10 题：无偏估计"
type: "question"
original: "66"
---

:::example 原题编号 5
设 $X_1,\ldots,X_n$ 为来自总体 $X$ 的一个样本，$\overline X,S^2$ 分别为样本均值和样本方差，$E(X)=\mu,D(X)=\sigma^2$。

1. 确定常数 $c$，使 $c\sum_{i=1}^{n-1}(X_{i+1}-X_i)^2$ 为 $\sigma^2$ 的无偏估计。
2. 确定常数 $c$，使 $\overline X^2-cS^2$ 为 $\mu^2$ 的无偏估计。
:::

:::notes
来源：第七章原课件第 66 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p066-1"
title: "课后题：相邻样本差平方的期望"
type: "normal"
original: "66"
---

**解（1）**

:::fragment
$$
\begin{aligned}E\!\left[c\sum_{i=1}^{n-1}(X_{i+1}-X_i)^2\right]&=c\sum_{i=1}^{n-1}\left[E(X_{i+1}^2)-2E(X_{i+1})E(X_i)+E(X_i^2)\right]^2\\&=c\sum_{i=1}^{n-1}\left[(\sigma^2+\mu^2)-2\mu^2+(\sigma^2+\mu^2)\right]\\&=2c(n-1)\sigma^2=\sigma^2.\end{aligned}
$$
:::

:::fragment
得

$$
c=\frac1{2(n-1)}.
$$
:::

:::notes
来源：第七章原课件第 66 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p066-2"
title: "课后题：总体均值平方的无偏估计"
type: "normal"
original: "66"
---

**解（2）**

:::fragment
$$
\begin{aligned}E(\overline X^2-cS^2)&=E(\overline X^2)-cE(S^2)\\&=D(\overline X)+E^2(\overline X)-cE(S^2)\\&=\frac{\sigma^2}{n}+\mu^2-c\sigma^2=\mu^2.\end{aligned}
$$
:::

:::fragment
得

$$
c=\frac1n.
$$
:::

:::notes
来源：第七章原课件第 66 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p067"
title: "课后练习 4：矩估计与无偏性"
type: "question"
original: "67"
---

:::example 课后练习 4
设总体 $X$ 的概率密度为

$$
f(x;\theta)=\begin{cases}\dfrac1{2\theta},&0<x<\theta,\\\dfrac1{2(1-\theta)},&\theta<x<1,\\0,&\text{其他}.\end{cases}
$$

其中 $0<\theta<1$。$X_1,\ldots,X_n$ 为来自总体的简单随机样本，$\overline X$ 为样本均值。

1. 求参数 $\theta$ 的矩估计量 $\hat\theta$。
2. 判断 $4\overline X^2$ 是否为 $\theta^2$ 的无偏估计量，并说明理由。
:::

:::notes
来源：第七章原课件第 67 页。
:::

<!-- slide -->
---
id: "ch07-p068"
title: "练习 4：求矩估计量"
type: "normal"
original: "68"
---

**解（1）**　先求数学期望：

:::fragment
$$
\begin{aligned}E(X)&=\int_0^\theta x\frac1{2\theta}\,\mathrm dx+\int_\theta^1x\frac1{2(1-\theta)}\,\mathrm dx\\&=\frac1{2\theta}\frac{\theta^2}{2}+\frac1{2(1-\theta)}\frac{1-\theta^2}{2}\\&=\frac\theta4+\frac{1-\theta^2}{4(1-\theta)}=\frac{1+2\theta}{4}.\end{aligned}
$$
:::

:::fragment
令 $E(X)=\overline X$，得

$$
\frac{1+2\theta}{4}=\overline X\quad\Longrightarrow\quad\hat\theta=\frac{4\overline X-1}{2}=2\overline X-\frac12.
$$
:::

:::notes
来源：第七章原课件第 68 页。
:::

<!-- slide -->
---
id: "ch07-p068-1"
title: "练习 4：计算二阶矩与方差"
type: "normal"
original: "68"
---

**解（2）**　判断 $4\overline X^2$ 是否为 $\theta^2$ 的无偏估计量。

计算

$$
\begin{aligned}E(X^2)&=\int_0^\theta x^2\frac1{2\theta}\,\mathrm dx+\int_\theta^1x^2\frac1{2(1-\theta)}\,\mathrm dx\\&=\frac1{2\theta}\frac{\theta^3}{3}+\frac1{2(1-\theta)}\frac{1-\theta^3}{3}\\&=\frac{2\theta^2+\theta+1}{6}.\end{aligned}
$$

:::fragment
因此

$$
\begin{aligned}D(X)&=E(X^2)-(E(X))^2\\&=\frac{2\theta^2+\theta+1}{6}-\left(\frac{1+2\theta}{4}\right)^2=\frac{4\theta^2-4\theta+5}{48}.\end{aligned}
$$
:::

:::notes
来源：第七章原课件第 68 页。
:::

<!-- slide -->
---
id: "ch07-p068-2"
title: "练习 4：判断无偏性"
type: "normal"
original: "68"
---

又

:::fragment
$$
\begin{aligned}E(\overline X^2)&=D(\overline X)+(E(\overline X))^2\\&=\frac{D(X)}n+\left(\frac{1+2\theta}{4}\right)^2\\&=\frac{4\theta^2-4\theta+5}{48n}+\frac{(1+2\theta)^2}{16}.\end{aligned}
$$
:::

:::fragment
从而

$$
E(4\overline X^2)=4E(\overline X^2)=\frac{4\theta^2-4\theta+5}{12n}+\frac{(1+2\theta)^2}{4}\ne\theta^2.
$$

因此，$4\overline X^2$ 不是 $\theta^2$ 的无偏估计量。
:::

:::notes
来源：第七章原课件第 68 页。
:::
