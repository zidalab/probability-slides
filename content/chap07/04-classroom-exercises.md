<!-- slide -->
---
id: "ch07-p039"
title: "随堂练习 9 · 均匀分布的参数估计"
type: "question"
original: "39"
---

:::example 随堂练习 9
设总体 $X$ 的概率密度为

$$
f(x;\theta)=\begin{cases}\dfrac1{1-\theta},&\theta\le x\le1,\\0,&\text{其他}.\end{cases}
$$

其中 $0<\theta<1$ 为未知参数，$X_1,\ldots,X_n$ 为来自该总体的简单随机样本。

1. 求 $\theta$ 的矩估计量 $\hat\theta_1$。
2. 求 $\theta$ 的最大似然估计量 $\hat\theta_2$。
:::

:::notes
来源：第七章原课件第 39 页。
:::

<!-- slide -->
---
id: "ch07-p040"
title: "练习 9：矩估计"
type: "normal"
original: "40"
---

**解**　计算矩估计量：

:::fragment
$$
E(X)=\int_\theta^1x\frac1{1-\theta}\,\mathrm dx=\frac{1-\theta^2}{2(1-\theta)}=\frac{1+\theta}{2}.
$$
:::

:::fragment
令 $E(X)=\overline X$，得

$$
\hat\theta_1=2\overline X-1.
$$
:::

:::notes
来源：第七章原课件第 40 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p040-1"
title: "练习 9：最大似然估计"
type: "normal"
original: "40"
---

似然函数为

$$
L(\theta)=\prod_{i=1}^nf(x_i;\theta)=\left(\frac1{1-\theta}\right)^n\mathbf1\{\theta\le x_{(1)}\}.
$$

其中 $x_{(1)}=\min\{X_1,\ldots,X_n\}$。

:::fragment
在 $\theta\le x_{(1)}$ 上，

$$
\ln L(\theta)=-n\ln(1-\theta),\qquad\frac{\mathrm d}{\mathrm d\theta}\ln L(\theta)=\frac n{1-\theta}>0.
$$
:::

:::fragment
$\ln L(\theta)$ 随 $\theta$ 单调递增，在可行区间右端取得最大值：

$$
\hat\theta_2=x_{(1)}.
$$
:::

:::notes
来源：第七章原课件第 40 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p041"
title: "随堂练习 10 · 参数估计"
type: "question"
original: "41"
---

:::example 随堂练习 10
设总体 $X$ 的概率密度为

$$
f(x;\theta)=\begin{cases}\dfrac{\theta^2}{x^3}e^{-\theta/x},&x>0,\\0,&\text{其他}.\end{cases}
$$

其中 $\theta>0$ 为未知参数，$X_1,\ldots,X_n$ 为来自该总体的简单随机样本。

1. 求 $\theta$ 的矩估计量。
2. 求 $\theta$ 的最大似然估计量。
:::

:::notes
来源：第七章原课件第 41 页。
:::

<!-- slide -->
---
id: "ch07-p042"
title: "练习 10：矩估计与似然函数"
type: "normal"
original: "42"
---

**解**　计算矩估计量：

$$
E(X)=\int_0^\infty x\frac{\theta^2}{x^3}e^{-\theta/x}\,\mathrm dx=\theta.
$$

:::fragment
因而

$$
\hat\theta_1=\overline X.
$$
:::

:::fragment
最大似然估计：似然函数为

$$
L(\theta)=\prod_{i=1}^n\frac{\theta^2}{x_i^3}e^{-\theta/x_i}=\frac{\theta^{2n}}{\prod_{i=1}^nx_i^3}\exp\!\left(-\theta\sum_{i=1}^n\frac1{x_i}\right).
$$
:::

:::notes
来源：第七章原课件第 42 页。
:::

<!-- slide -->
---
id: "ch07-p042-1"
title: "练习 10：求解最大似然估计"
type: "normal"
original: "42"
---

对数似然：

$$
\ln L(\theta)=2n\ln\theta-3\sum_{i=1}^n\ln x_i-\theta\sum_{i=1}^n\frac1{x_i}.
$$

:::fragment
求导并令其为零：

$$
\frac{\mathrm d}{\mathrm d\theta}\ln L(\theta)=\frac{2n}{\theta}-\sum_{i=1}^n\frac1{x_i}=0.
$$
:::

:::fragment
解得

$$
\hat\theta_2=\frac{2n}{\sum_{i=1}^n1/x_i}.
$$
:::

:::notes
来源：第七章原课件第 42 页。
:::

<!-- slide -->
---
id: "ch07-p043"
title: "随堂练习 11 · 分段密度的参数估计"
type: "question"
original: "43"
---

:::example 随堂练习 11
设总体 $X$ 的概率密度为

$$
f(x;\theta)=\begin{cases}\dfrac\theta2,&0<x<2,\\\dfrac12-\dfrac\theta2,&2\le x\le4,\\0,&\text{其他}.\end{cases}
$$

其中 $0<\theta<2$ 为未知参数。$X_1,\ldots,X_n$ 为简单随机样本，记 $k$ 为样本值 $x_1,\ldots,x_n$ 中小于 2 的个数。

1. 求 $\theta$ 的矩估计量。
2. 求 $\theta$ 的最大似然估计量。
:::

:::notes
来源：第七章原课件第 43 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p044"
title: "练习 11：矩估计"
type: "normal"
original: "44"
---

**解**　计算矩估计量：

:::fragment
$$
\begin{aligned}E(X)&=\int_0^2x\frac\theta2\,\mathrm dx+\int_2^4x\left(\frac12-\frac\theta2\right)\,\mathrm dx\\&=\frac\theta2\cdot\frac{2^2}{2}+\left(\frac12-\frac\theta2\right)\frac{4^2-2^2}{2}\\&=3-2\theta.\end{aligned}
$$
:::

:::fragment
令 $E(X)=\overline X$，得

$$
\hat\theta_1=\frac{3-\overline X}{2}.
$$
:::

:::notes
来源：第七章原课件第 44 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p044-1"
title: "练习 11：最大似然估计"
type: "normal"
original: "44"
---

若有 $k$ 个样本落在 $(0,2)$ 内，其余 $n-k$ 个落在 $[2,4]$ 内，则

$$
L(\theta)=\left(\frac\theta2\right)^k\left(\frac12-\frac\theta2\right)^{n-k}=\left(\frac\theta2\right)^k\left(\frac{1-\theta}{2}\right)^{n-k}.
$$

:::fragment
对数似然：

$$
\ln L(\theta)=k\ln\theta+(n-k)\ln(1-\theta)+\text{常数}.
$$
:::

:::fragment
求导并令其为零：

$$
\frac k\theta-\frac{n-k}{1-\theta}=0\quad\Longrightarrow\quad\hat\theta_2=\frac kn.
$$

由 $0\le k\le n$ 可知 $0\le\hat\theta_2\le1<2$，满足参数空间 $0<\theta<2$。
:::

:::notes
来源：第七章原课件第 44 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::
