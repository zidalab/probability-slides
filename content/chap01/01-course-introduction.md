<!-- slide -->
---
id: "ch01-p001"
title: "第一章 · 概率论基本概念"
type: "title"
original: "1"
---

概率论与数理统计 · 2026

李自达

:::notes
来源：第一章原课件第 1 页。
:::

<!-- slide -->
---
id: "ch01-p002"
title: "课程内容 · Course Outline"
type: "normal"
original: "2"
---

:::columns
:::column
- **01** 概率论基本概念
- **02** 随机变量及其分布
- **03** 多维随机变量及其分布
- **04** 随机变量的数字特征
:::
:::column
:::fragment
- **05** 大数定律及中心极限定理
- **06** 样本及抽样分布
- **07** 参数估计
:::
:::
:::

:::note
从概率基础到参数估计

学习路径：**概念 → 分布 → 特征 → 推断**
:::

:::notes
来源：第一章原课件第 2 页。
:::

<!-- slide -->
---
id: "ch01-p003"
title: "概率论的诞生"
type: "normal"
original: "3"
---

从一场未完成的赌博，到研究“不确定性”的数学。

:::fragment
:::columns
:::column
:::card 背景
17 世纪赌博盛行，骰子与纸牌催生了概率问题。
:::
:::
:::column
:::question 核心问题
比赛中断后，如何公平分配赌金？
:::
:::
:::
:::

:::fragment
:::columns
:::column
:::card 起点
1654 年，德·梅雷提问，帕斯卡与费马通信讨论。
:::
:::
:::column
:::card 关键方法
列举结果，计算可能性，用数学比较各种结果出现的机会。
:::
:::
:::
:::

:::notes
来源：第一章原课件第 3 页。
:::

<!-- slide -->
---
id: "ch01-p003-1"
title: "从赌博问题到不确定性的数学"
type: "normal"
original: "3"
---

- **1657** 惠更斯系统讨论概率计算。
- **1713** 伯努利《猜度术》与大数定律。

:::fragment
:::important
概率论起源于赌博，最终成为研究“不确定性”的数学。

天气 · 医学 · 金融 · 人工智能
:::
:::

:::notes
来源：第一章原课件第 3 页。
:::

<!-- slide -->
---
id: "ch01-p004"
title: "Blaise Pascal · 布莱兹·帕斯卡"
type: "normal"
original: "4"
---

:::columns
:::column
你可能不认识我，

但你一定用过我的单位。

:::fragment
$$
1\,\mathrm{Pa}=1\,\mathrm{N}/\mathrm{m}^2.
$$
:::
:::
:::column
![帕斯卡肖像](images/pascal.png)
:::
:::

:::notes
来源：第一章原课件第 4 页。
:::

<!-- slide -->
---
id: "ch01-p005"
title: "Pierre de Fermat · 皮埃尔·德·费马"
type: "normal"
original: "5"
---

:::columns
:::column
![费马点示意图](images/fermat-point.svg)

$$
\begin{gathered}PA+PB+PC,\\\angle APB=\angle BPC\\=\angle CPA=120^\circ.\end{gathered}
$$
:::
:::column
![费马肖像](images/fermat.png)

你可能不认识我，但你一定被我难倒过。

费马点 · 费马大定理 · 费马小定理
:::
:::

:::notes
来源：第一章原课件第 5 页。
:::

<!-- slide -->
---
id: "ch01-p006"
title: "未完成的赌博：赌金如何公平分配？"
type: "question"
original: "6"
---

:::example 游戏规则
两人约定：**先赢 3 局者获胜**（$c=3$）。

现在甲已经赢了 **2 局**（$a=2$），乙赢了 **1 局**（$b=1$）。

比赛因某种原因提前中止，赌注如何公平分配？
:::

:::notes
来源：第一章原课件第 6 页。
:::

<!-- slide -->
---
id: "ch01-p007"
title: "未完成的赌博：概率树"
type: "normal"
original: "7"
---

![比分 2:1 时的获胜概率树](images/gambling-tree.svg)

:::notes
来源：第一章原课件第 7 页。
:::

<!-- slide -->
---
id: "ch01-p007-1"
title: "甲与乙的总胜率"
type: "normal"
original: "7"
---

甲的总胜率 = 情况 1 + 情况 2。

:::fragment
$$
\frac12+\frac14=\frac34.
$$
:::

:::fragment
:::important
甲获胜概率 = **75%**；乙获胜概率 = **25%**。
:::
:::

:::notes
来源：第一章原课件第 7 页。
:::

<!-- slide -->
---
id: "ch01-p008"
title: "确定性现象"
type: "normal"
original: "8"
---

:::definition
在一定条件下**必然发生**的现象。
:::

:::fragment
- 太阳东升西落。
- 水往低处流。
- ……
:::

:::notes
来源：第一章原课件第 8 页。
:::

<!-- slide -->
---
id: "ch01-p009"
title: "随机现象"
type: "normal"
original: "9"
---

:::definition
在相同条件下进行试验，某一结果可能出现，也可能不出现，这类现象称为**随机现象**。
:::

:::fragment
:::example 硬币实例
在相同条件下抛一枚均匀硬币。

- 条件：每次使用同一枚均匀硬币。
- 操作：抛掷 1 次，记录朝上的一面。
- 可能结果：正面或反面。
:::
:::

:::fragment
:::important
单次结果不确定；大量重复后呈现统计规律，正反面出现的频率趋于稳定。
:::
:::

:::notes
来源：第一章原课件第 9 页。
:::

<!-- slide -->
---
id: "ch01-p010"
title: "随机现象：飞镖与骰子"
type: "normal"
original: "10"
---

:::example 实例 2
投掷飞镖的得分数。
:::

:::fragment
:::example 实例 3
抛掷一枚骰子，观察出现的点数。

结果可能为：$1,2,3,4,5$ 或 $6$。
:::
:::

:::notes
来源：第一章原课件第 10 页。
:::

<!-- slide -->
---
id: "ch01-p011"
title: "随机现象：产品与交通信号"
type: "normal"
original: "11"
---

:::example 实例 4
从一批含有正品和次品的产品中任意抽取一个产品。

结果可能为：正品、次品。
:::

:::fragment
:::example 实例 5
过马路交叉口时，可能遇上各种颜色的交通指挥灯。

结果可能为：红、黄、绿。
:::
:::

:::notes
来源：第一章原课件第 11 页。
:::

<!-- slide -->
---
id: "ch01-p012"
title: "随机现象：出生与天气"
type: "normal"
original: "12"
---

:::example 实例 6
观察一个出生婴儿的性别：男、女。
:::

:::fragment
:::example 实例 7
深圳明天的天气情况：晴、多云、雨。
:::
:::

:::fragment
:::important
随机现象的特点：条件不能完全决定结果。

概率论研究随机现象的规律。
:::
:::

:::notes
来源：第一章原课件第 12 页。
:::

<!-- slide -->
---
id: "ch01-p013"
title: "怎样发现随机现象的规律？"
type: "normal"
original: "13"
---

- 在同样条件下，出现的结果可能不同，不能用确定的函数关系表示。
- 单次结果具有偶然性；大量重复的频率趋于稳定，呈现统计规律。

:::fragment
:::note
重复试验 → 记录结果 → 分析规律。
:::
:::

:::fragment
:::question
什么是随机试验？
:::
:::

:::notes
来源：第一章原课件第 13 页。
:::

<!-- slide -->
---
id: "ch01-p014"
title: "随机试验的三个条件"
type: "normal"
original: "14"
---

:::definition
1. 能在相同的条件下重复进行。
2. 每次试验的可能结果不止一个，并能事先明确所有可能结果。
3. 进行一次试验之前，不能确定哪一个结果会出现。
:::

:::fragment
:::important
**能重复 · 结果全 · 不确定**
:::
:::

:::notes
来源：第一章原课件第 14 页。
:::

<!-- slide -->
---
id: "ch01-p015"
title: "试验的含义与记号"
type: "normal"
original: "15"
---

试验不仅包括实验，还包括调查、观察、测量等活动。

随机试验简称**试验**，常用 $E$ 表示。

:::fragment
:::example 例如
抛硬币、抽样、问卷调查、产品抽查、自然现象观察、长度或时间测量。
:::
:::

:::notes
来源：第一章原课件第 15 页。
:::

<!-- slide -->
---
id: "ch01-p016"
title: "抛硬币是一个随机试验"
type: "normal"
original: "16"
---

:::example 例
抛掷一枚硬币，观察字面或花面朝上。
:::

:::fragment
1. 可以在相同条件下重复。
2. 可能结果为字面、花面，事先明确。
3. 单次结果不能事先确定。
:::

:::fragment
:::important
这是一项随机试验。
:::
:::

:::notes
来源：第一章原课件第 16 页。
:::

<!-- slide -->
---
id: "ch01-p017"
title: "随机试验：骰子与产品"
type: "normal"
original: "17"
---

:::example 例
抛掷一颗骰子，观察出现的点数。
:::

:::fragment
:::example 例
依次任意取出 3 件产品，记录正品、次品的件数。
:::
:::

:::notes
来源：第一章原课件第 17 页。
:::

<!-- slide -->
---
id: "ch01-p018"
title: "随机试验：人数、气温与寿命"
type: "normal"
original: "18"
---

- 观察公共汽车站上午某时刻候车的人数。

:::fragment
- 观察深圳 3 月份的平均气温。
:::

:::fragment
- 从一批灯泡中任取一只，测试其寿命。
:::

:::notes
来源：第一章原课件第 18 页。
:::
