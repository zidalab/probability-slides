<!-- slide -->
---
id: "ch01-p077"
title: "第四节 · 等可能概型（古典概型）"
type: "section"
original: "77"
---

:::card 01
等可能概型
:::

:::fragment
:::card 02
典型例题
:::
:::

:::fragment
:::card 03
几何概率
:::
:::

:::fragment
:::card 04
小结
:::
:::

:::notes
来源：第一章原课件第 77 页。
:::

<!-- slide -->
---
id: "ch01-p078"
title: "什么是古典概型？"
type: "normal"
original: "78"
---

掷骰子、掷硬币形式不同，却有两个共同特点：

:::fragment
:::columns
:::column
:::definition 样本点有限
样本空间 $S$ 只包含有限个基本事件。
:::
:::
:::column
:::definition 基本事件等可能
每个基本事件发生的可能性相同。
:::
:::
:::
:::

:::fragment
:::note
概率论发展初期的主要研究对象；直观易懂，应用广泛。
:::
:::

:::notes
来源：第一章原课件第 78 页。
:::

<!-- slide -->
---
id: "ch01-p079"
title: "古典概型的定义"
type: "normal"
original: "79"
---

:::definition
1. 试验的样本空间只包含有限个元素。
2. 试验中每个基本事件发生的可能性相同。

具有以上两个特点的试验称为**等可能概型**或**古典概型**。
:::

:::notes
来源：第一章原课件第 79 页。
:::

<!-- slide -->
---
id: "ch01-p080"
title: "古典概型的概率计算公式"
type: "normal"
original: "80"
---

设样本空间由 $n$ 个基本事件构成，事件 $A$ 包含 $m$ 个基本事件。

:::fragment
:::definition
$$
P(A)=\frac mn=\frac{\text{事件 A 包含的基本事件个数}}{\text{样本空间 S 中基本事件总数}}.
$$
:::
:::

:::notes
来源：第一章原课件第 80 页。
:::

<!-- slide -->
---
id: "ch01-p081"
title: "摸球模型：无放回抽样"
type: "normal"
original: "81"
---

:::example 问题 1
袋中有 4 只白球、2 只黑球，无放回地摸出 2 只球。求两只都是白球的概率。
:::

:::fragment
**解**　$A=\{\text{摸得两只球都是白球}\}$。

基本事件总数为 $\binom62$，$A$ 包含 $\binom42$ 个基本事件。
:::

:::fragment
$$
P(A)=\frac{\binom42}{\binom62}=\frac25.
$$
:::

:::notes
来源：第一章原课件第 81 页。
:::

<!-- slide -->
---
id: "ch01-p082"
title: "摸球模型：有放回抽样"
type: "normal"
original: "82"
---

:::example 问题 2
袋中有 4 只红球和 6 只黑球，有放回地摸球 3 次。求前两次摸到黑球、第 3 次摸到红球的概率。
:::

:::fragment
**解**　$A=\{\text{前两次黑球，第 3 次红球}\}$。

:::columns
:::column
:::note 有利结果
第 1 次 6 种，第 2 次 6 种，第 3 次 4 种。

$6\times6\times4=144$。
:::
:::
:::column
:::note 全部结果
每次都有 10 种结果。

$10\times10\times10=1000$。
:::
:::
:::
:::

:::notes
来源：第一章原课件第 82 页。
:::

<!-- slide -->
---
id: "ch01-p083"
title: "有放回摸球的概率"
type: "normal"
original: "83"
---

**解**

:::fragment
$$
P(A)=\frac{6\times6\times4}{10^3}=0.144.
$$
:::

:::notes
来源：第一章原课件第 83 页。
:::

<!-- slide -->
---
id: "ch01-p083-1"
title: "练习：电话号码中的 0"
type: "question"
original: "83"
---

:::example 练习
一个 7 位电话号码，首位不能为 0。求号码中恰有 3 个 0 的概率。
:::

:::fragment
$$
P=\frac{\binom91\binom63\,1^3\,9^3}{9\times10^6}.
$$
:::

:::notes
来源：第一章原课件第 83 页。
:::

<!-- slide -->
---
id: "ch01-p083-2"
title: "练习：三颗骰子的点数和"
type: "question"
original: "83"
---

:::example 练习
同时抛掷 3 颗骰子，求点数之和为 4 的概率。
:::

:::fragment
$$
P=\frac3{6^3}.
$$
:::

:::notes
来源：第一章原课件第 83 页。
:::

<!-- slide -->
---
id: "ch01-p084"
title: "将球放入杯子：基本事件总数"
type: "normal"
original: "84"
---

:::example 问题 1
把 4 个球放入 3 个杯子，每个杯子可容纳的球数不限。
:::

:::fragment
:::note
每个球有 3 种放法。
:::
:::

:::fragment
$$
n=3^4.
$$
:::

:::notes
来源：第一章原课件第 84 页。
:::

<!-- slide -->
---
id: "ch01-p085"
title: "前两个杯子各有两球"
type: "normal"
original: "85"
---

:::example 例
求第 1 个杯子有 2 个球、第 2 个杯子有 2 个球的概率。
:::

:::fragment
**解**　有利放法为 $\binom42\binom22$。
:::

:::fragment
$$
P=\frac{\binom42\binom22}{3^4}=\frac2{27}.
$$
:::

:::notes
来源：第一章原课件第 85 页。
:::

<!-- slide -->
---
id: "ch01-p086"
title: "每个杯子至多放一个球"
type: "normal"
original: "86"
---

:::example 问题 2
4 个球放入 10 个杯子，每个杯子至多放一个球。求前 4 个杯子各有 1 球的概率。
:::

:::fragment
**解**　全部放法：$10\times9\times8\times7$；有利放法：$4!$。
:::

:::fragment
$$
P=\frac{4!}{10\times9\times8\times7}=\frac1{210}.
$$
:::

:::notes
来源：第一章原课件第 86 页。
:::

<!-- slide -->
---
id: "ch01-p087"
title: "课堂练习：住房安排"
type: "question"
original: "87"
---

:::example 例
张三、李四、王五 3 人等可能地分配到 3 个房间，求每个房间各住一人的概率。
:::

:::fragment
$$
P=\frac{3!}{3^3}=\frac29.
$$
:::

:::notes
来源：第一章原课件第 87 页。

把3个人（张三、李四、王五）独立且等可能地分到3间房，每人有3种选择，共有 3^3=27 种等可能结果。
要每个房间恰好1人，就是一个一一对应的分配，即将3个人排到3个房间的全排列数 3!=6 种。
:::

<!-- slide -->
---
id: "ch01-p087-1"
title: "课堂练习：生日日期"
type: "question"
original: "87"
---

:::example 例
某班 20 个学生都在同一年出生。其中，恰有 10 人生于 1 月 1 日，另外 10 人生于 12 月 31 日的概率是多少？
:::

:::fragment
$$
P=\frac{\binom{20}{10}\binom{10}{10}}{365^{20}}.
$$
:::

:::notes
来源：第一章原课件第 87 页。

把3个人（张三、李四、王五）独立且等可能地分到3间房，每人有3种选择，共有 3^3=27 种等可能结果。
要每个房间恰好1人，就是一个一一对应的分配，即将3个人排到3个房间的全排列数 3!=6 种。
:::

<!-- slide -->
---
id: "ch01-p088"
title: "三次抛硬币的概率"
type: "normal"
original: "88"
---

:::example 例 1
抛掷硬币 3 次，求：

1. 恰有一次正面朝上。
2. 至少一次正面朝上。
:::

:::fragment
**解**　$H$ 表示正面，$T$ 表示反面。

$$
S=\{HHH,HHT,HTH,THH,HTT,THT,TTH,TTT\}.
$$
:::

:::fragment
$$
A_1=\{HTT,THT,TTH\},\qquad P(A_1)=\frac38.
$$
:::

:::fragment
$$
A_2=\{HHH,HHT,HTH,THH,HTT,THT,TTH\},\qquad P(A_2)=\frac78.
$$
:::

:::notes
来源：第一章原课件第 88 页。
:::

<!-- slide -->
---
id: "ch01-p089"
title: "抽样检验：恰有 k 件次品"
type: "normal"
original: "89"
---

:::example 例 2
有 $N$ 件产品，其中 $D$ 件次品。从中取 $n$ 件，求恰有 $k$ 件次品的概率（$k\le D$）。
:::

:::fragment
**解**　全部取法有 $\binom Nn$ 种；恰有 $k$ 件次品的取法有 $\binom Dk\binom{N-D}{n-k}$ 种。
:::

:::fragment
$$
P=\frac{\binom Dk\binom{N-D}{n-k}}{\binom Nn}.
$$
:::

:::notes
来源：第一章原课件第 89 页。
:::

<!-- slide -->
---
id: "ch01-p090"
title: "整数的整除问题"
type: "normal"
original: "90"
---

:::example 例 3
从 1 到 2000 的整数中任取一数，求它既不能被 6 整除，也不能被 8 整除的概率。
:::

:::fragment
**解**　$A$ 表示能被 6 整除，$B$ 表示能被 8 整除。

所求事件为 $\overline A\overline B=\overline{A\cup B}$。
:::

:::fragment
$$
n_A=\left\lfloor\frac{2000}6\right\rfloor=333.
$$
:::

:::notes
来源：第一章原课件第 90 页。
:::

<!-- slide -->
---
id: "ch01-p091"
title: "用加法公式计算整除概率"
type: "normal"
original: "91"
---

$$
n_B=\left\lfloor\frac{2000}8\right\rfloor=250,\qquad n_{AB}=\left\lfloor\frac{2000}{24}\right\rfloor=83.
$$

:::fragment
$$
P(A\cup B)=\frac{333+250-83}{2000}=\frac14.
$$
:::

:::fragment
$$
P(\overline A\overline B)=1-P(A\cup B)=\frac34.
$$
:::

:::notes
来源：第一章原课件第 91 页。
:::

<!-- slide -->
---
id: "ch01-p092"
title: "分班问题：三个优秀学生"
type: "normal"
original: "92"
---

:::example 例 4
15 名新生中有 3 名优秀学生，平均分成 3 个班，每班 5 人。求：

1. 每班各分到一名优秀学生的概率。
2. 三名优秀学生在同一个班的概率。
:::

:::fragment
**解**　全部分班方法为 $\binom{15}5\binom{10}5\binom55$，即：

$$
n=\frac{15!}{(5!)^3}.
$$
:::

:::fragment
有利方法：

$$
m=3!\frac{12!}{(4!)^3}.
$$
:::

:::notes
来源：第一章原课件第 92 页。
:::

<!-- slide -->
---
id: "ch01-p093"
title: "分班问题的两种情况"
type: "normal"
original: "93"
---

**3 名优秀学生分别在不同班**

$$
P_1=\frac{3!\,12!/(4!)^3}{15!/(5!)^3}=\frac{25}{91}.
$$

:::fragment
**3 名优秀学生在同一班**

有利方法为 $3\cdot\frac{12!}{2!5!5!}$。

$$
P_2=\frac{3\cdot12!/(2!5!5!)}{15!/(5!)^3}=\frac6{91}.
$$
:::

:::notes
来源：第一章原课件第 93 页。
:::

<!-- slide -->
---
id: "ch01-p094"
title: "接待时间是否有规定？"
type: "normal"
original: "94"
---

:::example 例 5
某接待站在某一周曾接待过 12 次来访，已知全部 12 次接待都在星期二和星期四进行。是否可以推断接待时间是有规定的？
:::

:::fragment
**解**　假设接待时间没有规定，各来访者在一周的任一天中去接待站是等可能的。

一周内接待 12 次来访，共有

$$
7^{12}\text{ 种可能结果}.
$$
:::

:::notes
来源：第一章原课件第 94 页。
:::

<!-- slide -->
---
id: "ch01-p095"
title: "用小概率事件判断来访安排"
type: "normal"
original: "95"
---

星期二或星期四来访的有利结果数为 $2^{12}$。

:::fragment
$$
P=\frac{2^{12}}{7^{12}}\approx0.0000003.
$$
:::

:::fragment
:::important
这一事件的概率极小，实际却发生了，因此推断接待时间是有规定的。
:::
:::

:::notes
来源：第一章原课件第 95 页。
:::

<!-- slide -->
---
id: "ch01-p096"
title: "生日问题：至少两人生日相同"
type: "normal"
original: "96"
---

:::example 例 6
假设每人的生日在一年 365 天中的任一天是等可能的，即概率为 $\frac1{365}$。求 64 人中至少有两人生日相同的概率。
:::

:::fragment
**解**　先求 64 人生日全不相同的概率。

$$
P=1-\frac{365\times364\times\cdots\times(365-63)}{365^{64}}=0.997.
$$
:::

:::notes
来源：第一章原课件第 96 页。
:::

<!-- slide -->
---
id: "ch01-p097"
title: "生日问题的一般公式"
type: "normal"
original: "97"
---

设有 $n$ 人，$n\le365$。

:::fragment
$$
P(\text{生日全不相同})=\frac{365\times364\times\cdots\times(365-n+1)}{365^n}.
$$
:::

:::fragment
$$
P(\text{至少两人生日相同})=1-\frac{365\times364\times\cdots\times(365-n+1)}{365^n}.
$$
:::

:::notes
来源：第一章原课件第 97 页。
:::

<!-- slide -->
---
id: "ch01-p098"
title: "几何概率"
type: "normal"
original: "98"
---

当等可能概型中的样本空间扩展为连续、无限的情况，可以考虑几何概率。

:::fragment
:::definition
随机试验的样本空间是某个区域，且任意一点落在度量（长度、面积、体积）相同的子区域是等可能的。

$S$ 为样本空间的度量，$S_A$ 为构成事件 $A$ 的子区域的度量。事件的概率定义为：

$$
P(A)=\frac{S_A}{S}.
$$
:::
:::

:::notes
来源：第一章原课件第 98 页。
:::

<!-- slide -->
---
id: "ch01-p099"
title: "会面问题：将时间转成平面区域"
type: "normal"
original: "99"
---

:::example 例 7
两人约定在长为 $T$ 的时间段内到达会面地点，先到者等待 $t$ 后离去，$t<T$。设每人在 $[0,T]$ 内各时刻到达是等可能的，且两人到达时刻互不牵连。求两人会面的概率。
:::

:::fragment
**解**　设到达时间为 $x,y$。

$$
0\le x,y\le T,\qquad |x-y|\le t.
$$
:::

:::notes
来源：第一章原课件第 99 页。
:::

<!-- slide -->
---
id: "ch01-p100"
title: "会面问题：几何概率计算"
type: "normal"
original: "100"
---

:::columns
:::column
![会面区域为正方形内宽度 t 的对角带](images/meeting.svg)
:::
:::column
阴影区域对应 $|x-y|\le t$。

:::fragment
$$
P=\frac{T^2-(T-t)^2}{T^2}=1-\left(1-\frac tT\right)^2.
$$
:::
:::
:::

:::notes
来源：第一章原课件第 100 页。
:::

<!-- slide -->
---
id: "ch01-p101"
title: "公交车会面问题"
type: "normal"
original: "101"
---

:::example 例 8
两人在下午 1 点到 2 点之间到达车站。公交车在 1:15、1:30、1:45、2:00 发车。

求两人乘同一班车的概率：

1. 见车就乘。
2. 最多等一辆车。
:::



:::note
假定两人到达车站的时刻互不牵连，且每人在 1 时到 2 时的任何时刻到达都是等可能的。
:::

:::notes
来源：第一章原课件第 101 页。
:::

<!-- slide -->
---
id: "ch01-p102"
title: "公交车会面：见车就乘"
type: "normal"
original: "102"
---

:::columns
:::column
![同一班车的四个正方形区域](images/bus-same.svg)
:::
:::column
**解（1）**　设两人到达时间为 $x,y$，$1\le x,y\le2$。

:::fragment
$$
P=\frac{4(\frac14)^2}{(2-1)^2}=\frac14.
$$
:::
:::
:::

:::notes
来源：第一章原课件第 102 页。
:::

<!-- slide -->
---
id: "ch01-p103"
title: "公交车会面：最多等一辆"
type: "normal"
original: "103"
---

:::columns
:::column
![同一时段与相邻时段区域](images/bus-wait.svg)
:::
:::column
**解（2）**

:::fragment
$$
P=\frac14+3\times\frac1{16}\times2=\frac58.
$$
:::
:::
:::

:::notes
来源：第一章原课件第 103 页。
:::

<!-- slide -->
---
id: "ch01-p104"
title: "古典概型与几何概率：小结"
type: "summary"
original: "104"
---

:::important
简单模型 → 古典概型 → 几何概率。
:::

:::fragment
:::columns
:::column
:::definition 古典概型
$$
P(A)=\frac{m}{n}.
$$
:::
:::
:::column
:::definition 几何概率
$$
P(A)=\frac{S_A}{S}.
$$
:::
:::
:::
:::

:::notes
来源：第一章原课件第 104 页。
:::
