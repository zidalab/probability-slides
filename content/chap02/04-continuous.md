<!-- slide -->
---
id: "ch02-p090"
title: "第四节 · 连续型随机变量及其概率密度"
type: "section"
original: "90"
---

:::card 01
概率密度的概念与性质
:::

:::fragment
:::card 02
常见连续型随机变量的分布
:::
:::

:::fragment
:::card 03
小结
:::
:::

:::notes
来源：第二章原课件第 90 页。
:::

<!-- slide -->
---
id: "ch02-p091"
title: "概率密度的定义"
type: "normal"
original: "91"
---

:::definition
设 $X$ 的分布函数为 $F(x)$。若存在非负可积函数 $f(x)$，对任意实数 $x$ 有

$$
F(x)=\int_{-\infty}^xf(t)\,\mathrm dt
$$

则称 $X$ 为连续型随机变量；$f(x)$ 为其概率密度函数。

Probability Density Function (PDF)
:::

:::fragment
:::columns
:::column
![概率密度与面积](images/p091-figure-01.png)
:::
:::column
:::fragment
$$
\begin{aligned}S&=\int_{-\infty}^{+\infty}f(x)\,\mathrm dx=1,\\S_1&=\int_{x_1}^{x_2}f(x)\,\mathrm dx.\end{aligned}
$$
:::
:::
:::
:::

:::notes
来源：第二章原课件第 91 页。
:::

<!-- slide -->
---
id: "ch02-p092"
title: "概率密度的性质"
type: "normal"
original: "92"
---

1. **非负性**：$f(x)\ge0$。
2. **归一性**：

$$
\int_{-\infty}^{+\infty}f(x)\,\mathrm dx=F(+\infty)=1
$$

:::fragment
3. **区间概率**：

$$
P\{x_1<X\le x_2\}=F(x_2)-F(x_1)=\int_{x_1}^{x_2}f(x)\,\mathrm dx
$$
:::

:::notes
来源：第二章原课件第 92 页。
:::

<!-- slide -->
---
id: "ch02-p092-1"
title: "概率密度：区间概率的证明"
type: "normal"
original: "92"
---

$$
\begin{aligned}P\{x_1<X\le x_2\}&=F(x_2)-F(x_1)\\&=\int_{-\infty}^{x_2}f(x)\,\mathrm dx-\int_{-\infty}^{x_1}f(x)\,\mathrm dx\\&=\int_{x_1}^{x_2}f(x)\,\mathrm dx.\end{aligned}
$$

:::notes
来源：第二章原课件第 92 页（拆分续页）。
:::

<!-- slide -->
---
id: "ch02-p093"
title: "概率密度与分布函数的关系"
type: "normal"
original: "93"
---

$$
P\{X\le a\}=F(a)=\int_{-\infty}^af(x)\,\mathrm dx
$$

:::fragment
$$
\begin{aligned}P\{X>a\}&=1-P\{X\le a\}=1-F(a)\\&=\int_{-\infty}^{+\infty}f(x)\,\mathrm dx-\int_{-\infty}^af(x)\,\mathrm dx\\&=\int_{-\infty}^{+\infty}f(x)\,\mathrm dx+\int_a^{-\infty}f(x)\,\mathrm dx\\&=\int_a^{+\infty}f(x)\,\mathrm dx.\end{aligned}
$$
:::

:::fragment
若 $f$ 在 $x$ 处连续，则 $F^{\prime}(x)=f(x)$。
:::

:::notes
来源：第二章原课件第 93 页。
:::

<!-- slide -->
---
id: "ch02-p094"
title: "连续型随机变量的单点概率"
type: "normal"
original: "94"
---

对于任意可能值 $a$，连续型随机变量取 $a$ 的**概率等于零**：

$$
P\{X=a\}=\lim_{\varepsilon\to0}P\{a-\varepsilon<X\le a\}=\lim_{\varepsilon\to0}\int_{a-\varepsilon}^af(x)\,\mathrm dx=0
$$

:::fragment
:::note 结论
因此，区间端点是否包含不影响概率：

$$
\begin{aligned}P\{a<X\le b\}&=P\{a\le X<b\}\\&=P\{a<X<b\}=P\{a\le X\le b\}.\end{aligned}
$$
:::
:::

:::notes
来源：第二章原课件第 94 页。
:::

<!-- slide -->
---
id: "ch02-p095"
title: "零概率与不可能事件"
type: "normal"
original: "95"
---

:::columns
:::column
### 连续型随机变量

$P\{X=a\}=0$，不能说明 $\{X=a\}$ 是不可能事件。

若 $\{X=a\}$ 是不可能事件，则其概率一定为零。
:::
:::column
:::fragment
### 离散型随机变量

若 $P\{X=a\}=0$，则 $\{X=a\}$ 是不可能事件。
:::
:::
:::

:::notes
来源：第二章原课件第 95 页。
:::

<!-- slide -->
---
id: "ch02-p096"
title: "分段密度：求参数与概率"
type: "normal"
original: "96"
---

:::example 例
设随机变量 $X$ 具有概率密度

$$
f(x)=\begin{cases}kx,&0\le x<3,\\
2-x/2,&3\le x\le4,\\
0,&\text{其他}.\end{cases}
$$

1. 确定常数 $k$。
2. 求 $X$ 的分布函数。
3. 求 $P\{1<X\le7/2\}$。
:::

:::fragment
**解**

先利用归一性 $\int_{-\infty}^{+\infty}f(x)\,\mathrm dx=1$ 确定 $k$。
:::

:::notes
来源：第二章原课件第 96 页。
:::

<!-- slide -->
---
id: "ch02-p097"
title: "分段密度：确定参数"
type: "normal"
original: "97"
---

得 $\int_{0}^{3} kx\mathrm{d}x+\int_{3}^{4} (2-\frac{x}{2})\mathrm{d}x=1,$

:::fragment
解之得 $k=\frac{1}{6}.$
:::

:::fragment
$(2) $ 由 $k=\frac{1}{6} $ 知 $X $ 的概率密度为

$$
f(x)=\begin{cases}\frac{x}{6}, &0\le x < 3,\\
2-\frac{x}{2}, &3\le x\le 4,\\
0, &\text{其它}. \end{cases}
$$
:::

:::notes
来源：第二章原课件第 97 页。
:::

<!-- slide -->
---
id: "ch02-p098"
title: "分段密度：求分布函数"
type: "normal"
original: "98"
---

由 $F(x)=\int_{-\infty }^{x} f(x)\mathrm{d}x $ 得

$$
F(x)=\begin{cases}0, &x < 0,\\
\int_{0}^{x} \frac{x}{6}\mathrm{d}x, &0\le x < 3,\\
\int_{0}^{3} \frac{x}{6}\mathrm{d}x+\int_{3}^{x} (2-\frac{x}{2})\mathrm{d}x, &3\le x < 4,\\
1, &x\ge 4.\end{cases}
$$

:::notes
来源：第二章原课件第 98 页。
:::

<!-- slide -->
---
id: "ch02-p099"
title: "分段密度：计算区间概率"
type: "normal"
original: "99"
---
即
$$
F(x)=\begin{cases}0, &x < 0,\\
\frac{x^{2}}{12}, &0\le x < 3,\\
-3+2x-\frac{x^{2}}{4}, &3\le x < 4,\\
1, &x\ge 4.\end{cases}
$$

:::fragment
$$
(3) P\{1 < X\le \frac{7}{2}\}
$$
:::

:::fragment
$$
=F(\frac{7}{2})-F(1)
$$
:::

:::fragment
$$
=\frac{41}{48}.
$$
:::

:::notes
来源：第二章原课件第 99 页。
:::

<!-- slide -->
---
id: "ch02-p100"
title: "均匀分布"
type: "normal"
original: "100"
---

:::columns
:::column
设连续型随机变量 $X$ 具有概率密度

$$
f(x)=\begin{cases}\dfrac1{b-a},&a<x<b,\\
0,&\text{其他}.\end{cases}
$$

则称 $X$ 在 $(a,b)$ 上服从**均匀分布**，记为 $X\sim U(a,b)$。
:::
:::column
:::fragment
:::plot
kind: uniform
:::
:::
:::
:::

:::notes
来源：第二章原课件第 100 页。
:::

<!-- slide -->
---
id: "ch02-p101"
title: "均匀分布：等长区间的概率"
type: "normal"
original: "101"
---

:::columns
:::column
在 $(a,b)$ 上服从均匀分布的随机变量，在其中等长区间内的概率相同。

区间长度为 $l$ 时：

$$
p=\frac l{b-a}
$$
:::
:::column
:::fragment
:::plot
kind: uniform
:::
:::
:::
:::

:::notes
来源：第二章原课件第 101 页。
:::

<!-- slide -->
---
id: "ch02-p102"
title: "均匀分布：分布函数"
type: "normal"
original: "102"
---

:::columns
:::column
$$
F(x)=\begin{cases}0,&x<a,\\\dfrac{x-a}{b-a},&a\le x<b,\\1,&x\ge b.\end{cases}
$$
:::
:::column
:::fragment
:::plot
kind: uniform
cdf: true
:::
:::
:::
:::

:::notes
来源：第二章原课件第 102 页。
:::

<!-- slide -->
---
id: "ch02-p103"
title: "均匀分布：电阻例题"
type: "normal"
original: "103"
---

:::example 例
电阻值 $R$ 均匀分布在 $900\ \Omega$ 至 $1100\ \Omega$。求其概率密度，以及落在 $950\ \Omega$ 至 $1050\ \Omega$ 的概率。
:::

:::fragment
**解**

$$
f(r)=\begin{cases}\dfrac1{1100-900},&900<r<1100,\\
0,&\text{其他}.\end{cases}
$$
:::

:::fragment
$$
P\{950<R\le1050\}=\int_{950}^{1050}\frac1{200}\,\mathrm dr=0.5
$$
:::

:::notes
来源：第二章原课件第 103 页。
:::

<!-- slide -->
---
id: "ch02-p104"
title: "均匀分布：三次独立观测"
type: "normal"
original: "104"
---

:::example 例4
设随机变量 $X$ 在 $[2, 5]$ 上服从均匀分布, 现对 $X$ 进行三次独立观测,试求至少有两次观测值大于 $3$ 的概率.
:::

:::fragment
**解**
X 的分布密度函数为

$$
f(x) = \begin{cases} 
\frac{1}{3}, & 2 \le x \le 5, \\ 
0, & \text{其他}.
\end{cases}
$$
:::

:::fragment
设 $A$ 表示“对 $X$ 的观测值大于 $3$ ”,
:::

:::fragment
即 $A = \{ X > 3 \}$.
:::

:::notes
来源：第二章原课件第 104 页。
:::

<!-- slide -->
---
id: "ch02-p105"
title: "三次观测：二项分布计算"
type: "normal"
original: "105"
---

$$
P(A)=P\{X>3\}=\int_3^5\frac13\,\mathrm dx=\frac23
$$

:::fragment
设 $Y$ 为 3 次独立观测中观测值大于 3 的次数：

$$
Y\sim b\left(3,\frac23\right)
$$
:::

:::fragment
:::note 结论
$$
\begin{aligned}P\{Y\ge2\}&=\binom32\left(\frac23\right)^2\left(1-\frac23\right)\\&\quad+\binom33\left(\frac23\right)^3\left(1-\frac23\right)^0\\&=\frac{20}{27}.\end{aligned}
$$
:::
:::

:::notes
来源：第二章原课件第 105 页。
:::

<!-- slide -->
---
id: "ch02-p106"
title: "指数分布"
type: "normal"
original: "106"
---

:::columns
:::column
设连续型随机变量 $X$ 的概率密度为

$$
f(x)=\begin{cases}\dfrac1\theta e^{-x/\theta},&x>0,\\
0,&x\le0.\end{cases}
$$

其中 $\theta>0$ 为常数，称 $X$ 服从参数为 $\theta$ 的**指数分布**。
:::
:::column
:::fragment
:::plot
kind: exponential
thetas: [0.3333333333333333, 1, 3]
x: [0, 5]
:::
:::
:::
:::

:::notes
来源：第二章原课件第 106 页。
:::

<!-- slide -->
---
id: "ch02-p107"
title: "指数分布：分布函数"
type: "normal"
original: "107"
---

:::columns
:::column
$$
F(x)=\begin{cases}1-e^{-x/\theta},&x>0,\\
0,&x\le0.\end{cases}
$$

某些元件或设备的寿命服从指数分布，例如无线电元件、电力设备及动物的寿命。
:::
:::column
:::fragment
:::plot
kind: exponential
thetas: [0.3333333333333333, 1, 2]
cdf: true
x: [0, 10]
:::
:::
:::
:::

:::notes
来源：第二章原课件第 107 页。
:::

<!-- slide -->
---
id: "ch02-p108"
title: "指数分布：灯管寿命"
type: "normal"
original: "108"
---

:::example 例题
设某类日光灯管的使用寿命 $X$ 服从参数为 $\theta = 2000$ 的指数分布(单位:小时)。

(1)任取一只这种灯管, 求能正常使用 $1000$ 小时以上的概率. 

(2) 有一只这种灯管已经正常使用了 $1000$ 小时以上,求还能使用 $1000$ 小时以上的概率.
:::

:::fragment
**解** $X$ 的分布函数为

$$
F(x)=\begin{cases}1-\text{e}^{- \frac{1}{2000}x}, &x\ge 0,\\
0, &x < 0.\end{cases}
$$
:::

:::notes
来源：第二章原课件第 108 页。
:::

<!-- slide -->
---
id: "ch02-p109"
title: "灯管寿命：尾部概率"
type: "normal"
original: "109"
---

:::columns
:::column
(1)
$$
P\{X>1000\} \\
=1-P\{X\le 1000\} \\
=1-F(1000) \\
=\text{e}^{-\frac{1}{2}}\approx 0.607. \\
$$
:::

:::column
(2)
$$
P\{X>\left. 2000\right| X>1000\} \\
=\frac{P\{X>2000,X>1000\}}{P\{X>1000\}} \\
=\frac{P\{X>2000\}}{P\{X>1000\}}\\
=\frac{1-P\{X\le 2000\}}{1-P\{X\le 1000\}} \\
=\frac{1-F(2000)}{1-F(1000)} \\
=\text{e}^{-\frac{1}{2}}\approx 0.607.
$$
:::
:::

:::fragment
:::note 结论
指数分布的重要性质 :“无记忆性”.
:::
:::

:::notes
来源：第二章原课件第 109 & 110 页。
:::

<!-- slide -->
---
id: "ch02-p111"
title: "正态分布（高斯分布）"
type: "normal"
original: "111"
---
:::definition
设连续型随机变量 $X $ 的概率密度为 $f(x)=\frac{1}{\sqrt{2\pi }\sigma }\text{e}^{-\frac{(x-\mu )^{2}}{2\sigma ^{2}}}, -\infty < x < +\infty ,$ 其中 $\mu , \sigma (\sigma >0) $ 为常数，则称 $X $ 服从参数为 $\mu , \sigma $ 的正态分布或高斯分布 ， 记为 $X\sim N(\mu ,\sigma ^{2}).$
:::

:::fragment
:::plot
kind: "normal"
series: [[0, 1], [-1, 2]]
x: [-10, 10]
:::
:::

:::notes
来源：第二章原课件第 111 页。
:::

<!-- slide -->
---
id: "ch02-p112"
title: "正态密度的几何特征"
type: "normal"
original: "112"
---

:::columns
:::column
1. 曲线关于 $x=\mu$ 对称。
2. 在 $x=\mu$ 处取得最大值 $1/(\sqrt{2\pi}\sigma)$。
3. $x\to\pm\infty$ 时，$f(x)\to0$。
4. 在 $x=\mu\pm\sigma$ 处有拐点。
:::
:::column
:::fragment
:::plot
kind: "normal"
series: [[0, 1]]
x: [-4, 4]
markers: true
:::
:::
:::
:::

:::notes
来源：第二章原课件第 112 页。
:::

<!-- slide -->
---
id: "ch02-p113"
title: "正态分布：均值与位置"
type: "normal"
original: "113"
---

$(5) $ 曲线以 $x $ 轴为渐近线 ；

:::fragment
$(6) $ 当固定 $\sigma , $ 改变 $\mu $ 的大小时 ， $f(x) $ 图形的形状不变，只是沿 着 $x $ 轴作平移变换；
:::

:::fragment
:::plot
kind: "normal"
series: [[-2, 2], [0, 2], [2, 2]]
x: [-8, 8]
:::
:::

:::notes
来源：第二章原课件第 113 页。
:::

<!-- slide -->
---
id: "ch02-p114"
title: "正态分布：标准差与形状"
type: "normal"
original: "114"
---

$(7) $ 当固定 $\mu , $ 改变 $\sigma $ 的大小时 $, f(x) $ 图形的对称轴不变， 而形状在改变 $, \sigma $ 越小 ， 图形越高越瘦 $,\sigma$ 越大 ，图形越矮越胖。

:::fragment
:::plot
kind: "normal"
series: [[0, 1], [0, 3], [0, 10]]
x: [-15, 15]
:::
:::

:::notes
来源：第二章原课件第 114 页。
:::

<!-- slide -->
---
id: "ch02-p115"
title: "正态分布：分布函数"
type: "normal"
original: "115"
---

$$
F(x)=\frac{1}{\sqrt{2\pi }\sigma }\int_{-\infty }^{x} \text{e}^{-\frac{(t-\mu )^{2}}{2\sigma ^{2}}}\mathrm{d}t
$$

:::fragment
:::plot
kind: "normal-cdf"
series: [[-7, 0.6], [0, 1], [2, 4]]
x: [-10, 10]
:::
:::

:::notes
来源：第二章原课件第 115 页。
:::

<!-- slide -->
---
id: "ch02-p117"
title: "正态分布：常见实例"
type: "normal"
original: "117"
---

正态分布是最常见最重要的一种分布,例如测量误差, 人的生理特征尺寸如身高、体重等;正常情况下生产的产品尺寸:直径、长度、重量高度等都近似服从正态分布。

:::notes
来源：第二章原课件第 117 页。
:::

<!-- slide -->
---
id: "ch02-p118"
title: "正态分布下的概率计算"
type: "normal"
original: "118"
---

正态分布下的概率计算需要求积分：

$$
P\{X\le x\}=F(x)=\frac1{\sqrt{2\pi}\sigma}\int_{-\infty}^x e^{-(t-\mu)^2/(2\sigma^2)}\,\mathrm dt
$$

:::fragment
- 方法一：利用 MATLAB/Python 计算。
- 方法二：转化为标准正态分布，查表计算。 <!-- .element: class="fragment" -->
:::

:::notes
来源：第二章原课件第 118 页。
:::

<!-- slide -->
---
id: "ch02-p119"
title: "标准正态分布"
type: "normal"
original: "119"
---

:::definition
当正态分布 $N(\mu ,\sigma ^{2}) $ 中的 $\mu =0, \sigma =1 $ 时 ， 这样的正态分布称为**标准正态分布**，记为 $N(0, 1).$
:::

:::fragment
标准正态分布的**概率密度**表示为

$$
\phi (x)=\frac{1}{\sqrt{2\pi }}\text{e}^{-\frac{x^{2}}{2}}, -\infty < x < \infty ,
$$

标准正态分布的**分布函数**表示为

$$
\Phi (x)=\int_{-\infty }^{x} \frac{1}{\sqrt{2\pi }}\text{e}^{-\frac{t^{2}}{2}}\mathrm{d}t, -\infty < x < \infty .
$$
:::

:::notes
来源：第二章原课件第 119 页。
:::

<!-- slide -->
---
id: "ch02-p120"
title: "标准正态分布：密度与分布函数"
type: "normal"
original: "120"
---

:::columns
:::column
:::plot
kind: "normal"
series: [[0, 1]]
x: [-4, 4]
:::
:::
:::column
:::fragment
:::plot
kind: "normal-cdf"
series: [[0, 1]]
x: [-4, 4]
:::
:::
:::
:::

:::notes
来源：第二章原课件第 120 页。
:::

<!-- slide -->
---
id: "ch02-p121"
title: "标准正态分布表"
type: "normal"
original: "121"
---

$z=$ 行值 $+$ 列值；表内数字为 $\Phi(z)=P(Z\le z)$。

$$
\begin{array}{c|cccccccccc}z & 0.00 & 0.01 & 0.02 & 0.03 & 0.04 & 0.05 & 0.06 & 0.07 & 0.08 & 0.09\\
\hline
0.0 & 0.5000 & 0.5040 & 0.5080 & 0.5120 & 0.5160 & 0.5199 & 0.5239 & 0.5279 & 0.5319 & 0.5359\\

0.1 & 0.5398 & 0.5438 & 0.5478 & 0.5517 & 0.5557 & 0.5596 & 0.5636 & 0.5675 & 0.5714 & 0.5753\\

0.2 & 0.5793 & 0.5832 & 0.5871 & 0.5910 & 0.5948 & 0.5987 & 0.6026 & 0.6064 & 0.6103 & 0.6141\\

0.3 & 0.6179 & 0.6217 & 0.6255 & 0.6293 & 0.6331 & 0.6368 & 0.6406 & 0.6443 & 0.6480 & 0.6517\\

0.4 & 0.6554 & 0.6591 & 0.6628 & 0.6664 & 0.6700 & 0.6736 & 0.6772 & 0.6808 & 0.6844 & 0.6879\\
\end{array}
$$

:::notes
来源：第二章原课件第 121 页。
:::

<!-- slide -->
---
id: "ch02-p121-1"
title: "标准正态分布表：0.50–0.99"
type: "normal"
original: "121"
---

$z=$ 行值 $+$ 列值；表内数字为 $\Phi(z)=P(Z\le z)$。

$$
\begin{array}{c|cccccccccc}z & 0.00 & 0.01 & 0.02 & 0.03 & 0.04 & 0.05 & 0.06 & 0.07 & 0.08 & 0.09\\
\hline
0.5 & 0.6915 & 0.6950 & 0.6985 & 0.7019 & 0.7054 & 0.7088 & 0.7123 & 0.7157 & 0.7190 & 0.7224\\

0.6 & 0.7257 & 0.7291 & 0.7324 & 0.7357 & 0.7389 & 0.7422 & 0.7454 & 0.7486 & 0.7517 & 0.7549\\

0.7 & 0.7580 & 0.7611 & 0.7642 & 0.7673 & 0.7703 & 0.7734 & 0.7764 & 0.7794 & 0.7823 & 0.7852\\

0.8 & 0.7881 & 0.7910 & 0.7939 & 0.7967 & 0.7995 & 0.8023 & 0.8051 & 0.8078 & 0.8106 & 0.8133\\

0.9 & 0.8159 & 0.8186 & 0.8212 & 0.8238 & 0.8264 & 0.8289 & 0.8315 & 0.8340 & 0.8365 & 0.8389\\
\end{array}
$$

:::notes
来源：第二章原课件第 121 页（拆分续页）。
:::

<!-- slide -->
---
id: "ch02-p121-2"
title: "标准正态分布表：1.00–1.49"
type: "normal"
original: "121"
---

$z=$ 行值 $+$ 列值；表内数字为 $\Phi(z)=P(Z\le z)$。

$$
\begin{array}{c|cccccccccc}z & 0.00 & 0.01 & 0.02 & 0.03 & 0.04 & 0.05 & 0.06 & 0.07 & 0.08 & 0.09\\
\hline
1.0 & 0.8413 & 0.8438 & 0.8461 & 0.8485 & 0.8508 & 0.8531 & 0.8554 & 0.8577 & 0.8599 & 0.8621\\

1.1 & 0.8643 & 0.8665 & 0.8686 & 0.8708 & 0.8729 & 0.8749 & 0.8770 & 0.8790 & 0.8810 & 0.8830\\

1.2 & 0.8849 & 0.8869 & 0.8888 & 0.8907 & 0.8925 & 0.8944 & 0.8962 & 0.8980 & 0.8997 & 0.9015\\

1.3 & 0.9032 & 0.9049 & 0.9066 & 0.9082 & 0.9099 & 0.9115 & 0.9131 & 0.9147 & 0.9162 & 0.9177\\

1.4 & 0.9192 & 0.9207 & 0.9222 & 0.9236 & 0.9251 & 0.9265 & 0.9278 & 0.9292 & 0.9306 & 0.9319\\
\end{array}
$$

:::notes
来源：第二章原课件第 121 页（拆分续页）。
:::

<!-- slide -->
---
id: "ch02-p122"
title: "标准正态分布：查表计算"
type: "normal"
original: "122"
---

:::example 例
已知 $X\sim N(0,1),$ 求 $P\{1.25\le X < 2\}.$
:::

:::fragment
**解**
$$
\begin{gathered}P\{1.25\le X < 2\} \\
=\Phi (2)-\Phi (1.25) \\
=0.9772-0.8944 \\
=0.0828.\end{gathered}
$$
:::

:::notes
来源：第二章原课件第 122 页。
:::

<!-- slide -->
---
id: "ch02-p123"
title: "正态随机变量的标准化"
type: "normal"
original: "123"
---
:::card 定理
若 $X\sim N(\mu,\sigma^2)$，则 $Z=(X-\mu)/\sigma\sim N(0,1)$。
:::

:::fragment
**证明** 令 $u=(t-\mu)/\sigma$，得

$$
\begin{aligned}P\{Z\le x\}&=P\left\{\frac{X-\mu}\sigma\le x\right\}=P\{X\le\mu+\sigma x\}\\&=\frac1{\sqrt{2\pi}\sigma}\int_{-\infty}^{\mu+\sigma x}e^{-(t-\mu)^2/(2\sigma^2)}\,\mathrm dt\\&=\frac1{\sqrt{2\pi}}\int_{-\infty}^xe^{-u^2/2}\,\mathrm du=\Phi(x).\end{aligned}
$$
:::

:::fragment
故 $Z=(X-\mu)/\sigma\sim N(0,1)$。
:::

:::notes
来源：第二章原课件第 123 页。
:::

<!-- slide -->
---
id: "ch02-p124"
title: "标准化后的分布函数"
type: "normal"
original: "124"
---

若 $X\sim N(\mu,\sigma^2)$，标准化后可用标准正态分布函数表示：

$$
F(x)=\Phi\!\left(\frac{x-\mu}{\sigma}\right)
$$

:::notes
来源：第二章原课件第 124 页。
:::

<!-- slide -->
---
id: "ch02-p125"
title: "正态分布：区间概率"
type: "normal"
original: "125"
---

:::example 例
若 $X\sim N(\mu,\sigma^2)$，求 $P\{c<X\le d\}$。
:::

:::fragment
**解**

$$
\begin{aligned}P\{c<X\le d\}&=F(d)-F(c)\\&=\Phi\!\left(\frac{d-\mu}{\sigma}\right)-\Phi\!\left(\frac{c-\mu}{\sigma}\right).\end{aligned}
$$
:::

:::notes
来源：第二章原课件第 125 页。
:::

<!-- slide -->
---
id: "ch02-p126"
title: "标准正态分布的对称关系"
type: "normal"
original: "126"
---

:::example 例
证明标准正态分布的对称关系：$\Phi(-x)=1-\Phi(x)$
:::

:::fragment
**解**

$$
\begin{aligned}\Phi(-x)&=\frac1{\sqrt{2\pi}}\int_{-\infty}^{-x}e^{-t^2/2}\,\mathrm dt\\&=\frac1{\sqrt{2\pi}}\int_x^{+\infty}e^{-u^2/2}\,\mathrm du\\&=1-\Phi(x).\end{aligned}
$$
:::

:::notes
来源：第二章原课件第 126 页。
:::

<!-- slide -->
---
id: "ch02-p126-1"
title: "标准正态分布：对称关系的图形"
type: "normal"
original: "126"
---

$$
\Phi(-x)=1-\Phi(x)
$$

:::fragment
:::columns
:::column
:::plot
kind: "normal"
series: [[0, 1]]
x: [-4, 4]
shade: [[-4, -1], [1, 4]]
:::
:::
:::column
:::fragment
:::plot
kind: "normal-cdf"
series: [[0, 1]]
x: [-4, 4]
:::
:::
:::
:::
:::

:::notes
来源：第二章原课件第 126 页（拆分续页）。
:::

<!-- slide -->
---
id: "ch02-p127"
title: "温度调节：问题与计算"
type: "normal"
original: "127"
---

:::columns
:::column
:::example 例
将一温度调节器放置在贮存着某种液体的容器内。调节器整定在 $d ^\circ\mathrm{C}$，液体的温度 $X$  是一个随机变量，且 $X\sim N(d, 0.5^{2})$。

(1) 若 $d=90$， 求 $X$ 小于 $89$ 的概率。

(2) 若要求保持液体的温度至少为 $80 ^\circ\mathrm{C}$ 的概率不低于 $0.99$， 问 $d$ 至少为多少？
:::
:::
:::column
:::fragment
**解**
(1)   所求概率为

$$
\begin{gathered}P\{X < 89\}=\Phi \left( \frac{89-90}{0.5}\right) =\Phi (-2) \\
=1-\Phi (2) \\
=1-0.9772 \\
=0.0228.\end{gathered}
$$
:::
:::
:::

:::notes
来源：第二章原课件第 127 页。
:::

<!-- slide -->
---
id: "ch02-p128"
title: "温度调节：确定调节值"
type: "normal"
original: "128"
---

要求 $P\{X>80\}\ge0.99$，则

$$
\begin{aligned}1-P\{X\le80\}&\ge0.99\\1-F(80)&\ge0.99\\1-\Phi\!\left(\frac{80-d}{0.5}\right)&\ge0.99\\\Phi\!\left(\frac{d-80}{0.5}\right)&\ge0.99.\end{aligned}
$$

:::fragment
:::note 结论
因此

$$
\frac{d-80}{0.5}\ge2.33\quad\Longrightarrow\quad d\ge81.16
$$
:::
:::

:::notes
来源：第二章原课件第 128 页。
:::

<!-- slide -->
---
id: "ch02-p129"
title: "连续型分布：小结"
type: "normal"
original: "129"
---

$$
F(x)=\int_{-\infty}^xf(t)\,\mathrm dt,\qquad f(x)=F^{\prime}(x)\ \text{（在 }f\text{ 连续处）}
$$

:::fragment
### 常见连续型分布
:::

:::fragment
- 均匀分布
- 指数分布 <!-- .element: class="fragment" -->
- 正态分布 <!-- .element: class="fragment" -->
:::

:::notes
来源：第二章原课件第 129 页。
:::

<!-- slide -->
---
id: "ch02-p130"
title: "正态分布：重要性"
type: "normal"
original: "130"
---

正态分布是自然界和社会现象中最为常见的一种分布, 一个变量如果受到大量微小的、独立的随机因素的影响, 那么这个变量一般是一个正态随机变量.

:::notes
来源：第二章原课件第 130 页。
:::

<!-- slide -->
---
id: "ch02-p131"
title: "正态分布：近似与极限"
type: "normal"
original: "131"
---

一些分布（如二项分布、泊松分布）的极限分布是正态分布。在实践与理论中，正态分布都是重要的分布。

:::fragment
:::plot
kind: "compare-normal"
series: [[500, 0.01]]
:::
:::

:::notes
来源：第二章原课件第 131 页。
:::

<!-- slide -->
---
id: "ch02-p131-1"
title: "二项分布与正态近似：n = 1000"
type: "normal"
original: "131"
---

:::plot
kind: "compare-normal"
series: [[1000, 0.01]]
:::

:::notes
来源：第二章原课件第 131 页（拆分续页）。
:::

<!-- slide -->
---
id: "ch02-p131-2"
title: "二项分布与正态近似：n = 10000"
type: "normal"
original: "131"
---

:::plot
kind: "compare-normal"
series: [[10000, 0.005]]
:::

:::notes
来源：第二章原课件第 131 页（拆分续页）。
:::
