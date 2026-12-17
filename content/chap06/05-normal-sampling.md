<!-- slide -->
---
id: "ch06-p068"
title: "正态总体：样本均值的分布"
type: "normal"
original: "68"
---

:::theorem 定理一
设 $X_1,X_2,\ldots,X_n$ 是来自正态总体 $N(\mu,\sigma^2)$ 的样本。

$\overline X$ 是样本均值，则有

$$
\overline X\sim N\!\left(\mu,\frac{\sigma^2}n\right).
$$
:::

:::fragment
正态总体 $N(\mu,\sigma^2)$ 的样本均值和样本方差还有以下两个重要定理。
:::

:::notes
来源：第六章原课件第 68 页。
:::

<!-- slide -->
---
id: "ch06-p069"
title: "正态总体：样本方差与独立性"
type: "normal"
original: "69"
---

:::theorem 定理二
设 $X_1,X_2,\ldots,X_n$ 是来自正态总体 $N(\mu,\sigma^2)$ 的样本。

$\overline X,S^2$ 分别是样本均值和样本方差，则有

$$
\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1).
$$
:::

:::fragment
$$
\frac1{\sigma^2}\sum_{i=1}^n(X_i-\overline X)^2\sim\chi^2(n-1).
$$
:::

:::fragment
:::important
$\overline X$ 与 $S^2$ **独立**。
:::
:::

:::notes
来源：第六章原课件第 69 页。
:::

<!-- slide -->
---
id: "ch06-p070"
title: "正态总体：样本均值的 t 统计量"
type: "normal"
original: "70"
---

:::theorem 定理三
设 $X_1,X_2,\ldots,X_n$ 是来自正态总体 $N(\mu,\sigma^2)$ 的样本。

$\overline X,S$ 分别是样本均值和样本标准差，则有

$$
\frac{\overline X-\mu}{S/\sqrt n}\sim t(n-1).
$$
:::

:::fragment
**证明**

$$
\frac{\overline X-\mu}{\sigma/\sqrt n}\sim N(0,1),\qquad\frac{(n-1)S^2}{\sigma^2}\sim\chi^2(n-1).
$$

两者独立，由 $t$ 分布的定义知：
:::

:::notes
来源：第六章原课件第 70 页。
:::

<!-- slide -->
---
id: "ch06-p070-1"
title: "样本均值的 t 统计量：证明"
type: "normal"
original: "70"
---

$$
\frac{\displaystyle\frac{\overline X-\mu}{\sigma/\sqrt n}}{\displaystyle\sqrt{\frac{(n-1)S^2}{\sigma^2(n-1)}}}\sim t(n-1).
$$

:::notes
来源：第六章原课件第 70 页。
:::

<!-- slide -->
---
id: "ch06-p071"
title: "两个正态总体：样本均值与方差"
type: "normal"
original: "71"
---

:::theorem 定理四
设 $X_1,\ldots,X_{n_1}$ 与 $Y_1,\ldots,Y_{n_2}$ 分别是具有相同方差的两个正态总体 $N(\mu_1,\sigma_1^2)$、$N(\mu_2,\sigma_2^2)$ 的样本，且**两个样本互相独立**。
:::

$$
\overline X=\frac1{n_1}\sum_{i=1}^{n_1}X_i,\qquad\overline Y=\frac1{n_2}\sum_{i=1}^{n_2}Y_i.
$$

$$
S_1^2=\frac1{n_1-1}\sum_{i=1}^{n_1}(X_i-\overline X)^2,\quad S_2^2=\frac1{n_2-1}\sum_{i=1}^{n_2}(Y_i-\overline Y)^2.
$$

分别是两个样本的均值与方差，则有：

:::notes
来源：第六章原课件第 71 页。

原课件存在疑似笔误或数据问题，本次按原稿保留；核对项见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch06-p072"
title: "两个正态总体：方差比与均值差"
type: "normal"
original: "72"
---

$$
\frac{S_1^2/S_2^2}{\sigma_1^2/\sigma_2^2}\sim F(n_1-1,n_2-1).
$$

:::fragment
当 $\sigma_1^2=\sigma_2^2=\sigma^2$ 时

$$
\frac{(\overline X-\overline Y)-(\mu_1-\mu_2)}{S_w\sqrt{1/n_1+1/n_2}}\sim t(n_1+n_2-2),
$$
:::

:::fragment
其中

$$
S_w^2=\frac{(n_1-1)S_1^2+(n_2-1)S_2^2}{n_1+n_2-2},\qquad S_w=\sqrt{S_w^2}.
$$
:::

:::notes
来源：第六章原课件第 72 页。
:::

<!-- slide -->
---
id: "ch06-p073"
title: "方差比的 F 分布：证明"
type: "normal"
original: "73"
---

**证明（1）**　由定理二

$$
\frac{(n_1-1)S_1^2}{\sigma_1^2}\sim\chi^2(n_1-1),\quad\frac{(n_2-1)S_2^2}{\sigma_2^2}\sim\chi^2(n_2-1).
$$

:::fragment
由假设 $S_1^2,S_2^2$ 独立，按 $F$ 分布的定义知

$$
\frac{\displaystyle\frac{(n_1-1)S_1^2}{(n_1-1)\sigma_1^2}}{\displaystyle\frac{(n_2-1)S_2^2}{(n_2-1)\sigma_2^2}}\sim F(n_1-1,n_2-1),
$$
:::

:::fragment
即

$$
\frac{S_1^2/S_2^2}{\sigma_1^2/\sigma_2^2}\sim F(n_1-1,n_2-1).
$$
:::

:::notes
来源：第六章原课件第 73 页。
:::

<!-- slide -->
---
id: "ch06-p074"
title: "均值差的 t 分布：标准化"
type: "normal"
original: "74"
---

**证明（2）**　因为

$$
\overline X-\overline Y\sim N\!\left(\mu_1-\mu_2,\frac{\sigma^2}{n_1}+\frac{\sigma^2}{n_2}\right),
$$

:::fragment
所以

$$
U=\frac{(\overline X-\overline Y)-(\mu_1-\mu_2)}{\sigma\sqrt{1/n_1+1/n_2}}\sim N(0,1).
$$
:::

:::fragment
由

$$
\frac{(n_1-1)S_1^2}{\sigma^2}\sim\chi^2(n_1-1),\quad\frac{(n_2-1)S_2^2}{\sigma^2}\sim\chi^2(n_2-1),
$$

且它们相互独立，故由 $\chi^2$ 分布的可加性知：
:::

:::notes
来源：第六章原课件第 74 页。
:::

<!-- slide -->
---
id: "ch06-p075"
title: "均值差的 t 分布：合并方差"
type: "normal"
original: "75"
---

$$
V=\frac{(n_1-1)S_1^2}{\sigma^2}+\frac{(n_2-1)S_2^2}{\sigma^2}\sim\chi^2(n_1+n_2-2).
$$

:::fragment
由于 $U$ 与 $V$ 相互独立，按 $t$ 分布的定义

$$
\begin{aligned}\frac U{\sqrt{V/(n_1+n_2-2)}}&=\frac{(\overline X-\overline Y)-(\mu_1-\mu_2)}{S_w\sqrt{1/n_1+1/n_2}}\\&\sim t(n_1+n_2-2).\end{aligned}
$$
:::

:::notes
来源：第六章原课件第 75 页。
:::

<!-- slide -->
---
id: "ch06-p076"
title: "两个样本均值之差：确定样本量"
type: "normal"
original: "76"
---

:::example 例 2
设 $\overline X_1,\overline X_2$ 是来自正态总体 $N(\mu,\sigma^2)$ 的容量为 $n$ 的两个样本 $(X_{11},\ldots,X_{1n})$、$(X_{21},\ldots,X_{2n})$ 的样本均值。试确定 $n$，使两个样本均值之差超过 $\sigma$ 的概率大约为 **0.01**。
:::

:::fragment
**解**

$$
\overline X_1\sim N\!\left(\mu,\frac{\sigma^2}n\right),\quad\overline X_2\sim N\!\left(\mu,\frac{\sigma^2}n\right).
$$
:::

:::fragment
$$
\overline X_1-\overline X_2\sim N\!\left(0,\frac{2\sigma^2}n\right).
$$
:::

:::notes
来源：第六章原课件第 76 页。
:::

<!-- slide -->
---
id: "ch06-p076-1"
title: "两个样本均值之差：概率变换"
type: "normal"
original: "76"
---

$$
\begin{aligned}P\{|\overline X_1-\overline X_2|>\sigma\}&=P\!\left\{\left|\frac{\overline X_1-\overline X_2}{\sqrt{2/n}\,\sigma}\right|>\sqrt{\frac n2}\right\}.\end{aligned}
$$

:::notes
来源：第六章原课件第 76 页。
:::

<!-- slide -->
---
id: "ch06-p077"
title: "两个样本均值之差：查表计算"
type: "normal"
original: "77"
---

$$
\begin{aligned}P\{|\overline X_1-\overline X_2|>\sigma\}&=1-P\!\left\{\left|\frac{\overline X_1-\overline X_2}{\sqrt{2/n}\,\sigma}\right|\le\sqrt{\frac n2}\right\}\\&\approx1-\left[\Phi\!\left(\sqrt{\frac n2}\right)-\Phi\!\left(-\sqrt{\frac n2}\right)\right]\\&=2-2\Phi\!\left(\sqrt{\frac n2}\right)=0.01.\end{aligned}
$$

:::fragment
有 $\Phi(\sqrt{n/2})\approx0.995$，查标准正态分布表知

$$
\sqrt{\frac n2}=2.58,\qquad n=14.
$$
:::

:::notes
来源：第六章原课件第 77 页。
:::

<!-- slide -->
---
id: "ch06-p078"
title: "平方离差：围绕总体均值与样本均值"
type: "normal"
original: "78"
---

:::example 例 3
设总体 $\overline X\sim N(\mu,\sigma^2)$，取容量为 $n=16$ 的样本 $(X_1,\ldots,X_{16})$，求概率

$$
(1)\quad P\!\left\{\frac{\sigma^2}2\le\frac1n\sum_{i=1}^n(X_i-\mu)^2\le2\sigma^2\right\}
$$

$$
(2)\quad P\!\left\{\frac{\sigma^2}2\le\frac1n\sum_{i=1}^n(X_i-\overline X)^2\le2\sigma^2\right\}
$$
:::

:::notes
来源：第六章原课件第 78 页。

原课件存在疑似笔误或数据问题，本次按原稿保留；核对项见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch06-p078-1"
title: "平方离差：关于总体均值的分布"
type: "normal"
original: "78"
---

**解（1）**　因为 $X_1,\ldots,X_{16}$ 是来自正态总体的样本，所以

:::fragment
$$
\frac1{\sigma^2}\sum_{i=1}^n(X_i-\mu)^2\sim\chi^2(n).
$$
:::

:::notes
来源：第六章原课件第 78 页。

原课件存在疑似笔误或数据问题，本次按原稿保留；核对项见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch06-p079"
title: "平方离差：围绕总体均值的概率"
type: "normal"
original: "79"
---

$$
\begin{gathered}
P\!\left\{\frac{\sigma^2}2\le\frac1n\sum_{i=1}^n(X_i-\mu)^2\le2\sigma^2\right\}\\
\begin{aligned}&=P\!\left\{8\le\frac1{\sigma^2}\sum_{i=1}^{16}(X_i-\mu)^2\le32\right\}\\&=P\{8\le\chi^2(16)\le32\}.\end{aligned}
\end{gathered}
$$

:::fragment
$$
\begin{aligned}&=P\{\chi^2(16)\le32\}-P\{\chi^2(16)\le8\}\\&=[1-P\{\chi^2(16)\ge32\}]-[1-P\{\chi^2(16)\ge8\}]\\&=0.94.\end{aligned}
$$
:::

:::notes
来源：第六章原课件第 79 页。
:::

<!-- slide -->
---
id: "ch06-p080"
title: "平方离差：围绕样本均值的概率"
type: "normal"
original: "80"
---

**解（2）**　因为

$$
\frac1{\sigma^2}\sum_{i=1}^n(X_i-\overline X)^2\sim\chi^2(n-1),
$$

:::fragment
于是

$$
\begin{gathered}
P\!\left\{\frac{\sigma^2}2\le\frac1n\sum_{i=1}^n(X_i-\overline X)^2\le2\sigma^2\right\}\\
\begin{aligned}&=P\!\left\{8\le\frac1{\sigma^2}\sum_{i=1}^{16}(X_i-\overline X)^2\le32\right\}\\&=P\{8\le\chi^2(15)\le32\}\\&=P\{\chi^2(15)\ge8\}-P\{\chi^2(15)\ge32\}=0.98.\end{aligned}
\end{gathered}
$$
:::

:::notes
来源：第六章原课件第 80 页。
:::

<!-- slide -->
---
id: "ch06-p081"
title: "抽样分布：小结"
type: "summary"
original: "81"
---

### 两个最重要的统计量

$$
\overline X=\frac1n\sum_{i=1}^nX_i,\qquad S^2=\frac1{n-1}\sum_{i=1}^n(X_i-\overline X)^2.
$$

:::fragment
:::important
三个来自正态分布的抽样分布：

**$\chi^2$ 分布、$t$ 分布、$F$ 分布**。
:::
:::

:::notes
来源：第六章原课件第 81 页。
:::
