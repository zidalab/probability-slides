<!-- slide -->
---
id: ch3-033
title: 边缘分布
type: section
original: "33"
---

:::card 01
边缘分布函数
:::

:::fragment
:::card 02
离散型随机变量的边缘分布律
:::
:::

:::fragment
:::card 03
连续型随机变量的边缘分布
:::
:::

:::fragment
:::card 04
小结
:::
:::

<!-- slide -->
---
id: ch3-034
title: 从联合分布到边缘分布
type: normal
original: "34"
---

:::card 问题
已知 $(X,Y)$ 的分布，如何确定 $X$、$Y$ 各自的分布？
:::

:::fragment
$$F(x,y)=P\{X\le x,Y\le y\},\qquad F_X(x)=P\{X\le x\}$$
:::

:::fragment
$$P\{X\le x\}=P\{X\le x,Y<+\infty\}=F(x,+\infty)$$
:::

:::fragment
:::note
让另一个变量不受限制，即得到边缘分布函数。
:::
:::

<!-- slide -->
---
id: ch3-035
title: 边缘分布函数的定义
type: normal
original: "35"
---

设 $F(x,y)$ 为 $(X,Y)$ 的联合分布函数。

:::fragment
:::card 关于 X 的边缘分布函数
$$F_X(x)=F(x,+\infty)=\lim_{y\to+\infty}F(x,y)=P\{X\le x\}$$
:::
:::

:::fragment
:::card 关于 Y 的边缘分布函数
$$F_Y(y)=F(+\infty,y)=\lim_{x\to+\infty}F(x,y)=P\{Y\le y\}$$
:::
:::

<!-- slide -->
---
id: ch3-036
title: 离散型随机变量的边缘分布律
type: normal
original: "36"
---

$$P\{X=x_i,Y=y_j\}=p_{ij},\quad i,j=1,2,\ldots$$

:::fragment
:::card 关于 X
$$p_{i\cdot}=\sum_{j=1}^{\infty}p_{ij}=P\{X=x_i\},\quad i=1,2,\ldots$$
:::
:::

:::fragment
:::card 关于 Y
$$p_{\cdot j}=\sum_{i=1}^{\infty}p_{ij}=P\{Y=y_j\},\quad j=1,2,\ldots$$
:::
:::

<!-- slide -->
---
id: ch3-037
title: 边缘分布律：按列、按行求和
type: normal
original: "37"
---

$$
\begin{array}{c|cccc}
Y\backslash X & x_1 & x_2 & \cdots & x_i \\
\hline
y_1 & p_{11} & p_{21} & \cdots & p_{i1} \\
y_2 & p_{12} & p_{22} & \cdots & p_{i2} \\
y_j & p_{1j} & p_{2j} & \cdots & p_{ij}
\end{array}
$$

:::fragment
:::card 按列求和得到 X
$$P\{X=x_i\}=\sum_{j=1}^{\infty}p_{ij}$$
:::
:::

:::fragment
:::card 按行求和得到 Y
$$P\{Y=y_j\}=\sum_{i=1}^{\infty}p_{ij}$$
:::
:::

<!-- slide -->
---
id: ch3-038
title: 离散型边缘分布函数
type: normal
original: "38"
---

$$F_X(x)=F(x,+\infty)=\sum_{x_i\le x}\sum_{j=1}^{\infty}p_{ij}$$

:::fragment
$$F_Y(y)=F(+\infty,y)=\sum_{y_j\le y}\sum_{i=1}^{\infty}p_{ij}$$
:::

:::fragment
:::note
先把另一个变量的所有取值求和，再累加到指定的阈值。
:::
:::

<!-- slide -->
---
id: ch3-039
title: 例 1 · 求边缘分布律
type: normal
original: "39"
---

已知下列联合分布律，求其边缘分布律。

:::fragment
$$
\def\arraystretch{1.4}
\begin{array}{c|cc}
Y\backslash X & 0 & 1 \\
\hline
0 & \dfrac{16}{49} & \dfrac{12}{49} \\[0.65em]
1 & \dfrac{12}{49} & \dfrac9{49}
\end{array}
$$
:::

<!-- slide -->
---
id: ch3-040
title: 例 1 · 求和与结论
type: normal
original: "40"
---

$$
\def\arraystretch{1.4}
\begin{array}{c|cc|c}
Y\backslash X & 0 & 1 & P\{Y=y\} \\
\hline
0 & \dfrac{16}{49} & \dfrac{12}{49} & \dfrac47 \\[0.65em]
1 & \dfrac{12}{49} & \dfrac9{49} & \dfrac37 \\[0.65em]
\hline
P\{X=x\} & \dfrac47 & \dfrac37 & 1
\end{array}
$$

:::fragment
:::note
联合分布可以确定边缘分布；一般情况下，仅由边缘分布不能唯一确定联合分布。
:::
:::

<!-- slide -->
---
id: ch3-041
title: 例 2 · 因子个数的联合分布
type: normal
original: "41"
---

整数 $N$ 等可能地在 $1,2,\ldots,10$ 中取值。$D=D(N)$ 是能整除 $N$ 的正整数个数，$F=F(N)$ 是能整除 $N$ 的素数个数。求 $D,F$ 的联合分布律与边缘分布律。

:::fragment
$$
\begin{array}{c|cccccccccc}
N & 1 & 2 & 3 & 4 & 5 & 6 & 7 & 8 & 9 & 10 \\
\hline
D & 1 & 2 & 2 & 3 & 2 & 4 & 2 & 4 & 3 & 4 \\
F & 0 & 1 & 1 & 1 & 1 & 2 & 1 & 1 & 1 & 2
\end{array}
$$
:::

:::fragment
:::note
每个样本点的概率均为 $1/10$。
:::
:::

<!-- slide -->
---
id: ch3-042
title: 例 2 · 联合分布与边缘分布
type: normal
original: "42"
---

$$
\def\arraystretch{1.4}
\begin{array}{c|cccc|c}
F\backslash D & 1 & 2 & 3 & 4 & P\{F=j\} \\
\hline
0 & \dfrac1{10} & 0 & 0 & 0 & \dfrac1{10} \\[0.65em]
1 & 0 & \dfrac4{10} & \dfrac2{10} & \dfrac1{10} & \dfrac7{10} \\[0.65em]
2 & 0 & 0 & 0 & \dfrac2{10} & \dfrac2{10} \\[0.65em]
\hline
P\{D=i\} & \dfrac1{10} & \dfrac4{10} & \dfrac2{10} & \dfrac3{10} & 1
\end{array}
$$

:::fragment
:::note
底行是 $D$ 的边缘分布律，右列是 $F$ 的边缘分布律。
:::
:::

<!-- slide -->
---
id: ch3-043
title: 连续型随机变量的边缘密度 · X
type: normal
original: "43"
---

设 $(X,Y)$ 的联合概率密度为 $f(x,y)$，则

:::fragment
$$F_X(x)=F(x,+\infty)=\int_{-\infty}^{x}\left[\int_{-\infty}^{+\infty}f(u,y)\,\mathrm dy\right]\mathrm du$$
:::

:::fragment
:::card 关于 X 的边缘概率密度
$$f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\,\mathrm dy$$
:::
:::

<!-- slide -->
---
id: ch3-044
title: 连续型随机变量的边缘密度 · Y
type: normal
original: "44"
---

$$F_Y(y)=F(+\infty,y)=\int_{-\infty}^{y}\left[\int_{-\infty}^{+\infty}f(x,v)\,\mathrm dx\right]\mathrm dv$$

:::fragment
:::card 关于 Y 的边缘概率密度
$$f_Y(y)=\int_{-\infty}^{+\infty}f(x,y)\,\mathrm dx$$
:::
:::

:::fragment
:::note
对另一个变量在整个取值范围内积分。
:::
:::

<!-- slide -->
---
id: ch3-045
title: 例 3 · 曲线之间的联合密度
type: normal
original: "45"
---

$$f(x,y)=\begin{cases}6,&x^2\le y\le x,\\0,&\text{otherwise}.\end{cases}$$

:::fragment
:::raw
<p>求边缘密度 $f_X(x)$、$f_Y(y)$。</p><div class="diagram" data-diagram="parabola"></div>
:::
:::

:::fragment
:::card 解 · 固定 x
$$f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\,\mathrm dy=\int_{x^2}^{x}6\,\mathrm dy=6(x-x^2),\quad0\le x\le1$$
:::
:::

<!-- slide -->
---
id: ch3-046
title: 例 3 · X 的边缘密度
type: normal
original: "46"
---

当 $x<0$ 或 $x>1$ 时，积分截面为空，$f_X(x)=0$。

:::fragment
$$f_X(x)=\begin{cases}6(x-x^2),&0\le x\le1,\\0,&\text{otherwise}.\end{cases}$$
:::

:::fragment
![parabola 示意图](images/parabola.svg)
:::

<!-- slide -->
---
id: ch3-047
title: 例 3 · Y 的边缘密度
type: normal
original: "47"
---

固定 $0\le y\le1$，积分区间为 $y\le x\le\sqrt y$。

:::fragment
$$f_Y(y)=\int_y^{\sqrt y}6\,\mathrm dx=6(\sqrt y-y)$$
:::

:::fragment
$$f_Y(y)=\begin{cases}6(\sqrt y-y),&0\le y\le1,\\0,&\text{otherwise}.\end{cases}$$
:::

:::fragment
:::note
积分限应由支持区域确定，而不是直接沿用另一变量的积分限。
:::
:::

<!-- slide -->
---
id: ch3-048
title: 例 4 · 二维正态分布
type: normal
original: "48"
---

设 $(X,Y)$ 的联合概率密度为

:::fragment
$$\begin{aligned}f(x,y)&=\frac{1}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}\\&\quad\cdot\exp\!\left\{-\frac{1}{2(1-\rho^2)}\left[\frac{(x-\mu_1)^2}{\sigma_1^2}-2\rho\frac{(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}+\frac{(y-\mu_2)^2}{\sigma_2^2}\right]\right\}.\end{aligned}$$
:::

:::fragment
其中 $x,y\in\mathbb R$，$\mu_1,\mu_2,\sigma_1,\sigma_2,\rho$ 为常数，且 $\sigma_1>0$、$\sigma_2>0$、$-1<\rho<1$。
:::

:::fragment
:::note
求两个边缘概率密度。
:::
:::

<!-- slide -->
---
id: ch3-049
title: 例 4 · 配方求边缘密度
type: normal
original: "49"
---

$$f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\,\mathrm dy$$

:::fragment
$$\begin{aligned}&\frac{(y-\mu_2)^2}{\sigma_2^2}-2\rho\frac{(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}\\&=\left[\frac{y-\mu_2}{\sigma_2}-\rho\frac{x-\mu_1}{\sigma_1}\right]^2-\rho^2\frac{(x-\mu_1)^2}{\sigma_1^2}.\end{aligned}$$
:::

:::fragment
$$f_X(x)=\frac{e^{-\frac{(x-\mu_1)^2}{2\sigma_1^2}}}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}\int_{-\infty}^{+\infty}\exp\!\left\{-\frac{\left[\frac{y-\mu_2}{\sigma_2}-\rho\frac{x-\mu_1}{\sigma_1}\right]^2}{2(1-\rho^2)}\right\}\mathrm dy$$
:::

<!-- slide -->
---
id: ch3-050
title: 例 4 · 换元积分
type: normal
original: 49（续）
---

$$t=\frac{1}{\sqrt{1-\rho^2}}\left(\frac{y-\mu_2}{\sigma_2}-\rho\frac{x-\mu_1}{\sigma_1}\right)$$

:::fragment
$$\mathrm dy=\sigma_2\sqrt{1-\rho^2}\,\mathrm dt$$
:::

:::fragment
$$f_X(x)=\frac1{2\pi\sigma_1}e^{-\frac{(x-\mu_1)^2}{2\sigma_1^2}}\int_{-\infty}^{+\infty}e^{-t^2/2}\,\mathrm dt$$
:::

:::fragment
$$\int_{-\infty}^{+\infty}e^{-t^2/2}\,\mathrm dt=\sqrt{2\pi}$$
:::

<!-- slide -->
---
id: ch3-051
title: 二维正态分布的边缘分布
type: normal
original: "50"
---

$$f_X(x)=\frac1{\sqrt{2\pi}\sigma_1}\exp\!\left[-\frac{(x-\mu_1)^2}{2\sigma_1^2}\right],\quad x\in\mathbb R$$

:::fragment
$$f_Y(y)=\frac1{\sqrt{2\pi}\sigma_2}\exp\!\left[-\frac{(y-\mu_2)^2}{2\sigma_2^2}\right],\quad y\in\mathbb R$$
:::

:::fragment
:::note
两个边缘分布都是一维正态分布，并且均不依赖于参数 $\rho$。
:::
:::

<!-- slide -->
---
id: ch3-052
title: 补充 · 误差函数
type: normal
original: "51"
---

:::card 定义
$$\operatorname{erf}(x)=\frac2{\sqrt\pi}\int_0^x e^{-t^2}\,\mathrm dt$$<p>描述从 $0$ 到 $x$ 的高斯曲线下的面积比例。</p>
:::

:::fragment
$$\operatorname{erf}(-x)=-\operatorname{erf}(x),\quad\operatorname{erf}(0)=0,\quad\operatorname{erf}(\pm\infty)=\pm1$$
:::

:::fragment
$$\frac{\mathrm d}{\mathrm dx}\operatorname{erf}(x)=\frac2{\sqrt\pi}e^{-x^2}$$
:::

:::fragment
$$\operatorname{erf}(1)\approx0.8427,\qquad\operatorname{erf}(2)\approx0.9953$$
:::

<!-- slide -->
---
id: ch3-053
title: 思考 · 边缘正态，联合也正态吗？
type: question
original: "52"
---

:::card 请同学们思考
边缘分布均为正态分布的随机变量，其联合分布一定是二维正态分布吗？
:::

:::fragment
:::note
**不一定。**
:::
:::

<!-- slide -->
---
id: ch3-054
title: 反例 · 两个正态边缘
type: normal
original: "53"
---

$$f(x,y)=\frac1{2\pi}e^{-(x^2+y^2)/2}(1+\sin x\sin y),\quad x,y\in\mathbb R$$

:::fragment
这是一个非负、归一化的联合密度，但不是二维正态密度。
:::

:::fragment
$$f_X(x)=\frac1{\sqrt{2\pi}}e^{-x^2/2},\qquad f_Y(y)=\frac1{\sqrt{2\pi}}e^{-y^2/2}$$
:::

:::fragment
:::note
两个边缘均为标准正态分布，却不能推出联合分布为二维正态分布。
:::
:::

<!-- slide -->
---
id: ch3-055
title: 反例的推导 · X 的边缘密度
type: normal
original: "54"
---

$$\begin{aligned}f_X(x)&=\int_{-\infty}^{+\infty}f(x,y)\,\mathrm dy\\&=\frac1{2\pi}e^{-x^2/2}\left[\int_{-\infty}^{+\infty}e^{-y^2/2}\,\mathrm dy+\sin x\int_{-\infty}^{+\infty}e^{-y^2/2}\sin y\,\mathrm dy\right].\end{aligned}$$

:::fragment
:::card 两个积分
$$\int_{-\infty}^{+\infty}e^{-y^2/2}\,\mathrm dy=\sqrt{2\pi},\qquad\int_{-\infty}^{+\infty}e^{-y^2/2}\sin y\,\mathrm dy=0$$<p>后一个被积函数是奇函数。</p>
:::
:::

:::fragment
$$f_X(x)=\frac1{\sqrt{2\pi}}e^{-x^2/2}$$
:::

<!-- slide -->
---
id: ch3-056
title: 反例的推导 · Y 的边缘密度
type: normal
original: 54（续）
---

$$\begin{aligned}f_Y(y)&=\int_{-\infty}^{+\infty}f(x,y)\,\mathrm dx\\&=\frac1{2\pi}e^{-y^2/2}\left[\sqrt{2\pi}+\sin y\int_{-\infty}^{+\infty}e^{-x^2/2}\sin x\,\mathrm dx\right]\\&=\frac1{\sqrt{2\pi}}e^{-y^2/2}.\end{aligned}$$

:::fragment
:::note
由于存在附加因子 $1+\sin x\sin y$，联合密度不是二维正态密度；但 $X\sim N(0,1)$、$Y\sim N(0,1)$。
:::
:::

<!-- slide -->
---
id: ch3-057
title: 第二节小结
type: normal
original: "55"
---

:::card 关于 X
$$F_X(x)=F(x,+\infty)=\int_{-\infty}^{x}f_X(u)\,\mathrm du,\qquad f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\,\mathrm dy$$
:::

:::fragment
:::card 关于 Y
$$F_Y(y)=F(+\infty,y)=\int_{-\infty}^{y}f_Y(v)\,\mathrm dv,\qquad f_Y(y)=\int_{-\infty}^{+\infty}f(x,y)\,\mathrm dx$$
:::
:::

:::fragment
:::note
联合分布确定边缘分布；边缘分布通常不能唯一确定联合分布。
:::
:::
