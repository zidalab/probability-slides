<!-- slide -->
---
id: "ch02-p001"
title: "第二章 · 随机变量及其分布"
type: "title"
original: "1"
---

概率论与数理统计 · 2026

随机变量及其分布

:::notes
来源：第二章原课件第 1 页。
:::

<!-- slide -->
---
id: "ch02-p002"
title: "第一节 · 随机变量"
type: "section"
original: "2"
---

:::card 01
随机变量的引入
:::

:::fragment
:::card 02
随机变量的概念
:::
:::

:::fragment
:::card 03
小结
:::
:::

:::notes
来源：第二章原课件第 2 页。
:::

<!-- slide -->
---
id: "ch02-p003"
title: "为什么引入随机变量"
type: "normal"
original: "3"
---

:::fragment
:::card
概率论是从**数量**上来研究随机现象内在规律性的，为了更方便有力的研究随机现象，就要用**数学分析**的方法来研究， 因此为了便于数学上的推导和计算，就需将任意的**随机事件数量化**．当把一些非数量表示的随机事件用数字来表示时， 就建立起了随机变量的概念．
:::
:::

:::notes
来源：第二章原课件第 3 页。
:::

<!-- slide -->
---
id: "ch02-p004"
title: "摸球：把颜色数量化"
type: "normal"
original: "4"
---

:::example 例
在装有红球、白球的袋中任摸一个球，观察摸出球的颜色。
:::

:::fragment
**解**

样本空间 $S=\{\text{红色},\text{白色}\}$。
:::

:::fragment
将非数量的结果数量化：

$$
\begin{array}{c|cc} e & \text{红色} & \text{白色}\\
\hline X(e)&1&0\end{array}
$$
:::

:::notes
来源：第二章原课件第 4 页。
:::

<!-- slide -->
---
id: "ch02-p005"
title: "随机变量的对应关系"
type: "normal"
original: "5"
---

$$
X(\text{红色})=1,\qquad X(\text{白色})=0
$$

:::fragment
$$
X(e)=\begin{cases}1,&e=\text{红色},\\
0,&e=\text{白色}.\end{cases}
$$
:::

:::fragment
:::note 结论
这样便将非数量的 $S=\{\text{红色},\text{白色}\}$ 数量化了。
:::
:::

:::notes
来源：第二章原课件第 5 页。
:::

<!-- slide -->
---
id: "ch02-p006"
title: "随机变量的定义"
type: "normal"
original: "6"
---

:::definition
设 $E$ 是随机试验，样本空间为 $S=\{e\}$。如果对于每个 $e\in S$，有一个实数 $X(e)$ 与之对应，则得到定义在 $S$ 上的单值实值函数 $X(e)$，称为**随机变量**。
:::

:::fragment
有些试验结果本身就是数。令 $X=X(e)=e$，则 $X$ 也是随机变量。
:::

:::fragment
一般以大写字母表示随机变量，小写字母表示实数。
:::

:::notes
来源：第二章原课件第 6 页。
:::

<!-- slide -->
---
id: "ch02-p007"
title: "理解随机变量的两个关键点"
type: "normal"
original: "7"
---

:::columns
:::column
### 定义域不同

普通函数 $f(x)$：

输入 $x\in\mathbb R$。

随机变量 $X(\omega)$：

输入 $\omega\in S$。

输入是一次试验结果。
:::
:::column
:::fragment
### 取值有概率规律

试验结果有概率，随机变量的不同取值也具有相应概率。

$$
\omega\ \longrightarrow\ X(\omega)
$$

形成概率规律。
:::
:::
:::

:::notes
来源：第二章原课件第 7 页。
:::

<!-- slide -->
---
id: "ch02-p008"
title: "从随机试验到数学分析"
type: "normal"
original: "8"
---

### 从一次试验到数学分析

$$
\text{随机试验}\ \longrightarrow\ \text{随机变量}\ \longrightarrow\ \text{数学分析}
$$

:::fragment
- 随机试验：产生结果 $\omega$。
- 随机变量 $X(\omega)$：把结果数量化。 <!-- .element: class="fragment" -->
- 数学分析：比较、计算、研究规律。 <!-- .element: class="fragment" -->
:::

:::fragment
:::note
随机事件回答“发生了什么”，随机变量回答“这个结果对应什么数值”。随机变量是连接随机现象与数学分析的桥梁。
:::
:::

:::notes
来源：第二章原课件第 8 页。
:::

<!-- slide -->
---
id: "ch02-p009"
title: "掷硬币：正面出现的次数"
type: "normal"
original: "9"
---

:::example 例
掷一枚硬币，观察出现的面。用 $X$ 表示出现正面的次数。
:::

:::fragment
**解**

$$
\begin{array}{c|cc} e & e_1=\text{反面朝上} & e_2=\text{正面朝上}\\
\hline X(e)&0&1\end{array}
$$
:::

:::fragment
$$
X(e_1)=0,\qquad X(e_2)=1
$$
:::

:::fragment
$X(e)$ 是一个随机变量。
:::

:::notes
来源：第二章原课件第 9 页。
:::

<!-- slide -->
---
id: "ch02-p010"
title: "两个孩子：女孩的个数"
type: "normal"
original: "10"
---

:::example 例
考虑有两个孩子的家庭，用 $X$ 表示女孩的个数。
:::

:::fragment
**解**

$$
\begin{array}{c|cccc}e&e_1&e_2&e_3&e_4\\
\hline \text{性别}&(\text{男},\text{男})&(\text{男},\text{女})&(\text{女},\text{男})&(\text{女},\text{女})\\
X(e)&0&1&1&2\end{array}
$$
:::

:::fragment
$$
X(e)=\begin{cases}0,&e=e_1,\\
1,&e=e_2\text{ 或 }e=e_3,\\
2,&e=e_4.\end{cases}
$$
:::

:::notes
来源：第二章原课件第 10 页。
:::

<!-- slide -->
---
id: "ch02-p011"
title: "抽球与射击：随机变量的取值"
type: "normal"
original: "11"
---

:::columns
:::column
:::example 例 · 抽球
盒中有 5 个球（2 白 3 黑），任抽 3 个。

$X(e)$ 为抽得的白球数，是一个随机变量。

可能取值：$0,1,2$。
:::
:::
:::column
:::fragment
:::example 例 · 射击
射手每次命中概率为 $0.8$，射击 30 次。

$X(e)$ 为射中目标的次数，是一个随机变量。

可能取值：$0,1,\ldots,30$。
:::
:::
:::
:::

:::notes
来源：第二章原课件第 11 页。
:::

<!-- slide -->
---
id: "ch02-p012"
title: "直到命中：所需射击次数"
type: "normal"
original: "12"
---

:::example 例
某射手每次命中目标的概率为 $0.8$，不断射击，直到击中目标。
:::

:::fragment
**解**

$X(e)$ 为所需射击次数，是一个随机变量。
:::

:::fragment
可能取值为

$$
1,2,3,\ldots
$$
:::

:::notes
来源：第二章原课件第 12 页。
:::

<!-- slide -->
---
id: "ch02-p013"
title: "等车时间：连续取值"
type: "normal"
original: "13"
---

:::example 例
某公共汽车站每隔 5 分钟有一辆汽车通过，某人到达车站的时刻是随机的。
:::

:::fragment
**解**

$X(e)$ 为此人的等车时间，是一个随机变量。
:::

:::fragment
可能取值为

$$
0\le X(e)\le 5
$$
:::

:::notes
来源：第二章原课件第 13 页。
:::

<!-- slide -->
---
id: "ch02-p014"
title: "随机变量的分类"
type: "normal"
original: "14"
---

随机变量分为离散型与非离散型；非离散型包括连续型及其他类型。

:::fragment
:::definition 离散型随机变量
所取的可能值是有限个或可列无限多个。
:::
:::

:::fragment
例如：掷一颗骰子，$X$ 为出现的点数，可能取值为 $1,2,3,4,5,6$。
:::

:::notes
来源：第二章原课件第 14 页。
:::

<!-- slide -->
---
id: "ch02-p015"
title: "两种射击试验的取值"
type: "normal"
original: "15"
---

:::columns
:::column
:::example 例 · 射击直到命中
$X$ 为连续射击直到命中时的射击次数。

可能取值：

$$
1,2,3,\ldots
$$
:::
:::
:::column
:::fragment
:::example 例 · 固定射击 30 次
每次命中概率为 $0.8$，$X$ 为击中目标的次数。

可能取值：

$$
0,1,2,3,\ldots,30
$$
:::
:::
:::
:::

:::notes
来源：第二章原课件第 15 页。
:::

<!-- slide -->
---
id: "ch02-p016"
title: "连续型随机变量"
type: "normal"
original: "16"
---

:::definition 连续型随机变量
所取的可能值可以连续地充满某个区间。
:::

:::fragment
- 灯泡使用寿命 $X$：取值区间为 $[0,+\infty)$。
- 测量误差 $X$：取值区间为 $(a,b)$。 <!-- .element: class="fragment" -->
:::

:::notes
来源：第二章原课件第 16 页。
:::

<!-- slide -->
---
id: "ch02-p017"
title: "随机变量：小结"
type: "normal"
original: "17"
---

### 从随机现象到随机变量

$$
\text{试验结果}\ \longrightarrow\ \text{数量化}\ \longrightarrow\ \text{随机变量}
$$

:::fragment
- 随机变量是定义在样本空间上的实值函数。
- 离散型：有限个或可列无限多个取值。 <!-- .element: class="fragment" -->
- 连续型：取值连续地充满一个区间。 <!-- .element: class="fragment" -->
:::

:::notes
来源：第二章原课件第 17 页。
:::
