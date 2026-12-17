<!-- slide -->
---
id: ch04-review-cover
title: 第四章 · 概念复习课
type: title
---

随机变量的数字特征

**数学期望、方差、协方差与相关系数**

:::notes
先请学生各用一句话描述均值、方差和相关系数。复习时先说含义，再写定义和适用条件。对应原课 ch04-p001、ch04-p002。
:::

<!-- slide -->
---
id: ch04-review-same-mean
title: 均值相同，分散程度可以不同
type: question
---

:::example 两点分布对照
$X$ 等可能地取 $4,6$，$Y$ 等可能地取 $0,10$。两者都以 $5$ 为均值。
:::

:::fragment
每次取值距均值的距离，$X$ 为 $1$，$Y$ 为 $5$。因此 $X$ 的取值更集中。
:::

:::fragment
**想一想**　这两个变量能取到自己的均值吗？
:::

:::fragment
两者都取不到 $5$。均值由所有取值和对应的概率共同决定。
:::

:::notes
用这一个对照贯穿均值和方差，先定性比较，讲到方差时再量化。对应原课 ch04-p002、ch04-p010、ch04-p050。
:::

<!-- slide -->
---
id: ch04-review-expectation-weights
title: 数学期望按概率加权
type: definition
---

:::definition 数学期望
用分布赋予的权重对取值求平均。离散型的权重是各取值的概率，连续型用密度积分。
:::

:::fragment
$$\begin{aligned}
\text{离散型}\quad E(X)&=\sum_k x_k p_k,\\[0.4em]
\text{连续型}\quad E(X)&=\int_{\mathbb R}x f_X(x)\,\mathrm dx.
\end{aligned}$$
:::

:::fragment
**存在条件**　有限期望要求 $E(|X|)<\infty$，即相应的级数绝对收敛或积分绝对可积。
:::

:::notes
让学生指出两个公式中谁是数值、谁决定权重。连续型密度在一个点的高度没有对应单点概率，区间的权重由积分给出。对应原课 ch04-p009、ch04-p010、ch04-p027。
:::

<!-- slide -->
---
id: ch04-review-function-expectation
title: 函数的期望，按原分布加权
type: normal
---

求 $E(g(X))$ 时，可以对 $g(x)$ 直接用 $X$ 的分布加权。

:::fragment
$$\begin{aligned}
\text{离散型}\quad E(g(X))&=\sum_k g(x_k)p_k,\\
\text{连续型}\quad E(g(X))&=\int_{\mathbb R}g(x)f_X(x)\,\mathrm dx.
\end{aligned}$$
:::

:::fragment
**注意运算顺序**　$E(X^2)$ 是先平方再平均，$[E(X)]^2$ 是先平均再平方。两个量的差就是方差。
:::

:::notes
请学生读出公式里的函数值和概率权重。期望有限时，两种类型都可以沿用 X 的分布直接计算。对应原课 ch04-p034、ch04-p035、ch04-p036、ch04-p053。
:::

<!-- slide -->
---
id: ch04-review-linearity
title: 和的期望可以逐项相加
type: definition
---

:::theorem 期望的线性
当相应期望存在时，对常数 $a,b,c$，
$$E(aX+bY+c)=aE(X)+bE(Y)+c.$$
这条公式对独立或相依的 $X,Y$ 都适用。
:::

:::fragment
**乘积的期望**需要单独判断。若 $X,Y$ 独立且期望有限，则
$$E(XY)=E(X)E(Y).$$
:::

:::fragment
**想一想**　只知道两个变量各自的均值，能求什么？
:::

:::fragment
能求它们的和的期望。乘积的期望一般还需要联合分布或其他条件。
:::

:::notes
让学生解释为什么求和无需先判断独立性。独立是乘积期望拆开的充分条件。对应原课 ch04-p029、ch04-p030。
:::

<!-- slide -->
---
id: ch04-review-indicator-bus
title: 指示变量把事件概率写成期望
type: definition
---

:::definition 事件的指示变量
用 $I_A$ 记录事件 $A$ 是否发生。发生取 $1$，未发生取 $0$。
$$E(I_A)=1\cdot P(A)+0\cdot P(A^{\mathrm c})=P(A).$$
:::

:::fragment
若 $N$ 记录 $n$ 个事件中发生了多少个，则
$$N=\sum_{i=1}^n I_{A_i},\qquad E(N)=\sum_{i=1}^n P(A_i).$$
:::

:::fragment
事件之间可以相依。这里把每个事件各自的发生概率相加，得到发生个数的平均值。
:::

:::notes
请学生解释求和式计算的是发生个数的期望。对应原课 ch04-p031、ch04-p032。
:::

<!-- slide -->
---
id: ch04-review-joint-expectation
title: 两个变量的函数，要按联合分布加权
type: normal
---

若 $g$ 同时用到 $X,Y$，权重来自每一对取值的**联合分布**。

:::fragment
$$\begin{aligned}
\text{离散型}\quad E(g(X,Y))&=\sum_{i,j}g(x_i,y_j)p_{ij},\\[0.4em]
\text{连续型}\quad E(g(X,Y))&=\iint_{\mathbb R^2}g(x,y) f_{X,Y}(x,y)\,\mathrm dx\,\mathrm dy.
\end{aligned}$$
:::

:::fragment
**联系第三章**　两个边缘通常无法还原联合分布。独立时可以用两个边缘的乘积构造联合权重。
:::

:::notes
请学生指出联合分布律中每一格对应的一对取值。连续型公式可在联合密度的支持区域上积分。对应原课 ch04-p036、ch04-p037。
:::

<!-- slide -->
---
id: ch04-review-variance-meaning
title: 方差衡量到均值的平方距离
type: definition
---

:::definition
若二阶矩有限，令 $\mu=E(X)$，则
$$D(X)=E[(X-\mu)^2],\qquad \sigma_X=\sqrt{D(X)}.$$
:::

:::fragment
若只对偏差取平均，$E(X-\mu)=0$。先平方，正负偏差就都计入波动。
:::

:::fragment
**回到开头的对照**　两个变量距离各自均值的大小分别为 $1$ 和 $5$。
$$D(X)=1,\qquad D(Y)=25,\qquad \sigma_X=1,\quad \sigma_Y=5.$$
:::

:::notes
请学生解释为什么 Y 的标准差比 X 大 5 倍，而方差大 25 倍。若 X 的单位为米，标准差的单位仍是米，方差的单位是平方米。对应原课 ch04-p049、ch04-p050、ch04-p051。
:::

<!-- slide -->
---
id: ch04-review-second-moments
title: 方差、二阶矩与均值的平方
type: normal
---

二阶原点矩是 $E(X^2)$，二阶中心矩是 $E[(X-E(X))^2]$。

:::fragment
展开平方，再使用期望的线性。
$$D(X)=E(X^2)-2\mu E(X)+\mu^2=E(X^2)-[E(X)]^2.$$
:::

:::fragment
:::question
若要求 $D(X^2)$，需要计算 $X$ 的哪些矩？
:::
:::

:::fragment
把 $X^2$ 当作新的随机变量，取二阶与四阶原点矩：
$$D(X^2)=E(X^4)-[E(X^2)]^2.$$
:::

:::notes
三种写法分别读作平方的期望、中心化后平方的期望、期望的平方。最后一个公式在四阶矩有限时适用。对应原课 ch04-p053、ch04-p060、ch04-p077、ch04-p078。
:::

<!-- slide -->
---
id: ch04-review-affine-variance
title: 平移改变位置，倍乘改变波动
type: normal
---

令 $Y=aX+b$。均值随变量一起变换。
$$E(Y)=aE(X)+b.$$

:::fragment
减去均值后，平移量 $b$ 抵消，偏差只剩下缩放。
$$Y-E(Y)=a[X-E(X)].$$
:::

:::fragment
对偏差平方再取期望，方差按 $a^2$ 缩放。标准差按 $|a|$ 缩放。
$$D(Y)=a^2D(X),\qquad \sigma_Y=|a|\sigma_X.$$
:::

:::notes
在显示第二步前，问只给每个取值加同一个常数时，取值到均值的距离是否会改变。对应原课 ch04-p054。
:::

<!-- slide -->
---
id: ch04-review-binomial
title: 从一次试验推到二项分布
type: normal
---

一次试验的成功指示变量 $I$ 取 $1$ 的概率为 $p$，取 $0$ 的概率为 $1-p$。

:::fragment
**一次试验**　因为 $E(I^2)=E(I)=p$，所以
$$E(I)=p,\qquad D(I)=p-p^2=p(1-p).$$
:::

:::fragment
**独立重复 $n$ 次**　总成功次数 $N=\sum_{i=1}^n I_i$。
$$E(N)=np,\qquad D(N)=np(1-p).$$
:::

:::fragment
成功次数的期望来自**期望的线性**。在这一模型中，各次试验独立，方差也可以逐项相加。
:::

:::notes
用每个指示变量的均值和方差推导二项分布的数字特征。追问独立性在哪一步起作用，随后用协方差解释交叉项。对应原课 ch04-p055、ch04-p057、ch04-p058、ch04-p061。
:::

<!-- slide -->
---
id: ch04-review-chebyshev
title: 只用均值和方差，怎样给尾部概率设上界？
type: question
---

设 $\mu=E(X)$、$0<\sigma^2=D(X)<\infty$。切比雪夫不等式给出
$$P(|X-\mu|\ge k\sigma)\le\frac1{k^2},\qquad k>0.$$

![用密度曲线示意距离均值至少一、二、三倍标准差的双侧尾部](../../chap04/images/chebyshev-density-tail-regions.svg)

:::fragment
**尾部**是偏离均值至少 $k\sigma$ 的两侧区域，界限约束的是两侧的总概率。
:::

:::fragment
**上界**给出概率最多是多少。只要均值和方差满足条件，离散型和连续型都可以用。
:::

:::notes
请先让学生指出两侧阴影，再读出补事件的严格不等号。上界可以很宽松。证明直觉是在尾部每一项的平方偏差至少为 k²σ²，贡献受总方差限制。对应原课 ch04-p079、ch04-p080。
:::

<!-- slide -->
---
id: ch04-review-covariance
title: 协方差把两个变量的偏差相乘
type: definition
---

:::definition
设 $X,Y$ 的二阶矩有限，记 $\mu_X=E(X),\,\mu_Y=E(Y)$。
$$\operatorname{Cov}(X,Y)=E[(X-\mu_X)(Y-\mu_Y)].$$
:::

:::fragment
若两者都高于均值，或都低于均值，乘积为正。若一个偏高、一个偏低，乘积为负。
:::

:::fragment
展开乘积即可用三个期望计算协方差。
$$\operatorname{Cov}(X,Y)=E(XY)-E(X)E(Y).$$
:::

:::fragment
正负贡献可能抵消。$X$ 与自身的协方差就是 $D(X)$。
:::

:::notes
请学生在以两变量均值为原点的坐标图上标记四个象限中偏差乘积的正负。计算 E(XY) 通常需要联合分布。对应原课 ch04-p085、ch04-p087、ch04-p089。
:::

<!-- slide -->
---
id: ch04-review-sum-variance
title: 和与差的方差都包含协方差项
type: normal
---

把和或差中心化后平方，会出现两个偏差的乘积。取期望后，这一项就是协方差的两倍。

:::fragment
$$\begin{aligned}
D(X+Y)&=D(X)+D(Y)+2\operatorname{Cov}(X,Y),\\
D(X-Y)&=D(X)+D(Y)-2\operatorname{Cov}(X,Y).
\end{aligned}$$
:::

:::fragment
若 $\operatorname{Cov}(X,Y)=0$，和与差的方差都等于两个方差之和。独立且二阶矩有限时，这个条件自动满足。
:::

:::notes
先问为何减法时两个方差仍相加，再揭示公式。说明展开时两个平方项都为正，只有交叉项改变号。对应原课 ch04-p055、ch04-p084、ch04-p088。
:::

<!-- slide -->
---
id: ch04-review-correlation
title: 相关系数是标准化后的协方差
type: definition
---

:::definition
当 $0<\sigma_X,\sigma_Y<\infty$ 时，
$$\rho_{XY}=\frac{\operatorname{Cov}(X,Y)}{\sigma_X\sigma_Y},
\qquad -1\le\rho_{XY}\le1.$$
:::

:::fragment
用两个标准差的乘积作分母，单位相消。分母为正，所以 $\rho_{XY}$ 与协方差同号，并且同时为 $0$。
:::

:::fragment
若一个变量的方差为 $0$，相关系数无定义。
:::

:::notes
请学生指出用什么量去掉协方差的单位。方差为零的变量几乎必然是常数，因此不能用于上面的除法。对应原课 ch04-p085、ch04-p103。
:::

<!-- slide -->
---
id: ch04-review-zero-correlation
title: 零相关时，两个变量仍可能相依
type: question
---

:::example 零相关的反例
$X$ 等可能地取 $-1,0,1$，令 $Y=X^2$。两者的相关系数是多少？它们独立吗？
:::

:::fragment
**相关系数**　$E(X)=E(XY)=E(X^3)=0$，所以 $\operatorname{Cov}(X,Y)=0$。两个方差都为正，因此 $\rho_{XY}=0$。
:::

:::fragment
**独立性**　给定 $X=0$，事件 $Y=0$ 的概率发生变化。
$$P(Y=0\mid X=0)=1,\qquad P(Y=0)=\frac13.$$
因此 $X,Y$ 相依。
:::

:::fragment
**一般关系**　两个方差均正且有限时，独立一定推出零相关。这个例子说明反向推论需要额外条件。
:::

:::notes
这是原课余弦反例的离散对照。请学生分别解释三次方期望为何为零，以及为什么给定 X=0 后 Y=0 的概率变大。对应原课 ch04-p101-1、ch04-p102。
:::

<!-- slide -->
---
id: ch04-review-joint-normal
title: 二维正态下，零相关可以推出独立
type: definition
---

:::theorem 二维正态的独立性判据
若 $(X,Y)$ 服从二维正态分布且两个方差均为正，则
$$\rho_{XY}=0\quad\Longleftrightarrow\quad X,Y\text{ 相互独立}.$$
:::

:::fragment
**想一想**　题目只说 $X,Y$ 各自服从正态分布，能直接用这条判据吗？
:::

:::fragment
两个正态边缘的信息还不够。使用这条判据前，要确认**联合分布**是二维正态。
:::

:::notes
联系第三章关于正态边缘和联合正态的区别。先请学生说出定理的前提，再判断题目给的信息是否满足前提。对应原课 ch04-p090、ch04-p096。
:::

<!-- slide -->
---
id: ch04-review-exit-check
title: 用三个问题检验理解
type: summary
---

:::question
1. 两个相依变量的期望能相加吗？
2. 为什么给每个取值加同一个常数，方差不变？
3. 在什么条件下可以从零相关推出独立？
:::

:::fragment
**1**　能。期望存在时，$E(X+Y)=E(X)+E(Y)$。
:::

:::fragment
**2**　取值和均值一起平移，两者之差保持不变。
:::

:::fragment
**3**　在本章的判据中，要确认 $(X,Y)$ 联合正态，且相关系数有定义。
:::

:::notes
依次揭示三条答案。第三问可请学生用“边缘正态”和“联合正态”各说一句，并回顾平方反例。对应原课 ch04-p030、ch04-p054、ch04-p096、ch04-p102。
:::
