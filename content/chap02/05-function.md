<!-- slide -->
---
id: "ch02-p132"
title: "第五节 · 随机变量的函数的分布"
type: "section"
original: "132"
---

:::card 01
离散型随机变量的函数的分布
:::

:::fragment
:::card 02
连续型随机变量的函数的分布
:::
:::

:::fragment
:::card 03
小结
:::
:::

:::notes
来源：第二章原课件第 132 页。
:::

<!-- slide -->
---
id: "ch02-p133"
title: "从 X 的分布到 Y 的分布"
type: "normal"
original: "133"
---

:::definition
设 $f(x) $ 是定义在随机变量 $X $ 的一切可能值 $x $ 的集合上的函数， 若随机变量 $Y $ 随着 $X $ 取值 $x$ 的值而取 $y=f (x) $ 的值 $, $ 则称随机变量 $Y $ 为随机变量 $X $ 的函数 $, $ 记作 $Y=f(X). $
:::

:::fragment
**问题**
如何根据已知的随机变量 $X $ 的分布求得随机变量 $Y=f(X) $ 的分布 ？
:::

:::notes
来源：第二章原课件第 133 页。
:::

<!-- slide -->
---
id: "ch02-p134"
title: "离散型变换：平方函数"
type: "normal"
original: "134"
---

:::example 例
设 $X$ 的分布律为

$$
\begin{array}{c|cccc}X & -1 & 0 & 1 & 2 \\
 \hline p_k & \frac14 & \frac14 & \frac14 & \frac14\end{array}
$$

求 $Y=X^2$ 的分布律。
:::

:::fragment
**解**

$Y$ 的可能取值为 $0,1,4$。

$$
P(Y=0)=P(X=0)=\frac14
$$
:::

:::notes
来源：第二章原课件第 134 页。
:::

<!-- slide -->
---
id: "ch02-p135"
title: "平方函数：合并概率"
type: "normal"
original: "135"
---

$$
\begin{aligned}P(Y=1)&=P(X=-1)+P(X=1)=\frac12,\\P(Y=4)&=P(X=2)=\frac14.\end{aligned}
$$

:::fragment
$$
\begin{array}{c|ccc}Y & 0 & 1 & 4 \\
 \hline p_k & \frac14 & \frac12 & \frac14\end{array}
$$
:::





:::fragment
:::note 结论
函数值相同时，将相应的概率合并。

$$
\begin{array}{c|cccc}X & -1 & 0 & 1 & 2 \\
 \hline p_k & \frac14 & \frac14 & \frac14 & \frac14\end{array}
$$
:::
:::

:::notes
来源：第二章原课件第 135 页。
:::

<!-- slide -->
---
id: "ch02-p136"
title: "离散型函数分布的求法"
type: "normal"
original: "136"
---

若 $X$ 是离散型随机变量，$Y=g(X)$ 也是离散型随机变量。

$$
\begin{array}{c|ccccc}X & x_1 & x_2 & \cdots & x_k & \cdots \\
 \hline p_k & p_1 & p_2 & \cdots & p_k & \cdots\end{array}
$$

:::fragment
变换后：

$$
\begin{array}{c|ccccc}Y=g(X)&g(x_1)&g(x_2)&\cdots&g(x_k)&\cdots\\
\hline p_k&p_1&p_2&\cdots&p_k&\cdots\end{array}
$$
:::

:::fragment
:::note 结论
若 $g(x_k)$ 中有相同值，应将相应概率合并。
:::
:::

:::notes
来源：第二章原课件第 136 页。
:::

<!-- slide -->
---
id: "ch02-p137"
title: "离散型变换：平方后平移"
type: "normal"
original: "137"
---

:::example 例
设 $X$ 的分布律为

$$
\begin{array}{c|ccc}X & -1 & 1 & 2 \\
 \hline p_k & \frac16 & \frac26 & \frac36\end{array}
$$

求 $Y=X^2-5$ 的分布律。
:::

:::fragment
**解**

$$
\begin{array}{c|cc}Y & -4 & -1 \\
 \hline p_k & \frac12 & \frac12\end{array}
$$
:::

:::notes
来源：第二章原课件第 137 页。
:::

<!-- slide -->
---
id: "ch02-p138"
title: "连续型变换：线性函数"
type: "normal"
original: "138"
---

:::columns
:::column
:::example 例3
设随机变量 $X $ 的概率密度为 $$
f_{X}(x)=\left\{ \begin{array}{c}\frac{x}{8}, 0 < x < 4,\\
0, \text{其他}. \end{array}\right. 
$$

求随机变量 $Y=2X+8$ 的概率密度。
:::
:::
:::column
:::fragment
**解**
先求 $Y=2X+8$ 的分布函数

$$
F_{Y}(y).
$$
:::

:::fragment
$$
F_{Y}(y)=P\{Y\le y\}
$$
:::

:::fragment
$$
=P\{2X+8\le y\}
$$
:::
:::
:::

:::notes
来源：第二章原课件第 138 页。
:::

<!-- slide -->
---
id: "ch02-p139"
title: "线性变换：从分布函数到密度"
type: "normal"
original: "139"
---

$$
\begin{gathered}=P\{X\le \frac{y-8}{2}\} \\
=\int_{-\infty }^{\frac{y-8}{2}} f_{X}(x)\mathrm{d}x\end{gathered}
$$

:::fragment
然后由分布函数求概率密度

$$
\begin{gathered}f_{Y}(y)=F'_{y}(y) \\
=[\int_{-\infty }^{\frac{y-8}{2}} f_{X}(x)\mathrm{d}x]' \\
=f_{X}(\frac{y-8}{2})(\frac{y-8}{2})^{\prime },\end{gathered}
$$
:::

:::notes
来源：第二章原课件第 139 页。
:::

<!-- slide -->
---
id: "ch02-p140"
title: "线性变换：密度结果"
type: "normal"
original: "140"
---
所以
$$
f_{Y}(y)=\left\{ \begin{gathered}\frac{1}{8}(\frac{y-8}{2})\cdot \frac{1}{2}, 0 < \frac{y-8}{2} < 4,\\ 0, \text{其他}.\end{gathered}\right.
$$

:::fragment
$$
=\left\{ \begin{gathered}\frac{y-8}{32}, 8 < y < 16,\\ 0, \text{其他}.\end{gathered}\right.
$$
:::

:::notes
来源：第二章原课件第 140 页。
:::

<!-- slide -->
---
id: "ch02-p141"
title: "连续型变换：平方函数"
type: "normal"
original: "141"
---

:::columns
:::column
:::example 例
设随机变量 $X $ 的概率密度为 $$
f_{X}(x)=\left\{ \begin{array}{c}0, x < 0,\\
x^{3}\text{e}^{-x^{2}}, x\ge 0.\end{array}\right. 
$$

求随机变量 $Y=X^{2}$ 和 $Y=2X+3$ 的概率密度。
:::
:::
:::column
:::fragment
**解**
先求随机变量 $Y=X^{2} $ 分布函数 ，

$$
F_{Y}(y)=P\{Y\le y\}
$$
:::

:::fragment
$$
=P\{X^{2}\le y\}
$$
:::

:::fragment
$$
=P\{-\sqrt{y}\le X\le \sqrt{y}\}
$$
:::

:::fragment
$$
=F_{X}(\sqrt{y})-F_{X}(-\sqrt{y})
$$
:::
:::
:::

:::notes
来源：第二章原课件第 141 页。
:::

<!-- slide -->
---
id: "ch02-p142"
title: "平方变换：密度计算"
type: "normal"
original: "142"
---

$$
=\int_{-\infty }^{\sqrt{y}} f_{X}(x)\mathrm{d}x-\int_{-\infty }^{-\sqrt{y}} f_{X}(x)\mathrm{d}x.
$$

:::fragment
再由分布函数求概率密度.
$$
f_{Y}(y)=F'_{Y}(y)
$$
:::

:::fragment
$$
=f_{X}(\sqrt{y})(\sqrt{y})^{\prime }-f_{X}(-\sqrt{y})(-\sqrt{y})^{\prime }
$$
:::

:::fragment
$$
=\frac{1}{2\sqrt{y}}\cdot (\sqrt{y})^{3}\cdot \text{e}^{-(\sqrt{y})^{2}}+0\cdot \frac{1}{2\sqrt{y}}
$$
:::

:::fragment
$$
=\left\{ \begin{gathered}\frac{y\text{e}^{-y}}{2},y>0,\\0, y\le 0.\end{gathered}\right.
$$
:::

:::notes
来源：第二章原课件第 142 页。
:::

<!-- slide -->
---
id: "ch02-p143"
title: "连续型变换：线性变换的推导"
type: "normal"
original: "143"
---

$$
\Rightarrow x=\frac{y-3}{2},
$$

:::fragment
$$
y=2x+3
$$
:::

:::fragment
$$
f_{Y}(y)=F'_{y}(y)=[\int_{-\infty }^{\frac{y-3}{2}} f_{X}(x)\mathrm{d}x]'
$$
:::

:::fragment
$$
=\left\{ \begin{gathered}(\frac{y-3}{2})^{3}\text{e}^{-(\frac{y-3}{2})^{2}}(\frac{y-3}{2})', y\ge 3,\\0, y < 3.\end{gathered}\right.
$$
:::

:::notes
来源：第二章原课件第 143 页。
:::

<!-- slide -->
---
id: "ch02-p144"
title: "线性变换：结果与归纳"
type: "normal"
original: "144"
---

$$
=\left\{ \begin{array}{c}\frac{1}{2}(\frac{y-3}{2})^{3}\text{e}^{-(\frac{y-3}{2})^{2}}, y\ge 3,\\
0, y < 3.\end{array}\right.
$$

:::fragment
:::note 结论
由上述例题可归纳出计算连续型随机变量的函数的概率密度的方法 。
:::
:::

:::notes
来源：第二章原课件第 144 页。
:::

<!-- slide -->
---
id: "ch02-p145"
title: "单调函数变换定理"
type: "normal"
original: "145"
---

:::theorem
设 $X$ 具有概率密度 $f_X(x)$，$-\infty<x<+\infty$。函数 $g(x)$ 处处可导，且恒有 $g^{\prime}(x)>0$（或恒有 $g^{\prime}(x)<0$）。则 $Y=g(X)$ 是连续型随机变量，其概率密度为

$$
f_Y(y)=\begin{cases}f_X[h(y)]|h^{\prime}(y)|,&\alpha<y<\beta,\\
0,&\text{其他}.\end{cases}
$$
:::

:::fragment
其中 $h(y)$ 为 $g(x)$ 的反函数：

$$
\alpha=\min\{g(-\infty),g(+\infty)\},\qquad\beta=\max\{g(-\infty),g(+\infty)\}
$$
:::

:::notes
来源：第二章原课件第 145 页。
:::

<!-- slide -->
---
id: "ch02-p146"
title: "正态随机变量的线性变换"
type: "normal"
original: "146"
---

:::example 例
设随机变量 $X\sim N(\mu ,\sigma ^{2}) , $ 试证明 $X $ 的线性函数 $Y=aX+b (a\ne 0) $ 也服从正态分布。
:::

:::fragment
**证明**
X 的概率密度为

$$
f_{X}(x)=\frac{1}{\sqrt{2\pi }\sigma }\text{e}^{-\frac{(x-\mu )^{2}}{2\sigma ^{2}}},-\infty < x < +\infty .
$$
:::

:::fragment
设 $y=g(x)=ax+b,$
:::

:::fragment
得 $x=h(y)=\frac{y-b}{a},$
:::

:::fragment
知 $h'(y)=\frac{1}{a}\ne 0.$
:::

:::notes
来源：第二章原课件第 146 页。
:::

<!-- slide -->
---
id: "ch02-p147"
title: "线性变换仍服从正态分布"
type: "normal"
original: "147"
---

由单调变换公式，$Y=aX+b$ 的概率密度为

$$
\begin{aligned}f_Y(y)&=\frac1{|a|}f_X\!\left(\frac{y-b}a\right)\\&=\frac1{|a|\sqrt{2\pi}\sigma}\exp\!\left[-\frac{((y-b)/a-\mu)^2}{2\sigma^2}\right]\\&=\frac1{|a|\sigma\sqrt{2\pi}}\exp\!\left[-\frac{[y-(b+a\mu)]^2}{2(a\sigma)^2}\right],\quad -\infty<y<+\infty.\end{aligned}
$$

:::fragment
:::note 结论
得到

$$
Y=aX+b\sim N(a\mu+b,(a\sigma)^2)
$$
:::
:::

:::notes
来源：第二章原课件第 147 页。
:::

<!-- slide -->
---
id: "ch02-p148"
title: "随机相位：电压变换"
type: "normal"
original: "148"
---

:::example 例
设电压 $V=A\sin \Theta , $ 其中 $A $ 是一个已知的正常数 ， 相角 $\Theta $ 是一个随机变量，且有 $\Theta \sim U(-\frac{\pi }{2},\frac{\pi }{2}),$ 试求电压 $V $ 的概率密度 。
:::

:::fragment
**解**
因为 $v=g(\theta )=A\sin \theta $ 在 $(-\frac{\pi }{2},\frac{\pi }{2})$ 上恒有

$$
g^{\prime}(\theta)=A\cos \theta >0,
$$
:::

:::fragment
所以反函数为 $\theta =h(v)=\mathrm{arcsin}\frac{v}{A},$

$$
h^{\prime}(v)=\frac{1}{\sqrt{A^{2}-v^{2}}},
$$
:::

:::notes
来源：第二章原课件第 148 页。
:::

<!-- slide -->
---
id: "ch02-p149"
title: "随机相位：电压的概率密度"
type: "normal"
original: "149"
---

又由 $\Theta \sim U(-\frac{\pi }{2},\frac{\pi }{2}), $ 知 $\Theta$ 的概率密度为

$$
f(\theta )=\left\{ \begin{gathered}\frac{1}{\pi }, -\frac{\pi }{2} < \theta < \frac{\pi }{2},\\ 0, \text{其他}.\end{gathered}\right.
$$

:::fragment
:::note 结论
由定理得 $V=A\sin \Theta $ 的概率密度为

$$
\varphi (v)=\left\{ \begin{gathered}\frac{1}{\pi }\cdot \frac{1}{\sqrt{A^{2}-v^{2}}}, -A < v < A,\\ 0, \text{其他}.\end{gathered}\right.
$$
:::
:::

:::notes
来源：第二章原课件第 149 页。
:::

<!-- slide -->
---
id: "ch02-p150"
title: "离散型函数分布：小结"
type: "normal"
original: "150"
---

若 $Y=g(X)$，从 $X$ 的分布律进行变换：

$$
\begin{array}{c|ccccc}X & x_1 & x_2 & \cdots & x_k & \cdots \\
 \hline p_k & p_1 & p_2 & \cdots & p_k & \cdots\end{array}
$$

:::fragment
$$
\begin{array}{c|ccccc}Y=g(X)&g(x_1)&g(x_2)&\cdots&g(x_k)&\cdots\\
\hline p_k&p_1&p_2&\cdots&p_k&\cdots\end{array}
$$
:::

:::fragment
:::note 结论
相同的函数值，其概率需要合并。
:::
:::

:::notes
来源：第二章原课件第 150 页。
:::

<!-- slide -->
---
id: "ch02-p151"
title: "连续型函数分布：小结"
type: "normal"
original: "151"
---

**方法1**
$$
\begin{gathered}F_{Y}(y)=P\{Y\le y\}=P\{g(X)\le y\} \\
=\int_{g(x)\le y} f_{X}(x)\mathrm{d}x, (-\infty < x < +\infty ),\end{gathered}
$$

:::fragment
再对 $F_{Y}(y) $ 求导得到 $Y $ 的密度函数 $f_{Y}(y).$
:::

:::fragment
**方法2**
$$
f_{Y}(y)=\left\{ \begin{array}{c}f_{X}[h(y)]\left| h'(y)\right| , \alpha < y < \beta ,\\
0, \text{其他}.\end{array}\right.
$$
:::

:::fragment
注意条件。
:::

:::notes
来源：第二章原课件第 151 页。
:::
