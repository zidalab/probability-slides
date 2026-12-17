<!-- slide -->
---
id: "ch07-p005"
title: "第一节 · 点估计"
type: "section"
original: "5"
---

:::card 01
点估计问题的提法
:::

:::fragment
:::card 02
估计量的求法
:::
:::

:::fragment
:::card 03
小结
:::
:::

:::notes
来源：第七章原课件第 5 页。
:::

<!-- slide -->
---
id: "ch07-p006"
title: "点估计问题的提法"
type: "normal"
original: "6"
---

:::definition
设总体 $X$ 的分布函数形式已知，但它的一个或多个参数为未知。借助于总体 $X$ 的一个样本来估计总体未知参数的值的问题，称为**点估计问题**。
:::

:::fragment
:::example 例 1
在某炸药制造厂，一天中发生着火现象的次数 $X$ 是一个随机变量，假设它服从以 $\lambda>0$ 为参数的泊松分布。参数 $\lambda$ 为未知，设有以下的样本值，试估计参数 $\lambda$。
:::
:::

:::notes
来源：第七章原课件第 6 页。
:::

<!-- slide -->
---
id: "ch07-p007"
title: "着火次数：用样本均值估计参数"
type: "normal"
original: "7"
---

$$
\begin{array}{c|rrrrrrr|c}\text{着火次数 }k&0&1&2&3&4&5&6&\\\hline\text{发生 }k\text{ 次着火的天数 }n_k&75&90&54&22&6&2&1&\Sigma=250\end{array}
$$

:::fragment
**解**　因为 $X\sim\pi(\lambda)$，所以 $\lambda=E(X)$。

用样本均值来估计总体的均值 $E(X)$。
:::

:::fragment
$$
\begin{aligned}\overline x&=\frac{\sum_{k=0}^6kn_k}{\sum_{k=0}^6n_k}\\&=\frac1{250}(0\times75+1\times90+2\times54+3\times22\\&\qquad{}+4\times6+5\times2+6\times1)=1.22.\end{aligned}
$$
:::

:::fragment
:::important
$E(X)=\lambda$ 的估计为 **1.22**。
:::
:::

:::notes
来源：第七章原课件第 7 页。
:::

<!-- slide -->
---
id: "ch07-p008"
title: "估计量与估计值"
type: "normal"
original: "8"
---

设总体 $X$ 的分布函数 $F(x;\theta)$ 形式已知，$\theta$ 是待估参数。$X_1,\ldots,X_n$ 是一个样本，$x_1,\ldots,x_n$ 是相应的一个样本值。

:::fragment
:::definition
构造适当的统计量 $\hat\theta(X_1,\ldots,X_n)$，用它的观察值 $\hat\theta(x_1,\ldots,x_n)$ 来估计未知参数 $\theta$。
:::
:::

:::fragment
:::columns
:::column
:::note 估计量
$$
\hat\theta(X_1,\ldots,X_n)
$$
:::
:::
:::column
:::note 估计值
$$
\hat\theta(x_1,\ldots,x_n)
$$
:::
:::
:::

两者通称**估计**，简记为 $\hat\theta$。
:::

:::notes
来源：第七章原课件第 8 页。
:::

<!-- slide -->
---
id: "ch07-p009"
title: "估计量的求法"
type: "normal"
original: "9"
---

由于估计量是样本的函数，是随机变量，故对不同的样本值，得到的参数值往往不同。如何求估计量是关键问题。

:::fragment
:::important
常用构造估计量的方法：

**矩估计法**和**最大似然估计法**。
:::
:::

:::notes
来源：第七章原课件第 9 页。
:::

<!-- slide -->
---
id: "ch07-p010"
title: "矩估计法：总体与待估参数"
type: "normal"
original: "10"
---

设 $X$ 为连续型随机变量，其概率密度为

$$
f(x;\theta_1,\theta_2,\ldots,\theta_k),
$$

或 $X$ 为离散型随机变量，其分布律为

$$
P\{X=x\}=p(x;\theta_1,\theta_2,\ldots,\theta_k).
$$

:::fragment
其中 $\theta_1,\ldots,\theta_k$ 为待估参数。

若 $X_1,\ldots,X_n$ 为来自 $X$ 的样本，假设总体 $X$ 的前 $k$ 阶矩存在，且均为这些参数的函数。
:::

:::notes
来源：第七章原课件第 10 页。
:::

<!-- slide -->
---
id: "ch07-p011"
title: "总体矩与样本矩"
type: "normal"
original: "11"
---

:::columns
:::column
**连续型**

$$
\mu_l=E(X^l)=\int_{-\infty}^{+\infty}x^lf(x;\theta_1,\ldots,\theta_k)\,\mathrm dx.
$$
:::
:::column
**离散型**

$$
\mu_l=E(X^l)=\sum_{x\in R_X}x^lp(x;\theta_1,\ldots,\theta_k).
$$
:::
:::

$R_X$ 是 $x$ 可能取值的范围，$l=1,2,\ldots,k$。

:::fragment
$$
A_l=\frac1n\sum_{i=1}^nX_i^l\xrightarrow{P}\mu_l,\qquad l=1,\ldots,k.
$$
:::

:::fragment
:::note
样本矩的连续函数依概率收敛于相应的总体矩的连续函数。
:::
:::

:::notes
来源：第七章原课件第 11 页。
:::

<!-- slide -->
---
id: "ch07-p012"
title: "矩估计法的定义与做法"
type: "normal"
original: "12"
---

:::definition
用样本矩来估计总体矩，用样本矩的连续函数来估计总体矩的连续函数，这种估计法称为**矩估计法**。
:::

:::fragment
令

$$
\mu_l=A_l,\qquad l=1,2,\ldots,k.
$$

这是一个包含 $k$ 个未知参数 $\theta_1,\ldots,\theta_k$ 的方程组。
:::

:::fragment
解出 $\theta_1,\ldots,\theta_k$，用方程组的解 $\hat\theta_1,\ldots,\hat\theta_k$ 分别作为对应参数的估计量，称为**矩估计量**。

其观察值称为**矩估计值**。
:::

:::notes
来源：第七章原课件第 12 页。
:::

<!-- slide -->
---
id: "ch07-p013"
title: "均匀分布：端点的矩估计"
type: "normal"
original: "13"
---

:::example 例 3
设总体 $X$ 在 $[0,\theta]$ 上服从均匀分布，其中 $\theta>0$ 未知。$(X_1,\ldots,X_n)$ 是来自总体 $X$ 的样本，求 $\theta$ 的估计量。
:::

:::fragment
**解**

$$
\mu_1=E(X)=\frac\theta2,\qquad\frac{\hat\theta}{2}=A_1=\overline X.
$$
:::

:::fragment
:::important
$$
\hat\theta=2\overline X.
$$
:::
:::

:::notes
来源：第七章原课件第 13 页。
:::

<!-- slide -->
---
id: "ch07-p014"
title: "均匀分布：两个端点的矩方程"
type: "normal"
original: "14"
---

:::example 例 4
设总体 $X$ 在 $[a,b]$ 上服从均匀分布，其中 $a,b$ 未知。$(X_1,\ldots,X_n)$ 是来自总体 $X$ 的样本，求 $a,b$ 的估计量。
:::

:::fragment
**解**

$$
\begin{aligned}\mu_1&=E(X)=\frac{a+b}{2},\\\mu_2&=E(X^2)=D(X)+[E(X)]^2\\&=\frac{(a-b)^2}{12}+\frac{(a+b)^2}{4}.\end{aligned}
$$
:::

:::notes
来源：第七章原课件第 14 页。
:::

<!-- slide -->
---
id: "ch07-p014-1"
title: "两个端点：令总体矩等于样本矩"
type: "normal"
original: "14"
---

令

:::fragment
$$
\frac{a+b}{2}=A_1=\frac1n\sum_{i=1}^nX_i,
$$
:::

:::fragment
$$
\frac{(a-b)^2}{12}+\frac{(a+b)^2}{4}=A_2=\frac1n\sum_{i=1}^nX_i^2.
$$
:::

:::notes
来源：第七章原课件第 14 页。
:::

<!-- slide -->
---
id: "ch07-p015"
title: "两个端点：求解矩估计量"
type: "normal"
original: "15"
---

$$
\begin{cases}a+b=2A_1,\\b-a=\sqrt{12(A_2-A_1^2)}.\end{cases}
$$

:::fragment
解方程组得到 $a,b$ 的矩估计量分别为

$$
\begin{aligned}\hat a&=A_1-\sqrt{3(A_2-A_1^2)}\\&=\overline X-\sqrt{\frac3n\sum_{i=1}^n(X_i-\overline X)^2},\\\hat b&=A_1+\sqrt{3(A_2-A_1^2)}\\&=\overline X+\sqrt{\frac3n\sum_{i=1}^n(X_i-\overline X)^2}.\end{aligned}
$$
:::

:::notes
来源：第七章原课件第 15 页。
:::

<!-- slide -->
---
id: "ch07-p016"
title: "几何分布：参数的矩估计"
type: "normal"
original: "16"
---

:::example 例 5
设总体 $X$ 服从几何分布，其分布律为

$$
P\{X=k\}=p(1-p)^{k-1},\qquad k=1,2,\ldots.
$$

其中 $0<p<1$ 未知。$(X_1,\ldots,X_n)$ 是来自总体 $X$ 的样本，求 $p$ 的估计量。
:::

:::fragment
**解**

$$
\mu_1=E(X)=\sum_{k=1}^{\infty}kp(1-p)^{k-1}=\frac1p.
$$
:::

:::fragment
$$
\frac1{\hat p}=A_1=\overline X\quad\Longrightarrow\quad\hat p=\frac1{\overline X}.
$$
:::

:::notes
来源：第七章原课件第 16 页。
:::

<!-- slide -->
---
id: "ch07-p017"
title: "均值与方差的矩估计"
type: "normal"
original: "17"
---

:::example 例 6
设总体 $X$ 的均值 $\mu$ 和方差 $\sigma^2$ 都存在，且 $\sigma^2>0$，但均为未知。$X_1,\ldots,X_n$ 是一个样本，求 $\mu,\sigma^2$ 的矩估计量。
:::

:::fragment
**解**

$$
\begin{aligned}\mu_1&=E(X)=\mu,\\\mu_2&=E(X^2)=D(X)+[E(X)]^2=\sigma^2+\mu^2.\end{aligned}
$$
:::

:::fragment
$$
\begin{cases}\mu=A_1,\\\sigma^2+\mu^2=A_2.\end{cases}
$$
:::

:::notes
来源：第七章原课件第 17 页。
:::

<!-- slide -->
---
id: "ch07-p017-1"
title: "均值与方差：解矩方程"
type: "normal"
original: "17"
---

解方程组得到矩估计量分别为

:::fragment
$$
\hat\mu=A_1=\overline X,
$$
:::

:::fragment
$$
\begin{aligned}\hat\sigma^2&=A_2-A_1^2\\&=\frac1n\sum_{i=1}^nX_i^2-\overline X^2\\&=\frac1n\sum_{i=1}^n(X_i-\overline X)^2.\end{aligned}
$$
:::

:::notes
来源：第七章原课件第 17 页。
:::

<!-- slide -->
---
id: "ch07-p018"
title: "均值与方差：矩估计的表达式"
type: "normal"
original: "18"
---

:::important
总体均值与方差的矩估计量的表达式**不因不同的总体分布而异**。
:::

:::fragment
例如 $X\sim N(\mu,\sigma^2)$，$\mu,\sigma^2$ 未知，即得

$$
\hat\mu=\overline X,\qquad\hat\sigma^2=\frac1n\sum_{i=1}^n(X_i-\overline X)^2.
$$
:::

:::fragment
一般地，用样本均值 $\overline X=\frac1n\sum_{i=1}^nX_i$ 作为总体均值的矩估计。

用样本二阶中心矩 $B_2=\frac1n\sum_{i=1}^n(X_i-\overline X)^2$ 作为总体方差的矩估计。
:::

:::notes
来源：第七章原课件第 18 页。
:::
