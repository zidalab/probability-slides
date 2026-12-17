<!-- slide -->
---
id: "ch06-p014"
title: "第二节 · 直方图和箱线图"
type: "section"
original: "14"
---

:::card 01
直方图
:::

:::fragment
:::card 02
箱线图
:::
:::

:::fragment
:::card 03
小结
:::
:::

:::notes
来源：第六章原课件第 14 页。
:::

<!-- slide -->
---
id: "ch06-p015"
title: "直方图：头颅宽度数据"
type: "normal"
original: "15"
---

:::example 例 1
下面给出了 84 个伊特拉斯坎（Etruscan）人男子的头颅的最大宽度（mm），现在来画这些数据的“频率直方图”。
:::

$$
\begin{array}{cccccccccccc}
141 & 148 & 132 & 138 & 154 & 142 & 150 & 146 & 155 & 158 & 150 & 140 \\ 
147 & 148 & 144 & 150 & 149 & 145 & 149 & 158 & 143 & 141 & 144 & 144 \\ 
126 & 140 & 144 & 142 & 141 & 140 & 145 & 135 & 147 & 146 & 141 & 136 \\ 
140 & 146 & 142 & 137 & 148 & 154 & 137 & 139 & 143 & 140 & 131 & 143 \\
141 & 149 & 148 & 135 & 148 & 152 & 143 & 144 & 141 & 143 & 147 & 146 \\ 
150 & 132 & 142 & 142 & 143 & 153 & 149 & 146 & 149 & 138 & 142 & 149 \\ 
142 & 137 & 134 & 144 & 146 & 147 & 140 & 142 & 140 & 137 & 152 & 145
\end{array}
$$

共 84 个观察值，单位为 mm。

:::notes
来源：第六章原课件第 15 页。
:::


<!-- slide -->
---
id: "ch06-p016"
title: "频率直方图：分组步骤"
type: "normal"
original: "16"
---

1. 找出最小值 **126**、最大值 **158**，现取区间 $[124.5,159.5]$。

:::fragment
2. 将区间等分为 **7** 个小区间，小区间的长度记成 $\Delta$：

$$
\Delta=\frac{159.5-124.5}{7}=5.
$$

$\Delta$ 称为**组距**。
:::

:::fragment
3. 小区间的端点称为**组限**，数出落在每个小区间的数据的**频数** $f_i$，算出**频率** $f_i/n$。
:::

:::notes
来源：第六章原课件第 16 页。
:::

<!-- slide -->
---
id: "ch06-p017"
title: "频率直方图：频数和频率"
type: "normal"
original: "17"
---

$$
\begin{array}{cccc}
\text{组限} & \text{频数} & \text{频率} & \text{累计频率} \\ 124.5\!\sim\!129.5 & 1 & 0.0119 & 0.0119 \\ 129.5\!\sim\!134.5 & 4 & 0.0476 & 0.0595 \\ 134.5\!\sim\!139.5 & 10 & 0.1191 & 0.1786 \\ 139.5\!\sim\!144.5 & 33 & 0.3929 & 0.5715 \\ 144.5\!\sim\!149.5 & 24 & 0.2857 & 0.8572 \\ 149.5\!\sim\!154.5 & 9 & 0.1071 & 0.9643 \\ 154.5\!\sim\!159.5 & 3 & 0.0357 & 1.0000
\end{array}
$$

:::notes
来源：第六章原课件第 17 页。
:::

<!-- slide -->
---
id: "ch06-p017-1"
title: "频率直方图：矩形的高度"
type: "normal"
original: "17"
---

:::definition
自左向右依次在各个小区间上作以

$$
\frac{f_i/n}{\Delta}
$$

为高的小矩形，这样的图形叫**频率直方图**。
:::

:::notes
来源：第六章原课件第 17 页。
:::

<!-- slide -->
---
id: "ch06-p018"
title: "频率直方图"
type: "normal"
original: "18"
---

:::plot
{
  "kind": "histogram",
  "boundaries": [
    124.5,
    129.5,
    134.5,
    139.5,
    144.5,
    149.5,
    154.5,
    159.5
  ],
  "counts": [
    1,
    4,
    10,
    33,
    24,
    9,
    3
  ],
  "title": "头颅宽度（mm）：频率直方图"
}
:::

:::fragment
:::note
直方图的外廓曲线接近于总体 $X$ 的概率密度曲线。

从直方图上可以估计 $X$ 落在某一区间的概率。
:::
:::

:::notes
来源：第六章原课件第 18 页。
:::

<!-- slide -->
---
id: "ch06-p018-1"
title: "应用实例：图像灰度直方图"
type: "normal"
original: "18"
---

:::example 例（图像识别中的数字 0 灰度直方图）
8 位灰度图像素 $X\in[0,255]$，下为 $8\times 8$ 手写数字 $0$（$n=64,\Delta=32$）的灰度直方图：
:::

:::columns
:::column
![手写数字 0 灰度图](images/digit0-grayscale.svg)
:::
:::column
:::fragment
![将数字 0 的 64 个灰度值从小到大逐行排列成 8×8 方格](images/digit0-grayscale-sorted.svg)
:::
:::
:::column
:::fragment
:::plot
{
  "kind": "histogram",
  "boundaries": [
    0,
    32,
    64,
    96,
    128,
    160,
    192,
    224,
    256
  ],
  "counts": [
    24,
    8,
    4,
    0,
    7,
    1,
    6,
    14
  ],
  "title": "数字 0 灰度频率直方图（n=64, Δ=32）"
}
:::
:::
:::
:::

:::fragment
:::note
**双峰**对应暗背景与亮笔画，谷底可作**阈值分割**（二值化）；窄分布可用**均衡化**提对比度。
:::
:::

:::notes
补充应用实例：将概率统计中的频率直方图与数字图像处理中的灰度直方图联系起来，说明双峰直方图与阈值分割、直方图均衡化的基本思想。
:::

<!-- slide -->
---
id: "ch06-p019"
title: "样本的 p 分位数"
type: "normal"
original: "19"
---

:::definition
设有容量为 $n$ 的样本观察值 $x_1,x_2,\ldots,x_n$，样本 **$p$ 分位数**（$0<p<1$）记为 $x_p$，它具有以下的性质：

1. 至少有 $np$ 个观察值小于或等于 $x_p$。
2. 至少有 $n(1-p)$ 个观察值大于或等于 $x_p$。
:::

:::fragment
将 $x_1,\ldots,x_n$ 按从小到大的顺序排列：

$$
x_{(1)}\le x_{(2)}\le\cdots\le x_{(n)}.
$$
:::

:::fragment
若 $np$ 不是整数，则只有一个数据满足这两个要求，该数据位于大于 $np$ 的最小整数处，即位于 $[np]+1$ 处。
:::

:::notes
来源：第六章原课件第 19 页。
:::

<!-- slide -->
---
id: "ch06-p020"
title: "样本 p 分位数的求法"
type: "normal"
original: "20"
---

若 $np$ 是整数，则取位于 $[np]$ 和 $[np]+1$ 处的数的中位数。

:::fragment
$$
x_p=\begin{cases}x_{([np]+1)},&np\text{ 不是整数},\\\frac12\left[x_{(np)}+x_{(np+1)}\right],&np\text{ 是整数}.\end{cases}
$$
:::

:::notes
来源：第六章原课件第 20 页。
:::

<!-- slide -->
---
id: "ch06-p021"
title: "中位数与四分位数"
type: "normal"
original: "21"
---

:::definition
当 $p=0.5$ 时，$0.5$ 分位数 $x_{0.5}$ 记为 $Q_2$ 或 $M$，称为**样本中位数**。

$$
x_{0.5}=\begin{cases}x_{([n/2]+1)},&n\text{ 是奇数},\\\frac12\left[x_{(n/2)}+x_{(n/2+1)}\right],&n\text{ 是偶数}.\end{cases}
$$
:::

:::fragment
:::note
$0.25$ 分位数 $x_{0.25}$ 称为**第一四分位数**，记为 $Q_1$。

$0.75$ 分位数 $x_{0.75}$ 称为**第三四分位数**，记为 $Q_3$。
:::
:::

:::notes
来源：第六章原课件第 21 页。
:::

<!-- slide -->
---
id: "ch06-p022"
title: "样本分位数：18 个观察值"
type: "normal"
original: "22"
---

:::example 例 2
设有一组容量为 18 的样本如下（已经过排序），求样本 $p$ 分位数 $x_{0.2},x_{0.25},x_{0.5}$。
:::

$$
\begin{array}{ccccccccc}
122 & 126 & 133 & 140 & 145 & 145 & 149 & 150 & 157 \\ 162 & 166 & 175 & 177 & 177 & 183 & 188 & 199 & 212
\end{array}
$$

:::fragment
**解**

$$
18\times0.2=3.6,\qquad x_{0.2}=x_{(4)}=140.
$$
:::

:::fragment
$$
18\times0.25=4.5,\qquad x_{0.25}=x_{(5)}=145.
$$
:::

:::notes
来源：第六章原课件第 22 页。
:::

<!-- slide -->
---
id: "ch06-p023"
title: "中位数与箱线图的五个数"
type: "normal"
original: "23"
---

因为 $18\times0.5=9$，$x_{0.5}$ 是这组数据中间两个数的平均值：

$$
x_{0.5}=\frac12(157+162)=159.5.
$$

:::fragment
:::definition
数据集的箱线图是由箱子和直线组成的图形，标明五个数：

**最小值 Min、第一四分位数 $Q_1$、中位数 $M$、第三四分位数 $Q_3$、最大值 Max**。
:::
:::

:::fragment
画水平数轴，在轴上标上这五个数。在数轴上方画一个上下侧平行于数轴的矩形箱子，左右两侧分别位于 $Q_1,Q_3$ 的上方。
:::

:::notes
来源：第六章原课件第 23 页。
:::

<!-- slide -->
---
id: "ch06-p024"
title: "箱线图的画法"
type: "normal"
original: "24"
---

在 $M$ 点的上方画一条垂直线段，位于箱子内部。

自箱子左侧引水平线至最小值 Min；在同一水平高度自箱子右侧引水平线至最大值 Max。

:::fragment
:::plot
{
  "kind": "boxplot",
  "symbolic": true,
  "series": [
    {
      "five": [
        0,
        2,
        4,
        6,
        8
      ]
    }
  ],
  "title": "箱线图示意"
}
:::
:::

:::notes
来源：第六章原课件第 24 页。
:::

<!-- slide -->
---
id: "ch06-p025"
title: "血压数据：四分位数"
type: "normal"
original: "25"
---

:::example 例 3
以下是 8 个病人的血压（收缩压，mmHg）数据（已经过排序），试作出箱线图。

$$
\begin{array}{cccccccc}
102 & 110 & 117 & 118 & 122 & 123 & 132 & 150
\end{array}
$$
:::

:::fragment
**解**

$$
np=8\times0.25=2,\quad Q_1=\frac12(110+117)=113.5.
$$
:::

:::fragment
$$
np=8\times0.5=4,\quad x_{0.5}=Q_2=\frac12(118+122)=120.
$$
:::

:::notes
来源：第六章原课件第 25 页。
:::

<!-- slide -->
---
id: "ch06-p026"
title: "血压数据：箱线图"
type: "normal"
original: "26"
---

因为 $np=8\times0.75=6$，故

$$
x_{0.75}=Q_3=\frac12(123+132)=127.5.
$$

$$
\operatorname{Min}=102,\qquad\operatorname{Max}=150.
$$

:::fragment
:::plot
{
  "kind": "boxplot",
  "series": [
    {
      "five": [
        102,
        113.5,
        120,
        127.5,
        150
      ]
    }
  ],
  "title": "收缩压（mmHg）"
}
:::
:::

:::notes
来源：第六章原课件第 26 页。
:::

<!-- slide -->
---
id: "ch06-p027"
title: "肺活量：两组样本数据"
type: "normal"
original: "27"
---

:::example 例 4
下面分别给出了 25 个男子和 25 个女子的肺活量（以升计，数据已经过排序），试分别画出这两组数据的箱线图。
:::

**女子组**

$$
\begin{array}{ccccccccc}
2.7 & 2.8 & 2.9 & 3.1 & 3.1 & 3.1 & 3.2 & 3.4 & 3.4 \\ 3.4 & 3.4 & 3.4 & 3.5 & 3.5 & 3.5 & 3.6 & 3.7 & 3.7 \\ 3.7 & 3.8 & 3.8 & 4.0 & 4.1 & 4.2 & 4.2 &  & 
\end{array}
$$

**男子组**

$$
\begin{array}{ccccccccc}
4.1 & 4.1 & 4.3 & 4.3 & 4.5 & 4.6 & 4.7 & 4.8 & 4.8 \\ 5.1 & 5.3 & 5.3 & 5.3 & 5.4 & 5.4 & 5.5 & 5.6 & 5.7 \\ 5.8 & 5.8 & 6.0 & 6.1 & 6.3 & 6.7 & 6.7 &  & 
\end{array}
$$

:::notes
来源：第六章原课件第 27 页。
:::

<!-- slide -->
---
id: "ch06-p028"
title: "肺活量：五数概括"
type: "normal"
original: "28"
---

**解**

:::fragment
:::columns
:::column
### 女子组

$$
\operatorname{Min}=2.7,\quad\operatorname{Max}=4.2,\quad M=3.5.
$$

$$
25\times0.25=6.25,\quad Q_1=3.2.
$$

$$
25\times0.75=18.75,\quad Q_3=3.7.
$$
:::
:::column
:::fragment
### 男子组

$$
\operatorname{Min}=4.1,\quad\operatorname{Max}=6.7,\quad M=5.3.
$$

$$
25\times0.25=6.25,\quad Q_1=4.7.
$$

$$
25\times0.75=18.75,\quad Q_3=5.8.
$$
:::
:::
:::
:::

:::notes
来源：第六章原课件第 28 页。
:::

<!-- slide -->
---
id: "ch06-p029"
title: "肺活量：箱线图比较"
type: "normal"
original: "29"
---

:::plot
{
  "kind": "boxplot",
  "x": [
    2.5,
    7
  ],
  "series": [
    {
      "label": "男子",
      "five": [
        4.1,
        4.7,
        5.3,
        5.8,
        6.7
      ]
    },
    {
      "label": "女子",
      "five": [
        2.7,
        3.2,
        3.5,
        3.7,
        4.2
      ]
    }
  ],
  "title": "肺活量（升）"
}
:::

:::notes
来源：第六章原课件第 29 页。
:::

<!-- slide -->
---
id: "ch06-p030"
title: "疑似异常值与四分位数间距"
type: "normal"
original: "30"
---

:::definition
在数据集中，某一个观察值不寻常地大于或小于该数据集中的其他数据，称为**疑似异常值**。
:::

:::fragment
:::definition
第一四分位数 $Q_1$ 与第三四分位数 $Q_3$ 之间的距离

$$
IQR=Q_3-Q_1
$$

称为**四分位数间距**。
:::
:::

:::fragment
:::important
若数据小于 $Q_1-1.5IQR$ 或大于 $Q_3+1.5IQR$，则认为它是疑似异常值。
:::
:::

:::notes
来源：第六章原课件第 30 页。
:::

<!-- slide -->
---
id: "ch06-p031"
title: "修正箱线图"
type: "normal"
original: "31"
---

1. 箱子和中位线的画法与普通箱线图相同。

:::fragment
2. 计算 $IQR=Q_3-Q_1$。若一个数据小于 $Q_1-1.5IQR$ 或大于 $Q_3+1.5IQR$，则认为它是一个疑似异常值，画出疑似异常值，并以 $*$ 表示。
:::

:::fragment
3. 自箱子左侧引一水平线段至数据集中**除去疑似异常值后的最小值**；自箱子右侧引水平线至**除去疑似异常值后的最大值**。
:::

:::notes
来源：第六章原课件第 31 页。
:::

<!-- slide -->
---
id: "ch06-p032"
title: "住院时间：修正箱线图"
type: "normal"
original: "32"
---

:::example 例 5
下面给出了某医院 21 个病人的住院时间（以天计，已经过排序），试画出修正箱线图。

$$
\begin{array}{ccccccccccc}
1 & 2 & 3 & 3 & 4 & 4 & 5 & 6 & 6 & 7 & 7 \\ 9 & 9 & 10 & 12 & 12 & 13 & 15 & 18 & 23 & 55 & 
\end{array}
$$
:::

:::fragment
**解**

$$
\operatorname{Min}=1,\quad\operatorname{Max}=55,\quad M=7.
$$
:::

:::fragment
$$
21\times0.25=5.25\Rightarrow Q_1=4,\qquad21\times0.75=15.75\Rightarrow Q_3=12.
$$
:::

:::notes
来源：第六章原课件第 32 页。
:::

<!-- slide -->
---
id: "ch06-p032-1"
title: "住院时间：异常值界限"
type: "normal"
original: "32"
---

$$
IQR=Q_3-Q_1=8,
$$

:::fragment
$$
Q_3+1.5IQR=12+1.5\times8=24,
$$
:::

:::fragment
$$
Q_1-1.5IQR=4-12=-8.
$$
:::

:::notes
来源：第六章原课件第 32 页。
:::

<!-- slide -->
---
id: "ch06-p033"
title: "住院时间：修正箱线图结果"
type: "normal"
original: "33"
---

观察值 $55>24$，故 **55 是疑似异常值，且仅此一个**。

:::fragment
:::plot
{
  "kind": "boxplot",
  "x": [
    0,
    60
  ],
  "series": [
    {
      "five": [
        1,
        4,
        7,
        12,
        23
      ],
      "outliers": [
        55
      ]
    }
  ],
  "title": "图 6-5：住院时间（天）"
}
:::
:::

:::notes
来源：第六章原课件第 33 页。
:::

<!-- slide -->
---
id: "ch06-p034"
title: "频率直方图：小结"
type: "summary"
original: "34"
---

1. 找出最小值和最大值。

:::fragment
2. 将选定区间分为 $k$ 个小区间。
:::

:::fragment
3. 算出频率 $f_i/n$，在各个小区间上作以$\frac{f_i/n}{\Delta}$为高的小矩形。
:::

:::notes
来源：第六章原课件第 34 页。
:::

<!-- slide -->
---
id: "ch06-p035"
title: "箱线图：小结"
type: "summary"
original: "35"
---

1. 在水平数轴标上 Min、$Q_1$、$M$、$Q_3$、Max。在数轴上方画矩形箱子，上下侧平行于数轴，左右侧位于 $Q_1,Q_3$ 上方。

:::fragment
2. 在 $M$ 点的上方画位于箱子内部的垂直线段。
:::

:::fragment
3. 自箱子左侧引水平线至 Min；在同一高度自箱子右侧引水平线至 Max。
:::

:::notes
来源：第六章原课件第 35 页。
:::
