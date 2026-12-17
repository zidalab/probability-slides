<!-- slide -->
---
id: "ch07-p045"
title: "第三节 · 估计量的评选标准"
type: "section"
original: "45"
---

:::card 01
问题的提出
:::

:::fragment
:::card 02
无偏性
:::
:::

:::fragment
:::card 03
有效性
:::
:::

:::fragment
:::card 04
相合性
:::
:::

:::fragment
:::card 05
小结
:::
:::

:::notes
来源：第七章原课件第 45 页。

原 PPT 此处编号为第三节；附件未含第二节的完整内容，保持原稿节次。
:::

<!-- slide -->
---
id: "ch07-p046"
title: "问题的提出：如何选择估计量？"
type: "normal"
original: "46"
---

对于同一个参数，用不同的估计方法求出的估计量可能不相同，如第一节的例 4 和例 10。

原则上任何统计量都可以作为未知参数的估计量。

:::fragment
:::question
1. 对于同一个参数究竟采用哪一个估计量好？
2. 评价估计量的标准是什么？
:::
:::

:::fragment
下面介绍几个常用标准。
:::

:::notes
来源：第七章原课件第 46 页。
:::

<!-- slide -->
---
id: "ch07-p047"
title: "无偏性的定义"
type: "normal"
original: "47"
---

$X_1,\ldots,X_n$ 为总体 $X$ 的一个样本，$\theta\in\Theta$ 是包含在总体分布中的待估参数，$\Theta$ 是参数的取值范围。

:::fragment
:::definition
若估计量 $\hat\theta=\theta(X_1,\ldots,X_n)$ 的数学期望存在，且对于任意 $\theta\in\Theta$ 有

$$
E(\hat\theta)=\theta,
$$

则称 $\hat\theta$ 是 $\theta$ 的**无偏估计量**。
:::
:::

:::fragment
:::important
无偏估计的实际意义：**无系统误差**。
:::
:::

:::notes
来源：第七章原课件第 47 页。
:::

<!-- slide -->
---
id: "ch07-p048"
title: "样本矩：总体矩的无偏估计"
type: "normal"
original: "48"
---

:::example 例 1
设总体 $X$ 的 $k$ 阶矩 $\mu_k=E(X^k)$（$k\ge1$）存在。$X_1,\ldots,X_n$ 是一个样本。

证明不论总体服从什么分布，$k$ 阶样本矩 $A_k=\frac1n\sum_{i=1}^nX_i^k$ 是 $k$ 阶总体矩 $\mu_k$ 的无偏估计。
:::

:::fragment
**证明**　因为 $X_1,\ldots,X_n$ 与 $X$ 同分布，

$$
E(X_i^k)=E(X^k)=\mu_k,\qquad i=1,\ldots,n.
$$
:::

:::fragment
$$
E(A_k)=\frac1n\sum_{i=1}^nE(X_i^k)=\mu_k.
$$
:::

:::notes
来源：第七章原课件第 48 页。
:::

<!-- slide -->
---
id: "ch07-p049"
title: "样本均值的无偏性"
type: "normal"
original: "49"
---

$k$ 阶样本矩 $A_k$ 是 $k$ 阶总体矩 $\mu_k$ 的无偏估计。

:::fragment
:::important
**特别地**，不论总体 $X$ 服从什么分布，只要它的数学期望存在，$\overline X$ 总是总体 $X$ 的数学期望 $\mu_1=E(X)$ 的无偏估计量。
:::
:::

:::notes
来源：第七章原课件第 49 页。
:::

<!-- slide -->
---
id: "ch07-p050"
title: "方差的矩估计为什么有偏？"
type: "normal"
original: "50"
---

:::example 例 2
对于均值 $\mu$、方差 $\sigma^2>0$ 都存在的总体，若二者均为未知，则

$$
\hat\sigma^2=\frac1n\sum_{i=1}^n(X_i-\overline X)^2
$$

是有偏的（即不是无偏估计）。
:::

:::fragment
**证明**

$$
\hat\sigma^2=\frac1n\sum_{i=1}^nX_i^2-\overline X^2=A_2-\overline X^2.
$$
:::

:::notes
来源：第七章原课件第 50 页。
:::

<!-- slide -->
---
id: "ch07-p050-1"
title: "有偏性：计算估计量的期望"
type: "normal"
original: "50"
---

$$
E(A_2)=\mu_2=\sigma^2+\mu^2,
$$

:::fragment
$$
E(\overline X^2)=D(\overline X)+[E(\overline X)]^2=\frac{\sigma^2}{n}+\mu^2.
$$
:::

:::fragment
所以

$$
\begin{aligned}E(\hat\sigma^2)&=E(A_2-\overline X^2)\\&=E(A_2)-E(\overline X^2).\end{aligned}
$$
:::

:::notes
来源：第七章原课件第 50 页。
:::

<!-- slide -->
---
id: "ch07-p051"
title: "方差估计的无偏化"
type: "normal"
original: "51"
---

$$
E(\hat\sigma^2)=\frac{n-1}{n}\sigma^2\ne\sigma^2.
$$

所以 $\hat\sigma^2$ 是有偏的。

:::fragment
以 $\frac n{n-1}$ 乘 $\hat\sigma^2$，所得估计量就是无偏的。这种方法称为**无偏化**。

$$
E\!\left(\frac n{n-1}\hat\sigma^2\right)=\frac n{n-1}E(\hat\sigma^2)=\sigma^2.
$$
:::

:::notes
来源：第七章原课件第 51 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p051-1"
title: "样本方差的无偏估计"
type: "normal"
original: "51"
---

因为

:::fragment
$$
\frac n{n-1}\hat\sigma^2=S^2=\frac1{n-1}\sum_{i=1}^n(X_i-\overline X^2).
$$
:::

:::fragment
即 $S^2$ 是 $\sigma^2$ 的无偏估计，故通常取 $S^2$ 作为 $\sigma^2$ 的估计量。
:::

:::notes
来源：第七章原课件第 51 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p052"
title: "均匀总体：两种无偏估计"
type: "normal"
original: "52"
---

:::example 例 3
设总体 $X$ 在 $[0,\theta]$ 上服从均匀分布，参数 $\theta>0$。$X_1,\ldots,X_n$ 是来自总体的样本。

证明 $2\overline X$ 和 $\frac{n+1}{n}\max(X_1,\ldots,X_n)$ 都是 $\theta$ 的无偏估计。
:::

:::fragment
**证明**

$$
E(2\overline X)=2E(\overline X)=2E(X)=2\times\frac\theta2=\theta.
$$

所以 $2\overline X$ 是 $\theta$ 的无偏估计量。
:::

:::notes
来源：第七章原课件第 52 页。
:::

<!-- slide -->
---
id: "ch07-p052-1"
title: "样本最大值的概率密度"
type: "normal"
original: "52"
---

令 $X_h=\max(X_1,\ldots,X_n)$，其概率密度为

:::fragment
$$
f(x)=\begin{cases}\dfrac{nx^{n-1}}{\theta^n},&0\le x\le\theta,\\0,&\text{其他}.\end{cases}
$$
:::

:::notes
来源：第七章原课件第 52 页。
:::

<!-- slide -->
---
id: "ch07-p053"
title: "样本最大值：构造无偏估计"
type: "normal"
original: "53"
---

所以

:::fragment
$$
E(X_h)=\int_0^\theta x\frac{nx^{n-1}}{\theta^n}\,\mathrm dx=\frac n{n+1}\theta.
$$
:::

:::fragment
故有

$$
E\!\left(\frac{n+1}{n}X_h\right)=\theta.
$$

$\frac{n+1}{n}\max(X_1,\ldots,X_n)$ 也是 $\theta$ 的无偏估计量。
:::

:::notes
来源：第七章原课件第 53 页。
:::

<!-- slide -->
---
id: "ch07-p054"
title: "指数总体：两种无偏估计"
type: "normal"
original: "54"
---

:::example 例 4
设总体 $X$ 服从参数为 $\theta>0$ 的指数分布，概率密度为

$$
f(x;\theta)=\begin{cases}\dfrac1\theta e^{-x/\theta},&x>0,\\0,&\text{其他}.\end{cases}
$$

$X_1,\ldots,X_n$ 是来自总体的样本。证明 $\overline X$ 和 $nZ=n[\min(X_1,\ldots,X_n)]$ 都是 $\theta$ 的无偏估计。
:::

:::fragment
**证明**

$$
E(\overline X)=E(X)=\theta.
$$

所以 $\overline X$ 是 $\theta$ 的无偏估计量。
:::

:::notes
来源：第七章原课件第 54 页。
:::

<!-- slide -->
---
id: "ch07-p055"
title: "指数总体：样本最小值的无偏化"
type: "normal"
original: "55"
---

$Z=\min(X_1,\ldots,X_n)$ 服从参数为 $\frac\theta n$ 的指数分布，概率密度为

$$
f_{\min}(x;\theta)=\begin{cases}\dfrac n\theta e^{-nx/\theta},&x>0,\\0,&\text{其他}.\end{cases}
$$

:::fragment
$$
E(Z)=\frac\theta n,\qquad E(nZ)=\theta.
$$

所以 $nZ$ 也是 $\theta$ 的无偏估计量。
:::

:::fragment
:::important
一个参数可以有不同的无偏估计量。
:::
:::

:::notes
来源：第七章原课件第 55 页。
:::

<!-- slide -->
---
id: "ch07-p056"
title: "指数样本的最小值：分布推导"
type: "normal"
original: "56"
---

$X_1,\ldots,X_n\overset{\mathrm{iid}}\sim\operatorname{Exp}(\theta)$，

$$
f(x;\theta)=\frac1\theta e^{-x/\theta},\quad F(x)=P\{X\le x\}=1-e^{-x/\theta},\quad x>0.
$$

令 $Z=\min(X_1,\ldots,X_n)$。对任意 $z>0$，

:::fragment
$$
\begin{aligned}P\{Z>z\}&=P\bigl\{\min(X_1,\ldots,X_n)>z\bigr\}\\&=P\{X_1>z,\ldots,X_n>z\}\\&=\prod_{i=1}^nP\{X_i>z\}\quad\text{（独立）}.\end{aligned}
$$
:::

:::notes
来源：第七章原课件第 56 页。
:::

<!-- slide -->
---
id: "ch07-p056-1"
title: "最小值的生存概率与分布函数"
type: "normal"
original: "56"
---

$$
\begin{aligned}P\{Z>z\}&=(P\{X>z\})^n=(1-F(z))^n\\&=(e^{-z/\theta})^n=e^{-nz/\theta}.\end{aligned}
$$

:::fragment
因此

$$
F_Z(z)=P\{Z\le z\}=1-P\{Z>z\}=1-e^{-nz/\theta},\qquad z>0.
$$
:::

:::notes
来源：第七章原课件第 56 页。
:::

<!-- slide -->
---
id: "ch07-p056-2"
title: "最小值：密度与数学期望"
type: "normal"
original: "56"
---

对 $z>0$ 求导得密度

$$
f_Z(z)=F_Z^{\prime}(z)=\frac n\theta e^{-nz/\theta},\qquad z>0.
$$

:::fragment
这表明

$$
Z\sim\operatorname{Exp}\!\left(\frac\theta n\right),\qquad E(Z)=\frac\theta n\quad\Longrightarrow\quad E(nZ)=\theta.
$$
:::

:::notes
来源：第七章原课件第 56 页。
:::

<!-- slide -->
---
id: "ch07-p057"
title: "有效性的定义"
type: "normal"
original: "57"
---

比较参数 $\theta$ 的两个无偏估计量 $\hat\theta_1,\hat\theta_2$。在样本容量 $n$ 相同的情况下，若 $\hat\theta_1$ 的观察值在真值 $\theta$ 附近更密集，则认为它更有效。

:::fragment
:::note
方差反映随机变量取值与其数学期望的偏离程度，所以**无偏估计以方差小者为好**。
:::
:::

:::fragment
:::definition
若 $\hat\theta_1=\hat\theta_1(X_1,\ldots,X_n)$ 与 $\hat\theta_2=\hat\theta_2(X_1,\ldots,X_n)$ 都是 $\theta$ 的无偏估计量，且

$$
D(\hat\theta_1)\le D(\hat\theta_2),
$$

则称 $\hat\theta_1$ 较 $\hat\theta_2$ **有效**。
:::
:::

:::notes
来源：第七章原课件第 57 页。
:::

<!-- slide -->
---
id: "ch07-p058"
title: "指数总体：比较估计量的有效性"
type: "normal"
original: "58"
---

:::example 例 5
续例 4。证明当 $n>1$ 时，$\theta$ 的无偏估计量 $\overline X$ 较 $nZ$ 有效。
:::

:::fragment
**证明**

$$
D(X)=\theta^2\quad\Longrightarrow\quad D(\overline X)=\frac{\theta^2}{n}.
$$
:::

:::fragment
$$
D(Z)=\frac{\theta^2}{n^2}\quad\Longrightarrow\quad D(nZ)=\theta^2.
$$
:::

:::fragment
当 $n>1$ 时，$D(nZ)>D(\overline X)$，故 $\overline X$ 较 $nZ$ 有效。
:::

:::notes
来源：第七章原课件第 58 页。
:::

<!-- slide -->
---
id: "ch07-p059"
title: "均匀总体：比较两种无偏估计"
type: "normal"
original: "59"
---

:::example 例 6
续例 3。已证明

$$
\hat\theta_1=2\overline X,\qquad\hat\theta_2=\frac{n+1}{n}\max\{X_1,\ldots,X_n\}
$$

都是 $\theta$ 的无偏估计量。证明当 $n\ge2$ 时，$\hat\theta_2$ 较 $\hat\theta_1$ 有效。
:::

:::fragment
**证明**

$$
D(\hat\theta_1)=4D(\overline X)=\frac4nD(X)=\frac{\theta^2}{3n}.
$$
:::

:::fragment
$$
D(\hat\theta_2)=D\!\left(\frac{n+1}{n}X_h\right)=\left(\frac{n+1}{n}\right)^2D(X_h).
$$
:::

:::notes
来源：第七章原课件第 59 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p059-1"
title: "样本最大值的数学期望"
type: "normal"
original: "59"
---

又因为

:::fragment
$$
E(X_h)=\frac{n+1}{n}\theta.
$$
:::

:::notes
来源：第七章原课件第 59 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p060"
title: "均匀总体：最大值估计量的方差"
type: "normal"
original: "60"
---

$$
E(X_h^2)=\int_0^\theta\frac n{\theta^n}x^{n+1}\,\mathrm dx=\frac n{n+2}\theta^2.
$$

:::fragment
$$
D(X_h)=E(X_h^2)-[E(X_h)]^2=\frac n{(n+1)^2(n+2)}\theta^2.
$$
:::

:::fragment
故

$$
D(\hat\theta_2)=\frac1{n(n+2)}\theta^2.
$$

当 $n\ge2$ 时，$D(\hat\theta_2)<D(\hat\theta_1)$，$\hat\theta_2$ 较 $\hat\theta_1$ 有效。
:::

:::notes
来源：第七章原课件第 60 页。
:::

<!-- slide -->
---
id: "ch07-p061"
title: "相合性的定义"
type: "normal"
original: "61"
---

:::definition
若 $\hat\theta=\hat\theta(X_1,\ldots,X_n)$ 为参数 $\theta$ 的估计量，对于任意 $\theta\in\Theta$，当 $n\to\infty$ 时，

$$
\hat\theta(X_1,\ldots,X_n)\xrightarrow{P}\theta,
$$

则称 $\hat\theta$ 为 $\theta$ 的**相合估计量**。
:::

:::fragment
:::example 例如
由第六章第三节知，样本 $k$（$k\ge1$）阶矩是总体 $X$ 的 $k$ 阶矩 $\mu_k=E(X^k)$ 的相合估计量。
:::
:::

:::notes
来源：第七章原课件第 61 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p061-1"
title: "矩估计量的相合性"
type: "normal"
original: "61"
---

若待估参数

:::fragment
$$
\theta=g(\mu_1,\mu_2,\ldots,\mu_n),
$$

其中 $g$ 为连续函数，则 $\theta$ 的矩估计量

$$
\hat\theta=g(\hat\mu_1,\hat\mu_2,\ldots,\hat\mu_n)=g(A_1,A_2,\ldots,A_n)
$$

是 $\theta$ 的相合估计量。
:::

:::notes
来源：第七章原课件第 61 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p062"
title: "均值与方差估计量的相合性"
type: "normal"
original: "62"
---

:::example 例 7
证明样本均值 $\overline X$ 是总体均值 $\mu$ 的相合估计量，样本方差

$$
S^2=\frac1{n-1}\sum_{i=1}^n(X_i-\overline X)^2
$$

及样本的二阶中心矩

$$
B_2=\frac1n\sum_{i=1}^n(X_i-\overline X)^2
$$

都是总体方差 $\sigma^2$ 的相合估计量。
:::

:::notes
来源：第七章原课件第 62 页。
:::

<!-- slide -->
---
id: "ch07-p062-1"
title: "样本均值的相合性：大数定律"
type: "normal"
original: "62"
---

**证明**　由大数定律知，对于任意 $\varepsilon>0$，

$$
\lim_{n\to\infty}P\!\left\{\left|\frac1n\sum_{i=1}^nX_i-\mu\right|<\varepsilon\right\}=1.
$$

所以 $\overline X=\frac1n\sum_{i=1}^nX_i$ 是 $\mu$ 的相合估计量。

:::notes
来源：第七章原课件第 62 页。
:::

<!-- slide -->
---
id: "ch07-p063"
title: "二阶中心矩的依概率收敛"
type: "normal"
original: "63"
---

$$
\begin{aligned}B_2&=\frac1n\sum_{i=1}^n(X_i-\overline X)^2\\&=\frac1n\sum_{i=1}^n(X_i^2-2X_i\overline X+\overline X^2)\\&=\frac1n\sum_{i=1}^nX_i^2-\overline X^2=A_2-\overline X^2.\end{aligned}
$$

$A_2$ 是样本二阶原点矩。

:::fragment
由大数定律知

$$
A_2=\frac1n\sum_{i=1}^nX_i^2\xrightarrow{P}E(X^2),\qquad\overline X=\frac1n\sum_{i=1}^nX_i\xrightarrow{P}E(X).
$$
:::

:::notes
来源：第七章原课件第 63 页。
:::

<!-- slide -->
---
id: "ch07-p064"
title: "总体方差的两个相合估计量"
type: "normal"
original: "64"
---

$$
B_2=A_2-\overline X^2\xrightarrow{P}E(X^2)-[E(X)]^2=\sigma^2.
$$

所以 $B_2$ 是 $\sigma^2$ 的相合估计量。

:::fragment
又

$$
\lim_{n\to\infty}\frac n{n-1}=1,
$$
:::

:::fragment
所以

$$
S^2=\frac n{n-1}B_2
$$

也是 $\sigma^2$ 的相合估计量。
:::

:::notes
来源：第七章原课件第 64 页。
:::

<!-- slide -->
---
id: "ch07-p065"
title: "估计量的评选标准：小结"
type: "summary"
original: "65"
---

:::definition 三个标准
**无偏性 · 有效性 · 相合性**
:::

:::fragment
:::important
相合性是对估计量的一个基本要求，不具备相合性的估计量是不予以考虑的。
:::
:::

:::fragment
由最大似然估计法得到的估计量，在一定条件下也具有相合性。估计量的相合性只有当样本容量相当大时，才能显示出优越性，这在实际中往往难以做到。

因此，在工程中往往使用**无偏性和有效性**这两个标准。
:::

:::notes
来源：第七章原课件第 65 页。
:::
