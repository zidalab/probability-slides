<!-- slide -->
---
id: ch03-review-cover
title: 第三章 · 概念复习课
type: title
---

多维随机变量及其分布

**联合、边缘、条件与独立性**

:::notes
请学生先说出联合、边缘、条件三者中最难区分的一组。 对应原课：ch3-001、ch3-002。
:::

<!-- slide -->
---
id: ch03-review-four-questions
title: 四个问题，串起整章
type: normal
---

:::definition 联合
$X$ 和 $Y$ **一起**怎样取值？
:::
:::definition 边缘
只看 $X$，它怎样取值？
:::
:::definition 条件
已经知道 $Y$ 的信息，$X$ 的分布怎样变化？
:::
:::definition 独立
知道 $Y$ 的信息，会不会改变 $X$ 的分布？
:::

:::notes
用口头问题建立主线，暂不急于背公式。 对应原课：ch3-005、ch3-034、ch3-059、ch3-080。
:::

<!-- slide -->
---
id: ch03-review-random-vector
title: 同一次试验，记录两个量
type: example
---

:::example 原课例题 · 不放回取球
袋中三个球的数字分别为 $1,2,2$。依次等可能地取两球，不放回。
$X$ 记录第一次的数字，$Y$ 记录第二次的数字。
:::

$$e\longmapsto (X(e),Y(e))$$
:::fragment
可能的数对是 $(1,2),(2,1),(2,2)$；**$(1,1)$ 不可能出现**。
:::
:::fragment
:::note
两个坐标来自同一次试验。写成 $(X,Y)$ 并不意味着二者独立。
:::
:::

:::notes
两个标为2的球是不同实物；数对合并了产生相同记录的基本结果。 对应原课：ch3-004、ch3-019。
:::

<!-- slide -->
---
id: ch03-review-joint-law
title: 联合概率：两个条件同时成立
type: normal
---

仍看不放回取球。以下各表统一采用 **行表示 $Y$，列表示 $X$**。

$$\def\arraystretch{1.4}
\begin{array}{c|cc}
Y\backslash X&1&2\\\hline
1&0&\dfrac13\\[0.65em]
2&\dfrac13&\dfrac13
\end{array}$$
:::fragment
例如 $P(X=1,Y=2)=\frac13\times1=\frac13$。
:::
:::fragment
**检查**：每项非负；所有数对的概率相加等于 $1$。
:::

:::notes
请学生读出右上角的事件。表格方向不决定p下标定义，应先读表头。 对应原课：ch3-011、ch3-019、ch3-020。
:::

<!-- slide -->
---
id: ch03-review-event-sum
title: 求事件概率，先选中数对
type: question
---

:::question
取球例中，$P(X<Y)$ 与 $P(X\ne Y)$ 分别是多少？
:::
:::fragment
**解**：$X<Y$ 只包含 $(1,2)$，因此
$$P(X<Y)=\frac13.$$
:::
:::fragment
$X\ne Y$ 包含 $(1,2),(2,1)$，因此
$$P(X\ne Y)=\frac13+\frac13=\frac23.$$
:::

:::notes
先列集合再加概率。这里是对原课分布表的复习提问。 对应原课：ch3-019、ch3-020。
:::

<!-- slide -->
---
id: ch03-review-cdf-region
title: 联合 CDF：看阈值左下方
type: normal
---

:::columns
:::column
$$F(x,y)=P(X\le x,Y\le y)$$
$x,y$ 是给定的**阈值**，不一定是随机变量的可能取值。
:::fragment
两个不等式必须**同时成立**，边界按 $\le$ 计入。
:::
:::
:::column
![联合分布函数的左下区域](../../chap03/images/cdf.svg)
:::
:::

:::notes
让学生用手势指出两个半平面的交集。强调CDF是概率，不是密度。 对应原课：ch3-005、ch3-006。
:::

<!-- slide -->
---
id: ch03-review-cdf-discrete
title: 阈值在变，累加哪些点？
type: question
---

取球例中，三个非零概率点 $(1,2),(2,1),(2,2)$ 各占 $1/3$。

:::question
$F(1.5,1.5)$、$F(1.5,2)$、$F(2,2)$ 分别是多少？
:::
:::fragment
$$F(1.5,1.5)=0\qquad\text{没有非零概率点落入区域。}$$
:::
:::fragment
$$F(1.5,2)=\frac13\qquad\text{只计入 }(1,2)。$$
:::
:::fragment
$$F(2,2)=1\qquad\text{三个点全部计入。}$$
:::

:::notes
逐个提问后再揭示。阈值2与略小于2时的差别体现边界包含。 对应原课：ch3-021、ch3-022、ch3-024。
:::

<!-- slide -->
---
id: ch03-review-cdf-rectangle
title: 矩形概率：为什么最后要加回来？
type: normal
---

对 $a<b,c<d$，
$$\begin{aligned}
P(a<X\le b,c<Y\le d)
&=F(b,d)-F(a,d)\\
&\quad-F(b,c)+F(a,c).
\end{aligned}$$
:::fragment
从大左下区域中，减去左侧部分，再减去下侧部分。
:::
:::fragment
:::important
左下重叠区域被减了两次，所以要**加回一次**。
:::
:::

:::notes
在黑板上画四个左下区域。端点开闭不能随意更改，特别是离散分布。 对应原课：ch3-008、ch3-009。
:::

<!-- slide -->
---
id: ch03-review-cdf-properties
title: CDF 性质都有事件含义
type: normal
---

**分别不减**：放宽任一个阈值，事件变大，概率不会变小。

:::fragment
**分别右连续**：阈值从右侧逼近时，保留边界上的概率。
:::
:::fragment
$$F(-\infty,y)=F(x,-\infty)=0,\qquad F(+\infty,+\infty)=1.$$
:::
:::fragment
:::note
每个矩形的增量必须非负。只检查“取值在 $[0,1]$ 且分别不减”还不够。
:::
:::

:::notes
无穷符号表示相应极限。联系上一页：矩形增量本身就是一个事件的概率。 对应原课：ch3-007、ch3-008。
:::

<!-- slide -->
---
id: ch03-review-density-volume
title: 联合密度：概率来自区域上的积分
type: normal
---

:::definition
$$P((X,Y)\in G)=\iint_G f(x,y)\,\mathrm dx\,\mathrm dy.$$
:::
:::fragment
**密度是高度**；区域上的“体积”才是概率。
$$f(x,y)\ge0,\qquad\iint_{\mathbb R^2}f(x,y)\,\mathrm dx\,\mathrm dy=1.$$
:::
:::fragment
单点的面积为 $0$，所以具有联合密度时 $P(X=x,Y=y)=0$。
:::

:::notes
密度可超过1。区分联合密度存在与仅仅两个边缘连续；后者不自动保证前者。 对应原课：ch3-025、ch3-026、ch3-027。
:::

<!-- slide -->
---
id: ch03-review-support
title: 积分之前，先找支持区域
type: normal
---

:::columns
:::column
原课给出
$$f(x,y)=\begin{cases}6,&x^2\le y\le x,\\0,&\text{其他}.\end{cases}$$
:::fragment
由 $x^2\le x$ 得 $0\le x\le1$。
固定 $x$ 后，$x^2\le y\le x$。
:::
:::
:::column
![抛物线与直线之间的支持区域](../../chap03/images/parabola.svg)
:::
:::
:::fragment
**检查**：$\displaystyle\int_0^1\int_{x^2}^{x}6\,\mathrm dy\,\mathrm dx=1$。
:::

:::notes
沿用原课曲线区域。让学生先画边界和交点，再确定积分限。 对应原课：ch3-045、ch3-046。
:::

<!-- slide -->
---
id: ch03-review-region-probability
title: 事件区域还要与支持区域取交集
type: example
---

:::example 原课例题
$f(x,y)=2e^{-(2x+y)}$（$x>0,y>0$），其他位置为 $0$。求 $P(Y\le X)$。
:::
:::fragment
**解**：在第一象限中，只积分直线 $y=x$ 下方。
$$P(Y\le X)=\int_0^\infty\int_0^x2e^{-(2x+y)}\,\mathrm dy\,\mathrm dx.$$
:::
:::fragment
$$=\int_0^\infty2e^{-2x}(1-e^{-x})\,\mathrm dx=1-\frac23=\frac13.$$
:::

:::notes
请学生补出另一种积分顺序：y从0到无穷，x从y到无穷。 对应原课：ch3-028、ch3-030。
:::

<!-- slide -->
---
id: ch03-review-marginal-meaning
title: 边缘：让另一个变量不受限制
type: normal
---

我们只关心 $X\le x$，无需知道 $Y$ 具体是多少。

$$F_X(x)=\lim_{y\to+\infty}F(x,y)=F(x,+\infty).$$
:::fragment
同理，$F_Y(y)=F(+\infty,y)$。
:::
:::fragment
:::important
求边缘是把另一个变量的**所有可能情况合并**，不是把它设成 $0$。
:::
:::

:::notes
用事件并集解释消去一个变量。询问F(x,0)仍然施加了什么限制。 对应原课：ch3-034、ch3-035。
:::

<!-- slide -->
---
id: ch03-review-marginal-table
title: 离散边缘：把所有配对加起来
type: normal
---

取球例的联合分布与边缘分布：
$$\def\arraystretch{1.4}
\begin{array}{c|cc|c}
Y\backslash X&1&2&P(Y=y)\\\hline
1&0&\dfrac13&\dfrac13\\[0.65em]
2&\dfrac13&\dfrac13&\dfrac23\\[0.65em]\hline
P(X=x)&\dfrac13&\dfrac23&1
\end{array}$$
:::fragment
例如 $P(X=2)=P(X=2,Y=1)+P(X=2,Y=2)=\frac23$。
:::

:::notes
此表由原课取球例按边缘定义求和得到。相同边缘不意味着两个变量相等或独立。 对应原课：ch3-020、ch3-036、ch3-037。
:::

<!-- slide -->
---
id: ch03-review-marginals-not-joint
title: 相同边缘，可以有不同的配对方式
type: normal
---

:::columns
:::column
**A：原取球分布**
$$\def\arraystretch{1.4}\begin{array}{c|cc}
Y\backslash X&1&2\\\hline
1&0&\dfrac13\\[0.65em]
2&\dfrac13&\dfrac13
\end{array}$$
:::
:::column
**B：比较用分布**
$$\def\arraystretch{1.4}\begin{array}{c|cc}
Y\backslash X&1&2\\\hline
1&\dfrac13&0\\[0.65em]
2&0&\dfrac23
\end{array}$$
:::
:::
:::fragment
两表的行和、列和相同，但 $P(X=Y)$ 分别是 $1/3$ 和 $1$。
:::
:::fragment
:::note
边缘保留各自的概率规律，丢失了二者怎样配对的信息。
:::
:::

:::notes
B是为解释原课结论构造的对照，不是不放回取球的分布。 对应原课：ch3-040、ch3-057。
:::

<!-- slide -->
---
id: ch03-review-marginal-x
title: 连续边缘：固定 x，沿 y 积分
type: normal
---

对曲线区域 $x^2\le y\le x$ 上的密度：

$$f_X(x)=\int_{-\infty}^{+\infty}f(x,y)\,\mathrm dy.$$
:::fragment
固定 $0\le x\le1$，只有 $x^2\le y\le x$ 有密度。
$$f_X(x)=\int_{x^2}^{x}6\,\mathrm dy=6(x-x^2).$$
:::
:::fragment
:::note
其余 $x$ 处 $f_X(x)=0$。结果只能含保留下来的变量 $x$。
:::
:::

:::notes
强调对y积分是在合并所有y，不是将y代成某个数。 对应原课：ch3-043、ch3-045、ch3-046。
:::

<!-- slide -->
---
id: ch03-review-marginal-y
title: 换个方向，积分限也要重新判断
type: normal
---

同一个区域：$x^2\le y\le x$，且 $0\le x\le1$。

:::fragment
固定 $0\le y\le1$，由 $y\le x$ 和 $x^2\le y$ 得
$$y\le x\le\sqrt y.$$
:::
:::fragment
$$f_Y(y)=\int_y^{\sqrt y}6\,\mathrm dx=6(\sqrt y-y),\quad0\le y\le1.$$
:::
:::fragment
:::important
其余位置密度为 $0$。
:::
:::

:::notes
请学生在同一图上画水平截线，与上一页竖直截线比较。 对应原课：ch3-044、ch3-047。
:::


<!-- slide -->
---
id: ch03-review-conditional-discrete
title: 条件分布：筛选以后，重新归一化
type: question
---

:::question
取球例中，已经知道第二次取到 $Y=2$。第一次取到 $X=1$ 的概率是多少？
:::
:::fragment
**解**：只保留 $Y=2$ 的一行，其总概率为 $2/3$。
$$P(X=1\mid Y=2)=\frac{P(X=1,Y=2)}{P(Y=2)}=\frac{1/3}{2/3}=\frac12.$$
:::
:::fragment
另一项 $P(X=2\mid Y=2)=1/2$。**条件分布的总和仍为 $1$**。
:::

:::notes
请学生比较无条件的1/3。除以行和把筛选后的概率重新缩放为1。 对应原课：ch3-020、ch3-059、ch3-064。
:::

<!-- slide -->
---
id: ch03-review-conditional-direction
title: 给定谁，就用谁的边缘作分母
type: normal
---

$$\begin{aligned}
P(X=x_i\mid Y=y_j)&=\frac{p_{ij}}{P(Y=y_j)},\\[0.6em]
P(Y=y_j\mid X=x_i)&=\frac{p_{ij}}{P(X=x_i)}.
\end{aligned}$$

:::fragment
取球例中：$P(X=1\mid Y=2)=1/2$，而 $P(Y=2\mid X=1)=1$。
:::
:::fragment
:::important
两个方向的问题不同；分母必须大于 $0$。
:::
:::

:::notes
用中文完整读出条件，避免看到相同联合概率就以为两个条件概率相同。 对应原课：ch3-059、ch3-060、ch3-077。
:::

<!-- slide -->
---
id: ch03-review-shooting
title: 给定总次数，首次命中在哪里？
type: example
---

:::example 原课例题 · 射击直到命中两次
各次独立，命中概率 $0<p<1$。$X$ 为首次命中次数，$Y$ 为第二次命中时的总次数，$q=1-p$。
:::
:::fragment
$$P(X=m,Y=n)=p^2q^{n-2},\quad1\le m<n.$$
给定 $n\ge2$，共有 $n-1$ 个可能的 $m$，联合概率相同。
:::
:::fragment
$$P(X=m\mid Y=n)=\frac{p^2q^{n-2}}{(n-1)p^2q^{n-2}}=\frac1{n-1}.$$
:::

:::notes
让学生先用n=4列出首次命中可能在第1、2、3次。解释条件均匀由等概率配对得到。 对应原课：ch3-065、ch3-066、ch3-067。
:::

<!-- slide -->
---
id: ch03-review-zero-condition
title: 连续型：不能用两个零概率相除
type: question
---

:::question
若 $Y$ 连续，$P(Y=y)=0$，如何理解“给定 $Y=y$”？
:::
:::fragment
不能直接套用普通事件条件概率的比值公式。
:::
:::fragment
当 $f_Y(y)>0$ 时，用**条件密度**描述：
$$f_{X\mid Y}(x\mid y)=\frac{f(x,y)}{f_Y(y)}.$$
:::
:::fragment
直观上，观察 $Y$ 落在 $y$ 附近的小区间，再考虑区间收缩。
:::

:::notes
小区间极限是直观解释，在适当正则条件下成立。条件密度以几乎处处意义确定；不做零除法。 对应原课：ch3-068、ch3-070。
:::

<!-- slide -->
---
id: ch03-review-conditional-normalization
title: 条件密度是一条归一化的截面
type: normal
---

固定满足 $f_Y(y)>0$ 的 $y$：
$$\int_{-\infty}^{+\infty} f_{X\mid Y}(x\mid y)\,\mathrm dx
=\frac{\int_{-\infty}^{+\infty}f(x,y)\,\mathrm dx}{f_Y(y)}=1.$$
:::fragment
条件下求区间概率，仍然对**待研究变量 $x$** 积分：
$$P(a<X\le b\mid Y=y)=\int_a^b f_{X\mid Y}(x\mid y)\,\mathrm dx.$$
:::
:::fragment
:::note
这里 $y$ 是已固定的参数；$x$ 是条件分布中的变量。
:::
:::

:::notes
将这页与离散条件分布的行和归一化对照。 对应原课：ch3-068、ch3-069、ch3-071。
:::

<!-- slide -->
---
id: ch03-review-disk
title: 圆域均匀，边缘为什么不均匀？
type: normal
---

:::columns
:::column
$(X,Y)$ 在单位圆域上均匀：
$$f(x,y)=\frac1\pi,\quad x^2+y^2\le1.$$
:::fragment
固定 $y$，水平弦长为 $2\sqrt{1-y^2}$。
$$f_Y(y)=\frac2\pi\sqrt{1-y^2},\quad |y|<1.$$
:::
:::
:::column
![单位圆域](../../chap03/images/circle.svg)
:::
:::
:::fragment
越靠近圆心，截面越长；**平面均匀不意味着坐标边缘均匀**。
:::

:::notes
圆外联合密度为0，|y|≥1处边缘密度取0。密度值在边界点的选择不影响分布。 对应原课：ch3-072、ch3-073、ch3-074。
:::

<!-- slide -->
---
id: ch03-review-disk-conditional
title: 给定高度后，在水平弦上均匀
type: normal
---

固定 $-1<y<1$，令 $a=\sqrt{1-y^2}$。

$$f_{X\mid Y}(x\mid y)=\begin{cases}\dfrac1{2a},&-a\le x\le a,\\0,&\text{其他}.\end{cases}$$
:::fragment
$y=0$ 时，$X\mid Y=0$ 在 $[-1,1]$ 上均匀。
:::
:::fragment
$y=\sqrt3/2$ 时，$X\mid Y=\sqrt3/2$ 在 $[-1/2,1/2]$ 上均匀。
:::
:::fragment
:::note
给定的 $y$ 改变了可取区间。圆域中的两个坐标并不独立。
:::
:::

:::notes
引导学生看到条件分布随y变化，而不只比较密度公式外观。端点y=±1不适用比值公式。 对应原课：ch3-074、ch3-080。
:::

<!-- slide -->
---
id: ch03-review-reconstruct-joint
title: 已知边缘和条件，怎样拼回联合？
type: example
---

:::example 原课例题
$X\sim U(0,1)$；给定 $X=x$，$Y$ 在 $(x,1)$ 上均匀。
:::
:::fragment
$$f_{Y\mid X}(y\mid x)=\frac1{1-x},\quad x<y<1.$$
:::
:::fragment
$$f(x,y)=f_X(x)f_{Y\mid X}(y\mid x)
=\begin{cases}\dfrac1{1-x},&0<x<y<1,\\0,&\text{其他}.\end{cases}$$
:::

:::notes
这是乘法公式，不要求独立。联合支持区域必须同时满足两组限制。 对应原课：ch3-071、ch3-075、ch3-076。
:::

<!-- slide -->
---
id: ch03-review-mixture-marginal
title: 再求边缘：把所有条件情况合并
type: normal
---

上一页得到 $f(x,y)=1/(1-x)$，支持区域为 $0<x<y<1$。

:::fragment
固定 $0<y<1$，允许的 $x$ 是 $0<x<y$。
$$f_Y(y)=\int_0^y\frac1{1-x}\,\mathrm dx=-\ln(1-y).$$
:::
:::fragment
:::important
虽然每个条件分布都是均匀分布，合并后的 $Y$ 却不均匀。
:::
:::
:::fragment
其余位置密度为 $0$；$\displaystyle\int_0^1-\ln(1-y)\,\mathrm dy=1$。
:::

:::notes
解释合并时既要考虑条件密度，也要考虑条件变量的边缘权重；本题fX恰好为1。 对应原课：ch3-075、ch3-076。
:::

<!-- slide -->
---
id: ch03-review-independence
title: 独立：联合分布能完整地分解
type: normal
---

:::definition
$X,Y$ 相互独立，当且仅当对所有实数 $x,y$，
$$F(x,y)=F_X(x)F_Y(y).$$
:::
:::fragment
离散型：对**每个数对**，$p_{ij}=p_{i\cdot}p_{\cdot j}$。
:::
:::fragment
连续型：$f(x,y)=f_X(x)f_Y(y)$ **几乎处处成立**。
:::
:::fragment
“几乎处处”允许在面积为 $0$ 的集合上不同，不改变积分概率。
:::

:::notes
这里先使用原课定义，避免将独立误读为相关系数为零。 对应原课：ch3-080、ch3-081、ch3-082。
:::

<!-- slide -->
---
id: ch03-review-independence-counterexample
title: 证明不独立，一个反例就够
type: question
---

:::question
取球例中，$X$ 与 $Y$ 的边缘相同。它们独立吗？
:::
:::fragment
**解**：$P(X=1)=P(Y=1)=1/3$，但是
$$P(X=1,Y=1)=0\ne\frac13\times\frac13.$$
:::
:::fragment
因此 **不独立**。只要一对取值不满足乘积关系，就能否定独立。
:::
:::fragment
:::note
反过来，验证某一个格子满足乘积关系，还不能证明独立。
:::
:::

:::notes
也可回顾P(X=1|Y=2)=1/2不同于P(X=1)=1/3。 对应原课：ch3-019、ch3-020、ch3-081。
:::

<!-- slide -->
---
id: ch03-review-independence-support
title: 能拆开公式，还要看支持区域
type: question
---

:::question
曲线区域上的密度是常数 $6$。写成 $6\times1$，就能说明独立吗？
:::
:::fragment
不能。取 $x=1/2,y=3/4$，该点不在 $x^2\le y\le x$ 中，所以 $f(x,y)=0$。
:::
:::fragment
但 $f_X(1/2)>0$、$f_Y(3/4)>0$，且这种不等在附近一片区域上都成立。
:::
:::fragment
:::important
因子分解必须对完整密度成立，包括**区域外为零**的部分。
:::
:::

:::notes
不能仅用单点不同否定连续型独立，因此明确指出存在正面积邻域。这里两边缘在(0,1)均为正。 对应原课：ch3-045、ch3-046、ch3-047、ch3-082。
:::

<!-- slide -->
---
id: ch03-review-independent-construction
title: 有了独立性，边缘才能直接相乘
type: normal
---

原课给出独立的 $X,Y$：
$$P(X=1)=0.3,\quad P(X=3)=0.7;\qquad P(Y=2)=0.6,\quad P(Y=4)=0.4.$$
:::fragment
$$\begin{array}{c|cc}
Y\backslash X&1&3\\\hline
2&0.18&0.42\\
4&0.12&0.28
\end{array}$$
:::
:::fragment
每格由对应边缘相乘得到，例如 $P(X=3,Y=4)=0.7\times0.4=0.28$。
:::

:::notes
先遮住表格请学生算一格，再检查行和与列和。无独立假设时不能这么构造原有联合分布。 对应原课：ch3-088、ch3-089。
:::

<!-- slide -->
---
id: ch03-review-functions-and-dimensions
title: 推广后，仍是同样的规则
type: normal
---

:::definition 独立变量的函数
若 $X\perp Y$，则 $h(X)\perp g(Y)$（函数取值为随机变量时）。
:::
:::fragment
$n$ 维边缘：保留关心的坐标，对其余坐标求和或积分。
:::
:::fragment
$n$ 个变量相互独立：对所有阈值都有
$$F(x_1,\ldots,x_n)=\prod_{i=1}^nF_{X_i}(x_i).$$
:::
:::fragment
这里要求**整体的联合分布**分解，不能只检查某一对变量。
:::

:::notes
只复习原课的推广，不展开两两独立反例。函数分别作用在独立的变量上，不是都作用于同一个变量。 对应原课：ch3-082、ch3-094、ch3-097、ch3-098、ch3-100。
:::

<!-- slide -->
---
id: ch03-review-workflow
title: 拿到题目，先辨认给了什么
type: summary
---

:::fragment
**第一步 · 读清对象与范围** 给的是联合、边缘还是条件？离散型还是连续型？支持区域在哪里？
:::
:::fragment
**第二步 · 选择运算**：联合求边缘，用求和或积分；联合求条件，用相应边缘归一化。
:::
:::fragment
**第三步 · 检查独立**：逐项比较或比较完整密度，不能预先假定。
:::
:::fragment
**最后检查**：非负、总和或积分为 $1$、取值范围、分母是否为正。
:::

:::notes
请学生用取球例或圆域例走一遍流程。把概念选择放在代公式之前。 对应原课：ch3-032、ch3-057、ch3-077、ch3-078、ch3-101。
:::

<!-- slide -->
---
id: ch03-review-exit-check
title: 解释这三个问题
type: summary
---

:::question
① 边缘分布为什么通常不能确定联合分布？

② 求 $f_{X\mid Y}(x\mid y)$ 时，谁固定，谁变化？

③ 密度公式看起来能拆成乘积，为什么还要检查支持区域？
:::
:::fragment
**①** 边缘没有保留数值如何配对的信息。
:::
:::fragment
**②** 固定 $y$，研究 $x$；除以 $f_Y(y)>0$ 后对 $x$ 的积分为 $1$。
:::
:::fragment
**③** 区域约束也属于密度的一部分，乘积关系必须几乎处处成立。
:::

:::notes
每题先给学生思考时间，要求用一句话解释理由而非只背公式。可回到相同边缘对照表与曲线区域页。 对应原课：ch3-040、ch3-068、ch3-082。
:::
