<!-- slide -->
---
id: ch3-003
title: 二维随机变量
type: section
original: "3"
---

:::card 01
二维随机变量及其分布函数
:::

:::fragment
:::card 02
二维离散型随机变量
:::
:::

:::fragment
:::card 03
二维连续型随机变量
:::
:::

<!-- slide -->
---
id: ch3-004
title: 二维随机变量的定义
type: normal
original: "4"
---

设 $E$ 是一个随机试验，样本空间为 $S=\{e\}$。$X=X(e)$ 和 $Y=Y(e)$ 是定义在 $S$ 上的随机变量。

:::fragment
:::note
由它们构成的向量 $(X,Y)$ 称为**二维随机向量**或**二维随机变量**。
:::
:::

:::fragment
![mapping 示意图](images/mapping.svg)
:::

<!-- slide -->
---
id: ch3-005
title: 联合分布函数
type: normal
original: "6"
---

设 $(X,Y)$ 是二维随机变量。对于任意实数 $x,y$，二元函数

:::fragment
$$F(x,y)=P\{(X\le x)\cap(Y\le y)\}=P\{X\le x,Y\le y\}$$
:::

:::fragment
:::note
称为 $(X,Y)$ 的分布函数，也称为随机变量 $X$ 和 $Y$ 的**联合分布函数**。
:::
:::

<!-- slide -->
---
id: ch3-006
title: 分布函数的几何含义
type: normal
original: "7"
---

$F(x,y)$ 的函数值，就是随机点落在下图所示区域内的概率。

:::fragment
![cdf 示意图](images/cdf.svg)
:::

:::fragment
:::note
区域包含边界：$$(-\infty,x]\times(-\infty,y]$$
:::
:::

<!-- slide -->
---
id: ch3-007
title: 分布函数的性质 · 单调性与界限
type: normal
original: "8"
---

:::card 1 · 对每个变量分别不减
$$\begin{aligned}x_2>x_1&\implies F(x_2,y)\ge F(x_1,y),\\y_2>y_1&\implies F(x,y_2)\ge F(x,y_1).\end{aligned}$$
:::

:::fragment
:::card 2 · 取值范围
$$0\le F(x,y)\le 1$$
:::
:::

:::fragment
$$\begin{aligned}F(-\infty,y)&=\lim_{x\to-\infty}F(x,y)=0,\\F(x,-\infty)&=\lim_{y\to-\infty}F(x,y)=0.\end{aligned}$$
:::

<!-- slide -->
---
id: ch3-008
title: 分布函数的性质 · 连续性与矩形概率
type: normal
original: "9"
---

$$\lim_{\substack{x\to-\infty\\y\to-\infty}}F(x,y)=0,\qquad\lim_{\substack{x\to+\infty\\y\to+\infty}}F(x,y)=1$$

:::fragment
:::card 3 · 分别右连续
$$F(x,y)=F(x+0,y)=F(x,y+0)$$
:::
:::

:::fragment
:::card 4 · 矩形增量非负
<p>对于 $x_1 < x_2$，$y_1 < y_2$：</p>$$F(x_2,y_2)-F(x_2,y_1)-F(x_1,y_2)+F(x_1,y_1)\ge0$$
:::
:::

<!-- slide -->
---
id: ch3-009
title: 证明：矩形增量就是概率
type: normal
original: "10"
---

$$
\begin{aligned}
P\{x_1 < X \le x_2, \, y_1 < Y \le y_2\} 
&= P\{X \le x_2, \, y_1 < Y \le y_2\} - P\{X \le x_1, \, y_1 < Y \le y_2\}\\
&= P\{X \le x_2, Y \le y_2\} - P\{X \le x_2, Y \le y_1\} \\
&\quad - P\{X \le x_1, Y \le y_2\} + P\{X \le x_1, Y \le y_1\} \\[1ex]
&= F(x_2, y_2) - F(x_2, y_1) - F(x_1, y_2) + F(x_1, y_1) \\
&\ge 0.
\end{aligned}
$$

:::fragment
:::note
非负性来自事件的概率非负。
:::
:::

<!-- slide -->
---
id: ch3-010
title: 二维离散型随机变量
type: normal
original: "11"
---

若二维随机变量 $(X,Y)$ 所取的可能值是**有限对**或**无限可列多对**，则称 $(X,Y)$ 为二维离散型随机变量。

:::fragment
:::note
描述它的分布，需要给出每一对可能取值的概率。
:::
:::

<!-- slide -->
---
id: ch3-011
title: 联合分布律
type: normal
original: "12"
---

设二维离散型随机变量 $(X,Y)$ 的所有可能取值为 $(x_i,y_j)$，$i,j=1,2,\ldots$。记

:::fragment
$$P\{X=x_i,Y=y_j\}=p_{ij},\qquad i,j=1,2,\ldots$$
:::

:::fragment
:::note
称为 $(X,Y)$ 的分布律，或 $X$ 和 $Y$ 的联合分布律。
:::
:::

:::fragment
$$p_{ij}\ge0,\qquad\sum_{i=1}^{\infty}\sum_{j=1}^{\infty}p_{ij}=1$$
:::

<!-- slide -->
---
id: ch3-012
title: 联合分布律的表格表示
type: normal
original: "13"
---

列对应 $X$ 的取值，行对应 $Y$ 的取值。

:::fragment
$$
\begin{array}{c|ccccc}
Y\backslash X & x_1 & x_2 & \cdots & x_i & \cdots \\
\hline
y_1 & p_{11} & p_{21} & \cdots & p_{i1} & \cdots \\
y_2 & p_{12} & p_{22} & \cdots & p_{i2} & \cdots \\
\vdots & \vdots & \vdots & \ddots & \vdots & {} \\
y_j & p_{1j} & p_{2j} & \cdots & p_{ij} & \cdots
\end{array}
$$
:::

:::fragment
:::note
表中每个数都是一对取值的联合概率。
:::
:::

<!-- slide -->
---
id: ch3-013
title: 例 1 · 分两步随机取整数
type: normal
original: "14"
---

随机变量 $X$ 在 $1,2,3,4$ 中等可能地取值。当 $X=i$ 时，$Y$ 在 $1,\ldots,i$ 中等可能地取一个整数。求 $(X,Y)$ 的分布律。

:::fragment
:::card 解 · 乘法公式
$$\begin{aligned}P\{X=i,Y=j\}&=P\{Y=j\mid X=i\}P\{X=i\}\\&=\frac1i\cdot\frac14,\quad i=1,2,3,4,\quad j=1,\ldots,i.\end{aligned}$$
:::
:::

:::fragment
:::note
只有 $j\le i$ 的位置具有非零概率。
:::
:::

<!-- slide -->
---
id: ch3-014
title: 例 1 · 联合分布表
type: normal
original: "15"
---

$$
\def\arraystretch{1.4}
\begin{array}{c|cccc}
Y\backslash X & 1 & 2 & 3 & 4 \\
\hline
1 & \dfrac14 & \dfrac18 & \dfrac1{12} & \dfrac1{16} \\[0.65em]
2 & 0 & \dfrac18 & \dfrac1{12} & \dfrac1{16} \\[0.65em]
3 & 0 & 0 & \dfrac1{12} & \dfrac1{16} \\[0.65em]
4 & 0 & 0 & 0 & \dfrac1{16}
\end{array}
$$

:::fragment
:::note
各列分别对应先取到 $X=1,2,3,4$ 的情况。所有表项的和等于 $1$。
:::
:::

<!-- slide -->
---
id: ch3-015
title: 例 2 · 随机抽取圆珠笔
type: normal
original: "16"
---

盒子中有 $3$ 支蓝笔、$2$ 支红笔、$3$ 支绿笔，随机抽取两支。以 $X,Y$ 分别表示抽出的蓝笔数和红笔数，求 $(X,Y)$ 的分布律。

:::fragment
:::card 解 · 可能取值
$$(0,0),\ (0,1),\ (1,0),\ (1,1),\ (0,2),\ (2,0)$$
:::
:::

:::fragment
$$P\{X=i,Y=j\}=\frac{\binom3i\binom2j\binom3{2-i-j}}{\binom82},\quad i,j\ge0,\quad i+j\le2$$
:::

<!-- slide -->
---
id: ch3-016
title: 例 2 · 计算联合概率（1）
type: normal
original: 16（续）
---

$$P\{X=0,Y=0\}=\frac{\binom30\binom20\binom32}{\binom82}=\frac3{28}$$

:::fragment
$$P\{X=0,Y=1\}=\frac{\binom30\binom21\binom31}{\binom82}=\frac3{14}$$
:::

:::fragment
:::note
分母是从 $8$ 支笔中选两支的总方式数；分子按蓝、红、绿分别计数。
:::
:::

<!-- slide -->
---
id: ch3-017
title: 例 2 · 计算联合概率（2）
type: normal
original: "17"
---

$$\begin{aligned}P\{X=1,Y=1\}&=\frac{\binom31\binom21\binom30}{\binom82}=\frac3{14},\\P\{X=0,Y=2\}&=\frac{\binom30\binom22\binom30}{\binom82}=\frac1{28},\\P\{X=1,Y=0\}&=\frac{\binom31\binom20\binom31}{\binom82}=\frac9{28},\\P\{X=2,Y=0\}&=\frac{\binom32\binom20\binom30}{\binom82}=\frac3{28}.\end{aligned}$$

<!-- slide -->
---
id: ch3-018
title: 例 2 · 联合分布表
type: normal
original: "18"
---

$$
\def\arraystretch{1.4}
\begin{array}{c|ccc}
Y\backslash X & 0 & 1 & 2 \\
\hline
0 & \dfrac3{28} & \dfrac9{28} & \dfrac3{28} \\[0.65em]
1 & \dfrac3{14} & \dfrac3{14} & 0 \\[0.65em]
2 & \dfrac1{28} & 0 & 0
\end{array}
$$

:::fragment
:::note
不可能取到的组合，其联合概率为 $0$。
:::
:::

<!-- slide -->
---
id: ch3-019
title: 例 3 · 不放回取球
type: normal
original: "19"
---

袋中有三个球，分别标有数字 $1,2,2$。等可能地取一个球，不放回，再取一个。以 $X,Y$ 分别记两次取到的数字，求**联合分布律**与**分布函数**。

:::fragment
:::card 解 · 可能取值
$$(1,2),\ (2,1),\ (2,2)$$
:::
:::

:::fragment
$$\begin{aligned}P\{X=1,Y=2\}&=\frac13\cdot\frac22=\frac13,\\P\{X=2,Y=1\}&=\frac23\cdot\frac12=\frac13,\\P\{X=2,Y=2\}&=\frac23\cdot\frac12=\frac13.\end{aligned}$$
:::

<!-- slide -->
---
id: ch3-020
title: 例 3 · 联合分布律
type: normal
original: "20"
---

$$p_{11}=0,\qquad p_{12}=p_{21}=p_{22}=\frac13$$

:::fragment
$$
\def\arraystretch{1.4}
\begin{array}{c|cc}
Y\backslash X & 1 & 2 \\
\hline
1 & 0 & \dfrac13 \\[0.65em]
2 & \dfrac13 & \dfrac13
\end{array}
$$
:::

:::fragment
:::note
接下来把左下方区域内的点概率相加，求分布函数。
:::
:::

<!-- slide -->
---
id: ch3-021
title: 例 3 · 分区域求分布函数（1）
type: normal
original: "21"
---
:::columns
:::column
$$
\def\arraystretch{1.4}
\begin{array}{c|cc}
Y\backslash X & 1 & 2 \\
\hline
1 & 0 & \dfrac13 \\[0.65em]
2 & \dfrac13 & \dfrac13
\end{array}
$$

:::fragment
![discrete 示意图](images/discrete.svg)
:::
:::

:::column
:::fragment
:::card 情形 1
<p>当 $x<1$ 或 $y<1$ 时：</p>$$F(x,y)=P\{X\le x,Y\le y\}=0$$
:::
:::

:::fragment
:::card 情形 2
<p>当 $1\le x<2$、$1\le y<2$ 时：</p>$$F(x,y)=p_{11}=0$$
:::
:::

:::fragment
:::card 情形 3
<p>当 $1\le x<2$、$y\ge2$ 时：</p>$$F(x,y)=p_{11}+p_{12}=\frac13$$
:::
:::
:::

:::

<!-- slide -->
---
id: ch3-022
title: 例 3 · 分区域求分布函数（2）
type: normal
original: "22"
---

![discrete 示意图](images/discrete.svg)

:::fragment
:::card 情形 4
<p>当 $x\ge2$、$1\le y<2$ 时：</p>$$F(x,y)=p_{11}+p_{21}=\frac13$$
:::
:::

:::fragment
:::card 情形 5
<p>当 $x\ge2$、$y\ge2$ 时：</p>$$F(x,y)=p_{11}+p_{21}+p_{12}+p_{22}=1$$
:::
:::

<!-- slide -->
---
id: ch3-023
title: 例 3 · 分布函数
type: normal
original: "23"
---
:::columns
:::column
$$F(x,y)=\begin{cases}
0,&x<1\ \text{or}\ y<1,
\\0,&1\le x<2,\ 1\le y<2,
\\\frac13,&1\le x<2,\ y\ge2,
\\\frac13,&x\ge2,\ 1\le y<2,
\\1,&x\ge2,\ y\ge2.
\end{cases}$$
:::

:::column
:::raw
<div class="cdf-region" data-cdf-region>
  <div class="cdf-region-heading"><span>联合分布函数 · 区域探测</span><button type="button" data-cdf-points aria-pressed="true">隐藏概率点</button></div>
  <svg class="cdf-region-chart" viewBox="0 0 560 280" role="img" tabindex="0" aria-label="联合分布函数区域图。移动指针或使用方向键探测坐标，按 Shift 加方向键精细调整。"></svg>
  <div class="cdf-region-readout"><span data-cdf-coordinate></span><strong data-cdf-value></strong></div>
  <div class="cdf-region-presets" aria-label="典型区域测试"><span>区域</span><button type="button" data-cdf-sample="0.5,0.5">(0.5, 0.5)</button><button type="button" data-cdf-sample="1.5,1.5">(1.5, 1.5)</button><button type="button" data-cdf-sample="1.5,2.5">(1.5, 2.5)</button><button type="button" data-cdf-sample="2.5,1.5">(2.5, 1.5)</button><button type="button" data-cdf-sample="2.5,2.5">(2.5, 2.5)</button></div>
  <div class="cdf-region-presets" aria-label="边界测试"><span>边界</span><button type="button" data-cdf-sample="1,1">(1, 1)</button><button type="button" data-cdf-sample="1,2">(1, 2)</button><button type="button" data-cdf-sample="2,1">(2, 1)</button><button type="button" data-cdf-sample="2,2">(2, 2)</button><span class="cdf-region-point-key">● 每个实心点 p = 1/3</span></div>
  <div class="cdf-region-help">移动 / 触摸探测 · 方向键微调 · 边界按 ≤ 计入</div>
</div>
:::
:::
:::

:::fragment
:::note
取值为 $\frac13$ 的两种情形都只包含一个非零概率点。
:::
:::

<!-- slide -->
---
id: ch3-024
title: 离散型联合分布函数
type: normal
original: "24"
---

二维离散型随机变量 $(X,Y)$ 的分布函数可归纳为

:::fragment
$$F(x,y)=\sum_{x_i\le x}\sum_{y_j\le y}p_{ij}$$
:::

:::fragment
:::note
对所有满足 $x_i\le x$、$y_j\le y$ 的 $i,j$ 求和。
:::
:::

<!-- slide -->
---
id: ch3-025
title: 二维连续型随机变量
type: normal
original: "25"
---

对于 $(X,Y)$ 的分布函数 $F(x,y)$，如果存在非负可积函数 $f(x,y)$，使对任意 $x,y$ 都有

:::fragment
$$F(x,y)=\int_{-\infty}^{y}\int_{-\infty}^{x}f(u,v)\,\mathrm du\,\mathrm dv$$
:::

:::fragment
:::note
则称 $(X,Y)$ 为二维连续型随机变量，$f(x,y)$ 为其**联合概率密度**。
:::
:::

<!-- slide -->
---
id: ch3-026
title: 联合概率密度的性质
type: normal
original: "26"
---

:::card 1 · 非负性
$$f(x,y)\ge0$$
:::

:::fragment
:::card 2 · 归一化
$$\int_{-\infty}^{+\infty}\int_{-\infty}^{+\infty}f(x,y)\,\mathrm dx\,\mathrm dy=1$$
:::
:::

:::fragment
:::card 3 · 区域概率
$$P\{(X,Y)\in G\}=\iint_G f(x,y)\,\mathrm dx\,\mathrm dy$$
:::
:::

:::fragment
:::card 4 · 密度与分布函数
<p>若 $f$ 在 $(x,y)$ 连续，则</p>$$\frac{\partial^2 F(x,y)}{\partial x\,\partial y}=f(x,y).$$
:::
:::

<!-- slide -->
---
id: ch3-027
title: 概率密度的几何含义
type: normal
original: "27"
---

几何上，$z=f(x,y)$ 表示空间中的一个曲面。

:::fragment
:::card 总体积为 1
$$\iint_{\mathbb R^2}f(x,y)\,\mathrm dx\,\mathrm dy=1$$<p>曲面与平面之间的全部体积等于 $1$。</p>
:::
:::

:::fragment
:::card 区域上的体积就是概率
$$P\{(X,Y)\in G\}=\iint_Gf(x,y)\,\mathrm dx\,\mathrm dy$$<p>以 $G$ 为底、以曲面 $z=f(x,y)$ 为顶面的柱体，其体积等于上述概率。</p>
:::
:::

<!-- slide -->
---
id: ch3-028
title: 例 4 · 由密度求分布函数与概率
type: normal
original: "28"
---

$$f(x,y)=\begin{cases}2e^{-(2x+y)},&x>0,\ y>0,\\0,&\text{otherwise}.\end{cases}$$

:::fragment
:::card 问题
<p>（1）求分布函数 $F(x,y)$。</p><p>（2）求概率 $P\{Y\le X\}$。</p>
:::
:::

<!-- slide -->
---
id: ch3-029
title: 例 4 · 求联合分布函数
type: normal
original: "29"
---

$$F(x,y)=\int_{-\infty}^{y}\int_{-\infty}^{x}f(u,v)\,\mathrm du\,\mathrm dv$$

:::fragment
$$F(x,y)=\int_0^y\int_0^x2e^{-(2u+v)}\,\mathrm du\,\mathrm dv,\quad x>0,\ y>0$$
:::

:::fragment
$$F(x,y)=\begin{cases}(1-e^{-2x})(1-e^{-y}),&x>0,\ y>0,\\0,&\text{otherwise}.\end{cases}$$
:::

<!-- slide -->
---
id: ch3-030
title: 例 4 · 求区域概率
type: normal
original: "30"
---

把 $(X,Y)$ 看作平面随机点的坐标，事件 $Y\le X$ 对应第一象限中直线下方的区域 $G$。

![区域G](images/triangle.svg)

:::fragment
$$\begin{aligned}P\{Y\le X\}&=\iint_Gf(x,y)\,\mathrm dx\,\mathrm dy\\&=\int_0^{+\infty}\int_y^{+\infty}2e^{-(2x+y)}\,\mathrm dx\,\mathrm dy=\frac13.\end{aligned}$$
:::

<!-- slide -->
---
id: ch3-031
title: 推广：n 维随机变量
type: normal
original: "31"
---

设 $E$ 是随机试验，样本空间为 $S=\{e\}$，$X_1=X_1(e),\ldots,X_n=X_n(e)$ 都是定义在 $S$ 上的随机变量。

:::fragment
:::note
它们构成的向量 $(X_1,\ldots,X_n)$ 称为 **$n$ 维随机向量**或 **$n$ 维随机变量**。
:::
:::

:::fragment
对于任意 $n$ 个实数 $x_1,\ldots,x_n$，其联合分布函数为
:::

:::fragment
$$F(x_1,\ldots,x_n)=P\{X_1\le x_1,\ldots,X_n\le x_n\}$$
:::

<!-- slide -->
---
id: ch3-032
title: 第一节小结
type: normal
original: "32"
---

:::card 联合分布函数
$$F(x,y)=P\{X\le x,Y\le y\}$$
:::

:::fragment
:::card 离散型 · 分布律与分布函数
$$P\{X=x_i,Y=y_j\}=p_{ij},\qquad F(x,y)=\sum_{x_i\le x}\sum_{y_j\le y}p_{ij}$$
:::
:::

:::fragment
:::card 连续型 · 联合概率密度
$$F(x,y)=\int_{-\infty}^{y}\int_{-\infty}^{x}f(u,v)\,\mathrm du\,\mathrm dv$$
:::
:::
