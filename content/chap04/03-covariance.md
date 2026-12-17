<!-- slide -->
---
id: "ch04-p083"
title: "第三节 · 协方差及相关系数"
type: "section"
original: "83"
---

:::card 01
协方差与相关系数的概念及性质
:::

:::fragment
:::card 02
相关系数的意义
:::
:::

:::fragment
:::card 03
小结
:::
:::

:::notes
来源：第四章原课件第 83 页。
:::

<!-- slide -->
---
id: "ch04-p084"
title: "非独立随机变量和的方差"
type: "normal"
original: "84"
---

**问题的提出**

:::fragment
若随机变量$X$和$Y$**相互独立**，那么
:::

:::fragment
$$
D(X+Y)=D(X)+D(Y).
$$
:::

:::fragment
若随机变量$X$和$Y$**不相互独立**
:::

:::fragment
$$
\begin{gathered}
D(X+Y)=?\\
=D(X)+D(Y)+2\underbrace{E\{[X-E(X)][Y-E(Y)]\}}
\end{gathered}
$$
:::

:::fragment
**协方差**
:::

:::notes
来源：第四章原课件第 84 页。
:::

<!-- slide -->
---
id: "ch04-p085"
title: "协方差与相关系数的定义"
type: "normal"
original: "85"
---

:::definition 协方差
$E\{[X-E(X)][Y-E(Y)]\}$ 称为随机变量 $X$ 与 $Y$ 的**协方差**，记为 $\mathrm{Cov}(X,Y)$，即

$$
\mathrm{Cov}(X,Y)=E\{[X-E(X)][Y-E(Y)]\}
$$
:::

:::fragment
:::definition 相关系数
$$
\rho_{XY}=\frac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)}\sqrt{D(Y)}}
$$

称为随机变量 $X$ 与 $Y$ 的**相关系数**。
:::
:::

:::notes
来源：第四章原课件第 85 页。
:::

<!-- slide -->
---
id: "ch04-p086"
title: "独立性与协方差"
type: "normal"
original: "86"
---

$(1) X$和$Y$的相关系数$\rho_{XY}$又称为标准协方差，它是一个无量纲的量。

:::fragment
$(2)$若随机变量$X$和$Y$相互独立
:::

:::fragment
$$
\begin{aligned}
\Rightarrow \mathrm{Cov}(X,Y)
&=E\{[X-E(X)][Y-E(Y)]\}\\
&=0
\end{aligned}
$$
:::

:::fragment
$(3)$若随机变量$X$和$Y$相互独立
:::

:::fragment
$$
\begin{aligned}
\Rightarrow D(X+Y)
&=D(X)+D(Y)+2E\{[X-E(X)][Y-E(Y)]\}\\
&=D(X)+D(Y)+2\text{Cov}(X,Y)\\
&=D(X)+D(Y)
\end{aligned}
$$
:::


:::notes
来源：第四章原课件第 86 页。
:::

<!-- slide -->
---
id: "ch04-p087"
title: "协方差的计算公式"
type: "normal"
original: "87"
---

$$
\begin{gathered}(1) \mathrm{Cov}(X,Y)=E(XY)-E(X)E(Y);\\(2) D(X+Y)=D(X)+D(Y)+2\mathrm{Cov}(X,Y).\end{gathered}
$$

:::fragment
**证明**

$$
\begin{aligned}
(1)\mathrm{Cov}(X,Y)
&=E\{[X-E(X)][Y-E(Y)]\}\\
&=E[XY-YE(X)-XE(Y)+E(X)E(Y)]\\
&=E(XY)-2E(X)E(Y)+E(X)E(Y)\\
&=E(XY)-E(X)E(Y)
\end{aligned}
$$
:::

:::notes
来源：第四章原课件第 87 页。
:::

<!-- slide -->
---
id: "ch04-p088"
title: "随机变量和的方差：证明"
type: "normal"
original: "88"
---

$$
\begin{aligned}
(2)D(X+Y)
&=E\{[(X+Y)-E(X+Y)]^{2}\}\\
&=E\{[(X-E(X))+(Y-E(Y)]^{2}\}\\
&=E\{[X-E(X)]^{2}\}+E\{[Y-E(Y)]^{2}\}+2E\{[X-E(X)][Y-E(Y)]\}\\
&=D(X)+D(Y)+2\mathrm{Cov}(X,Y)
\end{aligned}
$$



:::notes
来源：第四章原课件第 88 页。
:::

<!-- slide -->
---
id: "ch04-p089"
title: "协方差的性质"
type: "normal"
original: "89"
---

:::card 性质1
$\mathrm{Cov}(X,Y)=\mathrm{Cov}(Y,X)$
:::

:::fragment
:::card 性质2
$\mathrm{Cov}(aX,bY)=ab\mathrm{Cov}(X,Y),a, b\text{为常数}$
:::
:::

:::fragment
:::card 性质3
$\mathrm{Cov}(X_{1}+X_{2},Y)=\mathrm{Cov}(X_{1},Y)+\mathrm{Cov}(X_{2},Y)$
:::
:::

:::notes
来源：第四章原课件第 89 页。
:::

<!-- slide -->
---
id: "ch04-p090"
title: "二维正态分布：相关系数"
type: "normal"
original: "90"
---

:::example 例 1
设 $(X,Y)\sim N(\mu_1,\mu_2,\sigma_1^2,\sigma_2^2,\rho)$，试求 $X$ 与 $Y$ 的相关系数。
:::

:::fragment
**解**

由

$$
\begin{gathered} f(x,y)=\frac{1}{2\pi \sigma _{1}\sigma _{2}\sqrt{1-\rho ^{2}}}\exp \left\{ \frac{-1}{2(1-\rho ^{2})}\left[ \frac{(x-\mu _{1})^{2}}{\sigma _{1}^{2}}-2\rho \frac{(x-\mu _{1})(y-\mu _{2})}{\sigma _{1}\sigma _{2}}+\frac{(y-\mu _{2})^{2}}{\sigma _{2}^{2}}\right] \right\} \end{gathered}
$$
:::

:::notes
来源：第四章原课件第 90 页。
:::

<!-- slide -->
---
id: "ch04-p090-1"
title: "二维正态分布：边缘分布"
type: "normal"
original: "90"
---

$$
\Rightarrow f_{X}(x)=\frac{1}{\sqrt{2\pi }\sigma _{1}}\text{e}^{-\frac{(x-\mu _{1})^{2}}{2\sigma _{1}^{2}}}, -\infty < x < +\infty ,
$$

:::fragment
$$
f_{Y}(y)=\frac{1}{\sqrt{2\pi }\sigma _{2}}\text{e}^{-\frac{(y-\mu _{2})^{2}}{2\sigma _{2}^{2}}}, -\infty < y < +\infty .
$$
:::

:::notes
来源：第四章原课件第 90 页。
:::

<!-- slide -->
---
id: "ch04-p091"
title: "二维正态分布：换元"
type: "normal"
original: "91"
---

$$
\Rightarrow E(X)=\mu _{1}, E(Y)=\mu _{2}, D(X)=\sigma _{1}^{2}, D(Y)=\sigma _{2}^{2}.
$$

:::fragment
而

$$
\mathrm{Cov}(X,Y)=\int_{-\infty }^{+\infty } \int_{-\infty }^{+\infty } (x-\mu _{1})(y-\mu _{2})f(x,y)\mathrm{d}x\mathrm{d}y
$$
:::

:::fragment
$$
\begin{gathered}
=\frac{1}{2\pi \sigma _{1}\sigma _{2}\sqrt{1-\rho ^{2}}}\int_{-\infty }^{+\infty } \int_{-\infty }^{+\infty } (x-\mu _{1})(y-\mu _{2})\cdot \text{e}^{-\frac{(x-\mu _{1})^{2}}{2\sigma _{1}^{2}}}\text{e}^{-\frac{1}{2(1-\rho ^{2})}\left[ \frac{y-\mu _{2}}{\sigma _{2}}-\rho \frac{x-\mu _{1}}{\sigma _{1}}\right] ^{2}}\mathrm{d}y\mathrm{d}x
\end{gathered}
$$
:::

:::fragment
$$
\text{令} t=\frac{1}{\sqrt{1-\rho ^{2}}}\left( \frac{y-\mu _{2}}{\sigma _{2}}-\rho \frac{x-\mu _{1}}{\sigma _{1}}\right) , u=\frac{x-\mu _{1}}{\sigma _{1}},
$$
:::

:::notes
来源：第四章原课件第 91 页。
:::

<!-- slide -->
---
id: "ch04-p092"
title: "二维正态分布：协方差积分"
type: "normal"
original: "92"
---

$$
\begin{aligned}
\mathrm{Cov}(X,Y)
&=\frac{1}{2\pi }\int_{-\infty }^{+\infty } \int_{-\infty }^{+\infty } (\sigma _{1}\sigma _{2}\sqrt{1-\rho ^{2}}tu+\rho \sigma _{1}\sigma _{2}u^{2})\text{e}^{-\frac{u^{2}}{2}-\frac{t^{2}}{2}}\mathrm{d}t\mathrm{d}u\\
&=\frac{\rho \sigma _{1}\sigma _{2}}{2\pi }\left( \int_{-\infty }^{+\infty } u^{2}\text{e}^{-\frac{u^{2}}{2}}\mathrm{d}u\right) \left( \int_{-\infty }^{+\infty } \text{e}^{-\frac{t^{2}}{2}}\mathrm{d}t\right)\\
&+\frac{\sigma _{1}\sigma _{2}\sqrt{1-\rho ^{2}}}{2\pi }\left( \int_{-\infty }^{+\infty } u\text{e}^{-\frac{u^{2}}{2}}\mathrm{d}u\right) \left( \int_{-\infty }^{+\infty } t\text{e}^{-\frac{t^{2}}{2}}\mathrm{d}t\right)\\
&=\frac{\rho \sigma _{1}\sigma _{2}}{2\pi }\sqrt{2\pi }\cdot \sqrt{2\pi }
\end{aligned}
$$

:::fragment
故有
$$\mathrm{Cov}(X,Y)=\rho \sigma _{1}\sigma _{2}.$$
:::

:::notes
来源：第四章原课件第 92 页。
:::

<!-- slide -->
---
id: "ch04-p093"
title: "二维正态分布：相关系数结论"
type: "normal"
original: "93"
---

于是　　$\rho _{XY}=\frac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)}\sqrt{D(Y)}}=\rho .$

:::fragment
**结论**
:::

:::fragment
(1) 二维正态分布密度函数中,参数 $\rho = \rho_{XY}$；
:::

:::fragment
(2) 二维正态随机变量 $(X,Y)$：$\rho_{XY}=0 \iff X$ 与 $Y$ 相互独立.
:::

:::notes
来源：第四章原课件第 93 页。
:::

<!-- slide -->
---
id: "ch04-p094"
title: "线性组合：期望与相关性"
type: "normal"
original: "94"
---

:::example 例 2
已知随机变量 $X,Y$ 分别服从 $N(1,3^2)$、$N(0,4^2)$，$\rho_{XY}=-1/2$，设 $Z=X/3+Y/2$。

1. 求 $Z$ 的数学期望和方差。
2. 求 $X$ 与 $Z$ 的相关系数。
3. 问 $X$ 与 $Z$ 是否相互独立，为什么？
:::

:::fragment
**解**

由 $E(X)=1$、$D(X)=9$、$E(Y)=0$、$D(Y)=16$，得

$$
E(Z)=E\!\left(\frac X3+\frac Y2\right)=\frac13E(X)+\frac12E(Y)=\frac13
$$
:::

:::notes
来源：第四章原课件第 94 页。
:::

<!-- slide -->
---
id: "ch04-p095"
title: "线性组合：方差"
type: "normal"
original: "95"
---

$$
\begin{aligned}D(Z)
&=D(\frac{X}{3})+D(\frac{Y}{2})+2\mathrm{Cov}(\frac{X}{3},\frac{Y}{2})\\
&=\frac{1}{9}D(X)+\frac{1}{4}D(Y)+\frac{1}{3}\mathrm{Cov}(X,Y)\\
&=\frac{1}{9}D(X)+\frac{1}{4}D(Y)+\frac{1}{3}\rho _{XY}\sqrt{D(X)}\sqrt{D(Y)}\\
&=1+4-2=3
\end{aligned}
$$



:::notes
来源：第四章原课件第 95 页。
:::

<!-- slide -->
---
id: "ch04-p096"
title: "线性组合：协方差与独立性"
type: "normal"
original: "96"
---

$$
\begin{aligned}
(2) \mathrm{Cov}(X,Z)
&=\mathrm{Cov}(X,\frac{X}{3}+\frac{Y}{2})\\
&=\frac{1}{3}\mathrm{Cov}(X,X)+\frac{1}{2}\mathrm{Cov}(X,Y)\\
&=\frac{1}{3}D(X)+\frac{1}{2}\rho _{XY}\sqrt{D(X)}\sqrt{D(Y)}\\ 
&=3-3\\
&=0
\end{aligned}
$$

:::fragment
故

$$
\rho_{XZ}={\mathrm{Cov}(X,Z)}/{(\sqrt{D(X)}\sqrt{D(Z)})}=0.
$$
:::

:::fragment
$(3)$由二维正态随机变量相关系数为零和相互独立两者是等价的结论$,$可知$:$
:::

:::fragment
$X$与$Z$是**相互独立**的。
:::

:::notes
来源：第四章原课件第 96 页。
:::

<!-- slide -->
---
id: "ch04-p097"
title: "线性近似与均方误差"
type: "normal"
original: "97"
---

:::question
$a,b$ 应如何选择，可使 $a+bX$ 最接近 $Y$？

接近的程度又应如何衡量？
:::

:::fragment
$$
e=E[(Y-(a+bX))^2]
$$
:::

:::fragment
$e$ 可衡量 $a+bX$ 近似表达 $Y$ 的好坏。$e$ 越小，表示近似程度越好。

确定 $a,b$ 的值，使 $e$ 达到最小。
:::

:::notes
来源：第四章原课件第 97 页。
:::

<!-- slide -->
---
id: "ch04-p098"
title: "最小均方误差：确定系数"
type: "normal"
original: "98"
---

$$
e=E[(Y-(a+bX))^{2}]
$$

:::fragment
$$
\begin{gathered}=E(Y^{2})+b^{2}E(X^{2})+a^{2}-2bE(XY)+2abE(X)-2aE(Y).\end{gathered}
$$
:::

:::fragment
将$e$分别关于$a,b$求偏导数，并令它们等于零，得
:::

:::fragment
$$
\begin{cases}
\dfrac{\partial e}{\partial a}=2a+2bE(X)-2E(Y)=0, \\[6pt]
\dfrac{\partial e}{\partial b}=2bE(X^{2})-2E(XY)+2aE(X)=0.
\end{cases}
$$
:::

:::fragment
解得

$$
b_{0}=\frac{\mathrm{Cov}(X,Y)}{D(X)},
$$

$$
a_{0}=E(Y)-E(X)\frac{\mathrm{Cov}(X,Y)}{D(X)}.
$$
:::

:::notes
来源：第四章原课件第 98 页。
:::

<!-- slide -->
---
id: "ch04-p099"
title: "相关系数的意义"
type: "normal"
original: "99"
---

将$a_{0},b_{0}$代入$e=E[(Y-(a+bX))^{2}]$中$,$得

:::fragment
$$
\begin{aligned}
\min _{a,b}e
&=E[(Y-(a+bX))^{2}]\\
&=E[(Y-(a_{0}+b_{0}X))^{2}]\\
&=(1-\rho _{XY}^{2})D(Y)
\end{aligned}
$$
:::

:::fragment
**相关系数的意义**
:::

:::fragment
当 $\left| \rho _{XY}\right|$较大时 $e$ 较小, $X,Y$ 的线性关系联系较紧密。

当 $\left| \rho _{XY}\right|$较小时 $e$ 较小, $X,Y$ 的线性关系联系较差。
:::


:::fragment
当$\rho _{XY}=0$时$,$称$X$和$Y$不相关$.$
:::

:::notes
来源：第四章原课件第 99 页。
:::

<!-- slide -->
---
id: "ch04-p100"
title: "余弦函数：求相关系数"
type: "normal"
original: "100"
---

:::example 例 3
设 $\theta$ 服从 $[0,2\pi]$ 的均匀分布，$\xi=\cos\theta$、$\eta=\cos(\theta+a)$，这里 $a$ 是常数。求 $\xi$ 和 $\eta$ 的相关系数。
:::

:::fragment
**解**：因为 $\theta\sim U(0,2\pi)$，所以 $E[g(\theta)]=\dfrac1{2\pi}\int_0^{2\pi}g(x)\,\mathrm dx$。

:::columns
:::column
### $\xi$ 的均值与二阶矩

$$
E(\xi)=\frac1{2\pi}\int_0^{2\pi}\cos x\,\mathrm dx=0
$$

$$
E(\xi^2)=\frac1{2\pi}\int_0^{2\pi}\cos^2x\,\mathrm dx=\frac12
$$

:::
:::column
### $\eta$ 的均值与二阶矩

$$
E(\eta)=\frac1{2\pi}\int_0^{2\pi}\cos(x+a)\,\mathrm dx=0
$$

$$
E(\eta^2)=\frac1{2\pi}\int_0^{2\pi}\cos^2(x+a)\,\mathrm dx=\frac12
$$

:::
:::
:::

:::notes
来源：第四章原课件第 100 页。
:::

<!-- slide -->
---
id: "ch04-p101"
title: "余弦函数：相关系数的计算"
type: "normal"
original: "101"
---

由上一页结果，$D(\xi)=D(\eta)=1/2$。再用积化和差公式计算混合矩：

$$
\cos x\cos(x+a)=\frac12\bigl[\cos a+\cos(2x+a)\bigr].
$$

:::fragment
$$
\begin{aligned}
E(\xi\eta)
&=\frac1{2\pi}\int_0^{2\pi}\cos x\cos(x+a)\,\mathrm dx\\
&=\frac1{4\pi}\int_0^{2\pi}\bigl[\cos a+\cos(2x+a)\bigr]\,\mathrm dx\\
&=\frac12\cos a.
\end{aligned}
$$
:::

:::fragment
$$
\begin{aligned}
\mathrm{Cov}(\xi,\eta)
&=E(\xi\eta)-E(\xi)E(\eta)=\frac12\cos a,\\[4pt]
\rho_{\xi\eta}
&=\frac{\mathrm{Cov}(\xi,\eta)}{\sqrt{D(\xi)D(\eta)}}
=\frac{\frac12\cos a}{\sqrt{\frac12\cdot\frac12}}
=\cos a.
\end{aligned}
$$
:::

:::notes
来源：第四章原课件第 101 页。
:::

<!-- slide -->
---
id: "ch04-p101-1"
title: "余弦函数：相关与独立"
type: "normal"
---

由 $\rho_{\xi\eta}=\cos a$，考察几个特殊取值。

:::columns
:::column
:::fragment
### 完全线性相关

- $a=0$：$\rho=1$，且 $\xi=\eta$。
- $a=\pi$：$\rho=-1$，且 $\xi=-\eta$。

两种情形均存在**线性关系**。
:::
:::

:::column
:::fragment
### 不相关但不独立

当 $a=\pi/2$ 或 $3\pi/2$ 时，$\rho=0$，所以 $\xi$ 与 $\eta$ **不相关**。

此时

$$
\xi^2+\eta^2=1,
$$

二者存在确定关系，因此**不独立**。
:::
:::
:::

:::notes
由第四章原课件第 101 页拆分，补充特殊情形下相关与独立的判断。
:::

<!-- slide -->
---
id: "ch04-p101-2"
title: "余弦函数：边缘密度与联合支撑"
type: "normal"
---

取上一题中的 $a=\pi/2$，则

$$
\xi=\cos\theta,\qquad \eta=\cos\left(\theta+\frac\pi2\right)=-\sin\theta.
$$

:::fragment
两者的边缘密度均为反正弦密度：

$$
f_\xi(x)=f_\eta(x)=\frac1{\pi\sqrt{1-x^2}},\qquad -1<x<1.
$$

例如 $f_\xi(0)=f_\eta(0)=1/\pi>0$。
:::

:::fragment
但 $\xi^2+\eta^2=1$ 恒成立，故 $(\xi,\eta)$ 不可能同时靠近 $(0,0)$。具体地，令

$$
A=\{|\xi|<1/2\},\qquad B=\{|\eta|<1/2\}.
$$

则 $P(A)=P(B)=1/3$，但 $A\cap B=\varnothing$，故独立性条件不成立：

$$
P(A\cap B)=0\ne\frac19=P(A)P(B).
$$
:::

:::notes
上一题在 a=π/2 时的具体检验。不要取端点 1：反正弦密度在 ±1 处发散，而且连续型随机变量取单点的概率为 0。这里取 0，边缘密度为有限正值。二维联合分布集中在单位圆上，没有通常意义下的二维联合密度，因此最终用事件概率严格检验不独立。
:::

<!-- slide -->
---
id: "ch04-p102"
title: "不相关与独立的关系"
type: "normal"
original: "102"
---

### 不相关与相互独立的关系

$$
\text{相互独立}\ \Longrightarrow\ \text{不相关}
$$

逆向不成立。

:::fragment
### 不相关的充要条件

$$
\begin{aligned}X,Y\text{ 不相关}&\Longleftrightarrow\rho_{XY}=0\\&\Longleftrightarrow\mathrm{Cov}(X,Y)=0\\&\Longleftrightarrow E(XY)=E(X)E(Y).\end{aligned}
$$
:::

:::notes
来源：第四章原课件第 102 页。
:::

<!-- slide -->
---
id: "ch04-p103"
title: "相关系数的性质"
type: "normal"
original: "103"
---

$$
(1) \left| \rho _{XY}\right| \le 1.
$$

:::fragment
$$
(2) \left| \rho _{XY}\right| =1 \text{的充要条件是}:\text{存在常数} a, b \text{使}
$$

$$
P\{Y=a+bX\}=1.
$$
:::

:::fragment
**证明**

$$
(1) \min _{a,b}e=E[(Y-(a+bX))^{2}]
$$
:::

:::fragment
$$
\begin{aligned}
&=(1-\rho _{XY}^{2})D(Y) \ge 0\\
&\Rightarrow 1-\rho _{XY}^{2}\ge 0\\
&\Rightarrow \left| \rho _{XY}\right| \le 1
\end{aligned}
$$
:::

:::notes
来源：第四章原课件第 103 页。
:::

<!-- slide -->
---
id: "ch04-p104"
title: "完全线性相关：必要性"
type: "normal"
original: "104"
---

$$
(2) \left| \rho _{XY}\right| =1 \text{的充要条件是},\text{存在常数} a,b \text{使}
$$

$$
P\{Y=a+bX\}=1.
$$

:::fragment
$$
\text{事实上},\left| \rho _{XY}\right| =1 \Rightarrow E[(Y-(a_{0}+b_{0}X))^{2}]=0
$$
:::

:::fragment
$$
\begin{gathered}\Rightarrow 0=E[(Y-(a_{0}+b_{0}X))^{2}]\\\text{ }=D[Y-(a_{0}+b_{0}X)]+[E(Y-(a_{0}+b_{0}X))]^{2}\end{gathered}
$$
:::

:::fragment
$$
\begin{gathered}\Rightarrow D[Y-(a_{0}+b_{0}X)]=0,\\E[Y-(a_{0}+b_{0}X)]=0.\end{gathered}
$$
:::

:::fragment
由方差性质知
:::

:::fragment
$$
P\{Y-(a_{0}+b_{0}X)=0\}=1,\text{或} P\{Y=a_{0}+b_{0}X\}=1
$$
:::

:::notes
来源：第四章原课件第 104 页。
:::

<!-- slide -->
---
id: "ch04-p105"
title: "完全线性相关：充分性"
type: "normal"
original: "105"
---

反之$,$若存在常数$a^{*},b^{*}$使

:::fragment
$$
\begin{gathered}P\{Y=a^{*}+b^{*}X\}=1 \Leftrightarrow P\{Y-(a^{*}+b^{*}X)=0\}=1,\\\Rightarrow P\{[Y-(a^{*}+b^{*}X)]^{2}=0\}=1,\\\Rightarrow E\{[Y-(a^{*}+b^{*}X)]^{2}\}=0.\end{gathered}
$$
:::

:::fragment
故有
:::

:::fragment
$$
\begin{gathered}0=E\{[Y-(a^{*}+b^{*}X)]^{2}\} \ge \min _{a,b}E[(Y-(a+bX))^{2}]\\=E\{[Y-(a_{0}+b_{0}X)]^{2}\} =(1-\rho _{XY}^{2})D(Y)\\\Rightarrow \left| \rho _{XY}\right| =1.\end{gathered}
$$
:::

:::notes
来源：第四章原课件第 105 页。
:::

<!-- slide -->
---
id: "ch04-p106"
title: "相关系数：小结"
type: "summary"
original: "106"
---

相关系数的意义

:::fragment
$$
\begin{gathered}
\text{当} \left| \rho _{XY}\right| \text{较大时} , X, Y \text{的线性相关程度较高} .\\\text{当} \left| \rho _{XY}\right| \text{较小时},X,Y \text{的线性相关程度较差}.\\
\text{当} \rho _{XY} = 0 \text{时}，X, Y\text{不相关}
\end{gathered}
$$
:::



:::notes
来源：第四章原课件第 106 页。
:::
