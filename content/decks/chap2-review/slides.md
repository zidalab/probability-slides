<!-- slide -->
---
id: ch02-review-cover
title: 第二章 · 概念复习课
type: title
---

随机变量及其分布

**关键概念、常见误解与概率模型**

:::notes
本次复习围绕原章五节内容，不引入数字特征、联合分布或统计推断。先请学生说出最困惑的一个概念。对应原课：ch02-p001、ch02-p017、ch02-p129、ch02-p151。
:::

<!-- slide -->
---
id: ch02-review-main-thread
title: 这一章究竟在研究什么？
type: normal
---

$$
\text{试验结果}\ \longrightarrow\ X\ \longrightarrow\ \text{分布}\ \longrightarrow\ \text{事件概率}
$$

**想一想**：知道 $X$ “可能取哪些数”，就能计算概率了吗？

:::fragment
还不够。还需要知道：**概率如何分配到这些取值或区间上**。
:::

:::fragment
:::important 本次复习的主线
先读懂随机变量，再选对分布表达，最后把问题翻译成事件。
:::
:::

:::notes
先让学生区分“取值范围”与“概率规律”。同样的取值范围可以对应不同分布。对应原课：ch02-p008、ch02-p019、ch02-p069、ch02-p091。
:::

<!-- slide -->
---
id: ch02-review-random-variable-map
title: 随机的是结果，固定的是对应规则
type: definition
---

:::definition 随机变量
$X$ 是把每个试验结果 $\omega$ 对应到一个实数 $X(\omega)$ 的函数。
:::

掷两次硬币，$X$ 表示正面次数：

$$
X(\text{正正})=2,\quad X(\text{正反})=X(\text{反正})=1,\quad X(\text{反反})=0
$$

**想一想**：同一个结果“正反”，$X$ 能一会儿是 1、一会儿是 2 吗？

:::fragment
不能。**对应规则是确定的**；试验前不确定的是哪一个结果会出现。
:::

:::notes
强调输入不是实数，而是试验结果。例子是原章“结果数量化”的简化回顾，此处不需要硬币均匀或独立假设。对应原课：ch02-p006、ch02-p007、ch02-p010。
:::

<!-- slide -->
---
id: ch02-review-value-and-event
title: 一个取值，可以对应多个结果
type: normal
---

仍令 $X$ 为两次掷硬币的正面次数。

$$
\{X=1\}=\{\text{正反},\text{反正}\}
$$

**想一想**：“$X=1$”是一个数，还是一个事件？

:::fragment
$1$ 是取值；$\{X=1\}$ 是**使这个取值出现的全部试验结果组成的事件**。
:::

:::fragment
若两次独立掷均匀硬币，四个结果等可能，则

$$
P(X=1)=\frac14+\frac14=\frac12.
$$
:::

:::notes
请学生先列出事件中的结果，再求概率，避免把随机变量取值与基本结果混为一谈。独立、均匀条件仅用于最后一步。对应原课：ch02-p010、ch02-p019、ch02-p076。
:::

<!-- slide -->
---
id: ch02-review-same-distribution
title: 同分布，是否就是同一个随机变量？
type: question
---

抛一枚均匀硬币，规定

$$
\begin{array}{c|cc}
\text{结果}&\text{正面}&\text{反面}\\
\hline
X_1&1&-1\\
X_2&-1&1
\end{array}
$$

**想一想**：$X_1$ 与 $X_2$ 是否相同？分布是否相同？

:::fragment
**随机变量不同**：同一次试验结果下，它们的值不同。
:::

:::fragment
**分布相同**：两者取 $-1$ 与 $1$ 的概率都为 $1/2$。
:::

:::notes
沿用原章例子。分布描述取值及其概率，不保留每个试验结果与数值的全部对应细节。对应原课：ch02-p084。
:::

<!-- slide -->
---
id: ch02-review-discrete-continuous
title: 取值无限多，就一定是连续型吗？
type: question
---

:::columns
:::column
**离散型**

可能值是有限个或可列无限多个。

首次命中所需次数：

$$
1,2,3,\ldots
$$
:::
:::column
**本章的连续型模型**

用密度描述区间上的概率。

例如：等车时间、寿命、测量误差。
:::
:::

:::fragment
:::note 答案
不一定。首次命中次数有无限多个可能值，仍是离散型。分类不能只看“有限还是无限”。
:::
:::

:::notes
连续型的正式定义以存在密度为准，避免把“取值连续”当作充分判据。本章不展开其他类型随机变量。对应原课：ch02-p012、ch02-p014、ch02-p016、ch02-p091。
:::

<!-- slide -->
---
id: ch02-review-probability-law
title: 分布律：给每个取值分配概率
type: definition
---

$$
\begin{array}{c|ccc}
X&0&1&2\\
\hline
P(X=x)&0.2&c&0.5
\end{array}
$$

**想一想**：为什么不能任意填写 $c$？

:::fragment
各个取值互不相容，并涵盖全部可能结果：

$$
p_k\ge0,\qquad \sum_k p_k=1.
$$
:::

:::fragment
所以 $c=1-0.2-0.5=0.3$。**分布律中的数字是概率，不是频数。**
:::

:::notes
请学生说出归一性背后的事件关系，而不是直接背公式。这是原章性质的简短检查例。对应原课：ch02-p019、ch02-p020。
:::

<!-- slide -->
---
id: ch02-review-bernoulli-binomial
title: 一次成败，与多次成功次数
type: normal
---

:::columns
:::column
**两点分布**

一次试验只记录成功或失败：

$$
P(X=1)=p,\quad P(X=0)=1-p.
$$
:::
:::column
**二项分布 $b(n,p)$**

$n$ 次独立、同成功概率的试验，记录成功次数：

$$
X=0,1,\ldots,n.
$$
:::
:::

**想一想**：掷骰子时，能否做伯努利试验？

:::fragment
可以。若只观察“是否出现 1 点”，每次试验就只有成功与失败两类结果。
:::

:::notes
区分物理试验有几种结果与研究者如何定义成功事件。对应原课：ch02-p023、ch02-p028、ch02-p029、ch02-p030、ch02-p065。
:::

<!-- slide -->
---
id: ch02-review-binomial-assumptions
title: 先检查假设，再使用二项公式
type: normal
---

:::definition 二项模型的三项条件
固定试验次数 $n$；各次试验相互独立；每次成功概率都为 $p$。
:::

**想一想**：从一个小盒中不放回抽产品，次品数一定服从二项分布吗？

:::fragment
不一定。取出一件后，盒中比例会变化，后续试验通常**不独立**。
:::

:::fragment
:::note 原课中的近似
总体很大、抽取比例很小时，可以近似按放回抽样处理。应说明这是近似，而非忽略假设。
:::
:::

:::notes
不引入超几何分布公式。让学生给出一个会破坏二项假设的具体机制。对应原课：ch02-p028、ch02-p029、ch02-p034、ch02-p035。
:::

<!-- slide -->
---
id: ch02-review-geometric-count
title: 首次成功：数的是哪一种次数？
type: normal
---

不断独立试验，每次成功概率为 $p$（$0<p<1$），$X$ 是**直到首次成功的总试验次数**。

**想一想**：$X=3$ 对应怎样的过程？

:::fragment
前两次失败，第三次成功。故

$$
P(X=k)=(1-p)^{k-1}p,\qquad k=1,2,\ldots
$$
:::

:::fragment
:::important 计数约定
本章的几何分布包含最后的成功试验，最小值是 1。若只数失败次数，最小值才是 0。
:::
:::

:::notes
用“失败、失败、成功”口头检查指数 k-1 的含义。不要让学生把不同教材的几何分布约定混用。对应原课：ch02-p012、ch02-p062、ch02-p063。
:::

<!-- slide -->
---
id: ch02-review-poisson-count
title: 泊松分布：一个区间内的发生次数
type: normal
---

:::columns
:::column
记录某个时间段内的来电次数 $X$。

$$
P(X=k)=\frac{\lambda^k}{k!}e^{-\lambda}
$$

$k=0,1,2,\ldots$，$\lambda>0$，记作 $X\sim\pi(\lambda)$。

**想一想**：$\lambda=2$，是否表示每次恰好发生 2 次？
:::
:::column
:::plot
kind: poisson
lambdas: [2]
x: [0, 8]
labelSize: 36
:::
:::
:::

:::fragment
不是。$\lambda$ 描述这个区间的平均发生次数，$X$ 仍可能为 $0,1,2,\ldots$。
:::

:::notes
图上 k=1 与 k=2 同高不影响说明参数不是固定取值。区间长度与参数必须对应；此页沿用原章的泊松建模语境，不推出泊松过程新结论。对应原课：ch02-p039、ch02-p040、ch02-p043。
:::

<!-- slide -->
---
id: ch02-review-poisson-approximation
title: 为什么“很少发生”还不够？
type: question
---

二项分布的泊松近似考虑：**机会很多、每次概率很小**，且 $\lambda=np$。

**想一想**：$b(3,0.01)$ 与 $b(1000,0.0001)$，哪一个更符合这个近似思路？

:::fragment
后者：有大量机会，且每次事件概率很小。

$$
b(1000,0.0001)\approx\pi(0.1).
$$
:::

:::fragment
:::note
泊松近似保留总的发生次数尺度 $np$。应先确认二项假设，再判断近似是否合适。
:::
:::

:::notes
不要把经验阈值写成无条件定理。这里只讨论近似思路，不给新的误差界。对应原课：ch02-p038、ch02-p042、ch02-p044、ch02-p055、ch02-p066。
:::

<!-- slide -->
---
id: ch02-review-pcr-count-and-readout
title: 分子数，与阳性读出不是同一个量
type: example
---

:::example 数字 PCR 的概念回顾
每滴分子数 $X\sim\pi(1)$；仪器只报告阴性或阳性。令 $Y=0$ 表示阴性，$Y=1$ 表示阳性。
:::

**想一想**：$Y=1$，是否就意味着 $X=1$？

:::fragment
不是。阳性对应的是**至少一个分子**：

$$
\{Y=1\}=\{X\ge1\}.
$$
:::

:::fragment
$$
P(Y=1)=1-P(X=0)=1-e^{-1}\approx0.632.
$$

同一个试验可以定义不同的随机变量；读出可能合并多个取值。
:::

:::notes
保留原章的特色应用，但聚焦计数与二元读出的区别，不涉及参数估计方法。对应原课：ch02-p050、ch02-p051-1、ch02-p052、ch02-p054。
:::

<!-- slide -->
---
id: ch02-review-cdf-threshold
title: CDF：把阈值左边的概率累积起来
type: definition
---

:::definition 分布函数
$$
F(x)=P(X\le x),\qquad x\in\mathbb R.
$$
:::

**想一想**：$F(1.5)$ 中，1.5 一定要是 $X$ 的可能值吗？

:::fragment
不需要。$x$ 是**任意固定阈值**；$X$ 是随机变量。
:::

:::fragment
$F(1.5)$ 累积所有不超过 1.5 的取值概率，**并不等于 $P(X=1.5)$**。
:::

:::notes
反复区分大写 X 与小写 x。可以指向数轴询问阈值移动时事件如何变化。对应原课：ch02-p068、ch02-p069、ch02-p085。
:::

<!-- slide -->
---
id: ch02-review-cdf-from-law
title: 从分布律到 CDF：不是另一个分布
type: normal
---

三次独立掷均匀硬币，$X$ 为正面次数：

$$
\begin{array}{c|cccc}
x&0&1&2&3\\
\hline
P(X=x)&1/8&3/8&3/8&1/8\\
F(x)&1/8&4/8&7/8&1
\end{array}
$$

**想一想**：为什么 $F(1)$ 是 $4/8$，不是 $3/8$？

:::fragment
因为 $F(1)=P(X=0)+P(X=1)$。**CDF 是累计量，分布律是单点量。**
:::

:::fragment
当 $1\le x<2$ 时，没有新的取值加入，故 $F(x)=4/8$。
:::

:::notes
逐列累加，可让学生解释“阶梯平台”为什么出现。以下 CDF 端点检查继续沿用此分布。对应原课：ch02-p076、ch02-p077、ch02-p078、ch02-p085。
:::

<!-- slide -->
---
id: ch02-review-cdf-properties
title: 阈值增大，概率只能增加或保持
type: normal
---

$$
x_1<x_2\quad\Longrightarrow\quad
\{X\le x_1\}\subseteq\{X\le x_2\}
$$

因此 $F(x_1)\le F(x_2)$。CDF **单调不减**，不要求严格递增。

**想一想**：一个合法的 CDF，还必须满足什么边界要求？

:::fragment
$$
0\le F(x)\le1,\qquad
\lim_{x\to-\infty}F(x)=0,\quad
\lim_{x\to+\infty}F(x)=1.
$$

两端是极限；不要求在某个有限位置就达到 0 或 1。
:::

:::notes
请学生以硬币 CDF 的平台反驳“必须严格递增”，以正态 CDF 说明有限位置不必达到 1。对应原课：ch02-p072、ch02-p073、ch02-p115。
:::

<!-- slide -->
---
id: ch02-review-cdf-right-continuity
title: CDF 为什么在跳跃处取右边的值？
type: question
---

:::columns
:::column
$F(x)=P(X\le x)$；均匀硬币：

$$
P(X=0)=P(X=1)=\frac12.
$$

$$
F(x)=
\begin{cases}
0,&x<0,\\
1/2,&0\le x<1,\\
1,&x\ge1.
\end{cases}
$$
:::
:::column
:::plot
kind: discrete-cdf
values: [0, 1]
probabilities: [0.5, 0.5]
x: [-0.6, 1.6]
:::
:::
:::

**想一想**：$F(0)$ 应该是 0，还是 $1/2$？

:::fragment
是 $1/2$。**$\le$ 包含取值 0**，所以 $F(0)$ 取上方实心点的值。
:::

:::fragment
从右侧趋近，$F(0^+)=F(0)$。右连续**不等于处处连续**。
:::

:::notes
先读空心点与实心点：x=0 处的 0 是左极限，1/2 才是函数值。右侧平台包含跳点，所以沿右侧接近仍是 1/2。请学生解释 x=1 处为什么取 1，而不是 1/2。对应原课：ch02-p070、ch02-p071、ch02-p074。
:::

<!-- slide -->
---
id: ch02-review-cdf-jump
title: CDF 的跳跃，记录了单点概率
type: normal
---

记 $F(a^-)=\lim_{x\rightarrow a^-}F(x)$，它不包含取值 $a$ 的概率。

$$
P(X=a)=F(a)-F(a^-).
$$

**想一想**：三枚硬币的 CDF 在 $a=1$ 处跳了多高？

:::fragment
$$
F(1)-F(1^-)=\frac48-\frac18=\frac38=P(X=1).
$$
:::

:::fragment
:::important
跳跃高度是单点概率；$F(a)$ 的高度则是到 $a$ 为止的累计概率。
:::
:::

:::notes
先请学生区分“函数值”与“增量”。这是原章分布律与 CDF 关系的直接再解释。对应原课：ch02-p074、ch02-p077、ch02-p085。
:::

<!-- slide -->
---
id: ch02-review-cdf-interval-endpoints
title: 区间端点：先看等号，再做差
type: question
---

三枚硬币的正面次数 $X$，比较

$$
P(1<X\le3)\quad\text{与}\quad P(1<X<3).
$$

:::fragment
第一项含 $X=2,3$：

$$
P(1<X\le3)=F(3)-F(1)=1-\frac48=\frac12.
$$
:::

:::fragment
第二项只含 $X=2$：

$$
P(1<X<3)=\frac38.
$$

**相差的正是端点概率 $P(X=3)=1/8$。**
:::

:::notes
对离散变量，不要机械套“开闭区间无差别”。这两种区间取概率不同，源于被包含的取值不同。对应原课：ch02-p075、ch02-p079、ch02-p080。
:::

<!-- slide -->
---
id: ch02-review-density-area
title: 密度：把概率放在面积里
type: definition
---

:::definition 连续型的概率表达
$$
F(x)=\int_{-\infty}^{x}f(t)\,\mathrm dt,\qquad
P(a<X\le b)=\int_a^b f(t)\,\mathrm dt.
$$
:::

**想一想**：求区间概率时，应该读曲线高度，还是算曲线下的面积？

:::fragment
算**面积**。密度 $f$ 不是区间概率；它经过积分才产生概率。
:::

:::fragment
合法密度要求 $f(x)\ge0$，并且**总面积为 1**。
:::

:::notes
可以先口述“宽度×高度”的小区间近似，再指向积分；不把近似当作任意有限区间的精确公式。对应原课：ch02-p091、ch02-p092、ch02-p093。
:::

<!-- slide -->
---
id: ch02-review-density-above-one
title: 密度能超过 1 吗？
type: question
---

$X$ 在 $(0,1/2)$ 上均匀分布，其密度为

$$
f(x)=
\begin{cases}
2,&0<x<1/2,\\
0,&\text{其他}.
\end{cases}
$$

**想一想**：$f(x)=2$ 是否违反“概率不超过 1”？

:::fragment
没有。这里的 2 是**密度高度**：

$$
\int_0^{1/2}2\,\mathrm dx=1,\qquad
P(0<X<1/4)=2\times\frac14=\frac12.
$$
:::

:::notes
这是均匀分布的简化检查例。密度的纵轴不是概率轴；概率由面积给出。对应原课：ch02-p091、ch02-p092、ch02-p100。
:::

<!-- slide -->
---
id: ch02-review-zero-point-probability
title: 单点概率为零，不等于不可能
type: question
---

$X\sim U(0,1)$，问：

$$
P(X=0.5)=? 
$$

:::fragment
单点没有区间宽度，故 $P(X=0.5)=0$。
:::

:::fragment
:::note
0.5 仍在可能取值范围内。**概率为零不能反过来推出事件不可能。**
:::
:::

:::fragment
对本章连续型随机变量，端点的单点概率为零，因此区间开闭不影响概率。
:::

:::notes
请学生对照离散 CDF 的端点页。不要推广为“任何零概率事件都是空事件”，也不照搬原章关于离散零概率事件的绝对表述。对应原课：ch02-p094、ch02-p095。
:::

<!-- slide -->
---
id: ch02-review-law-cdf-density
title: 三种表达：各自在回答什么？
type: summary
---

$$
\begin{array}{c|c|c}
\text{表达}&\text{回答的问题}&\text{适用范围}\\
\hline
p_k=P(X=x_k)&\text{这个取值有多大概率？}&\text{离散型}\\
F(x)=P(X\le x)&\text{到这个阈值累计了多少？}&\text{所有随机变量}\\
f(x)&\text{概率在附近如何分布？}&\text{本章连续型}
\end{array}
$$

**想一想**：离散型有 CDF 吗？连续型能用 CDF 算概率吗？

:::fragment
都可以。**CDF 是本章的统一语言**；离散型用求和累积，连续型用积分累积。
:::

:::notes
不把 PDF 和 CDF 混称为“分布函数”。连续型中的 f=F' 在密度连续处使用，避免认为任意跳跃 CDF 都可以求导得到概率分布。对应原课：ch02-p019、ch02-p069、ch02-p085、ch02-p091、ch02-p129。
:::

<!-- slide -->
---
id: ch02-review-uniform-interval-length
title: 均匀：等长区间，而非“每点概率相等”
type: normal
---

:::columns
:::column
$X\sim U(a,b)$，概率按**有效区间长度**分配。

$$
P(c<X<d)=\frac{d-c}{b-a}
$$

此式要求 $(c,d)$ 位于 $(a,b)$ 内。

**想一想**：$X\sim U(0,5)$ 时，$P(4<X<7)$ 等于 $3/5$ 吗？
:::
:::column
:::plot
kind: uniform
:::
:::
:::

:::fragment
不是。与取值范围重合的只有 $(4,5)$，概率为 $(5-4)/5=1/5$。
:::

:::notes
均匀分布的参数是区间端点，不是位置与标准差。注意支持范围外密度为零。图为一般 U(a,b) 的示意，不对应 0–5 的数值刻度。对应原课：ch02-p100、ch02-p101、ch02-p102、ch02-p103。
:::

<!-- slide -->
---
id: ch02-review-exponential-scale
title: 指数分布：先读清参数约定
type: normal
---

:::columns
:::column
本章使用尺度参数 $\theta>0$：

$$
f(x)=\frac1\theta e^{-x/\theta},\quad x>0.
$$

$$
F(x) = \int_{0}^{x} \frac{1}{\theta} e^{-t/\theta} \, dt = 1 - e^{-x/\theta},  x > 0
$$

$$
P(X>t)=e^{-t/\theta},\quad t\ge0.
$$

**想一想**：同一 $t>0$ 下，$\theta$ 越大，超过 $t$ 的概率越大还是越小？
:::
:::column
:::plot
kind: exponential
thetas: [1, 2]
x: [0, 6]
cdf: true
:::
:::
:::

:::fragment
越大。$t/\theta$ 越小，$e^{-t/\theta}$ 越大；图上的 CDF 累积得更慢。
:::

:::notes
不要把尺度 θ 误当作率参数。若学生见过 λe^{-λx}，说明两种记法满足 λ=1/θ，但课堂计算统一使用原章 θ。对应原课：ch02-p106、ch02-p107。
:::

<!-- slide -->
---
id: ch02-review-exponential-memoryless
title: 无记忆性：条件下的剩余寿命
type: normal
---

:::example 灯管寿命
$X$ 服从尺度 $\theta=2000$ 小时的指数分布。已使用超过 1000 小时，再使用超过 1000 小时的概率是什么？
:::

:::fragment
问的是条件概率，**总寿命需超过 2000 小时**：

$$
P(X>2000\mid X>1000)
=\frac{e^{-2000/2000}}{e^{-1000/2000}}
=e^{-1/2}.
$$
:::

:::fragment
它等于新灯管超过 1000 小时的概率。**剩余寿命的分布不因已用时长改变。**
:::

:::notes
这是模型性质，不表示任意设备寿命都无记忆，更不意味着嵌套事件 X>2000 与 X>1000 独立。可询问学生为什么分子对应 2000 而不是 1000。对应原课：ch02-p108、ch02-p109。
:::

<!-- slide -->
---
id: ch02-review-normal-parameters
title: 正态分布：位置与宽度由谁控制？
type: normal
---

:::columns
:::column
记法：$X\sim N(\mu,\sigma^2)$。

- $\mu$ 控制对称轴的位置。
- $\sigma$ 控制分布的宽窄。
- 第二个参数写的是 **$\sigma^2$**。

**想一想**：$N(0,4)$ 的标准差是 4 吗？
:::
:::column
:::plot
kind: normal
series: [[0, 1], [2, 1], [0, 2]]
x: [-5, 6]
labelSize: 40
:::
:::
:::

:::fragment
不是，是 $\sigma=2$。固定 $\mu$ 时，$\sigma$ 越大，曲线越宽、峰越低，总面积仍为 1。
:::

:::notes
图中 μ=2、σ=1 演示平移；μ=0、σ=2 演示变宽。不把宽度变化误认为概率总量变化，不展开第四章数字特征运算。对应原课：ch02-p111、ch02-p112、ch02-p113、ch02-p114。
:::

<!-- slide -->
---
id: ch02-review-normal-standardization
title: 标准化：离中心有几个标准差？
type: normal
---

$$
X\sim N(\mu,\sigma^2)
\quad\Longrightarrow\quad
Z=\frac{X-\mu}{\sigma}\sim N(0,1).
$$

**想一想**：温度 $X\sim N(90,0.5^2)$，89 对应的标准化位置是多少？

:::fragment
$$
z=\frac{89-90}{0.5}=-2.
$$

负号表示在中心左侧；2 表示距离是两个标准差。
:::

:::fragment
$$
P(X<89)=P(Z<-2)=\Phi(-2)\approx0.0228.
$$
:::

:::notes
强调分母是 σ，不是 σ²；标准化时事件的不等式也同步变换。对应原课：ch02-p123、ch02-p124、ch02-p127。
:::

<!-- slide -->
---
id: ch02-review-normal-cdf-tail
title: 正态表给的是左侧累计概率
type: normal
---

:::columns
:::column
标准正态表给出

$$
\Phi(z)=P(Z\le z).
$$

**想一想**：求右尾 $P(Z>1)$，能直接读 $\Phi(1)$ 吗？

:::fragment
不能。应取补集：

$$
P(Z>1)=1-\Phi(1).
$$
:::
:::
:::column
:::plot
kind: normal
series: [[0, 1]]
x: [-4, 4]
shade: [1, 4]
labelSize: 40
:::
:::
:::

:::fragment
对称性还给出 $\Phi(-1)=1-\Phi(1)$。图中阴影只是显示窗口中的右尾部分。
:::

:::notes
阴影画到 4，但概率的右尾延伸到正无穷；图只是示意。这里区分 φ 密度与 Φ CDF，不需要积分闭式表达。对应原课：ch02-p119、ch02-p121、ch02-p125、ch02-p126。
:::

<!-- slide -->
---
id: ch02-review-function-inverse-image
title: 函数分布：先把事件翻译回 X
type: definition
---

若 $Y=g(X)$，则

$$
F_Y(y)=P(Y\le y)=P(g(X)\le y).
$$

**想一想**：$0<X<4$，$Y=2X+8$，求 $Y$ 的分布应先看什么？

:::fragment
先确定取值范围：$8<Y<16$。再翻译事件：

$$
\{Y\le y\}=\left\{X\le\frac{y-8}{2}\right\}.
$$
:::

:::fragment
**保持的是对应事件的概率**；函数变换后，横轴范围和密度高度可能改变。
:::

:::notes
“翻译回 X”就是寻找满足 g(x)≤y 的全部原取值，不要求学生先记住反函数公式。对于 y≤8 或 y≥16，要分别补上 CDF 0 与 1。对应原课：ch02-p133、ch02-p138、ch02-p139、ch02-p140、ch02-p151。
:::

<!-- slide -->
---
id: ch02-review-discrete-transformation
title: 离散变换：同一个新值，要合并概率
type: example
---

:::columns
:::column
原分布：

$$
\begin{array}{c|cccc}
X&-1&0&1&2\\
\hline
p&1/4&1/4&1/4&1/4
\end{array}
$$

令 $Y=X^2$。

**想一想**：$Y=1$ 的概率为什么不是 $1/4$？
:::
:::column
:::fragment
**解**：$X=-1$ 和 $X=1$ 都映射到 $Y=1$，故

$$
P(Y=1)=\frac14+\frac14=\frac12.
$$

$$
\begin{array}{c|ccc}
Y&0&1&4\\
\hline
p&1/4&1/2&1/4
\end{array}
$$
:::
:::
:::

:::notes
沿用原章平方变换例。让学生先列新取值、去重，再合并原事件概率。不要直接把原分布表第一行平方后当作最终分布律。对应原课：ch02-p134、ch02-p135、ch02-p136、ch02-p150。
:::

<!-- slide -->
---
id: ch02-review-transformed-density-scale
title: 连续变换：为什么还有一个导数因子？
type: normal
---

已知 $f_X(x)=x/8$（$0<x<4$），令 $Y=2X+8$。

**想一想**：把 $x$ 换成 $(y-8)/2$，就得到 $f_Y(y)$ 了吗？

:::fragment
还不够。新横轴区间被拉长两倍，密度需乘 $1/2$ 保持面积：

$$
f_Y(y)=
\begin{cases}
f_X\!\left(\dfrac{y-8}{2}\right)\dfrac12
=\dfrac{y-8}{32},&8<y<16,\\
0,&\text{其他}.
\end{cases}
$$
:::

:::fragment
在单调可微、反函数 $h$ 的导数存在等条件下：

$$
f_Y(y)=f_X(h(y))\,|h'(y)|.
$$

**范围与绝对值都不能遗漏。**
:::

:::notes
此例沿用原章正确的线性变换。h 是反函数；导数因子不是额外概率，而是横轴尺度变化。若原函数递减，绝对值确保密度非负。对应原课：ch02-p138、ch02-p139、ch02-p140、ch02-p145。
:::

<!-- slide -->
---
id: ch02-review-nonmonotone-square
title: 非单调变换：平方不能只取一个根
type: example
---

:::columns
:::column
:::example 复习简化例
$X\sim U(-1,1)$，$Y=X^2$。

**想一想**：$Y\le1/4$ 等价于 $X\le1/2$ 吗？
:::

:::fragment
不等价。还必须限制左侧：

$$
\{Y\le y\}=\{-\sqrt y\le X\le\sqrt y\}
$$

此式用于 $0\le y\le1$。
:::
:::
:::column
:::fragment
**解**：同时保留正、负两个分支。

$$
F_Y(y)=
\begin{cases}
0,&y<0,\\
\sqrt y,&0\le y<1,\\
1,&y\ge1.
\end{cases}
$$

在 $0<y<1$ 上，$f_Y(y)=1/(2\sqrt y)$。
:::
:::
:::

:::notes
这是为解释原章平方变换方法而增加的合法简化例，不是原 PPT 的数值例题。先画 -√y 到 √y 的区间，面积为长度 2√y 除以 2。不要对整个 (-1,1) 使用单个反函数的单调变换公式；y=0 处密度如何赋值不影响分布。对应原课：ch02-p141 的求事件思路、ch02-p145、ch02-p151。
:::

<!-- slide -->
---
id: ch02-review-exit-check
title: 离开前：用自己的话解释这三件事
type: summary
---

1. 为什么 $P(X=1)$ 与 $F(1)$ 通常不同？
2. 为什么密度为 2 没有违反概率规则？
3. 求 $Y=g(X)$ 的分布，为什么要先看取值范围和原事件？

:::fragment
**解释 1**：单点概率与累计概率不同。
:::

:::fragment
**解释 2**：密度是高度，概率是面积。
:::

:::fragment
**解释 3**：变换可能合并多个原取值；概率必须对应完整的原事件。
:::

:::notes
建议先让学生独立思考，再互相解释，最后逐步显示回答。若仍有困惑，回到相应概念页，而非继续增加计算题。对应原课：ch02-p085、ch02-p092、ch02-p136、ch02-p151。
:::