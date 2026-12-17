<!-- slide -->
---
id: "ch02-p018"
title: "第二节 · 离散型随机变量及其分布律"
type: "section"
original: "18"
---

:::card 01
离散型随机变量的分布律
:::

:::fragment
:::card 02
常见离散型随机变量的概率分布
:::
:::

:::fragment
:::card 03
小结
:::
:::

:::notes
来源：第二章原课件第 18 页。
:::

<!-- slide -->
---
id: "ch02-p019"
title: "分布律及其性质"
type: "normal"
original: "19"
---

:::definition
设离散型随机变量 $X$ 的可能取值为 $x_k$，$k=1,2,\ldots$。

$$
p_k=P\{X=x_k\},\qquad k=1,2,\ldots
$$
:::

:::fragment
称为 $X$ 的**分布律**。它满足

$$
p_k\ge0,\qquad \sum_{k=1}^{\infty}p_k=1
$$
:::

:::notes
来源：第二章原课件第 19 页。
:::

<!-- slide -->
---
id: "ch02-p020"
title: "分布律的表格表示"
type: "normal"
original: "20"
---

分布律也可表示为

$$
\begin{array}{c|ccccc}X & x_1 & x_2 & \cdots & x_n & \cdots \\
 \hline p_k & p_1 & p_2 & \cdots & p_n & \cdots\end{array}
$$

:::notes
来源：第二章原课件第 20 页。
:::

<!-- slide -->
---
id: "ch02-p021"
title: "交通信号灯：首次遇到红灯"
type: "normal"
original: "21"
---

:::example 例
汽车通过 4 个交通信号灯，各路口是否遇到红灯相互独立，遇到红灯的概率为 $p$。
:::

:::fragment
**解**

$X$ 为首次遇到红灯前通过的路口数。

$$
\begin{array}{c|ccccc}X & 0 & 1 & 2 & 3 & 4 \\
 \hline p_k & p & (1-p)p & (1-p)^2p & (1-p)^3p & (1-p)^4\end{array}
$$
:::

:::notes
来源：第二章原课件第 21 页。
:::

<!-- slide -->
---
id: "ch02-p022"
title: "交通信号灯：分布律"
type: "normal"
original: "22"
---

当每个路口遇到红灯的概率为 $p=1/2$ 时：

$$
\begin{array}{c|ccccc}X & 0 & 1 & 2 & 3 & 4 \\
 \hline p_k & 1/2 & 1/4 & 1/8 & 1/16 & 1/16\end{array}
$$

:::notes
来源：第二章原课件第 22 页。
:::

<!-- slide -->
---
id: "ch02-p023"
title: "两点分布（0–1 分布）"
type: "normal"
original: "23"
---

:::definition
若 $X$ 的分布律为

$$
\begin{array}{c|cc}X & 0 & 1 \\
 \hline p_k & 1-p & p\end{array}
$$

其中 $0<p<1$，则称 $X$ 服从**两点分布**，又称 **0–1 分布**。
:::

:::notes
来源：第二章原课件第 23 页。
:::

<!-- slide -->
---
id: "ch02-p024"
title: "两点分布：掷硬币"
type: "normal"
original: "24"
---

:::example 例
抛硬币，观察正面或反面。规定

$$
X=\begin{cases}0,&\text{正面},\\
1,&\text{反面}.\end{cases}
$$
:::

:::fragment
**解** $X$ 服从 0–1 分布，其分布律为

$$
\begin{array}{c|cc}X & 0 & 1 \\
 \hline p_k & \frac12 & \frac12\end{array}
$$
:::

:::notes
来源：第二章原课件第 24 页。
:::

<!-- slide -->
---
id: "ch02-p025"
title: "两点分布：产品检验"
type: "normal"
original: "25"
---

:::example 例
200 件产品中有 190 件合格品、10 件不合格品，随机抽取一件。规定

$$
X=\begin{cases}1,&\text{取得不合格品},\\
0,&\text{取得合格品}.\end{cases}
$$
:::

:::fragment
**解** $X$ 服从 0–1 分布：

$$
\begin{array}{c|cc}X & 0 & 1 \\
 \hline p_k & \frac{190}{200} & \frac{10}{200}\end{array}
$$
:::

:::notes
来源：第二章原课件第 25 页。
:::

<!-- slide -->
---
id: "ch02-p026"
title: "两点分布的应用"
type: "normal"
original: "26"
---

两点分布是最简单的一种分布。

:::fragment
只有两种可能结果的随机现象，例如：
:::

:::fragment
- 新生婴儿是男还是女；
- 明天是否下雨；
- 种子是否发芽。
:::

:::fragment
:::note 结论
都属于两点分布。
:::
:::

:::notes
来源：第二章原课件第 26 页。
:::

<!-- slide -->
---
id: "ch02-p027"
title: "等可能分布"
type: "normal"
original: "27"
---

若 $a_i\ne a_j$（$i\ne j$），且分布律为

$$
\begin{array}{c|cccc}X & a_1 & a_2 & \cdots & a_n \\
 \hline p_k & \frac1n & \frac1n & \cdots & \frac1n\end{array}
$$

:::fragment
则称 $X$ 服从**等可能分布**。

例如，掷骰子并记录点数：

$$
\begin{array}{c|cccccc}X & 1 & 2 & 3 & 4 & 5 & 6 \\
 \hline p_k & \frac16 & \frac16 & \frac16 & \frac16 & \frac16 & \frac16\end{array}
$$
:::

:::notes
来源：第二章原课件第 27 页。
:::

<!-- slide -->
---
id: "ch02-p028"
title: "重复独立试验"
type: "normal"
original: "28"
---

:::definition
**重复独立试验**

将试验 $E$ 重复进行 $n$ 次, 若各次试验的结果互不影响 , 即每次试验结果出现的概率都不依赖于其它各次试验的结果, 则称这 $n$ 次试验是相互独立的, 或称为 $n$ 次重复独立试验.
:::

:::notes
来源：第二章原课件第 28 页。
:::

<!-- slide -->
---
id: "ch02-p029"
title: "n 重伯努利试验"
type: "normal"
original: "29"
---

:::definition
设试验 $E $ 只有两个可能结果 $: A $ 及 $\overline{A},$ 则称 $E $ 为伯努利试验。设 $P(A)=p (0 < p < 1),$ 此时 $P(\overline{A})=1-p.$

将 $E $ 独立地重复地进行  $n$  次 ， 则称这一串重复的独立试验为 $n$ 重伯努利试验  $. $
:::

:::notes
来源：第二章原课件第 29 页。
:::

<!-- slide -->
---
id: "ch02-p030"
title: "伯努利试验与计数"
type: "normal"
original: "30"
---

**实例1**  抛一枚硬币观察得到正面或反面. 若将硬币抛n次,就是n重伯努利试验.

:::fragment
**实例2**  抛一颗骰子n次,观察是否“出现 1 点”, 就是n重伯努利试验.
:::

:::fragment
**二项概率公式**
:::

:::fragment
若 $X $ 表示 $n $ 重伯努利试验中事件 $A $ 发生的次数 ，
:::

:::fragment
则 $X $ 所有可能取的值为

$$
0, 1, 2, \cdots , n.
$$
:::

:::notes
来源：第二章原课件第 30 页。
:::

<!-- slide -->
---
id: "ch02-p031"
title: "二项概率公式：计数思路"
type: "normal"
original: "31"
---

当 $X=k$（$0\le k\le n$）时，事件 $A$ 在 $n$ 次试验中发生了 $k$ 次。

$$
\underbrace{A\cdots A}_{k\text{ 次}},\qquad\underbrace{\overline A\cdots\overline A}_{n-k\text{ 次}}
$$

:::fragment
:::note 结论
这样的发生方式共有 $\binom nk$ 种，且两两互不相容。
:::
:::

:::notes
来源：第二章原课件第 31 页。
:::

<!-- slide -->
---
id: "ch02-p032"
title: "二项分布的分布律"
type: "normal"
original: "32"
---

令 $q=1-p$。二项概率公式为

$$
P\{X=k\}=\binom nk p^kq^{n-k},\qquad k=0,1,\ldots,n
$$

:::fragment
$$
\begin{array}{c|cccccc}X & 0 & 1 & \cdots & k & \cdots & n \\
 \hline p_k & q^n & \binom n1pq^{n-1} & \cdots & \binom nkp^kq^{n-k} & \cdots & p^n\end{array}
$$
:::

:::fragment
:::note 结论
记为 $X\sim b(n,p)$。当 $n=1$ 时，二项分布就是两点分布。
:::
:::

:::notes
来源：第二章原课件第 32 页。
:::

<!-- slide -->
---
id: "ch02-p033"
title: "二项分布：五次射击"
type: "normal"
original: "33"
---

:::example 例
相同条件下独立射击 5 次，每次命中概率为 $0.6$。命中次数 $X\sim b(5,0.6)$。
:::

:::fragment
**解**

$$
\begin{array}{c|c}k&P\{X=k\}\\
\hline 0&0.4^5\\
1&\binom510.6\cdot0.4^4\\
2&\binom520.6^2\cdot0.4^3\\
3&\binom530.6^3\cdot0.4^2\\
4&\binom540.6^4\cdot0.4\\
5&0.6^5\end{array}
$$
:::

:::notes
来源：第二章原课件第 33 页。
:::

<!-- slide -->
---
id: "ch02-p034"
title: "二项分布：元件抽检"
type: "normal"
original: "34"
---

:::example 例
按规定，某种型号电子元件的使用寿命超过 $1500 $ 小时的为一级品。已知某一大批产品的一级品率为 $0.2$，现在从中随机地抽查 $20$ 只。问 $20$ 只元件中恰有 $k $ 只 $(k=0,1,\cdots ,20) $ 一级品的概率是多少 ？
:::

:::fragment
**分析**
这是不放回抽样。但由于这批元件的总数很大, 且抽查元件的数量相对于元件的总数来说又很小，因而此抽样可近似当作放回抽样来处理。
:::

:::fragment
把检查一只元件是否为一级品看成是一次试 验 $, $ 检查 $20 $ 只元件相当于做 $20 $ 重伯努利试验。
:::

:::notes
来源：第二章原课件第 34 页。
:::

<!-- slide -->
---
id: "ch02-p035"
title: "元件抽检：概率计算"
type: "normal"
original: "35"
---

以 $X$ 记 $20$ 只元件中一级品的只数，$X\sim b(20,0.2)$。

$$
P\{X=k\}=\binom{20}k0.2^k0.8^{20-k},\quad k=0,1,\ldots,20
$$

:::fragment
$$
\begin{array}{c|cc|cc|c}k&p_k&k&p_k&k&p_k\\
\hline 0&0.012&4&0.218&8&0.022\\
1&0.058&5&0.175&9&0.007\\
2&0.137&6&0.109&10&0.002\\
3&0.205&7&0.055&&\end{array}
$$
:::

:::fragment
:::note 结论
当 $k\ge11$ 时，$P\{X=k\}<0.001$。
:::
:::

:::notes
来源：第二章原课件第 35 页。
:::

<!-- slide -->
---
id: "ch02-p036"
title: "元件抽检：分布图"
type: "normal"
original: "36"
---

:::plot
kind: "binomial"
n: 20
p: 0.2
x: [0, 14]
:::

:::notes
来源：第二章原课件第 36 页。
:::

<!-- slide -->
---
id: "ch02-p037"
title: "射击：至少命中两次"
type: "normal"
original: "37"
---

:::example 例
某人独立射击 $400$ 次，每次命中率为 $0.02$。求至少命中两次的概率。
:::

:::fragment
**解**

命中次数 $X\sim b(400,0.02)$，其分布律为

$$
P\{X=k\}=\binom{400}k0.02^k0.98^{400-k},\quad k=0,1,\ldots,400
$$
:::

:::fragment
$$
\begin{aligned}P\{X\ge2\}&=1-P\{X=0\}-P\{X=1\}\\&=1-0.98^{400}-400\times0.02\times0.98^{399}\\&=0.9972.\end{aligned}
$$
:::

:::notes
来源：第二章原课件第 37 页。
:::

<!-- slide -->
---
id: "ch02-p038"
title: "交通事故：小概率计数"
type: "normal"
original: "38"
---

:::example 例
繁忙汽车站在某时段有 1000 辆汽车通过，每辆车出事故的概率为 $0.0001$。求出事故次数不小于 2 的概率。
:::

:::fragment
**解**

$X\sim b(1000,0.0001)$，因此

$$
\begin{aligned}P\{X\ge2\}&=1-P\{X=0\}-P\{X=1\}\\&=1-0.9999^{1000}-\binom{1000}1\times0.0001\times0.9999^{999}.\end{aligned}
$$
:::

:::fragment
当 $np\to\lambda$、$n\to+\infty$ 时，二项分布趋向泊松分布。
:::

:::notes
来源：第二章原课件第 38 页。
:::

<!-- slide -->
---
id: "ch02-p039"
title: "泊松分布"
type: "normal"
original: "39"
---

:::definition
若随机变量 $X$ 的所有可能值为 $0,1,2,\ldots$，分布律为

$$
P\{X=k\}=\frac{\lambda^k}{k!}e^{-\lambda},\qquad k=0,1,2,\ldots
$$

其中 $\lambda>0$ 是常数，则称 $X$ 服从参数为 $\lambda$ 的**泊松分布**，记为 $X\sim\pi(\lambda)$。
:::

:::notes
来源：第二章原课件第 39 页。
:::

<!-- slide -->
---
id: "ch02-p040"
title: "来电次数：场景与假设"
type: "normal"
original: "40"
---

观测 1 小时内的来电次数 $X$，经验表明平均 $\lambda=1$ 个来电。

:::fragment
把 1 小时分成 $n$ 个很小的等长区间，例如 $n=3600$；推导中令 $n\to\infty$。假设：
:::

:::fragment
1. 每个小区间内至多发生一次来电；
2. 每个小区间来电概率相同且很小，记为 $p$；
3. 各小区间是否来电相互独立。
:::

:::fragment
于是，$X$ 等价于 $n$ 次独立伯努利试验的成功次数：

$$
X\sim\operatorname{Bin}(n,p),\qquad P(X=k)=\binom nkp^k(1-p)^{n-k}
$$
:::

:::notes
来源：第二章原课件第 40 页。
:::

<!-- slide -->
---
id: "ch02-p041"
title: "来电次数：二项分布的极限"
type: "normal"
original: "41"
---

将 $1$ 小时分成 $n$ 个小时间段，每段有来电视为一次成功，$p=1/n$。时间段足够小时，每段至多 $1$ 次，且各段近似独立。

$$
X_n\sim\operatorname{Bin}(n,1/n),\quad n\to\infty,\quad p\to0,\quad np=1
$$

:::fragment
固定 $k$，分别看两部分：

$$
\binom nk\left(\frac1n\right)^k\to\frac1{k!},\qquad\left(1-\frac1n\right)^{n-k}\to e^{-1}
$$
:::

:::fragment
$$
P(X=k)\to\frac{e^{-1}}{k!},\quad k=0,1,2,\ldots,\qquad X\sim\operatorname{Poisson}(1)
$$
:::

:::fragment
:::note 结论
大量机会、小概率事件，平均每小时来电数始终保持为 $1$。
:::
:::

:::notes
来源：第二章原课件第 41 页。
:::

<!-- slide -->
---
id: "ch02-p042"
title: "泊松定理：极限推导"
type: "normal"
original: "42"
---

平均次数 $\lambda=np$。令 $n\to\infty$、$p\to0$，保持 $\lambda$ 固定。代入 $p=\lambda/n$：

$$
P(X=k)=\binom nk\left(\frac\lambda n\right)^k\left(1-\frac\lambda n\right)^{n-k}
$$

:::fragment
分解各因子，得到泊松律：

$$
\frac{n!}{(n-k)!n^k}\to1,\qquad\left(1-\frac\lambda n\right)^n\to e^{-\lambda},\qquad\left(1-\frac\lambda n\right)^{-k}\to1
$$
:::

:::fragment
$$
\lim_{n\to\infty}P(X=k)=\frac{\lambda^k}{k!}e^{-\lambda},\quad k=0,1,2,\ldots
$$
:::

:::fragment
:::note 结论
即 $X\sim\operatorname{Pois}(\lambda)$。
:::
:::

:::notes
来源：第二章原课件第 42 页。
:::

<!-- slide -->
---
id: "ch02-p043"
title: "泊松分布：参数与形状"
type: "normal"
original: "43"
---

:::plot
kind: "poisson"
lambdas: [0.6, 2, 6, 14]
x: [0, 24]
panels: true
:::

:::notes
来源：第二章原课件第 43 页。
:::

<!-- slide -->
---
id: "ch02-p044"
title: "二项分布与泊松分布的比较"
type: "normal"
original: "44"
---

$$
np=\lambda,\quad n\to\infty:\qquad b(n,p)\ \longrightarrow\ \pi(\lambda)
$$

:::fragment
:::plot
kind: "compare-poisson"
n: 10
p: 0.2
lam: 2
x: [0, 10]
:::
:::

:::notes
来源：第二章原课件第 44 页。
:::

<!-- slide -->
---
id: "ch02-p045"
title: "泊松分布的历史背景"
type: "normal"
original: "45"
---

二十世纪初卢瑟福和盖克两位科学家在观察与分析放射性物质放出的粒子个数的情况时,他们做了 $2608$ 次观察(每次时间为 $7.5$ 秒),发现放射性物质在规定的一段时间内, 其放射的粒子数 $X$ 服从泊松分布.

:::notes
来源：第二章原课件第 45 页。
:::

<!-- slide -->
---
id: "ch02-p046"
title: "泊松分布的应用"
type: "normal"
original: "46"
---

在生物学、医学、工业统计、保险科学及公用事业的排队等问题中，泊松分布是常见的。例如地震、火山爆发、特大洪水、某地区一个时间间隔内发生的交通事故的次数等，都服从泊松分布。

:::notes
来源：第二章原课件第 46 页。
:::

<!-- slide -->
---
id: "ch02-p047"
title: "分子诊断流程"
type: "normal"
original: "47"
---

分子诊断：   聚合酶链式反应   （PCR）

![分子诊断流程](images/slide-047-shape-6.png)

:::notes
来源：第二章原课件第 47 页。
:::

<!-- slide -->
---
id: "ch02-p048"
title: "PCR 检测原理"
type: "normal"
original: "48"
---

:::columns
:::column
![PCR 检测原理](images/slide-048-shape-7.png)
:::
:::column
:::fragment
![PCR 检测设备](images/slide-048-shape-5.png)
:::
:::
:::

:::notes
来源：第二章原课件第 48 页。
:::

<!-- slide -->
---
id: "ch02-p049"
title: "数字化检测：分而治之"
type: "normal"
original: "49"
---

数字化检测的思路：**分而治之**。

:::fragment
:::columns
:::column
![数字 PCR 检测流程](images/slide-049-shape-9.png)

SLAS Technology 2017, Vol. 22(4), 369–386
:::
:::column
:::fragment
![分区与液滴读出](images/slide-049-shape-5.png)
:::
:::
:::
:::

:::notes
来源：第二章原课件第 49 页。
:::

<!-- slide -->
---
id: "ch02-p050"
title: "数字 PCR：随机分配模型"
type: "normal"
original: "50"
---

:::example 例
某 DNA 样本浓度为 $C=1000\ \mathrm{copies}/\mu\mathrm L$。制备 10,000 个体积相同的液滴，每滴 $V=1\ \mathrm{nL}=0.001\ \mu\mathrm L$。

$X$ 为一个液滴中目标 DNA 分子的个数；分子均匀分布，并独立、随机进入各液滴。
:::

:::fragment
**解**

$$
\lambda=CV,\qquad X\sim\operatorname{Poisson}(\lambda)
$$
:::

:::fragment
$$
P(X=k)=\frac{\lambda^ke^{-\lambda}}{k!},\qquad k=0,1,2,\ldots
$$
:::

:::fragment
PCR 扩增与荧光检测将分子数转成阴性（0）或阳性（1）读出。
:::

:::notes
来源：第二章原课件第 50 页。
:::

<!-- slide -->
---
id: "ch02-p051"
title: "数字 PCR：问题"
type: "normal"
original: "51"
---

:::example 例
沿用前页的浓度、液滴数与体积。

1. 计算一个液滴中目标 DNA 分子的平均个数 $\lambda$，说明 $X$ 服从什么分布。
2. 分别计算 $P(X=0)$、$P(X=1)$、$P(X=2)$、$P(X=3)$。
3. 在 $10,000$ 个液滴中，预计分别有多少个含 $0$、$1$、$2$、$3$ 个目标 DNA 分子？
:::

:::fragment
**解**

$$
P(X=k)=\frac{\lambda^ke^{-\lambda}}{k!}
$$
:::

:::notes
来源：第二章原课件第 51 页。
:::

<!-- slide -->
---
id: "ch02-p051-1"
title: "数字 PCR：二元读出与浓度问题"
type: "normal"
original: "51"
---

4. PCR 扩增后，只能判断液滴中是否存在目标 DNA：

$$
X=0\longrightarrow\text{阴性 }(0),\qquad X\ge1\longrightarrow\text{阳性 }(1)
$$

:::fragment
计算阴性与阳性的概率，并估计最终观察到的液滴数。
:::

:::fragment
5. 保持体积不变，若浓度分别为 $1$、$10$、$100$、$500 \mathrm{copies}/\mu\mathrm L$，计算阳性液滴比例。

$$
P(\text{阴性})=e^{-\lambda},\qquad P(\text{阳性})=1-e^{-\lambda}
$$
:::

:::notes
来源：第二章原课件第 51 页（拆分续页）。
:::

<!-- slide -->
---
id: "ch02-p052"
title: "数字 PCR：解答"
type: "normal"
original: "52"
---

$$
\lambda=CV=1000\times0.001=1,\qquad X\sim\operatorname{Poisson}(1)
$$

:::fragment
$$
\begin{array}{c|cccc}k&0&1&2&3\\
\hline P(X=k)&0.3679&0.3679&0.1839&0.0613\\
\text{预计液滴数}&3679&3679&1839&613\end{array}
$$
:::

:::fragment
$$
\begin{array}{c|cc}\text{读出}&\text{阴性}&\text{阳性}\\
\hline\text{概率}&0.3679&0.6321\\
\text{预计液滴数}&3679&6321\end{array}
$$
:::

:::notes
来源：第二章原课件第 52 页。
:::

<!-- slide -->
---
id: "ch02-p053"
title: "浓度与阳性液滴比例"
type: "normal"
original: "53"
---

保持 $V=0.001\ \mu\mathrm L$ 不变：

$$
\lambda=CV,\qquad P(\text{阳性})=1-e^{-CV}
$$

:::fragment
$$
\begin{array}{c|cccc}C\ (\mathrm{copies}/\mu\mathrm L)&1&10&100&500\\
\hline\lambda&0.001&0.01&0.1&0.5\\
P(\text{阳性})&0.10\%&1.00\%&9.52\%&39.35\%\end{array}
$$
:::

:::fragment
:::note 结论
浓度越大，阳性液滴比例越高。
:::
:::

:::notes
来源：第二章原课件第 53 页。
:::

<!-- slide -->
---
id: "ch02-p054"
title: "数字 PCR：泊松校正"
type: "normal"
original: "54"
---

阳性液滴只表示至少有 $1$ 个分子，也可能有 $2$、$3$ 个或更多。平均分子数不等于阳性比例。

:::fragment
例如，平均每滴 $1$ 个分子时，阳性比例为 $63.2\%$。

$$
\lambda=-\ln(1-P(\text{阳性}))=-\ln(0.3679)=1
$$
:::

:::fragment
:::note 结论
若把阳性比例直接当成 $\lambda$，得到 $\lambda=0.632$，会低估浓度。正确的泊松校正为

$$
\lambda=-\ln\frac{N_{\text{阴性}}}{N_{\text{总}}},\qquad C=\frac\lambda V=1000\ \mathrm{copies}/\mu\mathrm L
$$
:::
:::

:::notes
来源：第二章原课件第 54 页。
:::

<!-- slide -->
---
id: "ch02-p055"
title: "交通事故：泊松近似"
type: "normal"
original: "55"
---

:::example 例
繁忙汽车站在某时段有 $1000$ 辆汽车通过，每辆车出事故的概率为 $0.0001$。求事故次数不小于 $2$ 的概率。
:::

:::fragment
**解**

$$
X\sim b(1000,0.0001),\qquad\lambda=np=0.1
$$
:::

:::fragment
由泊松近似：

$$
\begin{aligned}P\{X\ge2\}&=1-P\{X=0\}-P\{X=1\}\\&\approx1-\frac{e^{-0.1}}{0!}-\frac{0.1e^{-0.1}}{1!}\\&=0.0047.\end{aligned}
$$
:::

:::notes
来源：第二章原课件第 55 页。
:::

<!-- slide -->
---
id: "ch02-p056"
title: "维修工人数：问题与模型"
type: "normal"
original: "56"
---

:::example 例
现有同类型设备 $300$ 台，各台相互独立，故障概率均为 $0.01$。通常一台设备的故障由一人处理。

工人配备过多会浪费，过少会影响生产。至少需配备多少人，才能使发生故障但不能及时维修的概率小于 $0.01$？
:::

:::fragment
**解**

设配备 $N$ 人，同一时刻故障台数为 $X$，则

$$
X\sim b(300,0.01)
$$
:::

:::fragment
问题转为确定满足要求的最小 $N$。
:::

:::notes
来源：第二章原课件第 56 页。
:::

<!-- slide -->
---
id: "ch02-p057"
title: "维修工人数：泊松近似"
type: "normal"
original: "57"
---

$$
\begin{gathered}P\{X\le N\}\ge 0.99. \\
P\{X\le N\}\approx \sum_{k=0}^{N} \frac{3^{k}\text{e}^{-3}}{k!}, \\
\sum_{k=0}^{N} \frac{3^{k}\text{e}^{-3}}{k!}\ge 0.99,\end{gathered}
$$

:::fragment
查表可求得满足此式最小的 $N$ 是 $8$。
:::

:::fragment
故至少需配备 $8$ 位工人,才能保证设备发生故障但不能及时维修的概率小于0.01.
:::

:::notes
来源：第二章原课件第 57 页。
:::

<!-- slide -->
---
id: "ch02-p058"
title: "维修方案：分组还是集中"
type: "normal"
original: "58"
---

:::example 例
有 80 台同类型设备，各台相互独立地发生故障，概率均为 $0.01$；一台设备的故障可由一人处理。

比较两种配置在设备故障时不能及时维修的概率：

:::columns
:::column
### 分组维护

4 人维护，每人负责 20 台。
:::
:::column
### 集中维护

3 人共同维护 80 台。
:::
:::
:::

:::notes
来源：第二章原课件第 58 页。
:::

<!-- slide -->
---
id: "ch02-p059"
title: "分组维修：故障事件"
type: "normal"
original: "59"
---

**解** 按第一种方法，4 人分组维护，每人负责 20 台。

:::fragment
- $X$：第 1 人负责的 20 台中，同一时刻发生故障的台数。
- $A_i$：第 $i$ 人负责的 20 台中，发生故障而不能及时维修的事件，$i=1,2,3,4$。
:::

:::fragment
80 台设备发生故障而不能及时维修的概率由这些事件的并集给出；下一页计算其下界。
:::

:::notes
来源：第二章原课件第 59 页。
:::

<!-- slide -->
---
id: "ch02-p060"
title: "分组维修：概率下界"
type: "normal"
original: "60"
---

$$
P(A_1\cup A_2\cup A_3\cup A_4)\ge P(A_1)=P\{X\ge2\}
$$

:::fragment
$$
X\sim b(20,0.01),\qquad\lambda=np=0.2
$$
:::

:::fragment
$$
P\{X\ge2\}\approx\sum_{k=2}^{\infty}\frac{0.2^k k^{-0.2}}{k!}=0.0175
$$
:::

:::fragment
:::note 结论
因此

$$
P(A_1\cup A_2\cup A_3\cup A_4)\ge0.0175
$$
:::
:::

:::notes
来源：第二章原课件第 60 页。
:::

<!-- slide -->
---
id: "ch02-p061"
title: "集中维修：故障概率"
type: "normal"
original: "61"
---

以 $Y $ 记 $80 $ 台中同一时刻发生故障的台数 。

:::fragment
则有 $Y\sim b(80,0.01),$
:::

:::fragment
又 $\lambda =np$

$$
\begin{gathered}=0.8, \\
P\{Y\ge 4\}\approx \sum_{k=4}^{\infty } \frac{(0.8)^{k}k^{-0.8}}{k!} \\
=0.0091.\end{gathered}
$$
:::

:::notes
来源：第二章原课件第 61 页。
:::

<!-- slide -->
---
id: "ch02-p062"
title: "几何分布"
type: "normal"
original: "62"
---

若 $X$ 的分布律为

$$
\begin{array}{c|ccccc}X & 1 & 2 & \cdots & k & \cdots \\
 \hline p_k & p & qp & \cdots & q^{k-1}p & \cdots\end{array}
$$

:::fragment
其中 $p+q=1$，则称 $X$ 服从**几何分布**。
:::

:::fragment
某批产品次品率为 $p$，有放回地抽样检查，直到首次抽到次品。求所抽产品数 $X$ 的分布律。
:::

:::notes
来源：第二章原课件第 62 页。
:::

<!-- slide -->
---
id: "ch02-p063"
title: "首次抽到次品：分布律"
type: "normal"
original: "63"
---

$X$ 的可能值为 $1,2,3,\ldots$。设 $A_i$ 表示“抽到的第 $i$ 个产品是正品”。

$$
\begin{aligned}P\{X=k\}&=P(A_1A_2\cdots A_{k-1}\overline A_k)\\&=P(A_1)\cdots P(A_{k-1})P(\overline A_k)\\&=(1-p)^{k-1}p=q^{k-1}p,\quad k=1,2,\ldots\end{aligned}
$$

:::fragment
:::note 结论
$X$ 服从几何分布，可以描述某个试验“首次成功”的概率模型。
:::
:::

:::notes
来源：第二章原课件第 63 页。
:::

<!-- slide -->
---
id: "ch02-p064"
title: "离散型分布：小结"
type: "normal"
original: "64"
---

### 五种常见离散型分布

:::fragment
- 两点分布
- 等可能（均匀）分布 <!-- .element: class="fragment" -->
- 二项分布 <!-- .element: class="fragment" -->
- 泊松分布 <!-- .element: class="fragment" -->
- 几何分布 <!-- .element: class="fragment" -->
:::

:::fragment
$$
\text{二项分布}\ \xrightarrow{n=1}\ \text{两点分布},\qquad\text{二项分布}\ \xrightarrow{n>10,\ p<0.1}\ \text{泊松近似}
$$
:::

:::notes
来源：第二章原课件第 64 页。
:::

<!-- slide -->
---
id: "ch02-p065"
title: "二项分布与两点分布的关系"
type: "normal"
original: "65"
---

二项分布是 0–1 分布的推广。对于 $n$ 次独立重复伯努利试验，每次成功概率为 $p$，设

$$
X_i=\begin{cases}1,&\text{第 }i\text{ 次试验成功},\\
0,&\text{第 }i\text{ 次试验失败},\end{cases}\quad i=1,2,\ldots,n
$$

:::fragment
:::note 结论
各 $X_i$ 都服从 0–1 分布，且相互独立。于是

$$
X=X_1+X_2+\cdots+X_n\sim b(n,p)
$$
:::
:::

:::notes
来源：第二章原课件第 65 页。
:::

<!-- slide -->
---
id: "ch02-p066"
title: "二项分布与泊松分布的关系"
type: "normal"
original: "66"
---

以 $n,p (np=\lambda ) $ 为参数的二项分布 ， 当 $n\to \infty $ 时趋 于以 $\lambda $ 为参数的泊松分布 ， 即 $$
P\{X=k\}=\left( \begin{gathered}n\\k\end{gathered}\right) p^{k}(1-p)^{n-k}\approx \frac{(np)^{k}}{k!}\text{e}^{-np},
$$ $(k=0,1,2,\cdots ,n).$

:::notes
来源：第二章原课件第 66 页。
:::
