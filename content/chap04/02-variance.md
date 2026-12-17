<!-- slide -->
---
id: "ch04-p048"
title: "第二节 · 方差"
type: "section"
original: "48"
---

:::card 01
随机变量方差的概念及性质
:::

:::fragment
:::card 02
重要概率分布的方差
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
来源：第四章原课件第 48 页。
:::

<!-- slide -->
---
id: "ch04-p049"
title: "方差：分散程度"
type: "normal"
original: "49"
---

方差是一个常用来体现随机变量取值分散程度的量。

:::fragment
:::example
有两批灯泡，其平均寿命都是 $E(X)=1000$ 小时。
:::
:::

:::fragment
![两批灯泡的寿命分散程度示意](images/bulb-lifetime-spread.png)
:::

:::notes
来源：第四章原课件第 49 页。
:::

<!-- slide -->
---
id: "ch04-p050"
title: "方差与标准差的定义"
type: "normal"
original: "50"
---

:::definition
设 $X$ 是一个随机变量，若 $E\{[X-E(X)]^2\}$ 存在，则称其为 $X$ 的**方差**，记为 $D(X)$ 或 $\mathrm{Var}(X)$，即

$$
D(X)=\mathrm{Var}(X)=E\{[X-E(X)]^2\}
$$

称 $\sqrt{D(X)}$ 为**标准差或均方差**，记为 $\sigma(X)$。
:::

:::notes
来源：第四章原课件第 50 页。
:::

<!-- slide -->
---
id: "ch04-p051"
title: "方差的意义"
type: "normal"
original: "51"
---

方差是一个常用来体现随机变量 $X$ 取值分散程度的量. 

如果 $D(X)$ 值大, 表示 $X$ 取值分散程度大, $E(X)$的代表性差; 

而如果 $D(X)$ 值小,  则表示$X$的取值比较集中, 以 $E(X)$ 作为随机变量的代表性好.



:::notes
来源：第四章原课件第 51 页。
:::

<!-- slide -->
---
id: "ch04-p052"
title: "用定义计算方差"
type: "normal"
original: "52"
---

:::columns
:::column
:::card
### 离散型随机变量

$$
D(X)=\sum_{k=1}^{+\infty } [x_{k}-E(X)]^{2}p_{k},
$$

其中 $P\{X=x_k\}=p_k$，$k=1,2,\ldots$ 是 $X$ 的分布律。
:::
:::

:::column
:::fragment
:::card
### 连续型随机变量

$$
D(X)=\int_{-\infty }^{+\infty } [x-E(X)]^{2}f(x)\mathrm{d}x,
$$

其中 $f(x)$ 为 $X$ 的概率密度。
:::
:::
:::
:::

:::notes
来源：第四章原课件第 52 页。
:::

<!-- slide -->
---
id: "ch04-p053"
title: "方差的计算公式"
type: "normal"
original: "53"
---

$$
D(X)=E(X^{2})-[E(X)]^{2}.
$$

:::fragment
**证明**
$$
\begin{aligned}
D(X)&=E\{[X-E(X)]^{2}\}\\
&=E\{X^{2}-2XE(X)+[E(X)]^{2}\}\\
&=E(X^{2})-2E(X)E(X)+[E(X)]^{2}\\
&=E(X^{2})-[E(X)]^{2}
\end{aligned}
$$
:::

:::fragment
$$
D(X)=E(X^{2})-E^{2}(X).
$$
:::

:::notes
来源：第四章原课件第 53 页。
:::

<!-- slide -->
---
id: "ch04-p054"
title: "方差的性质：常数与倍数"
type: "normal"
original: "54"
---

:::columns
:::column
:::theorem 性质 1
设 $C$ 为常数，则

$$
D(C)=0
$$
:::

:::fragment
**证明**

$$
\begin{aligned}D(C)&=E(C^2)-[E(C)]^2\\&=C^2-C^2=0.\end{aligned}
$$
:::
:::
:::column
:::fragment
:::theorem 性质 2
设 $X$ 是随机变量、$C$ 是常数，则

$$
D(CX)=C^2D(X)
$$
:::
:::

:::fragment
**证明**

$$
\begin{aligned}D(CX)&=E\{[CX-E(CX)]^2\}\\&=C^2E\{[X-E(X)]^2\}\\&=C^2D(X).\end{aligned}
$$
:::
:::
:::

:::notes
来源：第四章原课件第 54 页。
:::

<!-- slide -->
---
id: "ch04-p055"
title: "独立随机变量和与差的方差"
type: "normal"
original: "55"
---

:::theorem 性质3
设 $X$, $Y$相互独立, $D(X)$, $D(Y)$存在, 则

:::fragment
$$
D(X\pm Y)=D(X)+D(Y).
$$
:::
:::

:::fragment
**证明**

$$
D(X\pm Y)=E\{[(X\pm Y)-E(X\pm Y)]^{2}\}
$$
:::

:::fragment
$$
=E\{[X-E(X)]\pm [Y-E(Y)]\}^{2}
$$
:::

:::fragment
$$
\begin{gathered}=E[X-E(X)]^{2}+E[Y-E(Y)]^{2}\\ \pm 2E\{[X-E(X)][Y-E(Y)]\}\end{gathered}
$$
:::

:::fragment
$$
=D(X)+D(Y).
$$
:::

:::notes
来源：第四章原课件第 55 页。
:::

<!-- slide -->
---
id: "ch04-p056"
title: "方差性质"
type: "normal"
original: "56"
---
:::card 性质3推广
若$X_{1},X_{2},\cdots ,X_{n}$相互独立，则有

:::fragment
$$
D(X_{1}\pm X_{2}\pm \cdots \pm X_{n})=D(X_{1})+D(X_{2})+\cdots +D(X_{n}).
$$
:::
:::

:::fragment
:::theorem 性质4
$D(X)=0$ 的充要条件是 $X$ 以概率 $1$ 取常数$E(X)$

即: $$P\{X=E(X)\}=1$$
:::
:::

:::notes
来源：第四章原课件第 56 页。
:::

<!-- slide -->
---
id: "ch04-p057"
title: "两点分布：期望与方差"
type: "normal"
original: "57"
---

已知随机变量 $X$ 的分布律为

$$
\begin{array}{c|cc}X & 1 & 0\\\hline p & p & 1-p\end{array}
$$

:::fragment
$$
E(X)=1\cdot p+0\cdot q=p
$$
:::

:::fragment
$$
\begin{aligned}
D(X)
&=E(X^2)-[E(X)]^2\\
&=1^2\cdot p+0^2\cdot(1-p)-p^2\\
&=pq.\end{aligned}
$$
:::

:::notes
来源：第四章原课件第 57 页。
:::

<!-- slide -->
---
id: "ch04-p058"
title: "二项分布：数学期望"
type: "normal"
original: "58"
---

设随机变量 $X$ 服从参数为 $n$, $p$ 二项分布, 其分布律为

:::fragment
$$
P\{X=k\}=\left( \begin{gathered}n\\k\end{gathered}\right) p^{k}(1-p)^{n-k},(k=0,1,2,\cdots ,n, 0 < p < 1)
$$
:::

:::fragment
则有
$$
E(X)=\sum_{k=0}^{n} k\cdot P\{X=k\}
$$
:::

:::fragment
$$
=\sum_{k=0}^{n} k\left( \begin{gathered}n\\k\end{gathered}\right) p^{k}(1-p)^{n-k}
$$
:::

:::notes
来源：第四章原课件第 58 页。
:::

<!-- slide -->
---
id: "ch04-p059"
title: "二项分布：期望推导"
type: "normal"
original: "59"
---

$$
\begin{gathered}=\sum_{k=0}^{n} \frac{kn!}{k!(n-k)!}p^{k}(1-p)^{n-k}\\=\sum_{k=1}^{n} \frac{np(n-1)!}{(k-1)![(n-1)-(k-1)]!}p^{k-1}(1-p)^{(n-1)-(k-1)}\\=np\sum_{k=1}^{n} \frac{(n-1)!}{(k-1)![(n-1)-(k-1)]!}p^{k-1}(1-p)^{(n-1)-(k-1)}\end{gathered}
$$

:::fragment
$$
\begin{gathered}=np[p+(1-p)]^{n-1}\\=np.\end{gathered}
$$
:::

:::notes
来源：第四章原课件第 59 页。
:::

<!-- slide -->
---
id: "ch04-p060"
title: "二项分布：二阶矩"
type: "normal"
original: "60"
---

$$
E(X^{2})=E[X(X-1)+X]=E[X(X-1)]+E(X)
$$

:::fragment
$$
\begin{aligned}
&=\sum_{k=0}^{n} k(k-1)\left( \begin{array}{c}k\\n\end{array}\right) p^{k}(1-p)^{n-k}+np\\
&=\sum_{k=0}^{n} \frac{k(k-1)n!}{k!(n-k)!}p^{k}(1-p)^{n-k}+np\\
&=n(n-1)p^{2}\sum_{k=2}^{n} \frac{(n-2)!}{(n-k)!(k-2)!}p^{k-2}(1-p)^{(n-2)-(k-2)}+np\\
&=n(n-1)p^{2}[p+(1-p)]^{n-2}+np\\
&=(n^{2}-n)p^{2}+np
\end{aligned}
$$
:::

:::notes
来源：第四章原课件第 60 页。
:::

<!-- slide -->
---
id: "ch04-p061"
title: "二项分布：方差"
type: "normal"
original: "61"
---



:::fragment
$$
D(X)=E(X^{2})-[E(X)]^{2}
$$
:::

:::fragment
$$
\begin{gathered}=(n^{2}-n)p^{2}+np-(np)^{2}\\=np(1-p).\end{gathered}
$$
:::

:::notes
来源：第四章原课件第 61 页。
:::

<!-- slide -->
---
id: "ch04-p062"
title: "泊松分布：数学期望"
type: "normal"
original: "62"
---

设$X\sim \pi (\lambda ),$且分布律为

:::fragment
$$
P\{X=k\}=\frac{\lambda ^{k}}{k!}\text{e}^{-\lambda }, k=0,1,2,\cdots , \lambda >0.
$$
:::

:::fragment
则有
:::

:::fragment
$$
\begin{aligned}
E(X)
&=\sum_{k=0}^{\infty } k\cdot \frac{\lambda ^{k}}{k!}\text{e}^{-\lambda }\\
&=\text{e}^{-\lambda }\sum_{k=1}^{\infty } \frac{\lambda ^{k-1}}{(k-1)!}\cdot \lambda\\
&=\lambda \text{e}^{-\lambda }\cdot \text{e}^{\lambda }\\
&=\lambda
\end{aligned}
$$
:::

:::notes
来源：第四章原课件第 62 页。
:::

<!-- slide -->
---
id: "ch04-p063"
title: "泊松分布：方差"
type: "normal"
original: "63"
---

$$
\begin{aligned}
E(X^2)
&=E[X(X-1)+X]\\&=E[X(X-1)]+E(X)\\
&=\sum_{k=0}^{+\infty}k(k-1)\frac{\lambda^k}{k!}e^{-\lambda}+\lambda\\
&=\lambda^2e^{-\lambda}\sum_{k=2}^{+\infty}\cdot\frac{\lambda^{k-2}}{(k-2)!}+\lambda\\
&=\lambda^2e^{-\lambda}e^{\lambda}+\lambda\\
&=\lambda^2+\lambda
\end{aligned}
$$

:::fragment
$$
D(X)=E(X^2)-[E(X)]^2=\lambda^2+\lambda-\lambda^2=\lambda
$$
:::

:::fragment
:::note 结论
泊松分布的期望和方差都等于参数 $\lambda$。
:::
:::

:::notes
来源：第四章原课件第 63 页。
:::

<!-- slide -->
---
id: "ch04-p064"
title: "均匀分布：数学期望"
type: "normal"
original: "64"
---

设$X\sim U(a,b) ,$其概率密度为

:::fragment
$$
f(x)=\left\{ \begin{gathered}\frac{1}{b-a}, a < x < b,\\0, \text{其他}.\end{gathered}\right.
$$
:::

:::fragment
则有

$$
E(X)=\int_{-\infty }^{\infty } xf(x)\mathrm{d}x
$$

$$
=\int_{a}^{b} \frac{1}{b-a}x\mathrm{d}x
$$
:::

:::fragment
$$
=\frac{1}{2}(a+b).
$$
:::

:::notes
来源：第四章原课件第 64 页。
:::

<!-- slide -->
---
id: "ch04-p065"
title: "均匀分布：方差"
type: "normal"
original: "65"
---

**结论**    均匀分布的数学期望位于区间的中点.

:::fragment
$$
\begin{gathered}D(X)=E(X^{2})-[E(X)]^{2}\\=\int_{a}^{b} x^{2}\frac{1}{b-a}\mathrm{d}x-\left( \frac{a+b}{2}\right) ^{2}\\=\frac{(b-a)^{2}}{12}.\end{gathered}
$$
:::

:::notes
来源：第四章原课件第 65 页。
:::

<!-- slide -->
---
id: "ch04-p066"
title: "指数分布：数学期望"
type: "normal"
original: "66"
---

设随机变量 $X$ 服从指数分布，其概率密度为

$$
f(x)=\begin{cases}\frac1\theta e^{-x/\theta},&x>0,\\0,&x\le0.\end{cases}\quad\theta>0
$$

:::fragment
$$
\begin{aligned}
E(X)
&=\int_{-\infty}^{+\infty}xf(x)\,\mathrm dx\\
&=\int_0^{+\infty}x\cdot\frac1\theta e^{-x/\theta}\,\mathrm dx\\
&=\left.-xe^{-x/\theta}\right|_0^{+\infty}+\int_0^{+\infty}e^{-x/\theta}\,\mathrm dx\\
&=\theta
\end{aligned}
$$
:::

:::notes
来源：第四章原课件第 66 页。
:::

<!-- slide -->
---
id: "ch04-p067"
title: "指数分布：方差"
type: "normal"
original: "67"
---

$$
\begin{aligned}
D(X)
&=E(X^{2})-[E(X)]^{2}\\
&=\int_{0}^{+\infty } x^{2}\cdot \frac{1}{\theta }\text{e}^{{-x}/{\theta }}\mathrm{d}x-\theta^{2}\\
&=2\theta^{2}-\theta^{2}\\
&=\theta ^{2}
\end{aligned}
$$


:::fragment
指数分布的期望和方差分别为$\theta$和$\theta ^{2}.$
:::

:::notes
来源：第四章原课件第 67 页。
:::

<!-- slide -->
---
id: "ch04-p068"
title: "正态分布：标准化换元"
type: "normal"
original: "68"
---

设$X\sim N(\mu ,\sigma ^{2}),$其概率密度为

:::fragment
$$
f(x)=\frac{1}{\sqrt{2\pi }\sigma }\text{e}^{-\frac{(x-\mu )^{2}}{2\sigma ^{2}}}, \sigma >0, -\infty < x < +\infty .
$$
:::

:::fragment
则有

$$
E(X)=\int_{-\infty }^{+\infty } xf(x)\mathrm{d}x
$$
:::

:::fragment
$$
=\int_{-\infty }^{+\infty } x\cdot \frac{1}{\sqrt{2\pi }\sigma }\text{e}^{- \frac{(x-\mu )^{2}}{2\sigma ^{2}}}\mathrm{d}x.
$$
:::

:::fragment
令$\frac{x-\mu }{\sigma }=t \Rightarrow x=\mu +\sigma t,$
:::

:::notes
来源：第四章原课件第 68 页。
:::

<!-- slide -->
---
id: "ch04-p069"
title: "正态分布：数学期望"
type: "normal"
original: "69"
---

所以
$$
\begin{aligned}
E(X)
&=\int_{-\infty }^{+\infty } x\cdot \frac{1}{\sqrt{2\pi }\sigma }\text{e}^{- \frac{(x-\mu )^{2}}{2\sigma ^{2}}}\mathrm{d}x\\
&=\frac{1}{\sqrt{2\pi }}\int_{-\infty }^{+\infty } (\mu +\sigma t) \text{e}^{- \frac{t^{2}}{2}}\mathrm{d}t\\
&=\mu \frac{1}{\sqrt{2\pi }}\int_{-\infty }^{+\infty } \text{e}^{-\frac{t^{2}}{2}}\mathrm{d}t+\frac{\sigma }{\sqrt{2\pi }}\int_{-\infty }^{+\infty } t\text{e}^{-\frac{t^{2}}{2}}\mathrm{d}t\\
&=\mu
\end{aligned}
$$



:::notes
来源：第四章原课件第 69 页。
:::

<!-- slide -->
---
id: "ch04-p070"
title: "正态分布：方差推导"
type: "normal"
original: "70"
---

$$
\begin{gathered}D(X)=\int_{-\infty }^{+\infty } (x-\mu )^{2}f(x)\mathrm{d}x\\=\int_{-\infty }^{+\infty } (x-\mu )^{2}\cdot \frac{1}{\sqrt{2\pi }\sigma }\text{e}^{- \frac{(x-\mu )^{2}}{2\sigma ^{2}}}\mathrm{d}x.\end{gathered}
$$

:::fragment
令$\frac{x-\mu }{\sigma }=t,$得
:::

:::fragment
$$
\begin{gathered}D(X)=\frac{\sigma ^{2}}{\sqrt{2\pi }}\int_{-\infty }^{+\infty } t^{2}\text{e}^{-\frac{t^{2}}{2}}\mathrm{d}t\\=\frac{\sigma ^{2}}{\sqrt{2\pi }}\left( \left. -t\text{e}^{-\frac{t^{2}}{2}}\right| _{-\infty }^{+\infty }+\int_{-\infty }^{+\infty } \text{e}^{-\frac{t^{2}}{2}}\mathrm{d}t\right)\end{gathered}
$$
:::

:::notes
来源：第四章原课件第 70 页。
:::

<!-- slide -->
---
id: "ch04-p071"
title: "正态分布：期望与方差"
type: "normal"
original: "71"
---

$$
0+\frac{\sigma^2}{\sqrt{2\pi}}\sqrt{2\pi}=\sigma^2
$$

:::fragment
:::note 结论
正态分布的期望和方差分别为两个参数 $\mu$ 和 $\sigma^2$。
:::
:::

:::fragment
:::plot
{
  "kind": "normal-symbolic"
}
:::
:::

:::notes
来源：第四章原课件第 71 页。
:::

<!-- slide -->
---
id: "ch04-p072"
title: "几何分布：期望与方差"
type: "normal"
original: "72"
---

若随机变量 $X$ 的分布律为

$$
\begin{array}{c|ccccc}X & 1 & 2 & \cdots & k & \cdots\\\hline p_k & p & qp & \cdots & q^{k-1}p & \cdots\end{array}
$$

$p+q=1$，则称 $X$ 服从**几何分布**。

:::fragment
几何分布可作为描述某个试验“首次成功”的概率模型。
:::

:::fragment
:::note 期望与方差
$$
E(X)=\frac1p,\qquad D(X)=\frac{1-p}{p^2}
$$
:::
:::

:::notes
来源：第四章原课件第 72 页。
:::

<!-- slide -->
---
id: "ch04-p073"
title: "常见分布的数字特征"
type: "normal"
original: "73"
---

$$
\begin{array}{c|c|c|c}
\text{分布} & \text{参数} & \text{数学期望} & \text{方差} \\[6pt]
\hline
\rule{0pt}{14pt}\text{两点分布} & 0<p<1 & p & p(1-p) \\[6pt]
\text{二项分布} & n\ge1,\ 0<p<1 & np & np(1-p) \\[6pt]
\text{泊松分布} & \lambda>0 & \lambda & \lambda \\[8pt]
\text{几何分布} & 0<p<1 & \frac1p & \frac{1-p}{p^2} \\[10pt]
\text{均匀分布} & a<b & \frac{a+b}2 & \frac{(b-a)^2}{12} \\[10pt]
\text{指数分布} & \theta>0 & \theta & \theta^2 \\[6pt]
\text{正态分布} & \mu,\ \sigma>0 & \mu & \sigma^2
\end{array}
$$

:::notes
来源：第四章原课件第 73 页。
:::

<!-- slide -->
---
id: "ch04-p074"
title: "三角形密度：求方差"
type: "normal"
original: "74"
---

:::columns
:::column
:::example 例 1
设随机变量 $X$ 具有概率密度

$$
f(x)=\begin{cases}1+x,&-1\le x<0,\\1-x,&0\le x<1,\\0,&\text{其他}.\end{cases}
$$

求 $D(X)$。
:::
:::
:::fragment
:::column
![三角形概率密度函数图像，经过 (-1,0)、(0,1)、(1,0)，区间外为 0](images/triangular-density.svg)
:::
:::
:::

:::fragment
**解**

$$
E(X)=\int_{-1}^0x(1+x)\,\mathrm dx+\int_0^1x(1-x)\,\mathrm dx=0
$$
:::

:::notes
来源：第四章原课件第 74 页。
:::

<!-- slide -->
---
id: "ch04-p075"
title: "三角形密度：二阶矩与方差"
type: "normal"
original: "75"
---

$$
\begin{gathered}E(X^{2})=\int_{-1}^{0} x^{2}(1+x)\mathrm{d}x+\int_{0}^{1} x^{2}(1-x)\mathrm{d}x\\=\frac{1}{6},\end{gathered}
$$

:::fragment
于是
:::

:::fragment
$$
\begin{gathered}D(X)=E(X^{2})-[E(X)]^{2}\\=\frac{1}{6}-0^{2} =\frac{1}{6}.\end{gathered}
$$
:::

:::notes
来源：第四章原课件第 75 页。
:::

<!-- slide -->
---
id: "ch04-p076"
title: "活塞与气缸：装配概率"
type: "normal"
original: "76"
---

:::example 例 2
活塞直径 $X\sim N(22.40,0.03^2)$，气缸直径 $Y\sim N(22.50,0.04^2)$（单位：cm），$X,Y$ 相互独立。任取一只活塞和一只气缸，求活塞能装入气缸的概率。
:::

:::columns
:::column
![同一坐标系中的 X 与 Y 正态密度：X 均值 22.40 cm、标准差 0.03 cm，Y 均值 22.50 cm、标准差 0.04 cm](images/piston-cylinder-xy-density.svg)
:::
:::column
![直径差 Y-X 的正态概率密度，均值 0.10 cm，标准差 0.05 cm，阴影表示差值大于 0 的概率](images/clearance-y-minus-x-density.svg)
:::
:::

:::fragment
**解**：$Y-X\sim N(0.10,\,0.03^2+0.04^2)=N(0.10,\,0.05^2)$。
:::

:::fragment
$$
P\{X<Y\}=P\{Y-X>0\}=P\!\left\{\frac{(Y-X)-0.10}{0.05}>-2\right\}=\Phi(2)=0.9772.
$$
:::

:::notes
来源：第四章原课件第 76 页。
:::

<!-- slide -->
---
id: "ch04-p077"
title: "平方变换：求方差"
type: "normal"
original: "77"
---

:::example 例 3
设连续型随机变量 $X$ 的概率密度为

$$
f(x)=\begin{cases}\cos x,&0\le x\le\frac\pi2,\\0,&\text{其他}.\end{cases}
$$

求随机变量 $Y=X^2$ 的方差 $D(Y)$。
:::

:::fragment
**解**

$$
E(X^2)=\int_{-\infty}^{+\infty}x^2f(x)\,\mathrm dx=\int_0^{\pi/2}x^2\cos x\,\mathrm dx=\frac{\pi^2}4-2
$$
:::

:::fragment
$$
E(X^4)=\int_{-\infty}^{+\infty}x^4f(x)\,\mathrm dx=\int_0^{\pi/2}x^4\cos x\,\mathrm dx
$$
:::

:::notes
来源：第四章原课件第 77 页。
:::

<!-- slide -->
---
id: "ch04-p078"
title: "平方变换：方差计算"
type: "normal"
original: "78"
---

$$
=\frac{\pi ^{4}}{16}-3\pi ^{2}+24,
$$

:::fragment
因为$D(X)=E(X^{2})-[E(X)]^{2},$
:::

:::fragment
所以$D(X^{2})=E(X^{4})-[E(X^{2})]^{2}$
:::

:::fragment
$$
\begin{gathered}=\frac{\pi ^{4}}{16}-3\pi ^{2}+24-\left( \frac{\pi ^{2}}{4}-2\right) ^{2}\\=20-2\pi ^{2}.\end{gathered}
$$
:::

:::notes
来源：第四章原课件第 78 页。
:::

<!-- slide -->
---
id: "ch04-p079"
title: "切比雪夫不等式"
type: "normal"
original: "79"
---

:::theorem
设随机变量 $X$ 具有数学期望 $E(X)=\mu$、方差 $D(X)=\sigma^2$，则对于任意正数 $\varepsilon$，有

$$
P\{|X-\mu|\ge\varepsilon\}\le\frac{\sigma^2}{\varepsilon^2}
$$
:::

![以正态密度曲线示意 X 距均值至少一倍、二倍、三倍标准差的双侧尾部；每幅图左右两侧的阴影均包括超过相应阈值的全部尾部](images/chebyshev-density-tail-regions.svg)

:::fragment
**等价形式**：$P\{|X-\mu|\ge k\sigma\}\le 1/k^2$（图中以正态密度示意）。
:::

:::notes
来源：第四章原课件第 79 页。
图中正态密度仅用于展示双侧尾部区域，不假设切比雪夫不等式中的随机变量必须服从正态分布。图下的 1、1/4、1/9 是切比雪夫上界，不是正态分布对应的实际尾概率。
:::

<!-- slide -->
---
id: "ch04-p080"
title: "切比雪夫不等式：证明"
type: "normal"
original: "80"
---

**证明**：以连续型为例，设 $X$ 的概率密度为 $f(x)$。

$$
\begin{aligned}
P\{\left| X-\mu \right| \ge \varepsilon \} 
&=\int_{\left| x-\mu \right| \ge \varepsilon } f(x)\mathrm{d}x\\
&\le \int_{\left| x-\mu \right| \ge \varepsilon } \frac{\left| x-\mu \right| ^{2}}{\varepsilon ^{2}}f(x)\mathrm{d}x\\
&\le \frac{1}{\varepsilon ^{2}}\int_{-\infty }^{+\infty } (x-\mu )^{2}f(x)\mathrm{d}x\\ 
&=\frac{1}{\varepsilon ^{2}}\sigma ^{2}
\end{aligned}
$$

:::fragment
$$
P\{\left| X-\mu \right| \ge \varepsilon \}\le \frac{\sigma ^{2}}{\varepsilon ^{2}}.
$$
:::

:::fragment
$$
P\{\left| X-\mu \right| \ge \varepsilon \}\le \frac{\sigma ^{2}}{\varepsilon ^{2}} \Leftrightarrow P\{\left| X-\mu \right| < \varepsilon \}\ge 1-\frac{\sigma ^{2}}{\varepsilon ^{2}}.
$$
:::

:::notes
来源：第四章原课件第 80 页。
:::

<!-- slide -->
---
id: "ch04-p081"
title: "方差：意义与计算小结"
type: "summary"
original: "81"
---

1. 方差衡量取值的**分散程度**：

   - **方差大**：取值分散，均值代表性差。
   - **方差小**：取值集中，均值代表性好。

:::fragment
2. 方差的计算公式
:::

:::fragment
$$
\begin{gathered}D(X)=E(X^{2})-[E(X)]^{2},\\D(X)=\sum_{k=1}^{+\infty } [x_{k}-E(X)]^{2}p_{k},\\D(X)=\int_{-\infty }^{+\infty } [x-E(X)]^{2}f(x)\mathrm{d}x.\end{gathered}
$$
:::

:::notes
来源：第四章原课件第 81 页。
:::

<!-- slide -->
---
id: "ch04-p082"
title: "方差：性质与不等式小结"
type: "summary"
original: "82"
---

$$
D(C)=0
$$
$$
D(CX)=C^{2}D(X)
$$
$$
D(X\pm Y)=D(X)+D(Y)
$$

:::fragment
契比雪夫不等式
$$
P\{\left| X-\mu \right| \ge \varepsilon \}\le \frac{\sigma ^{2}}{\varepsilon ^{2}} \Leftrightarrow P\{\left| X-\mu \right| < \varepsilon \}\ge 1-\frac{\sigma ^{2}}{\varepsilon ^{2}}.
$$
:::

:::notes
来源：第四章原课件第 82 页。
:::
