<!-- slide -->
---
id: "ch02-p067"
title: "第三节 · 随机变量的分布函数"
type: "section"
original: "67"
---

:::card 01
分布函数的概念
:::

:::fragment
:::card 02
分布函数的性质
:::
:::

:::fragment
:::card 03
例题讲解
:::
:::

:::fragment
:::card 04
小结
:::
:::

:::notes
来源：第二章原课件第 67 页。
:::

<!-- slide -->
---
id: "ch02-p068"
title: "从区间概率到分布函数"
type: "normal"
original: "68"
---

除取值及其概率外，还需要计算随机变量落在任意**有限区间**内的概率。

:::fragment
例如：

$$
\begin{aligned}P\{x_1<X\le x_2\}&=P\{X\le x_2\}-P\{X\le x_1\}\\&=F(x_2)-F(x_1).\end{aligned}
$$
:::

:::fragment
:::note 结论
引入分布函数 $F(x)$，可以统一表示区间概率。
:::
:::

:::notes
来源：第二章原课件第 68 页。
:::

<!-- slide -->
---
id: "ch02-p069"
title: "分布函数的定义"
type: "normal"
original: "69"
---

:::definition
设 $X $ 是一个随机变量 $, x $ 是任意实数 ， 函数 $F(x)=P\{X\le x\}$ 称为 $X$ 的**分布函数**。

Cumulative Distribution Function   (CDF)
:::

:::fragment
**说明**
(1) 分布函数主要研究随机变量在某一区间内取值的概率情况.
:::

:::fragment
$(2)$ 分布函数 $F(x) $ 是 $x $ 的一个普通实函数 $. $
:::

:::notes
来源：第二章原课件第 69 页。
:::

<!-- slide -->
---
id: "ch02-p070"
title: "硬币试验：分布函数"
type: "normal"
original: "70"
---

:::example 例
抛掷均匀硬币，令

$$
X=\begin{cases}1,&\text{正面},\\
0,&\text{反面}.\end{cases}
$$

$P(X=0)=P(X=1)=1/2$。
:::

:::fragment
**解**

当 $x<0$ 时，$F(x)=P\{X\le x\}=0$。
:::

:::notes
来源：第二章原课件第 70 页。
:::

<!-- slide -->
---
id: "ch02-p071"
title: "硬币试验：分段表示"
type: "normal"
original: "71"
---

当 $0\le x<1$ 时，$F(x)=P(X=0)=1/2$；当 $x\ge1$ 时，$F(x)=1$。

:::fragment
因此

$$
F(x)=\begin{cases}0,&x<0,\\
\frac12,&0\le x<1,\\
1,&x\ge1.\end{cases}
$$
:::

:::notes
来源：第二章原课件第 71 页。
:::

<!-- slide -->
---
id: "ch02-p072"
title: "分布函数：取值范围与单调性"
type: "normal"
original: "72"
---

### 取值范围

$$
0\le F(x)\le1,\qquad x\in(-\infty,+\infty)
$$

:::fragment
### 单调性
:::

:::fragment
若 $x_1<x_2$，则 $\{X\le x_1\}\subset\{X\le x_2\}$。因此

$$
P\{X\le x_1\}\le P\{X\le x_2\}\quad\Longrightarrow\quad F(x_1)\le F(x_2)
$$
:::

:::notes
来源：第二章原课件第 72 页。
:::

<!-- slide -->
---
id: "ch02-p073"
title: "分布函数：两端的极限"
type: "normal"
original: "73"
---

$$
F(-\infty)=\lim_{x\to-\infty}F(x)=0,\qquad F(+\infty)=\lim_{x\to+\infty}F(x)=1
$$

:::fragment
:::columns
:::column
### 当 $x$ 趋向负无穷

$x$ 越来越小，$P\{X\le x\}$ 也越来越小。

$$
\lim_{x\to-\infty}P\{X\le x\}=0
$$
:::
:::column
:::fragment
### 当 $x$ 趋向正无穷

$x$ 增大时，$P\{X\le x\}$ 不会减小；最终 $X$ 必然落在 $(-\infty,+\infty)$ 内。

$$
\lim_{x\to+\infty}P\{X\le x\}=1
$$
:::
:::
:::
:::

:::notes
来源：第二章原课件第 73 页。
:::

<!-- slide -->
---
id: "ch02-p074"
title: "分布函数：右连续性"
type: "normal"
original: "74"
---

**分布函数F(x)是右连续的**。

:::fragment
:::note 结论
若函数在某点的右极限存在且等于该点的函数值，则函数在该点右连续。
:::
:::

:::notes
来源：第二章原课件第 74 页。
:::

<!-- slide -->
---
id: "ch02-p075"
title: "用分布函数计算概率"
type: "normal"
original: "75"
---

$$
\begin{gathered} P\{a < X\le b\}=F(b)-F(a), \\
P\{X>a\}=1-F(a).\end{gathered}
$$

:::notes
来源：第二章原课件第 75 页。
:::

<!-- slide -->
---
id: "ch02-p076"
title: "三枚硬币：问题与分布律"
type: "normal"
original: "76"
---

:::example 例
抛掷 3 枚硬币，$X$ 为出现正面的枚数，共有 8 个等可能结果。

$$
\begin{array}{c|cccc}X & 0 & 1 & 2 & 3 \\
 \hline p_k & \frac18 & \frac38 & \frac38 & \frac18\end{array}
$$

求 $X$ 的分布函数，并计算：

$$
P\{1<X<3\},\qquad P\{X\ge5.5\},\qquad P\{1<X\le3\}
$$
:::

:::notes
来源：第二章原课件第 76 页。
:::

<!-- slide -->
---
id: "ch02-p077"
title: "三枚硬币：分布函数（1）"
type: "normal"
original: "77"
---

当 $x<0$ 时，$F(x)=0$。

:::fragment
当 $0\le x<1$ 时：

$$
F(x)=P(X=0)=\frac18
$$
:::

:::fragment
当 $1\le x<2$ 时：

$$
F(x)=P(X=0)+P(X=1)=\frac18+\frac38=\frac12
$$
:::

:::notes
来源：第二章原课件第 77 页。
:::

<!-- slide -->
---
id: "ch02-p078"
title: "三枚硬币：分布函数（2）"
type: "normal"
original: "78"
---

当 $2\le x<3$ 时：

$$
F(x)=P(X=0)+P(X=1)+P(X=2)=\frac18+\frac38+\frac38=\frac78
$$

:::fragment
当 $x\ge3$ 时：

$$
F(x)=P(X=0)+P(X=1)+P(X=2)+P(X=3)=1
$$
:::

:::notes
来源：第二章原课件第 78 页。
:::

<!-- slide -->
---
id: "ch02-p079"
title: "三枚硬币：分布函数与区间概率"
type: "normal"
original: "79"
---

:::columns
:::column
$$
F(x)=\begin{cases}0,&x<0,\\
1/8,&0\le x<1,\\
4/8,&1\le x<2,\\
7/8,&2\le x<3,\\
1,&x\ge3.\end{cases}
$$
:::
:::column
:::fragment
计算 $P\{1<X<3\}$：

$$
\begin{aligned}P\{1<X<3\}&=P\{X\le3\}\\&\quad-P\{X\le1\}-P\{X=3\}\\&=F(3)-F(1)-P\{X=3\}\\&=1-\frac48-\frac18=\frac38.\end{aligned}
$$
:::
:::
:::

:::notes
来源：第二章原课件第 79 页。
:::

<!-- slide -->
---
id: "ch02-p080"
title: "三枚硬币：尾部与区间概率"
type: "normal"
original: "80"
---

$$
\begin{aligned}
P\{X\ge 5.5\} &= 1-P\{X < 5.5\} \\
              &= 1-P\{X\le 5.5\}+P\{X=5.5\} \\
              &= 1-1+0 \\
              &= 0. \\[1em]
P\{1 < X\le 3\} &= P\{X\le 3\}-P\{X\le 1\} \\
                &= F(3)-F(1) \\
                &= 1-\frac{4}{8} \\
                &= \frac{1}{2}.
\end{aligned}
$$

:::notes
来源：第二章原课件第 80 页。
:::

<!-- slide -->
---
id: "ch02-p081"
title: "由分布律计算概率：例题"
type: "normal"
original: "81"
---

:::example 例
设 $X$ 的分布律为

$$
\begin{array}{c|ccc}X & -1 & 2 & 3 \\
 \hline p_k & \frac14 & \frac12 & \frac14\end{array}
$$

求 $X$ 的分布函数，并计算

$$
P\{X\le0.5\},\quad P\{1.5<X\le2.5\},\quad P\{2\le X\le3\}
$$
:::

:::notes
来源：第二章原课件第 81 页。
:::

<!-- slide -->
---
id: "ch02-p082"
title: "由分布律求分布函数"
type: "normal"
original: "82"
---
得
$$
F(x)= \begin{cases} 
0, & x < -1, \\
P\{X=-1\}, & -1 \le x < 2, \\
P\{X=-1\}+P\{X=2\}, & 2 \le x < 3, \\
1, & x \ge 3.
\end{cases}
$$

:::fragment
即
$$
F(x)= \begin{cases} 
0, & x < -1, \\
\frac{1}{4}, & -1 \le x < 2, \\
\frac{3}{4}, & 2 \le x < 3, \\
1, & x \ge 3.
\end{cases}
$$
:::

:::notes
来源：第二章原课件第 82 页。
:::

<!-- slide -->
---
id: "ch02-p083"
title: "由分布函数计算区间概率"
type: "normal"
original: "83"
---

由 $F(x)=P\{X\le x\}$，得

$$
\begin{aligned}P\left\{X\le\frac12\right\}&=F\left(\frac12\right)=\frac14,\\P\left\{\frac32<X\le\frac52\right\}&=F\left(\frac52\right)-F\left(\frac32\right)\\&=\frac34-\frac14=\frac12,\\P\{2\le X\le3\}&=F(3)-F(2)+P\{X=2\}\\&=1-\frac34+\frac12=\frac34.\end{aligned}
$$

:::notes
来源：第二章原课件第 83 页。
:::

<!-- slide -->
---
id: "ch02-p084"
title: "不同随机变量可以有相同分布"
type: "normal"
original: "84"
---

:::example 例
不同的随机变量，其分布函数一定不同吗？**不一定。**
:::

:::fragment
**解**

抛均匀硬币，令
:::

:::fragment
:::columns
:::column
$$
X_1=\begin{cases}1,&\text{正面},\\
-1,&\text{反面},\end{cases}
$$
:::
:::column
:::fragment
$$
X_2=\begin{cases}-1,&\text{正面},\\
1,&\text{反面}.\end{cases}
$$
:::
:::
:::
:::

:::fragment
两者在样本空间上的对应法则不同，但具有相同的分布函数：

$$
F(x)=\begin{cases}0,&x<-1,\\
1/2,&-1\le x<1,\\
1,&x\ge1.\end{cases}
$$
:::

:::notes
来源：第二章原课件第 84 页。
:::

<!-- slide -->
---
id: "ch02-p085"
title: "分布律与分布函数的关系"
type: "normal"
original: "85"
---

$$
F(x)=\sum_{x_k\le x}p_k
$$

:::fragment
:::note 结论
离散型随机变量的分布律与分布函数可以相互确定。
:::
:::

:::notes
来源：第二章原课件第 85 页。
:::

<!-- slide -->
---
id: "ch02-p086"
title: "圆靶：距离的分布函数"
type: "normal"
original: "86"
---

:::example 例
靶子为半径 2 m 的圆盘。击中任一同心圆盘的概率与其面积成正比，射击都能中靶。$X$ 为弹着点到圆心的距离，求 $X$ 的分布函数。
:::

:::fragment
**解**

当 $x<0$ 时，$F(x)=0$。当 $0\le x\le2$ 时：

$$
P\{0\le X\le x\}=kx^2
$$
:::

:::fragment
由 $P\{0\le X\le2\}=1$，得 $4k=1$，故 $k=1/4$：

$$
P\{0\le X\le x\}=\frac{x^2}4
$$
:::

:::notes
来源：第二章原课件第 86 页。
:::

<!-- slide -->
---
id: "ch02-p087"
title: "圆靶：分布函数与图形"
type: "normal"
original: "87"
---

:::columns
:::column
当 $0\le x<2$ 时，

$$
F(x)=P\{X<0\}+P\{0\le X\le x\}=\frac{x^2}4
$$

当 $x\ge2$ 时，$F(x)=1$。

$$
F(x)=\begin{cases}0,&x<0,\\
x^2/4,&0\le x<2,\\
1,&x\ge2.\end{cases}
$$
:::
:::column
:::fragment
:::plot
kind: disk-cdf
radius: 2
x: [-1, 4]
:::

图形为一条连续曲线。
:::
:::
:::

:::notes
来源：第二章原课件第 87 页。
:::

<!-- slide -->
---
id: "ch02-p088"
title: "圆靶：概率密度与积分表示"
type: "normal"
original: "88"
---
若记
$$
f(t)=\left\{ \begin{gathered}\frac{t}{2}, 0 < t < 2,\\0, \text{其它}.\end{gathered}\right.
$$

:::fragment
则 $F(x)=\int_{-\infty }^{x} f(t) \mathrm{d}t.$
:::

:::fragment
$F(x) $ 恰是非负函数 $f(t) $ 在区间 $(-\infty ,x] $ 上的积分 ，
:::

:::fragment
此时称 $X $ 为连续型随机变量 。
:::

:::fragment
:::note 注意
两类随机变量的分布函数图形的特点不一样.
:::
:::

:::notes
来源：第二章原课件第 88 页。
:::

<!-- slide -->
---
id: "ch02-p089"
title: "分布函数：小结"
type: "normal"
original: "89"
---

1.离散型随机变量的分布函数

$$
F(x)=P\{X\le x\}=\sum_{x_{i}\le x} p_{k}.
$$

:::fragment
2.分布律与分布函数的关系
:::

:::notes
来源：第二章原课件第 89 页。
:::
