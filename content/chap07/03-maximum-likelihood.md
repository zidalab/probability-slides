<!-- slide -->
---
id: "ch07-p019"
title: "最大似然估计：离散型总体"
type: "normal"
original: "19"
---

设总体 $X$ 属离散型，分布律为

$$
P\{X=k\}=p(x;\theta),\qquad\theta\in\Theta.
$$

$\theta$ 为待估参数，$\Theta$ 是 $\theta$ 可能的取值范围。

:::fragment
$X_1,\ldots,X_n$ 是来自总体 $X$ 的样本，其联合分布律为

$$
\prod_{i=1}^np(x_i;\theta).
$$
:::

:::notes
来源：第七章原课件第 19 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p020"
title: "离散型总体：样本似然函数"
type: "normal"
original: "20"
---

设 $x_1,\ldots,x_n$ 为相应于样本 $X_1,\ldots,X_n$ 的一个样本值。

样本取到观察值的概率，即事件

$$
X_1=x_1,\quad X_2=x_2,\quad\ldots,\quad X_n=x_n
$$

发生的概率为

:::fragment
:::definition 样本似然函数
$$
L(\theta)=L(x_1,\ldots,x_n;\theta)=\prod_{i=1}^np(x_i;\theta),\quad\theta\in\Theta.
$$
:::
:::

:::notes
来源：第七章原课件第 20 页。
:::

<!-- slide -->
---
id: "ch07-p021"
title: "最大似然估计法的定义"
type: "normal"
original: "21"
---

:::definition
得到样本值 $x_1,\ldots,x_n$ 时，选取使似然函数 $L(\theta)$ **取得最大值**的 $\hat\theta$ 作为未知参数 $\theta$ 的估计值。

$$
L(x_1,\ldots,x_n;\hat\theta)=\max_{\theta\in\Theta}L(x_1,\ldots,x_n;\theta).
$$
:::

:::fragment
:::columns
:::column
:::note 最大似然估计值
$$
\hat\theta(x_1,\ldots,x_n)
$$
:::
:::
:::column
:::note 最大似然估计量
$$
\hat\theta(X_1,\ldots,X_n)
$$
:::
:::
:::
:::

:::notes
来源：第七章原课件第 21 页。
:::

<!-- slide -->
---
id: "ch07-p021-1"
title: "0–1 分布的似然函数"
type: "normal"
---

:::example 例
设 $X$ 服从 0–1 分布，$P\{X=1\}=p$，$P\{X=0\}=1-p$，其中 $0\le p\le 1$。

从该总体独立抽样 5 次，依次得到

$$
(x_1,x_2,x_3,x_4,x_5)=(1,0,1,1,0).
$$

$p$ 取何值时，观察到这组有序样本的概率最大？
:::

:::fragment
**解**　由于各次抽样相互独立，将 5 个观测值对应的概率相乘，得到

$$
L(p)=p\cdot(1-p)\cdot p\cdot p\cdot(1-p).
$$
:::

:::fragment
样本中有 3 个 $1$ 和 2 个 $0$，所以似然函数为

$$
L(p)=p^3(1-p)^2,\qquad 0\le p\le 1.
$$
:::

:::notes
如果只记录 5 次中有 3 次取到 1，就要考虑所有可能的排列。本例记录了具体顺序，所以不乘组合数。
:::

<!-- slide -->
---
id: "ch07-p021-2"
title: "从似然曲线读出最大似然估计值"
type: "normal"
---

固定样本值 $(1,0,1,1,0)$，让 $p$ 从 $0$ 变到 $1$，观察 $L(p)=p^3(1-p)^2$ 的变化。

:::plot
kind: bernoulli-likelihood
sample: [1, 0, 1, 1, 0]
:::

:::fragment
曲线最高点的横坐标就是 **$p$ 的最大似然估计值** $\hat p=0.6$，恰好等于样本中 $1$ 的频率 $\frac35$。
:::

:::notes
先请学生分别读出最高点的横、纵坐标。若要验证，可用 $L'(p)=p^2(1-p)(3-5p)$，它在 $p=0.6$ 处由正变负。
:::

<!-- slide -->
---
id: "ch07-p021-3"
title: "样本容量从 5 增至 20，估计值会变吗？"
type: "normal"
---

:::example 续例
在前 5 次观测的基础上，再独立抽样 15 次。按观测顺序，每行列出 10 个样本值。

$$
\begin{array}{cccccccccc}
1 & 0 & 1 & 1 & 0 & 1 & 1 & 0 & 1 & 1 \\
0 & 0 & 1 & 0 & 1 & 1 & 0 & 1 & 0 & 1
\end{array}
$$
:::

:::fragment
前 5 次中有 3 个 $1$，全部 20 次中有 12 个 $1$。两组样本的似然函数分别为

$$
\begin{aligned}
L_5(p)&=p^3(1-p)^2,\\
L_{20}(p)&=p^{12}(1-p)^8=\bigl[L_5(p)\bigr]^4.
\end{aligned}
$$
:::

:::fragment
由于 $L_5(p)\ge 0$，取四次方不改变最大值的位置。两组样本的最大似然估计值相同。

$$
\hat p_5=\frac35=0.6,\qquad \hat p_{20}=\frac{12}{20}=0.6.
$$
:::

:::notes
请学生数一数新增的 15 个观测值中有几个 1。这里特意让两组样本中 1 的频率相同，便于单独观察样本容量的影响。一般情况下，增加观测后估计值也可能变化。
:::

<!-- slide -->
---
id: "ch07-p021-4"
title: "20 个观测值的似然曲线"
type: "normal"
---

$L_{20}(p)=p^{12}(1-p)^8$ 仍在 $p=0.6$ 处取得最大值。图中纵坐标放大了 $10^6$ 倍。

:::plot
kind: bernoulli-likelihood
sample: [1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1]
:::

:::fragment
$L_5(0.6)=0.03456$，约为 $L_{20}(0.6)$ 的 $2.4$ 万倍。怎样在同一张图上比较曲线的形状？
:::

:::notes
前 5 次按指定顺序出现的最大概率为 $0.03456$。要让全部 20 次都按指定顺序出现，最大概率约为 $1.43\times10^{-6}$。两者对应不同的事件，不能用峰高判断哪一组估计得更精确。
:::

<!-- slide -->
---
id: "ch07-p021-5"
title: "样本中 1 的频率相同时，样本容量越大，似然曲线越窄"
type: "normal"
---

各自除以峰值得到**相对似然** $R_n(p)=L_n(p)/L_n(0.6)$，此时 $R_{20}(p)=[R_5(p)]^4$。

:::plot
kind: bernoulli-relative-likelihood
samples:
  - [1, 0, 1, 1, 0]
  - [1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 0, 1, 0, 1]
compareAt: 0.4
:::

:::fragment
当 $p$ 从 $0.6$ 变到 $0.4$ 时，$n=5$ 的似然降至峰值的 $66.7\%$，$n=20$ 的则降至 $19.8\%$。
:::

:::notes
本例中 $R_{20}(p)=[R_5(p)]^4$。在 $p=0.4$ 处，$R_5(0.4)=2/3$，$R_{20}(0.4)=(2/3)^4=16/81$。相对似然衡量给定参数值与最佳拟合值相比，样本对它的支持程度。
:::

<!-- slide -->
---
id: "ch07-p022"
title: "最大似然估计：连续型总体"
type: "normal"
original: "22"
---

设总体 $X$ 属连续型，概率密度为 $f(x;\theta)$。$\theta$ 为待估参数，$\theta\in\Theta$，$\Theta$ 是参数可能的取值范围。

:::fragment
$X_1,\ldots,X_n$ 是来自总体 $X$ 的样本，其联合密度为

$$
\prod_{i=1}^nf(x_i;\theta).
$$

设 $x_1,\ldots,x_n$ 为相应于该样本的一个样本值。
:::

:::notes
来源：第七章原课件第 22 页。
:::

<!-- slide -->
---
id: "ch07-p023"
title: "连续型总体：样本似然函数"
type: "normal"
original: "23"
---

随机点 $(X_1,\ldots,X_n)$ 落在点 $(x_1,\ldots,x_n)$ 的邻域（边长分别为 $\mathrm dx_1,\ldots,\mathrm dx_n$ 的 $n$ 维立方体）内的概率近似地为

$$
\prod_{i=1}^nf(x_i;\theta)\,\mathrm dx_i.
$$

:::fragment
:::definition 样本似然函数
$$
L(\theta)=L(x_1,\ldots,x_n;\theta)=\prod_{i=1}^nf(x_i;\theta).
$$
:::
:::

:::notes
来源：第七章原课件第 23 页。
:::

<!-- slide -->
---
id: "ch07-p023-1"
title: "连续型总体：最大似然估计"
type: "normal"
original: "23"
---

若

:::fragment
$$
L(x_1,\ldots,x_n;\hat\theta)=\max_{\theta\in\Theta}L(x_1,\ldots,x_n;\theta),
$$
:::

:::fragment
:::columns
:::column
:::note 最大似然估计值
$$
\hat\theta(x_1,\ldots,x_n)
$$
:::
:::
:::column
:::note 最大似然估计量
$$
\hat\theta(X_1,\ldots,X_n)
$$
:::
:::
:::
:::

:::fragment
最大似然估计法是由**费舍尔**引进的。
:::

:::notes
来源：第七章原课件第 23 页。
:::

<!-- slide -->
---
id: "ch07-p024"
title: "求最大似然估计量的步骤"
type: "normal"
original: "24"
---

:::fragment
**一、写出似然函数**

$$
L(\theta)=\prod_{i=1}^np(x_i;\theta)\quad\text{或}\quad L(\theta)=\prod_{i=1}^nf(x_i;\theta).
$$
:::

:::fragment
**二、取对数**

$$
\ln L(\theta)=\sum_{i=1}^n\ln p(x_i;\theta)\quad\text{或}\quad\ln L(\theta)=\sum_{i=1}^n\ln f(x_i;\theta).
$$
:::

:::notes
来源：第七章原课件第 24 页。
:::

<!-- slide -->
---
id: "ch07-p025"
title: "对数似然方程与方程组"
type: "normal"
original: "25"
---

**三、对 $\theta$ 求导，并令其为零**

$$
\frac{\mathrm d\ln L(\theta)}{\mathrm d\theta}=0.
$$

解方程即得未知参数 $\theta$ 的最大似然估计值 $\hat\theta$。

:::fragment
:::note 对数似然方程组
最大似然估计法也适用于分布中含有多个未知参数的情况。此时只需令

$$
\frac{\partial}{\partial\theta_i}\ln L=0,\qquad i=1,2,\ldots,k.
$$

解出由 $k$ 个方程组成的方程组，即可得各未知参数的最大似然估计值 $\hat\theta_i$。
:::
:::

:::notes
来源：第七章原课件第 25 页。
:::

<!-- slide -->
---
id: "ch07-p026"
title: "二项分布：写出似然函数"
type: "normal"
original: "26"
---

:::example 例 7
设 $X\sim B(1,p)$，$X_1,\ldots,X_n$ 是来自 $X$ 的一个样本，求 $p$ 的最大似然估计量。
:::

:::fragment
**解**　设 $x_1,\ldots,x_n$ 为相应的一个样本值。

$$
P\{X=x\}=p^x(1-p)^{1-x},\qquad x=0,1.
$$
:::

:::fragment
$$
\begin{aligned}L(p)&=\prod_{i=1}^np^{x_i}(1-p)^{1-x_i}\\&=p^{\sum_{i=1}^nx_i}(1-p)^{n-\sum_{i=1}^nx_i}.\end{aligned}
$$
:::

:::notes
来源：第七章原课件第 26 页。
:::

<!-- slide -->
---
id: "ch07-p027"
title: "二项分布：求解最大似然估计"
type: "normal"
original: "27"
---

$$
\ln L(p)=\left(\sum_{i=1}^nx_i\right)\ln p+\left(n-\sum_{i=1}^nx_i\right)\ln(1-p).
$$

:::fragment
令

$$
\frac{\mathrm d}{\mathrm dp}\ln L(p)=\frac{\sum_{i=1}^nx_i}{p}-\frac{n-\sum_{i=1}^nx_i}{1-p}=0.
$$
:::

:::fragment
解得 $p$ 的最大似然估计值 $p=\frac1n\sum_{i=1}^nx_i=\overline x$。

最大似然估计量为

$$
\hat p=\frac1n\sum_{i=1}^nX_i=\overline X.
$$

这一估计量与矩估计量相同。
:::

:::notes
来源：第七章原课件第 27 页。
:::

<!-- slide -->
---
id: "ch07-p028"
title: "泊松分布：写出似然函数"
type: "normal"
original: "28"
---

:::example 例 8
设 $X$ 服从参数为 $\lambda>0$ 的泊松分布，$X_1,\ldots,X_n$ 是来自 $X$ 的一个样本，求 $\lambda$ 的最大似然估计量。
:::

:::fragment
**解**　$X$ 的分布律为

$$
P\{X=x\}=\frac{\lambda^x}{x!}e^{-\lambda},\qquad x=0,1,2,\ldots,n.
$$
:::

:::fragment
$\lambda$ 的似然函数为

$$
L(\lambda)=\prod_{i=1}^n\left(\frac{\lambda^{x_i}}{x_i!}e^{-\lambda}\right)=e^{-n\lambda}\frac{\lambda^{\sum_{i=1}^nx_i}}{\prod_{i=1}^n(x_i!)}.
$$
:::

:::notes
来源：第七章原课件第 28 页。

原稿疑点按原文保留，详见本章 MIGRATION.md；不代表已经确认该表述正确。
:::

<!-- slide -->
---
id: "ch07-p029"
title: "泊松分布：求解最大似然估计"
type: "normal"
original: "29"
---

$$
\ln L(\lambda)=-n\lambda+\left(\sum_{i=1}^nx_i\right)\ln\lambda-\sum_{i=1}^n\ln(x_i!).
$$

:::fragment
令

$$
\frac{\mathrm d}{\mathrm d\lambda}\ln L(\lambda)=-n+\frac{\sum_{i=1}^nx_i}{\lambda}=0.
$$
:::

:::fragment
解得 $\lambda$ 的最大似然估计值 $\lambda=\frac1n\sum_{i=1}^nx_i=\overline x$。

最大似然估计量为

$$
\hat\lambda=\frac1n\sum_{i=1}^nX_i=\overline X.
$$

这一估计量与矩估计量相同。
:::

:::notes
来源：第七章原课件第 29 页。
:::

<!-- slide -->
---
id: "ch07-p030"
title: "正态分布：写出似然函数"
type: "normal"
original: "30"
---

:::example 例 9
设总体 $X\sim N(\mu,\sigma^2)$，$\mu,\sigma^2$ 为未知参数，$x_1,\ldots,x_n$ 是来自 $X$ 的一个样本值，求 $\mu,\sigma^2$ 的最大似然估计量。
:::

:::fragment
**解**　$X$ 的概率密度为

$$
f(x;\mu,\sigma^2)=\frac1{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}}.
$$
:::

:::fragment
$X$ 的似然函数为

$$
L(\mu,\sigma^2)=\prod_{i=1}^n\frac1{\sqrt{2\pi}\sigma}e^{-\frac{(x_i-\mu)^2}{2\sigma^2}}.
$$
:::

:::notes
来源：第七章原课件第 30 页。
:::

<!-- slide -->
---
id: "ch07-p031"
title: "正态分布：对数似然方程组"
type: "normal"
original: "31"
---

$$
\ln L(\mu,\sigma^2)=-\frac n2\ln(2\pi)-\frac n2\ln\sigma^2-\frac1{2\sigma^2}\sum_{i=1}^n(x_i-\mu)^2.
$$

:::fragment
令

$$
\begin{cases}\dfrac{\partial}{\partial\mu}\ln L(\mu,\sigma^2)=0,\\\dfrac{\partial}{\partial\sigma^2}\ln L(\mu,\sigma^2)=0.\end{cases}
$$
:::

:::notes
来源：第七章原课件第 31 页。
:::

<!-- slide -->
---
id: "ch07-p031-1"
title: "正态分布：展开方程组"
type: "normal"
original: "31"
---

对数似然方程组为

:::fragment
$$
\begin{cases}\dfrac1{\sigma^2}\left[\displaystyle\sum_{i=1}^nx_i-n\mu\right]=0,\\-\dfrac n{2\sigma^2}+\dfrac1{2(\sigma^2)^2}\displaystyle\sum_{i=1}^n(x_i-\mu)^2=0.\end{cases}
$$
:::

:::notes
来源：第七章原课件第 31 页。
:::

<!-- slide -->
---
id: "ch07-p032"
title: "正态分布：求解参数估计"
type: "normal"
original: "32"
---

由 $\frac1{\sigma^2}[\sum_{i=1}^nx_i-n\mu]=0$ 解得

$$
\hat\mu=\frac1n\sum_{i=1}^nx_i=\overline x.
$$

:::fragment
由 $-\frac n{2\sigma^2}+\frac1{2(\sigma^2)^2}\sum_{i=1}^n(x_i-\mu)^2=0$ 解得

$$
\hat\sigma^2=\frac1n\sum_{i=1}^n(x_i-\overline x)^2.
$$
:::

:::fragment
$\mu,\sigma^2$ 的最大似然估计量分别为

$$
\hat\mu=\overline X,\qquad\hat\sigma^2=\frac1n\sum_{i=1}^n(X_i-\overline X)^2.
$$

它们与相应的矩估计量相同。
:::

:::notes
来源：第七章原课件第 32 页。
:::

<!-- slide -->
---
id: "ch07-p033"
title: "均匀分布：端点的最大似然估计"
type: "normal"
original: "33"
---

:::example 例 10
设总体 $X$ 在 $[a,b]$ 上服从均匀分布，其中 $a,b$ 未知。$x_1,\ldots,x_n$ 是来自 $X$ 的一个样本值，求 $a,b$ 的最大似然估计量。
:::

:::fragment
**解**　记

$$
x_{(l)}=\min(x_1,\ldots,x_n),\qquad x_{(h)}=\max(x_1,\ldots,x_n).
$$
:::

:::fragment
$X$ 的概率密度为

$$
f(x;a,b)=\begin{cases}\dfrac1{b-a},&a\le x\le b,\\0,&\text{其他}.\end{cases}
$$
:::

:::notes
来源：第七章原课件第 33 页。
:::

<!-- slide -->
---
id: "ch07-p034"
title: "均匀分布：在约束范围内最大化"
type: "normal"
original: "34"
---

$a\le x_1,\ldots,x_n\le b$ 等价于 $a\le x_{(l)},x_{(h)}\le b$。

作为 $a,b$ 的函数的似然函数为

$$
L(a,b)=\begin{cases}\dfrac1{(b-a)^n},&a\le x_{(l)},\ b\ge x_{(h)},\\0,&\text{其他}.\end{cases}
$$

:::fragment
对于满足条件 $a\le x_{(l)},b\ge x_{(h)}$ 的任意 $a,b$，有

$$
L(a,b)=\frac1{(b-a)^n}\le\frac1{(x_{(h)}-x_{(l)})^n}.
$$
:::

:::notes
来源：第七章原课件第 34 页。
:::

<!-- slide -->
---
id: "ch07-p035"
title: "均匀分布：最大似然估计的结果"
type: "normal"
original: "35"
---

似然函数 $L(a,b)$ 在 $a=x_{(l)},b=x_{(h)}$ 时，取到最大值 $(x_{(h)}-x_{(l)})^{-n}$。

:::fragment
:::definition 最大似然估计值
$$
\hat a=x_{(l)}=\min_{1\le i\le n}x_i,\qquad\hat b=x_{(h)}=\max_{1\le i\le n}x_i.
$$
:::
:::

:::fragment
:::definition 最大似然估计量
$$
\hat a=\min_{1\le i\le n}X_i,\qquad\hat b=\max_{1\le i\le n}X_i.
$$
:::
:::

:::notes
来源：第七章原课件第 35 页。
:::

<!-- slide -->
---
id: "ch07-p036"
title: "最大似然估计的性质：不变性"
type: "normal"
original: "36"
---

:::theorem
设 $\theta$ 的函数 $u=u(\theta)$（$\theta\in\Theta$）具有单值反函数 $\theta=\theta(u)$（$u\in U$）。

若 $\hat\theta$ 是总体概率密度 $f(x;\theta)$（形式已知）中参数 $\theta$ 的最大似然估计，则

$$
\hat u=u(\hat\theta)
$$

是 $u(\theta)$ 的最大似然估计。
:::

:::fragment
**证明**　因为 $\hat\theta$ 是 $\theta$ 的最大似然估计值，

$$
L(x_1,\ldots,x_n;\hat\theta)=\max_{\theta\in\Theta}L(x_1,\ldots,x_n;\theta).
$$
:::

:::notes
来源：第七章原课件第 36 页。
:::

<!-- slide -->
---
id: "ch07-p036-1"
title: "不变性：变换参数"
type: "normal"
original: "36"
---

$x_1,\ldots,x_n$ 是来自总体 $X$ 的一个样本值。

由于

$$
\hat u=u(\hat\theta),\qquad\hat\theta=\theta(\hat u),
$$

:::fragment
故

$$
L(x_1,\ldots,x_n;\theta(\hat u))=\max_{u\in U}L(x_1,\ldots,x_n;\theta(u)).
$$

于是 $\hat u=u(\hat\theta)$ 是 $u(\theta)$ 的最大似然估计。
:::

:::notes
来源：第七章原课件第 36 页。
:::

<!-- slide -->
---
id: "ch07-p037"
title: "不变性：标准差的最大似然估计"
type: "normal"
original: "37"
---

此性质可以推广到总体分布中含有多个未知参数的情况。

如例 9 中，$\sigma^2$ 的最大似然估计值为

$$
\hat\sigma^2=\frac1n\sum_{i=1}^n(X_i-\overline X)^2.
$$

:::fragment
函数 $u=u(\sigma^2)=\sqrt{\sigma^2}$ 有单值反函数 $\sigma^2=u^2$（$u\ge0$）。

故标准差 $\sigma$ 的最大似然估计值为

$$
\hat\sigma=\sqrt{\hat\sigma^2}=\sqrt{\frac1n\sum_{i=1}^n(X_i-\overline X)^2}.
$$
:::

:::notes
来源：第七章原课件第 37 页。
:::

<!-- slide -->
---
id: "ch07-p038"
title: "点估计：小结"
type: "summary"
original: "38"
---

:::columns
:::column
:::definition 矩估计法
用样本矩估计总体矩。
:::
:::
:::column
:::definition 最大似然估计法
选择使似然函数最大的参数。
:::
:::
:::

:::fragment
在统计问题中往往先使用最大似然估计法，在其使用不方便时，再用矩估计法。
:::

:::fragment
$$
\begin{aligned}L(\theta)&=L(x_1,\ldots,x_n;\theta)=\prod_{i=1}^np(x_i;\theta),\\\text{或}\quad L(\theta)&=L(x_1,\ldots,x_n;\theta)=\prod_{i=1}^nf(x_i;\theta).\end{aligned}
$$
:::

:::notes
来源：第七章原课件第 38 页。
:::
