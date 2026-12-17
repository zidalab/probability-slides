<!-- slide -->
---
id: "ch05-p001"
title: "第五章 · 大数定律及中心极限定理"
type: "title"
original: "1"
---

概率论与数理统计 · 2026

:::notes
来源：第五章原课件第 1 页。

本章先研究大量试验的平均结果为何稳定，再研究随机波动的分布如何近似。
:::

<!-- slide -->
---
id: "ch05-p002"
title: "第一节 · 大数定律"
type: "section"
original: "2"
---

:::card 01
频率的稳定性与大数定律
:::

:::fragment
:::card 02
切比雪夫大数定律
:::
:::

:::fragment
:::card 03
辛钦定理、伯努利定理
:::
:::

:::notes
来源：第五章原课件第 2 页。

围绕“平均值何时接近期望”展开。讲解定理时先交代全部条件与结论，再解释含义，最后展示证明。
:::

<!-- slide -->
---
id: "ch05-p003"
title: "频率的稳定性"
type: "normal"
original: "3"
---

:::example 实例 · 频率的稳定性
随着试验次数的增加，事件发生的频率逐渐稳定于某个常数。
:::

:::fragment
:::columns
:::column
![投币试验 200 次：正面频率 0.51，反面频率 0.49](images/coin-frequency.svg)
:::
:::column
:::fragment
:::note
频率的稳定性是概率定义的客观基础。
:::
:::
:::
:::
:::

:::notes
来源：第五章原课件第 3 页。

这幅图是一组试验结果，不能单独证明收敛。提示学生把正面记为 1、反面记为 0，正面频率就是这些数的平均值；后面用伯努利定理解释这种稳定性。
:::

<!-- slide -->
---
id: "ch05-p004"
title: "定理一：切比雪夫大数定律"
type: "normal"
original: "4–5"
---

:::theorem 定理一 · 切比雪夫定理的特殊情况
设随机变量序列 $X_1,X_2,\ldots$ **相互独立**，具有相同的数学期望和有限方差：

$$
E(X_k)=\mu,\qquad D(X_k)=\sigma^2<\infty,\quad k=1,2,\ldots.
$$

记前 $n$ 个随机变量的算术平均为

$$
\overline X_n=\frac1n\sum_{k=1}^nX_k.
$$

则对于任意 $\varepsilon>0$，有

$$
\boxed{\lim_{n\to\infty}P\{|\overline X_n-\mu|<\varepsilon\}=1.}
$$
:::

:::notes
来源：第五章原课件第 4–5 页。

先完整讲清“条件—平均值—结论”。相互独立、同均值、同有限方差即可，不要求同分布。下标 n 表示平均值随试验次数而变。
:::

<!-- slide -->
---
id: "ch05-p005"
title: "定理一的物理意义：平均值趋于稳定"
type: "normal"
original: "6,8"
---

:::example 重复测量
设 $X_k$ 为第 $k$ 次测量结果，满足定理一的条件，共同期望 $\mu$ 为被测量的真值。

单次测量有随机误差；增加独立测量的次数，可以使平均测量值以更大的概率接近真值。
:::

:::fragment
:::columns
:::column
### 先固定允许误差

给定 $\varepsilon>0$，考察平均值是否落入

$$
(\mu-\varepsilon,\;\mu+\varepsilon).
$$
:::
:::column
### 再增加测量次数

当 $n$ 充分大时，平均值落在该区间内的概率可以任意接近 1。
:::
:::
:::

:::fragment
:::note
这是**概率意义下的接近**；有限次测量的平均值仍可能偏离真值，也不保证每增加一次测量都更接近真值。
:::
:::

:::notes
来源：第五章原课件第 6、8 页。

物理解释依赖“无系统偏差、共同期望等于真值”的模型假设。强调先固定误差容限，再令试验次数增大。不要把依概率收敛说成每条样本路径单调接近，或平均值从此变成常数。
:::

<!-- slide -->
---
id: "ch05-p007"
title: "定理一的证明：控制偏离概率"
type: "normal"
original: "7"
---

**第一步：求平均值的期望与方差**

$$
E(\overline X_n)=\mu,\qquad
D(\overline X_n)=\frac1{n^2}\sum_{k=1}^nD(X_k)=\frac{\sigma^2}{n}.
$$

:::fragment
**第二步：应用切比雪夫不等式**

:::columns
:::column
:::note 回顾：切比雪夫不等式
对任意方差有限的随机变量 $Y$ 及 $\varepsilon>0$，

$$
P\{|Y-E(Y)|\ge\varepsilon\}\le\frac{D(Y)}{\varepsilon^2}.
$$
:::
:::
:::column
取 $Y=\overline X_n$，代入第一步的结果：

$$
\begin{aligned}
0&\le P\{|\overline X_n-\mu|\ge\varepsilon\}\\
&\le\frac{\sigma^2}{n\varepsilon^2}\longrightarrow0.
\end{aligned}
$$
:::
:::
:::

:::fragment
**第三步：取对立事件，得到结论**

$$
\lim_{n\to\infty}P\{|\overline X_n-\mu|<\varepsilon\}=1.
$$
:::

:::notes
来源：第五章原课件第 7 页。

期望的线性不需要独立；方差相加使用相互独立条件。回顾不等式时先指明 Y 是任意方差有限的随机变量，再用平均值替换 Y：其期望为 μ、方差为 σ²/n。切比雪夫不等式本身不要求某种特定分布。证明的核心是平均值的方差等于单次方差除以 n。有限 n 给出概率界，取极限后才得到收敛结论。
:::

<!-- slide -->
---
id: "ch05-p010"
title: "依概率收敛：用符号表达稳定性"
type: "normal"
original: "9–10"
---

:::definition 依概率收敛
设 $Y_1,Y_2,\ldots$ 为随机变量序列，$a$ 为常数。若对任意 $\varepsilon>0$，

$$
\lim_{n\to\infty}P\{|Y_n-a|\ge\varepsilon\}=0,
$$

则称 $Y_n$ **依概率收敛于 $a$**，记为 $Y_n\xrightarrow{P}a$。
:::

:::fragment
用对立事件可等价地写成

$$
P\{|Y_n-a|<\varepsilon\}\longrightarrow1.
$$
:::

:::fragment
:::important 定理一的简洁表达
$$
\overline X_n\xrightarrow{P}\mu.
$$
:::
:::

:::notes
来源：第五章原课件第 9–10 页。

只引入一种新的收敛概念。把 Y_n 换成平均值、a 换成共同期望，就得到刚刚证明的结论，无须重新抄写全部假设。
:::

<!-- slide -->
---
id: "ch05-p011"
title: "依概率收敛：连续函数保持收敛"
type: "normal"
original: "11"
---

:::theorem 连续映射性质
若 $X_n\xrightarrow{P}a$、$Y_n\xrightarrow{P}b$，且 $g(x,y)$ 在 $(a,b)$ 连续，则

$$
g(X_n,Y_n)\xrightarrow{P}g(a,b).
$$
:::

:::fragment
### 常用形式

$$
\begin{aligned}
X_n+Y_n&\xrightarrow{P}a+b,\\
X_nY_n&\xrightarrow{P}ab,\\
\frac{X_n}{Y_n}&\xrightarrow{P}\frac ab\qquad(b\ne0).
\end{aligned}
$$
:::

:::notes
来源：第五章原课件第 11 页。

只需在极限点连续，不要求 X_n 与 Y_n 独立。商的结论还需保证各 n 的商有定义；若分母可能为零，可在该事件上任意定义，因 b 非零时这些事件的概率趋于零。后续统计量的相合性会使用这一性质。
:::

<!-- slide -->
---
id: "ch05-p012"
title: "定理二：辛钦大数定律"
type: "normal"
original: "12"
---

:::theorem 定理二 · 辛钦大数定律
设 $X_1,X_2,\ldots$ **相互独立、服从同一分布**，且具有有限数学期望 $E(X_k)=\mu$，则

$$
\overline X_n=\frac1n\sum_{k=1}^nX_k\xrightarrow{P}\mu.
$$
:::

:::fragment
### 与定理一比较条件

| 定理 | 要求 |
|---|---|
| 切比雪夫大数定律 | 同期望、同有限方差 |
| 辛钦大数定律 | 同期望即可 |
:::

:::notes
来源：第五章原课件第 12 页。

两条定理都要求相互独立，结论相同。辛钦定理不要求方差存在，但增加了同分布要求，不能仅凭“不要求方差”就说它完全包含定理一。本课程不展开辛钦定理的证明。
:::

<!-- slide -->
---
id: "ch05-p013"
title: "定理三：伯努利大数定律"
type: "normal"
original: "13"
---

:::theorem 定理三 · 伯努利大数定律
在独立重复试验中，事件 $A$ 每次发生的概率均为 $p$。设 $n_A$ 为前 $n$ 次试验中 $A$ 发生的次数，则

$$
\frac{n_A}{n}\xrightarrow{P}p.
$$

即对任意 $\varepsilon>0$，

$$
\lim_{n\to\infty}P\!\left\{\left|\frac{n_A}{n}-p\right|\ge\varepsilon\right\}=0.
$$
:::

:::notes
来源：第五章原课件第 13 页。

先讲清次数 n_A 和频率 n_A/n 的区别。这里的 p 固定，不随试验次数变化。下一页回到投币情境，再给出指示变量证明。
:::

<!-- slide -->
---
id: "ch05-p015"
title: "伯努利定理的意义：用频率估计概率"
type: "normal"
original: "15"
---

:::example 回到投币试验
若硬币正面朝上的概率为 $p$，则大量独立投币得到的正面频率 $n_A/n$，以很大的概率接近 $p$。

前面的 200 次试验中，正面频率为 $0.51$；这是对未知概率 $p$ 的一次估计。
:::

:::fragment
:::important 频率与概率
$p$ 是模型中的常数，$n_A/n$ 是随试验结果变化的随机量。

伯努利定理说明：对固定的误差容限，大偏差的概率随 $n\to\infty$ 趋于 0。
:::
:::

:::notes
来源：第五章原课件第 15 页。

若采用公平硬币模型，则 p=0.5。频率 0.51 既不证明 p=0.51，也不反驳公平模型。定理给出的是大量重复试验的概率保证，并不保证每一次试验都让频率更接近 p。
:::

<!-- slide -->
---
id: "ch05-p014"
title: "伯努利定理的证明：频率就是平均值"
type: "normal"
original: "13–14"
---

**第一步：用指示变量记录事件是否发生**

$$
X_k=\begin{cases}
1,&\text{第 }k\text{ 次试验中 }A\text{ 发生},\\
0,&\text{第 }k\text{ 次试验中 }A\text{ 不发生}.
\end{cases}
\qquad \frac{n_A}{n}=\frac1n\sum_{k=1}^nX_k.
$$

:::fragment
**第二步：检查定理一的条件**

$X_k$ 相互独立，且都服从参数为 $p$ 的 $(0-1)$ 分布，故

$$
E(X_k)=p,\qquad D(X_k)=p(1-p)<\infty.
$$
:::

:::fragment
**第三步：应用定理一**

$$
\frac{n_A}{n}=\overline X_n\xrightarrow{P}p.
$$
:::

:::notes
来源：第五章原课件第 13–14 页。

伯努利定理既可由定理一推出，也可由辛钦定理推出。采用定理一可直接得到误差界 P{|n_A/n-p|≥ε}≤p(1-p)/(nε²)，需要定量说明时在黑板补充。
:::

<!-- slide -->
---
id: "ch05-p016"
title: "大数定律：条件与结论"
type: "summary"
original: "16"
---

| 定理 | 条件 | 稳定的量 |
|---|---|---|
| 切比雪夫 | 独立；同期望、同有限方差 | 平均值接近期望 |
| 辛钦 | 独立同分布；同期望 | 平均值接近期望 |
| 伯努利 | 独立重复试验；概率为 $p$ | 频率接近概率 |

:::fragment
:::important 共同结论
大量独立试验的平均结果在**概率意义下趋于稳定**。
:::
:::

:::fragment
:::question
平均值接近期望，那么围绕期望的随机波动具有什么分布？
:::
:::

:::notes
来源：第五章原课件第 16 页。

让学生先判断条件，再指出被平均的随机变量。最后的问题引向中心极限定理：大数定律关注稳定位置，下一节关注标准化波动的分布。
:::
