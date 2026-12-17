<!-- slide -->
---
id: "ch06-p036"
title: "第三节 · 抽样分布"
type: "section"
original: "36"
---

:::card 01
基本概念
:::

:::fragment
:::card 02
常见分布
:::
:::

:::fragment
:::card 03
小结
:::
:::

:::notes
来源：第六章原课件第 36 页。
:::

<!-- slide -->
---
id: "ch06-p037"
title: "统计量的定义"
type: "normal"
original: "37"
---

:::definition
设 $X_1,X_2,\ldots,X_n$ 是来自总体 $X$ 的一个样本，$g(X_1,X_2,\ldots,X_n)$ 是它们的函数。若 $g$ 中**不含未知参数**，则称 $g(X_1,X_2,\ldots,X_n)$ 是一个**统计量**。
:::

:::fragment
:::note
设 $x_1,x_2,\ldots,x_n$ 是相应于样本的样本值，则称 $g(x_1,x_2,\ldots,x_n)$ 是统计量 $g(X_1,X_2,\ldots,X_n)$ 的**观察值**。
:::
:::

:::notes
来源：第六章原课件第 37 页。
:::

<!-- slide -->
---
id: "ch06-p038"
title: "哪些是统计量？"
type: "normal"
original: "38"
---

:::example 实例 1
设 $X_1,X_2,X_3$ 是来自总体 $N(\mu,\sigma^2)$ 的一个样本，其中 **$\mu$ 已知，$\sigma^2$ 未知**，判断下列各式哪些是统计量、哪些不是？
:::

$$
\begin{aligned}T_1&=X_1,&T_2&=X_1+X_2e^{X_3},\\T_3&=\tfrac13(X_1+X_2+X_3),&T_4&=\max(X_1,X_2,X_3),\\T_5&=X_1+X_2-2\mu,&T_6&=\frac1{\sigma^2}(X_1^2+X_2^2+X_3^2).\end{aligned}
$$

:::fragment
:::note 判断
$T_1,T_2,T_3,T_4,T_5$ **是**统计量；$T_6$ **不是**统计量。
:::
:::

:::notes
来源：第六章原课件第 38 页。
:::

<!-- slide -->
---
id: "ch06-p039"
title: "样本均值与样本方差"
type: "normal"
original: "39"
---

设 $X_1,\ldots,X_n$ 是来自总体的一个样本，$x_1,\ldots,x_n$ 是样本的观察值。

:::fragment
:::definition 样本平均值与其观察值
$$
\overline X=\frac1n\sum_{i=1}^nX_i,\qquad\overline x=\frac1n\sum_{i=1}^nx_i.
$$
:::
:::

:::fragment
:::definition 样本方差与其观察值
$$
S^2=\frac1{n-1}\sum_{i=1}^n(X_i-\overline X)^2=\frac1{n-1}\left(\sum_{i=1}^nX_i^2-n\overline X^2\right).
$$

$$
s^2=\frac1{n-1}\sum_{i=1}^n(x_i-\overline x)^2=\frac1{n-1}\left(\sum_{i=1}^nx_i^2-n\overline x^2\right).
$$
:::
:::

:::notes
来源：第六章原课件第 39 页。
:::

<!-- slide -->
---
id: "ch06-p040"
title: "样本方差的观察值与标准差"
type: "normal"
original: "40"
---

:::fragment
:::definition 样本标准差与其观察值：
$$
S=\sqrt{S^2}=\sqrt{\frac1{n-1}\sum_{i=1}^n(X_i-\overline X)^2}
$$

$$
s=\sqrt{\frac1{n-1}\sum_{i=1}^n(x_i-\overline x)^2}
$$
:::
:::

:::notes
来源：第六章原课件第 40 页。
:::

<!-- slide -->
---
id: "ch06-p041"
title: "样本 k 阶（原点）矩"
type: "normal"
original: "41"
---

:::definition 样本 k 阶（原点）矩与其观察值：
$$
A_k=\frac1n\sum_{i=1}^nX_i^k,\quad k=1,2,\ldots.
$$

$$
\alpha_k=\frac1n\sum_{i=1}^nx_i^k,\quad k=1,2,\ldots.
$$
:::

:::notes
来源：第六章原课件第 41 页。
:::

<!-- slide -->
---
id: "ch06-p041-1"
title: "样本 k 阶中心矩"
type: "normal"
original: "41"
---

:::definition 样本 k 阶中心矩与其观察值
$$
B_k=\frac1n\sum_{i=1}^n(X_i-\overline X)^k,\quad k=2,3,\ldots.
$$

$$
b_k=\frac1n\sum_{i=1}^n(x_i-\overline x)^k,\quad k=2,3,\ldots.
$$
:::

:::notes
来源：第六章原课件第 41 页。
:::

<!-- slide -->
---
id: "ch06-p042"
title: "求样本均值和样本方差的期望"
type: "normal"
original: "42"
---

:::question
求样本均值的期望、样本均值的方差，以及样本方差的期望。
:::

:::definition 样本均值
$$
\overline X=\frac1n\sum_{i=1}^nX_i,
$$
:::

:::fragment
:::definition 样本方差
$$
S^2=\frac1{n-1}\sum_{i=1}^n(X_i-\overline X)^2=\frac1{n-1}\left(\sum_{i=1}^nX_i^2-n\overline X^2\right).
$$
:::
:::

:::notes
来源：第六章原课件第 42 页。
:::

<!-- slide -->
---
id: "ch06-p043"
title: "样本矩的依概率收敛"
type: "normal"
original: "43"
---

:::theorem
若总体 $X$ 的 $k$ 阶矩 $E(X^k)$（记为 $\mu_k$）存在，则当 $n\to\infty$ 时

$$
A_k\xrightarrow{P}\mu_k,\qquad k=1,2,\ldots.
$$
:::

:::fragment
**证明**

$X_1,\ldots,X_n$ 独立且与 $X$ 同分布，所以 $X_1^k,\ldots,X_n^k$ 独立且与 $X^k$ 同分布。
:::

:::fragment
$$
E(X_1^k)=E(X_2^k)=\cdots=E(X_n^k)=\mu_k.
$$

再根据第五章辛钦定理知：
:::

:::notes
来源：第六章原课件第 43 页。
:::

<!-- slide -->
---
id: "ch06-p044"
title: "样本矩与连续函数"
type: "normal"
original: "44"
---

$$
\frac1n\sum_{i=1}^nX_i^k\xrightarrow{P}\mu_k,\qquad k=1,2,\ldots.
$$

:::fragment
由第五章关于依概率收敛的序列的性质知

$$
g(A_1,A_2,\ldots,A_k)\xrightarrow{P}g(\mu_1,\mu_2,\ldots,\mu_k),
$$

其中 $g$ 是连续函数。
:::

:::fragment
:::important
以上结论是下一章所要介绍的**矩估计法**的理论根据。
:::
:::

:::notes
来源：第六章原课件第 44 页。
:::

<!-- slide -->
---
id: "ch06-p045"
title: "经验分布函数"
type: "normal"
original: "45"
---

总体分布函数 $F(x)$ 相应的统计量称为经验分布函数。

:::fragment
:::definition
设 $X_1,X_2,\ldots,X_n$ 是总体 $F$ 的一个样本，用 $S(x)$（$-\infty<x<+\infty$）表示样本中**不大于 $x$** 的随机变量的个数。

定义经验分布函数 $F_n(x)$ 为

$$
F_n(x)=\frac1nS(x),\qquad-\infty<x<+\infty.
$$
:::
:::

:::notes
来源：第六章原课件第 45 页。
:::

<!-- slide -->
---
id: "ch06-p046"
title: "经验分布函数：样本值 1、2、3"
type: "normal"
original: "46"
---

对于一个样本值，$F_n(x)$ 的观察值容易求得，仍以 $F_n(x)$ 表示。

:::fragment
:::example 实例
设总体 $F$ 具有一个样本值 **1、2、3**，则经验分布函数 $F_3(x)$ 的观察值为

$$
F_3(x)=\begin{cases}0,&x<1,\\\frac13,&1\le x<2,\\\frac23,&2\le x<3,\\1,&x\ge3.\end{cases}
$$
:::
:::

:::notes
来源：第六章原课件第 46 页。
:::

<!-- slide -->
---
id: "ch06-p047"
title: "经验分布函数：样本值 1、1、2"
type: "normal"
original: "47"
---

:::example 实例
设总体 $F$ 具有一个样本值 **1、1、2**，则经验分布函数的观察值为
:::

:::columns
:::column
$$
F_3(x)=\begin{cases}0,&x<1,\\\frac23,&1\le x<2,\\1,&x\ge2.\end{cases}
$$
:::
:::column
:::fragment
:::plot
{
  "kind": "empirical-cdf",
  "data": [
    1,
    1,
    2
  ],
  "x": [
    0,
    3
  ]
}
:::
:::
:::
:::

:::notes
来源：第六章原课件第 47 页。
:::

<!-- slide -->
---
id: "ch06-p048"
title: "经验分布函数：一般形式"
type: "normal"
original: "48"
---

设 $x_1,\ldots,x_n$ 是总体 $F$ 的容量为 $n$ 的样本值。先将其按从小到大的次序排列，并重新编号：

$$
x_{(1)}\le x_{(2)}\le\cdots\le x_{(n)}.
$$

:::fragment
则经验分布函数 $F_n(x)$ 的观察值为

$$
F_n(x)=\begin{cases}0,&x<x_{(1)},\\\frac kn,&x_{(k)}\le x<x_{(k+1)},\ k=1,\ldots,n-1,\\1,&x\ge x_{(n)}.\end{cases}
$$
:::

:::notes
来源：第六章原课件第 48 页。
:::

<!-- slide -->
---
id: "ch06-p049"
title: "格里汶科定理"
type: "normal"
original: "49"
---

:::theorem
对于任一实数 $x$，当 $n\to\infty$ 时，$F_n(x)$ **以概率 1 一致收敛**于分布函数 $F(x)$，即

$$
P\!\left\{\lim_{n\to\infty}\sup_{-\infty<x<+\infty}|F_n(x)-F(x)|=0\right\}=1.
$$
:::

:::fragment
:::note
**$\sup$（supremum，上确界）**：表示 $x\in(-\infty,+\infty)$ 上 $|F_n(x)-F(x)|$ 的最小上界，即两条曲线在全实轴上的最大垂直差距（因 $F_n(x)$ 有跳跃点未必取到最大值，故用 $\sup$ 而非 $\max$）。
:::
:::

:::fragment
当 $n$ 充分大时，经验分布函数的任一个观察值 $F_n(x)$ 与总体分布函数 $F(x)$ 只有微小的差别，从而在实际上可当作 $F(x)$ 来使用。

:::

:::notes
来源：第六章原课件第 49 页。

supremum
:::
