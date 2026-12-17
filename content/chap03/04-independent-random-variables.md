<!-- slide -->
---
id: ch3-079
title: 相互独立的随机变量
type: section
original: "75"
---

:::card 01
随机变量的相互独立性
:::

:::fragment
:::card 02
二维随机变量的推广
:::
:::

:::fragment
:::card 03
小结
:::
:::

<!-- slide -->
---
id: ch3-080
title: 相互独立性的定义
type: normal
original: "76"
---

设联合分布函数为 $F(x,y)$，两个边缘分布函数为 $F_X(x)$、$F_Y(y)$。若对所有 $x,y$ 都有

:::fragment
$$P\{X\le x,Y\le y\}=P\{X\le x\}\,P\{Y\le y\}$$
:::

:::fragment
$$F(x,y)=F_X(x)F_Y(y)$$
:::

:::fragment
:::note
则称随机变量 $X$ 和 $Y$ **相互独立**。
:::
:::

<!-- slide -->
---
id: ch3-081
title: 离散型随机变量的独立性判别
type: normal
original: "77"
---

设联合分布律为 $P\{X=x_i,Y=y_j\}=p_{ij}$，$i,j=1,2,\ldots$。

:::fragment
$$X\perp Y\quad\Longleftrightarrow\quad P\{X=x_i,Y=y_j\}=P\{X=x_i\}P\{Y=y_j\}\quad\text{for all }i,j$$
:::

:::fragment
$$p_{ij}=p_{i\cdot}\,p_{\cdot j}$$
:::

:::fragment
:::note
每个联合概率都等于相应的两个边缘概率之积。
:::
:::

<!-- slide -->
---
id: ch3-082
title: 连续型独立性与函数的独立性
type: normal
original: "78"
---

:::card 连续型判别
$$X\perp Y\quad\Longleftrightarrow\quad f(x,y)=f_X(x)f_Y(y)\quad\text{a.e.}$$

<p>a.e.: almost everywhere. 几乎处处相等的意思。

在平面上除了面积为0的集合以外，处处成立。</p>
:::

:::fragment
:::card 独立变量的函数
<p>若 $X$ 与 $Y$ 相互独立，则 $h(X)$ 与 $g(Y)$ 也相互独立（函数取值为随机变量时）。</p>
:::
:::

<!-- slide -->
---
id: ch3-083
title: 例 1 · 分布律中的未知参数
type: normal
original: "79"
---

已知 $(X,Y)$ 的联合分布律：

:::fragment
$$
\def\arraystretch{1.4}
\begin{array}{c|cccccc}
(X,Y) & (1,1) & (1,2) & (1,3) & (2,1) & (2,2) & (2,3) \\
\hline
p_{ij} & \dfrac16 & \dfrac19 & \dfrac1{18} & \dfrac13 & \alpha & \beta
\end{array}
$$
:::

:::fragment
:::card 问题
（1）求 $\alpha,\beta$ 应满足的条件。<br>（2）若 $X,Y$ 相互独立，求 $\alpha,\beta$ 的值。
:::
:::

<!-- slide -->
---
id: ch3-084
title: 例 1 · 非负性与归一化
type: normal
original: "80"
---

$$
\def\arraystretch{1.4}
\begin{array}{c|ccc|c}
X\backslash Y & 1 & 2 & 3 & p_{i\cdot} \\
\hline
1 & \dfrac16 & \dfrac19 & \dfrac1{18} & \dfrac13 \\[0.65em]
2 & \dfrac13 & \alpha & \beta & \dfrac13+\alpha+\beta \\[0.65em]
\hline
p_{\cdot j} & \dfrac12 & \dfrac19+\alpha & \dfrac1{18}+\beta & \dfrac23+\alpha+\beta
\end{array}
$$

:::fragment
$$\alpha\ge0,\qquad\beta\ge0,\qquad\frac23+\alpha+\beta=1$$
:::

:::fragment
:::note
因此 $\alpha\ge0$、$\beta\ge0$，且 $\alpha+\beta=1/3$。
:::
:::

<!-- slide -->
---
id: ch3-085
title: 例 1 · 利用独立性求参数
type: normal
original: "81"
---

$$p_{ij}=p_{i\cdot}p_{\cdot j},\qquad i=1,2,\quad j=1,2,3$$

:::fragment
$$p_{12}=p_{1\cdot}p_{\cdot2}\quad\Longrightarrow\quad\frac19=\frac13\left(\frac19+\alpha\right)\quad\Longrightarrow\quad\alpha=\frac29$$
:::

:::fragment
$$\alpha+\beta=\frac13\quad\Longrightarrow\quad\beta=\frac19$$
:::

:::fragment
:::note
代入后，各个表项均满足联合概率等于边缘概率之积。
:::
:::

<!-- slide -->
---
id: ch3-086
title: 例 2 · 独立的正态与均匀变量
type: normal
original: "82"
---

设 $X,Y$ 相互独立，$X\sim N(a,\sigma^2)$，$Y$ 在 $[-b,b]$ 上服从均匀分布，其中 $\sigma>0$、$b>0$。求 $(X,Y)$ 的联合概率密度。

:::fragment
$$f(x,y)=f_X(x)f_Y(y)$$
:::

:::fragment
$$f_X(x)=\frac1{\sqrt{2\pi}\sigma}e^{-\frac{(x-a)^2}{2\sigma^2}},\quad x\in\mathbb R$$
:::

<!-- slide -->
---
id: ch3-087
title: 例 2 · 写出联合概率密度
type: normal
original: "83"
---

$$f_Y(y)=\begin{cases}\frac1{2b},&-b\le y\le b,\\0,&\text{otherwise}.\end{cases}$$

:::fragment
$$f(x,y)=\begin{cases}\frac1{2b\sqrt{2\pi}\sigma}e^{-\frac{(x-a)^2}{2\sigma^2}},&x\in\mathbb R,\ -b\le y\le b,\\0,&\text{otherwise}.\end{cases}$$
:::

:::fragment
:::note
联合密度的支持区域是两个边缘支持区域的直积。
:::
:::

<!-- slide -->
---
id: ch3-088
title: 例 3 · 由独立边缘得到联合分布
type: normal
original: "84"
---

设两个独立随机变量 $X,Y$ 的分布律如下，求 $(X,Y)$ 的联合分布律。

:::fragment
:::columns
:::column
$$
\begin{array}{c|cc}
X & 1 & 3 \\
\hline
P_X & 0.3 & 0.7
\end{array}
$$
:::
:::column
$$
\begin{array}{c|cc}
Y & 2 & 4 \\
\hline
P_Y & 0.6 & 0.4
\end{array}
$$
:::
:::
:::

:::fragment
$$\begin{aligned}P\{X=1,Y=2\}&=0.3\times0.6=0.18,\\P\{X=1,Y=4\}&=0.3\times0.4=0.12.\end{aligned}$$
:::

<!-- slide -->
---
id: ch3-089
title: 例 3 · 联合分布表
type: normal
original: "85"
---

$$\begin{aligned}P\{X=3,Y=2\}&=0.7\times0.6=0.42,\\P\{X=3,Y=4\}&=0.7\times0.4=0.28.\end{aligned}$$

:::fragment
$$
\begin{array}{c|cc}
X\backslash Y & 2 & 4 \\
\hline
1 & 0.18 & 0.12 \\
3 & 0.42 & 0.28
\end{array}
$$
:::

<!-- slide -->
---
id: ch3-090
title: 例 4 · 到达时间相差不超过 5 分钟
type: normal
original: "86"
---

负责人到达办公室的时间均匀分布在 $8$—$12$ 时，秘书到达的时间均匀分布在 $7$—$9$ 时。假设两人的到达时间相互独立。

:::fragment
:::card 问题
求两人到达办公室的时间相差不超过 $5$ 分钟的概率。
:::
:::

:::fragment
:::note
以小时为单位，$5$ 分钟等于 $1/12$ 小时。
:::
:::

<!-- slide -->
---
id: ch3-091
title: 例 4 · 先写出密度
type: normal
original: 86（续）
---

以 $X,Y$ 分别表示负责人和秘书到达的时刻。

:::fragment
$$f_X(x)=\begin{cases}\frac14,&8<x<12,\\0,&\text{otherwise},\end{cases}\qquad f_Y(y)=\begin{cases}\frac12,&7<y<9,\\0,&\text{otherwise}.\end{cases}$$
:::

:::fragment
:::note
由于 $X,Y$ 相互独立，联合密度等于两个边缘密度的乘积。
:::
:::

<!-- slide -->
---
id: ch3-092
title: 例 4 · 转化为平面区域面积
type: normal
original: "87"
---

$$f(x,y)=f_X(x)f_Y(y)=\begin{cases}\frac18,&8<x<12,\ 7<y<9,\\0,&\text{otherwise}.\end{cases}$$

:::fragment
$$P\{|X-Y|\le1/12\}=\iint_Gf(x,y)\,\mathrm dx\,\mathrm dy=\frac18\operatorname{Area}(G)$$
:::

:::fragment
![arrival 示意图](images/arrival.svg)
:::

<!-- slide -->
---
id: ch3-093
title: 例 4 · 计算区域面积
type: normal
original: "88"
---

$$\operatorname{Area}(G)=\frac12\left(\frac{13}{12}\right)^2-\frac12\left(\frac{11}{12}\right)^2=\frac16$$

:::fragment
$$P\{|X-Y|\le1/12\}=\frac18\times\frac16=\frac1{48}$$
:::

:::fragment
:::note
两人到达时间相差不超过 $5$ 分钟的概率为 $1/48$。
:::
:::

<!-- slide -->
---
id: ch3-094
title: n 维推广 · 联合分布函数
type: normal
original: "89"
---

$n$ 维随机变量 $(X_1,\ldots,X_n)$ 的分布函数为

:::fragment
$$F(x_1,\ldots,x_n)=P\{X_1\le x_1,\ldots,X_n\le x_n\}$$
:::

:::fragment
:::note
其中 $x_1,\ldots,x_n$ 为任意实数。
:::
:::

<!-- slide -->
---
id: ch3-095
title: n 维推广 · 联合概率密度
type: normal
original: "90"
---

若存在非负函数 $f(x_1,\ldots,x_n)$，使对任意实数 $x_1,\ldots,x_n$ 有

:::fragment
$$F(x_1,\ldots,x_n)=\int_{-\infty}^{x_n}\cdots\int_{-\infty}^{x_1}f(u_1,\ldots,u_n)\,\mathrm du_1\cdots\mathrm du_n$$
:::

:::fragment
:::note
则称 $f(x_1,\ldots,x_n)$ 为 $(X_1,\ldots,X_n)$ 的联合概率密度。
:::
:::

<!-- slide -->
---
id: ch3-096
title: n 维推广 · 边缘分布函数
type: normal
original: "91"
---

:::card 一维边缘
$$F_{X_1}(x_1)=F(x_1,+\infty,\ldots,+\infty)$$
:::

:::fragment
:::card 二维边缘
$$F_{X_1,X_2}(x_1,x_2)=F(x_1,x_2,+\infty,\ldots,+\infty)$$
:::
:::

:::fragment
:::note
其他边缘分布函数依次类推。
:::
:::

<!-- slide -->
---
id: ch3-097
title: n 维推广 · 边缘概率密度
type: normal
original: "92"
---

若联合密度为 $f(x_1,\ldots,x_n)$：

:::fragment
$$f_{X_1}(x_1)=\int_{\mathbb R^{n-1}}f(x_1,x_2,\ldots,x_n)\,\mathrm dx_2\cdots\mathrm dx_n$$
:::

:::fragment
$$f_{X_1,X_2}(x_1,x_2)=\int_{\mathbb R^{n-2}}f(x_1,x_2,x_3,\ldots,x_n)\,\mathrm dx_3\cdots\mathrm dx_n$$
:::

:::fragment
:::note
同理可以得到 $k$ 维边缘概率密度，$1\le k<n$。每个被消去的变量都在整个实数范围上积分。
:::
:::

<!-- slide -->
---
id: ch3-098
title: n 维推广 · 相互独立性
type: normal
original: "93"
---

若对于所有 $x_1,\ldots,x_n$ 都有

:::fragment
$$F(x_1,\ldots,x_n)=F_{X_1}(x_1)F_{X_2}(x_2)\cdots F_{X_n}(x_n)$$
:::

:::fragment
:::note
则称 $X_1,\ldots,X_n$ 相互独立。
:::
:::

<!-- slide -->
---
id: ch3-099
title: 两个随机向量的独立性
type: normal
original: 93（续）
---

若对所有 $x_1,\ldots,x_m,y_1,\ldots,y_n$ 都有

:::fragment
$$F(x_1,\ldots,x_m,y_1,\ldots,y_n)=F_1(x_1,\ldots,x_m)F_2(y_1,\ldots,y_n)$$
:::

:::fragment
其中 $F_1,F_2$ 分别是 $(X_1,\ldots,X_m)$ 和 $(Y_1,\ldots,Y_n)$ 的分布函数，$F$ 为它们合在一起的联合分布函数。
:::

:::fragment
:::note
则称这两个随机向量相互独立。
:::
:::

<!-- slide -->
---
id: ch3-100
title: 独立性的重要结论
type: normal
original: "94"
---

若随机向量 $(X_1,\ldots,X_m)$ 与 $(Y_1,\ldots,Y_n)$ 相互独立：

:::fragment
:::card 分量之间独立
$X_i$ 与 $Y_j$ 相互独立，$i=1,\ldots,m$，$j=1,\ldots,n$。
:::
:::

:::fragment
:::card 函数之间独立
若 $h,g$ 是连续函数，则 $h(X_1,\ldots,X_m)$ 与 $g(Y_1,\ldots,Y_n)$ 相互独立。
:::
:::

<!-- slide -->
---
id: ch3-101
title: 第四节小结
type: normal
original: "95"
---

:::card 离散型
$$X\perp Y\iff P\{X=x_i,Y=y_j\}=P\{X=x_i\}P\{Y=y_j\}\quad\text{for all }i,j$$
:::

:::fragment
:::card 连续型
$$X\perp Y\iff f(x,y)=f_X(x)f_Y(y)\quad\text{a.e.}$$
:::
:::

:::fragment
:::card 函数保持独立
若 $X\perp Y$，则 $h(X)\perp g(Y)$（函数取值为随机变量时）。
:::
:::
