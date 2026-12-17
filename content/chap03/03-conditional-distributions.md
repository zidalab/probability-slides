<!-- slide -->
---
id: ch3-058
title: 条件分布
type: section
original: "56"
---

:::card 01
离散型随机变量的条件分布
:::

:::fragment
:::card 02
连续型随机变量的条件分布
:::
:::

:::fragment
:::card 03
小结
:::
:::

<!-- slide -->
---
id: ch3-059
title: 条件分布的直观含义
type: normal
original: "57"
---

从一大群人中随机挑选一人，以 $X,Y$ 分别记此人的体重和身高。$X,Y$ 各有自己的分布。

:::fragment
:::card 增加限制
现在只考虑身高在 $1.5$ 米到 $1.6$ 米之间的人，求在这个限制下体重 $X$ 的分布。
:::
:::

:::fragment
:::note
条件分布描述：给定一个随机变量的信息后，另一个随机变量如何分布。
:::
:::

<!-- slide -->
---
id: ch3-060
title: 离散型条件分布 · 给定 Y
type: normal
original: "58"
---

设 $(X,Y)$ 是二维离散型随机变量。对于固定的 $j$，若 $P\{Y=y_j\}=p_{\cdot j}>0$，则

:::fragment
$$P\{X=x_i\mid Y=y_j\}=\frac{P\{X=x_i,Y=y_j\}}{P\{Y=y_j\}}=\frac{p_{ij}}{p_{\cdot j}}$$
:::

:::fragment
:::note
称为在 $Y=y_j$ 条件下，随机变量 $X$ 的条件分布律。
:::
:::

<!-- slide -->
---
id: ch3-061
title: 离散型条件分布 · 给定 X
type: normal
original: 58（续）
---

对于固定的 $i$，若 $P\{X=x_i\}=p_{i\cdot}>0$，则

:::fragment
$$P\{Y=y_j\mid X=x_i\}=\frac{P\{X=x_i,Y=y_j\}}{P\{X=x_i\}}=\frac{p_{ij}}{p_{i\cdot}}$$
:::

:::fragment
:::note
称为在 $X=x_i$ 条件下，随机变量 $Y$ 的条件分布律。$i,j=1,2,\ldots$。
:::
:::

<!-- slide -->
---
id: ch3-062
title: 例 1 · 汽车制造中的缺陷
type: normal
original: "59"
---

机器人完成两道工序：紧固 $3$ 只螺栓、焊接 $2$ 处焊点。$X$ 为紧固不良的螺栓数，$Y$ 为焊接不良的焊点数。累积资料给出以下联合分布律：

:::fragment
$$
\begin{array}{c|cccc|c}
Y\backslash X & 0 & 1 & 2 & 3 & P\{Y=j\} \\
\hline
0 & 0.840 & 0.030 & 0.020 & 0.010 & 0.900 \\
1 & 0.060 & 0.010 & 0.008 & 0.002 & 0.080 \\
2 & 0.010 & 0.005 & 0.004 & 0.001 & 0.020 \\
\hline
P\{X=i\} & 0.910 & 0.045 & 0.032 & 0.013 & 1.000
\end{array}
$$
:::

<!-- slide -->
---
id: ch3-063
title: 例 1 · 计算条件概率
type: normal
original: "60"
---

（1）求 $X=1$ 条件下 $Y$ 的分布律；（2）求 $Y=0$ 条件下 $X$ 的分布律。

:::fragment
$$P\{Y=0\mid X=1\}=\frac{P\{X=1,Y=0\}}{P\{X=1\}}=\frac{0.030}{0.045}=\frac69$$
:::

:::fragment
$$P\{Y=1\mid X=1\}=\frac{0.010}{0.045}=\frac29$$
:::

:::fragment
$$P\{Y=2\mid X=1\}=\frac{0.005}{0.045}=\frac19$$
:::

<!-- slide -->
---
id: ch3-064
title: 例 1 · 两个条件分布律
type: normal
original: "61"
---

:::card 给定 X = 1
$$
\def\arraystretch{1.4}
\begin{array}{c|ccc}
Y & 0 & 1 & 2 \\
\hline
P\{Y=k\mid X=1\} & \dfrac69 & \dfrac29 & \dfrac19
\end{array}
$$
:::

:::fragment
:::card 给定 Y = 0
$$
\def\arraystretch{1.4}
\begin{array}{c|cccc}
X & 0 & 1 & 2 & 3 \\
\hline
P\{X=k\mid Y=0\} & \dfrac{84}{90} & \dfrac3{90} & \dfrac2{90} & \dfrac1{90}
\end{array}
$$
:::
:::

:::fragment
:::note
条件分布律的所有概率之和仍等于 $1$。
:::
:::

<!-- slide -->
---
id: ch3-065
title: 例 2 · 射击直到命中两次
type: normal
original: "62"
---

射手每次射击击中目标的概率为 $p$，$0<p<1$，各次射击独立；射击到击中目标两次为止。</p><p>$X$ 表示首次命中所需的射击次数，$Y$ 表示总射击次数。求联合分布律与条件分布律。

:::fragment
:::card 解 · 两次命中，其余未中
$$P\{X=m,Y=n\}=p^2q^{n-2}$$
:::
:::

:::fragment
$$q=1-p,\qquad n=2,3,\ldots,\quad m=1,2,\ldots,n-1$$
:::

<!-- slide -->
---
id: ch3-066
title: 例 2 · 先求边缘分布律
type: normal
original: "63"
---

$$\begin{aligned}P\{X=m\}&=\sum_{n=m+1}^{\infty}P\{X=m,Y=n\}\\&=p^2\sum_{n=m+1}^{\infty}q^{n-2}=\frac{p^2q^{m-1}}{1-q}=pq^{m-1},\quad m=1,2,\ldots\end{aligned}$$

:::fragment
$$\begin{aligned}P\{Y=n\}&=\sum_{m=1}^{n-1}P\{X=m,Y=n\}\\&=(n-1)p^2q^{n-2},\quad n=2,3,\ldots\end{aligned}$$
:::

<!-- slide -->
---
id: ch3-067
title: 例 2 · 两个条件分布律
type: normal
original: "64"
---

:::card 给定总次数 Y = n
$$P\{X=m\mid Y=n\}=\frac{p^2q^{n-2}}{(n-1)p^2q^{n-2}}=\frac1{n-1},\quad m=1,\ldots,n-1$$
:::

:::fragment
:::card 给定首次命中次数 X = m
$$P\{Y=n\mid X=m\}=\frac{p^2q^{n-2}}{pq^{m-1}}=pq^{n-m-1},\quad n=m+1,m+2,\ldots$$
:::
:::

<!-- slide -->
---
id: ch3-068
title: 连续型条件概率密度
type: normal
original: "65"
---

设联合概率密度为 $f(x,y)$，关于 $Y$ 的边缘密度为 $f_Y(y)$。对固定的 $y$，若 $f_Y(y)>0$，则

:::fragment
$$f_{X\mid Y}(x\mid y)=\frac{f(x,y)}{f_Y(y)}$$
:::

:::fragment
:::note
称为在 $Y=y$ 条件下，$X$ 的条件概率密度。
:::
:::

<!-- slide -->
---
id: ch3-069
title: 连续型条件分布函数
type: normal
original: "66"
---

:::card 给定 Y = y
$$F_{X\mid Y}(x\mid y)=\int_{-\infty}^{x}f_{X\mid Y}(u\mid y)\,\mathrm du=\int_{-\infty}^{x}\frac{f(u,y)}{f_Y(y)}\,\mathrm du$$
:::

:::fragment
:::card 给定 X = x
$$f_{Y\mid X}(y\mid x)=\frac{f(x,y)}{f_X(x)},\quad f_X(x)>0$$

$$F_{Y\mid X}(y\mid x)=\int_{-\infty}^{y}\frac{f(x,v)}{f_X(x)}\,\mathrm dv$$
:::
:::


<!-- slide -->
---
id: ch3-070
title: 思考 · 为什么不能直接套条件概率？
type: question
original: "67"
---

:::card 问题
为什么不能直接用条件概率公式定义连续型的 $F_{X\mid Y}(x\mid y)$？
:::

:::fragment
条件分布是在一个随机变量取某个确定值的条件下，另一个随机变量的分布，通常记作 $P\{X\le x\mid Y=y\}$。
:::

:::fragment
:::note
连续型随机变量满足 $P\{Y=y\}=0$。直接套用事件条件概率的比值公式会出现分母为零，因此需由条件密度等方式定义。
:::
:::

<!-- slide -->
---
id: ch3-071
title: 联合、边缘与条件分布的关系
type: normal
original: "68"
---

:::card 密度积分得到条件分布函数
$$\begin{aligned}F_{X\mid Y}(x\mid y)&=\int_{-\infty}^{x}f_{X\mid Y}(u\mid y)\,\mathrm du,\\F_{Y\mid X}(y\mid x)&=\int_{-\infty}^{y}f_{Y\mid X}(v\mid x)\,\mathrm dv.\end{aligned}$$
:::

:::fragment
:::card 边缘密度 × 条件密度 = 联合密度
$$f(x,y)=f_{X\mid Y}(x\mid y)f_Y(y)=f_{Y\mid X}(y\mid x)f_X(x)$$
:::
:::

:::fragment
:::note
联合分布确定边缘分布和条件分布；边缘分布与相应条件分布一起可确定联合分布。
:::
:::

<!-- slide -->
---
id: ch3-072
title: 例 3 · 平面区域上的均匀分布
type: normal
original: "69"
---

设 $G$ 为平面上的有界区域，其面积为 $A>0$。若二维随机变量 $(X,Y)$ 的密度为

:::fragment
$$f(x,y)=\begin{cases}\frac1A,&(x,y)\in G,\\0,&\text{otherwise},\end{cases}$$
:::

:::fragment
:::note
则称 $(X,Y)$ 在区域 $G$ 上服从均匀分布。
:::
:::

<!-- slide -->
---
id: ch3-073
title: 例 3 · 单位圆域上的条件密度
type: normal
original: 69（续）
---

:::raw
<p>设 $(X,Y)$ 在圆域 $x^2+y^2\le1$ 上服从均匀分布，求 $f_{X\mid Y}(x\mid y)$。</p><div class="diagram" data-diagram="circle"></div>
:::

:::fragment
$$f(x,y)=\begin{cases}\frac1\pi,&x^2+y^2\le1,\\0,&\text{otherwise}.\end{cases}$$
:::

<!-- slide -->
---
id: ch3-074
title: 例 3 · 从圆的截面得到条件密度
type: normal
original: "70"
---

$$f_Y(y)=\int_{-\sqrt{1-y^2}}^{\sqrt{1-y^2}}\frac1\pi\,\mathrm dx=\frac2\pi\sqrt{1-y^2},\quad-1\le y\le1$$

:::fragment
其余位置 $f_Y(y)=0$。当 $-1<y<1$ 时：
:::

:::fragment
$$f_{X\mid Y}(x\mid y)=\begin{cases}\frac1{2\sqrt{1-y^2}},&-\sqrt{1-y^2}\le x\le\sqrt{1-y^2},\\0,&\text{otherwise}.\end{cases}$$
:::

:::fragment
:::note
给定 $y$ 后，$X$ 在对应的水平弦上均匀分布。
:::
:::

<!-- slide -->
---
id: ch3-075
title: 例 4 · 条件均匀分布
type: normal
original: "71"
---

$X$ 在 $(0,1)$ 上均匀取值。当观察到 $X=x$ 时，$Y$ 在 $(x,1)$ 上均匀取值。求 $Y$ 的概率密度。

:::fragment
:::card X 的密度
$$f_X(x)=\begin{cases}1,&0<x<1,\\0,&\text{otherwise}.\end{cases}$$
:::
:::

:::fragment
:::card Y 的条件密度
$$f_{Y\mid X}(y\mid x)=\begin{cases}\frac1{1-x},&x<y<1,\\0,&\text{otherwise},\end{cases}\quad0<x<1$$
:::
:::

<!-- slide -->
---
id: ch3-076
title: 例 4 · 先联合，再边缘
type: normal
original: "72"
---

$$f(x,y)=f_{Y\mid X}(y\mid x)f_X(x)=\begin{cases}\frac1{1-x},&0<x<y<1,\\0,&\text{otherwise}.\end{cases}$$

:::fragment
$$f_Y(y)=\int_0^y\frac1{1-x}\,\mathrm dx=-\ln(1-y),\quad0<y<1$$
:::

:::fragment
$$f_Y(y)=\begin{cases}-\ln(1-y),&0<y<1,\\0,&\text{otherwise}.\end{cases}$$
:::

<!-- slide -->
---
id: ch3-077
title: 第三节小结 · 离散型
type: normal
original: "73"
---

设联合分布律为 $p_{ij}$，相应边缘概率为正。

:::fragment
:::card 给定 Y
$$P\{X=x_i\mid Y=y_j\}=\frac{P\{X=x_i,Y=y_j\}}{P\{Y=y_j\}}=\frac{p_{ij}}{p_{\cdot j}}$$
:::
:::

:::fragment
:::card 给定 X
$$P\{Y=y_j\mid X=x_i\}=\frac{P\{X=x_i,Y=y_j\}}{P\{X=x_i\}}=\frac{p_{ij}}{p_{i\cdot}}$$
:::
:::

<!-- slide -->
---
id: ch3-078
title: 第三节小结 · 连续型
type: normal
original: "74"
---

在相应边缘密度大于零的条件下：

:::fragment
:::card 给定 Y
$$F_{X\mid Y}(x\mid y)=\int_{-\infty}^{x}f_{X\mid Y}(u\mid y)\,\mathrm du=\int_{-\infty}^{x}\frac{f(u,y)}{f_Y(y)}\,\mathrm du$$
:::
:::

:::fragment
:::card 给定 X
$$F_{Y\mid X}(y\mid x)=\int_{-\infty}^{y}f_{Y\mid X}(v\mid x)\,\mathrm dv=\int_{-\infty}^{y}\frac{f(x,v)}{f_X(x)}\,\mathrm dv$$
:::
:::
