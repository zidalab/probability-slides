<!-- slide -->
---
id: "ch01-p054"
title: "第三节 · 频率与概率"
type: "section"
original: "54"
---

:::card 01
频率
:::

:::fragment
:::card 02
概率
:::
:::

:::fragment
:::card 03
小结
:::
:::

:::notes
来源：第一章原课件第 54 页。
:::

<!-- slide -->
---
id: "ch01-p055"
title: "怎样描述随机事件发生的机会？"
type: "normal"
original: "55"
---

随机事件在一次试验中可能发生，也可能不发生。如何衡量它发生的可能性？

例如，修建水坝时，需要评估洪水达到某一高度的可能性。

:::fragment
:::columns
:::column
:::note 频率
发生的**频繁程度**。
:::
:::
:::column
:::note 概率
发生的**可能性大小**。
:::
:::
:::
:::

:::fragment
:::important
从观察频率出发，研究概率。
:::
:::

:::notes
来源：第一章原课件第 55 页。
:::

<!-- slide -->
---
id: "ch01-p056"
title: "频数与频率"
type: "normal"
original: "56"
---

:::definition
在相同条件下重复进行 $n$ 次试验，事件 $A$ 发生的次数 $n_A$ 称为事件 $A$ 的**频数**。
:::

:::fragment
:::definition
$$
f_n(A)=\frac{n_A}{n}.
$$

称为事件 $A$ 发生的**频率**。
:::
:::

:::notes
来源：第一章原课件第 56 页。
:::

<!-- slide -->
---
id: "ch01-p057"
title: "频率的性质"
type: "normal"
original: "57"
---

$$
0\le f_n(A)\le1.
$$

:::fragment
$$
f(S)=1,\qquad f(\varnothing)=0.
$$
:::

:::fragment
若 $A_1,\ldots,A_k$ 两两互不相容，则

$$
f_n(A_1\cup\cdots\cup A_k)=\sum_{i=1}^k f_n(A_i).
$$
:::

:::notes
来源：第一章原课件第 57 页。
:::

<!-- slide -->
---
id: "ch01-p058"
title: "抛硬币：频率的波动"
type: "normal"
original: "58"
---

$$
\begin{array}{c|rr|rr|rr}\text{组次}&n_H(5)&f_5&n_H(50)&f_{50}&n_H(500)&f_{500}\\\hline1&2&.4&22&.44&251&.502\\2&3&.6&25&.50&249&.498\\3&1&.2&21&.42&256&.512\\4&5&1.0&25&.50&247&.494\\5&1&.2&24&.48&251&.502\\6&2&.4&18&.36&262&.524\\7&4&.8&27&.54&258&.516\end{array}
$$

:::notes
来源：第一章原课件第 58 页。
:::

<!-- slide -->
---
id: "ch01-p058-1"
title: "抛硬币：次数增加，波动减小"
type: "normal"
original: "58"
---

- 每组抛 5 次：频率在 0.5 附近波动很大。

:::fragment
- 每组抛 50 次：波动减小。
:::

:::fragment
- 每组抛 500 次：波动更小。
:::

:::fragment
:::important
随着试验次数增加，频率趋于稳定。
:::
:::

:::notes
来源：第一章原课件第 58 页。
:::

<!-- slide -->
---
id: "ch01-p059"
title: "随机性与稳定性"
type: "normal"
original: "59"
---

相同试验次数下，事件发生的频数、频率可能不同，具有随机性。

:::fragment
:::important
随着试验次数增大，硬币正面出现的频率逐渐稳定在 **0.5** 附近。
:::
:::

:::notes
来源：第一章原课件第 59 页。
:::

<!-- slide -->
---
id: "ch01-p060"
title: "历史上的抛硬币试验"
type: "normal"
original: "60"
---

$$
\begin{array}{l|r|r|r}\text{试验者}&\text{抛掷次数}&\text{正面次数}&\text{频率}\\\hline\text{德摩根}&2048&1061&.5181\\\text{蒲丰}&4040&2048&.5069\\\text{K. 皮尔逊}&12000&6019&.5016\\\text{K. 皮尔逊}&24000&12012&.5005\end{array}
$$

:::fragment
$$
n\uparrow\quad\Longrightarrow\quad f_n(H)\to\frac12.
$$
:::

:::notes
来源：第一章原课件第 60 页。
:::

<!-- slide -->
---
id: "ch01-p061"
title: "频率稳定性与统计规律"
type: "normal"
original: "61"
---

- 试验次数较少时，频率波动较大。
- 试验次数很大时，频率呈现稳定性。

:::fragment
:::definition
**频率稳定性**反映随机事件发生的可能性，这是随机现象的**统计规律**。
:::
:::

:::notes
来源：第一章原课件第 61 页。
:::

<!-- slide -->
---
id: "ch01-p062"
title: "医生的说法对吗？"
type: "question"
original: "62"
---

:::question
医生在检查完病人的时候摇摇头：“你的病很重，在十个得这种病的人中只有一个能救活。”

当病人被这个消息吓得够呛时，医生继续说：

“但你是幸运的。因为你找到了我，我已经看过九个病人了，他们都死于此病。”

**医生的说法对吗？**
:::

:::notes
来源：第一章原课件第 62 页。
:::

<!-- slide -->
---
id: "ch01-p063"
title: "概率的公理化"
type: "normal"
original: "63"
---

:::note
**1933 年**，柯尔莫哥洛夫提出概率的公理化体系。
:::

:::notes
来源：第一章原课件第 63 页。
:::

<!-- slide -->
---
id: "ch01-p064"
title: "频率与概率的定义"
type: "normal"
original: "64"
---

**古典定义**

概率是事件发生的可能性大小的数字衡量。

在相同条件下重复进行 $n$ 次试验，事件 $A$ 发生 $m$ 次，

$$
P(A)=\frac mn.
$$

:::fragment
**频率**：试验得到的结果。

**频率定义**

随着试验次数增加，事件发生的频率稳定在某一数值附近，用这一数值描述事件发生的概率。
:::

:::notes
来源：第一章原课件第 64 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p065"
title: "概率的公理化定义"
type: "normal"
original: "65"
---

设 $E$ 是随机试验，$S$ 是其样本空间。对每一事件 $A$ 赋予一个实数 $P(A)$；集合函数 $P(\cdot)$ 满足：

:::fragment
:::definition
1. **非负性**：$P(A)\ge0$。
2. **规范性**：$P(S)=1$。
:::
:::

:::notes
来源：第一章原课件第 65 页。
:::

<!-- slide -->
---
id: "ch01-p065-1"
title: "概率的可列可加性"
type: "normal"
original: "65"
---

:::definition
设 $A_1,A_2,\ldots$ 两两互不相容，即 $A_iA_j=\varnothing$，$i
e j$。则

$$
P\!\left(\bigcup_{i=1}^{\infty}A_i\right)=\sum_{i=1}^{\infty}P(A_i).
$$
:::



:::notes
来源：第一章原课件第 65 页。
:::

<!-- slide -->
---
id: "ch01-p066"
title: "不可能事件的概率"
type: "normal"
original: "66"
---

:::theorem
$$
P(\varnothing)=0.
$$
:::

:::fragment
**证明**　令 $A_n=\varnothing$，$n=1,2,\ldots$。

$$
\bigcup_{n=1}^{\infty}A_n=\varnothing,\qquad A_iA_j=\varnothing\quad(i\ne j).
$$
:::

:::fragment
$$
P(\varnothing)=P\!\left(\bigcup_{n=1}^{\infty}A_n\right)=\sum_{n=1}^{\infty}P(A_n)=\sum_{n=1}^{\infty}P(\varnothing).
$$

又 $P(\varnothing)\ge0$，故 $P(\varnothing)=0$。
:::

:::notes
来源：第一章原课件第 66 页。
:::

<!-- slide -->
---
id: "ch01-p067"
title: "概率的有限可加性"
type: "normal"
original: "67"
---

:::theorem
若 $A_1,\ldots,A_n$ 两两互不相容，则

$$
P(A_1\cup\cdots\cup A_n)=P(A_1)+\cdots+P(A_n).
$$
:::

:::fragment
**证明**　令 $A_{n+1}=A_{n+2}=\cdots=\varnothing$。

$$
\begin{aligned}P(A_1\cup\cdots\cup A_n)&=P\!\left(\bigcup_{k=1}^{\infty}A_k\right)\\&=\sum_{k=1}^{\infty}P(A_k)=\sum_{k=1}^nP(A_k)+0.\end{aligned}
$$
:::

:::notes
来源：第一章原课件第 67 页。
:::

<!-- slide -->
---
id: "ch01-p068"
title: "包含关系与概率的单调性"
type: "normal"
original: "68"
---

:::theorem
若 $A\subset B$，则

$$
P(A)\le P(B),\qquad P(B-A)=P(B)-P(A).
$$
:::

:::fragment
**证明**　$B=A\cup(B-A)$ 且 $(B-A)\cap A=\varnothing$。

$$
P(B)=P(A)+P(B-A).
$$
:::

:::fragment
$$
P(B-A)=P(B)-P(A)\ge0\quad\Longrightarrow\quad P(A)\le P(B).
$$
:::

:::notes
来源：第一章原课件第 68 页。
:::

<!-- slide -->
---
id: "ch01-p069"
title: "概率的上界"
type: "normal"
original: "69"
---

:::theorem
$$
P(A)\le1.
$$
:::

:::fragment
**证明**

$$
A\subset S\quad\Longrightarrow\quad P(A)\le P(S)=1.
$$
:::

:::notes
来源：第一章原课件第 69 页。
:::

<!-- slide -->
---
id: "ch01-p069-1"
title: "对立事件的概率"
type: "normal"
original: "69"
---

:::theorem
$$
P(\overline A)=1-P(A).
$$
:::

:::fragment
**证明**　$A\cup\overline A=S$，$A\cap\overline A=\varnothing$。
:::

:::fragment
$$
1=P(S)=P(A\cup\overline A)=P(A)+P(\overline A).
$$
:::

:::notes
来源：第一章原课件第 69 页。
:::

<!-- slide -->
---
id: "ch01-p070"
title: "概率的加法公式"
type: "normal"
original: "70"
---

:::theorem
$$
P(A\cup B)=P(A)+P(B)-P(AB).
$$
:::

:::fragment
**证明**　$A\cup B=A\cup(B-AB)$，且 $A\cap(B-AB)=\varnothing$。
:::

:::fragment
$$
P(A\cup B)=P(A)+P(B-AB).
$$
:::

:::fragment
$$
P(B-AB)=P(B)-P(AB).
$$

代入即得加法公式。
:::

:::notes
来源：第一章原课件第 70 页。
:::

<!-- slide -->
---
id: "ch01-p071"
title: "加法公式：三个事件"
type: "normal"
original: "71"
---

$$
\begin{aligned}P(A_1\cup A_2\cup A_3)&=P(A_1)+P(A_2)+P(A_3)\\&\quad{}-P(A_1A_2)-P(A_2A_3)-P(A_1A_3)\\&\quad{}+P(A_1A_2A_3).\end{aligned}
$$

:::notes
来源：第一章原课件第 71 页。
:::

<!-- slide -->
---
id: "ch01-p071-1"
title: "加法公式：n 个事件"
type: "normal"
original: "71"
---

$$
\begin{aligned}P\!\left(\bigcup_{i=1}^nA_i\right)&=\sum_{i=1}^nP(A_i)-\sum_{1\le i<j\le n}P(A_iA_j)\\&\quad{}+\sum_{1\le i<j<k\le n}P(A_iA_jA_k)+\cdots\\&\quad{}+(-1)^{n-1}P(A_1A_2\cdots A_n).\end{aligned}
$$

:::notes
来源：第一章原课件第 71 页。
:::

<!-- slide -->
---
id: "ch01-p072"
title: "利用概率的性质计算"
type: "normal"
original: "72"
---

:::example 例 1
设 $P(A)=\frac13$，$P(B)=\frac12$。求下列情况下 $P(B\overline A)$ 的值：

1. $A,B$ 互斥。
2. $A\subset B$。
3. $P(AB)=\frac18$。
:::

:::fragment
**解（1）**

$$
P(B\overline A)=P(B)=\frac12.
$$
:::

:::fragment
**解（2）**

$$
P(B\overline A)=P(B)-P(A)=\frac12-\frac13=\frac16.
$$
:::

:::notes
来源：第一章原课件第 72 页。
:::

<!-- slide -->
---
id: "ch01-p073"
title: "利用加法公式计算差事件概率"
type: "normal"
original: "73"
---

**解（3）**　$A\cup B=A\cup B\overline A$，且 $A\cap B\overline A=\varnothing$。

:::fragment
$$
P(A\cup B)=P(A)+P(B)-P(AB).
$$
:::

:::fragment
$$
P(A\cup A\overline B)=P(A)+P(B\overline A).
$$
:::

:::fragment
$$
P(B\overline A)=P(B)-P(AB)=\frac12-\frac18=\frac38.
$$
:::

:::notes
来源：第一章原课件第 73 页。

原稿疑点按原文保留，详见本章 MIGRATION.md。
:::

<!-- slide -->
---
id: "ch01-p074"
title: "频率与概率：小结"
type: "summary"
original: "74"
---

:::note
频率（波动） → $n\to\infty$ → 概率（稳定）。
:::

:::fragment
$$
\begin{gathered}0\le P(A)\le1,\quad P(S)=1,\quad P(\varnothing)=0,\\P(\overline A)=1-P(A),\\P(A\cup B)=P(A)+P(B)-P(AB).\end{gathered}
$$
:::

:::fragment
若 $A\supset B$，则

$$
P(A)\ge P(B),\qquad P(A-B)=P(A)-P(B).
$$
:::

:::notes
来源：第一章原课件第 74 页。
:::

<!-- slide -->
---
id: "ch01-p075"
title: "复习：事件间关系与运算规律"
type: "summary"
original: "75"
---

:::columns
:::column
$$
\begin{aligned}A\cup B&=B\cup A,\\AB&=BA,\\(A\cup B)\cup C&=A\cup(B\cup C),\\(AB)C&=A(BC).\end{aligned}
$$
:::
:::column
$$
\begin{aligned}(A\cup B)C&=AC\cup BC,\\AB\cup C&=(A\cup C)(B\cup C),\\\overline{A\cup B}&=\overline A\,\overline B,\\\overline{AB}&=\overline A\cup\overline B.\end{aligned}
$$
:::
:::

:::notes
来源：第一章原课件第 75 页。
:::

<!-- slide -->
---
id: "ch01-p076"
title: "本节复习要点"
type: "summary"
original: "76"
---

:::card 01
会表示随机事件
:::

:::fragment
:::card 02
频率
:::
:::

:::fragment
:::card 03
概率
:::
:::

:::fragment
:::card 04
概率的性质
:::
:::

:::notes
来源：第一章原课件第 76 页。
:::
