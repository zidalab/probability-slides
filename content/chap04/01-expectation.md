<!-- slide -->
---
id: "ch04-p001"
title: "第四章 · 随机变量的数字特征"
type: "title"
original: "1"
---

概率论与数理统计 · 2026

:::notes
来源：第四章原课件第 1 页。
:::

<!-- slide -->
---
id: "ch04-p002"
title: "分布与数字特征"
type: "normal"
original: "2"
---

:::columns
:::column
### 离散型随机变量

分布律 → 分布函数
:::
:::column
### 连续型随机变量

概率密度 → 分布函数
:::
:::

:::fragment
:::note 概率论
分布律、概率密度和分布函数：**全面的描述**。
:::
:::

:::fragment
:::note 数字特征
某高中的高考成绩：最高分、平均分、方差。

随机变量的数字特征：**片面描述**。
:::
:::

:::notes
来源：第四章原课件第 2 页。
:::

<!-- slide -->
---
id: "ch04-p003"
title: "第一节 · 数学期望"
type: "section"
original: "3"
---

:::card 01
一、数学期望的概念
:::

:::fragment
:::card 02
二、数学期望的性质
:::
:::

:::fragment
:::card 03
三、随机变量函数的数学期望
:::
:::

:::fragment
:::card 04
四、小结
:::
:::

:::notes
来源：第四章原课件第 3 页。
:::

<!-- slide -->
---
id: "ch04-p004"
title: "分赌本问题"
type: "normal"
original: "4"
---

:::example 引例 1 · 分赌本问题（产生背景）
A、B 两人赌技相同，各出赌金 100 元，并约定先胜三局者为胜，取得全部 200 元。由于出现意外情况，在 A 胜 2 局、B 胜 1 局时，不得不终止赌博。

如果要分赌金，该如何分配才算公平？
:::

:::notes
来源：第四章原课件第 4 页。
:::

<!-- slide -->
---
id: "ch04-p005"
title: "分赌本：可能的结果"
type: "normal"
original: "5"
---

**分析**

现状：AAB。假设继续赌，则结果有以下 3 种情况：

:::fragment
:::card 1. A
A 胜 B 负。
:::
:::

:::fragment
:::card 2. B A
A 胜 B 负。
:::
:::

:::fragment
:::card 3. B B
B 胜 A 负。
:::
:::

:::notes
来源：第四章原课件第 5 页。
:::

<!-- slide -->
---
id: "ch04-p006"
title: "分赌本：期望所得"
type: "normal"
original: "6"
---

A 应获得赌金的 $3/4$，而 B 只能获得赌金的 $1/4$。

:::fragment
因此，A 能“期望”得到的数目应为

$$
200\times\frac34+0\times\frac14=150\ (\text{元})
$$
:::

:::fragment
而 B 能“期望”得到的数目则为

$$
200\times\frac14+0\times\frac34=50\ (\text{元})
$$
:::

:::notes
来源：第四章原课件第 6 页。
:::

<!-- slide -->
---
id: "ch04-p007"
title: "分赌本：随机变量与分布律"
type: "normal"
original: "7"
---

设随机变量 $X$ 为：在 A 胜 2 局、B 胜 1 局的前提下，继续赌下去 A 最终所得的赌金。

:::fragment
$$
\begin{array}{c|cc}X & 200 & 0\\\hline p_k & \frac34 & \frac14\end{array}
$$
:::

:::fragment
$$
E(X)=200\times\frac34+0\times\frac14=150\ (\text{元})
$$
:::

:::fragment
:::note 期望
A 期望所得的赌金即为 $X$ 的“期望”值，等于 **$X$ 的可能值与其概率之积的累加**。
:::
:::

:::notes
来源：第四章原课件第 7 页。
:::

<!-- slide -->
---
id: "ch04-p008"
title: "射击得分与数学期望"
type: "normal"
original: "8"
---

:::columns
:::column
### 射击的得分

靶被分为三个区域：

- 落入区域 $e_2$：得 2 分。
- 落入区域 $e_1$：得 1 分。
- 落入区域 $e_0$：脱靶，得 0 分。

定义随机变量 $X=$ 本次射击的得分。

![射击靶的三个得分区域](images/slide-008-shape-5.png)
:::
:::column
$$
P\{X=k\}=p_k,\quad k=0,1,2
$$

:::fragment
射击$N$次后的得分情况($a_0 + a_1 + a_2=N$)：
$$
\begin{array}{c|ccc}X & 0 & 1 & 2\\\hline \text{次数} & a_0 & a_1 & a_2\end{array}
$$
:::

:::fragment
每次的平均得分：

$$
\frac{a_0\times0+a_1\times1+a_2\times2}{N}=\sum_{k=0}^2k\frac{a_k}{N}
$$
:::

:::fragment
当射击次数 $N$ 很大时：$a_k/N\to p_k$。
:::

:::fragment
:::definition 数学期望（均值）
$$
E(X)=\sum_{k=0}^2kp_k
$$
:::
:::
:::
:::

:::notes
来源：第四章原课件第 8 页。
:::

<!-- slide -->
---
id: "ch04-p009"
title: "离散型随机变量的数学期望"
type: "normal"
original: "9"
---

:::definition
设离散型随机变量 $X$ 的分布律为

$$
P\{X=x_k\}=p_k,\quad k=1,2,\ldots
$$

若级数 $\sum_{k=1}^{\infty}x_kp_k$ **绝对收敛**，则称级数的和为 $X$ 的数学期望，记为 $E(X)$，即

$$
E(X)=\sum_{k=1}^{\infty}x_kp_k
$$
:::

:::notes
来源：第四章原课件第 9 页。
:::

<!-- slide -->
---
id: "ch04-p010"
title: "数学期望定义的说明"
type: "normal"
original: "10"
---

(1) $E(X)$是一个实数,而非变量,它是一种加权平均,与一般的平均值不同, 它从本质上体现了随机变量 $X$ 取可能值的真正的平均值, 也称均值。

:::fragment
(2) 级数的绝对收敛性保证了级数的和不随级数各项次序的改变而改变, 之所以这样要求是因为数学期望是反映随机变量 $X$ 取可能值的平均值,它不应随可能值的排列次序而改变。
:::

:::fragment
(3) 随机变量的数学期望与一般变量的算术平均值不同。
:::

:::notes
来源：第四章原课件第 10 页。
:::

<!-- slide -->
---
id: "ch04-p011"
title: "数学期望与算术平均"
type: "normal"
original: "11"
---

$$
\begin{array}{c|cc}X & 1 & 2\\\hline p & 0.02 & 0.98\end{array}
$$

:::fragment
:::columns
:::column
### 算术平均值

$$
\frac{1+2}{2}=1.5
$$
:::
:::column
### 数学期望

$$
E(X)=1\times0.02+2\times0.98=1.98
$$
:::
:::
:::

:::fragment
:::note
数学期望体现了随机变量 $X$ 取可能值的平均值。

当各个可能值是 **等概率分布** 时，期望值与算术平均值相等。
:::
:::

:::notes
来源：第四章原课件第 11 页。
:::

<!-- slide -->
---
id: "ch04-p012"
title: "射手技术：分布律"
type: "normal"
original: "12"
---

:::example 实例 1
甲、乙两个射手，他们射击的分布律分别为：

:::columns
:::column
**甲射手**

$$
\begin{array}{c|ccc}\text{击中环数} & 8 & 9 & 10\\\hline \text{概率} & 0.3 & 0.1 & 0.6\end{array}
$$
:::
:::column
**乙射手**

$$
\begin{array}{c|ccc}\text{击中环数} & 8 & 9 & 10\\\hline \text{概率} & 0.2 & 0.5 & 0.3\end{array}
$$
:::
:::

试问哪个射手技术较好？
:::

:::notes
来源：第四章原课件第 12 页。
:::

<!-- slide -->
---
id: "ch04-p013"
title: "射手技术：期望比较"
type: "normal"
original: "13"
---

**解**

设甲、乙射手击中的环数分别为$X_{1}, X_{2} .$

:::fragment
$E(X_{1})=8\times 0.3+9\times 0.1+10\times 0.6=9.3(环),$
:::

:::fragment
$E(X_{2})=8\times 0.2+9\times 0.5+10\times 0.3=9.1(环),$
:::

:::fragment
故甲射手的技术比较好.
:::

:::notes
来源：第四章原课件第 13 页。
:::

<!-- slide -->
---
id: "ch04-p014"
title: "彩票发行：奖金分布"
type: "normal"
original: "14"
---

:::example 实例 2
某一彩票中心发行彩票 10 万张，每张 2 元。设头等奖 1 个，奖金 1 万元；二等奖 2 个，奖金各 5 千元；三等奖 10 个，奖金各 1 千元；四等奖 100 个，奖金各 100 元；五等奖 1000 个，奖金各 10 元。

每张彩票的成本费为 0.3 元，请计算彩票发行单位的创收利润。
:::

:::fragment
**解**

设每张彩票中奖的数额为随机变量 $X$，则

$$
\begin{array}{c|cccccc}X & 10000 & 5000 & 1000 & 100 & 10 & 0\\\hline p & 1/10^5 & 2/10^5 & 10/10^5 & 100/10^5 & 1000/10^5 & p_0\end{array}
$$
:::

:::notes
来源：第四章原课件第 14 页。
:::

<!-- slide -->
---
id: "ch04-p015"
title: "彩票发行：期望利润"
type: "normal"
original: "15"
---

每张彩票平均能得到奖金

:::fragment
$$
E(X)=10000\times \frac{1}{10^{5}}+5000\times \frac{2}{10^{5}}+\cdots +0\times p_{0}
$$
:::

:::fragment
$$
=0.5(元)
$$
:::

:::fragment
每张彩票平均可赚
:::

:::fragment
$$2-0.5-0.3=1.2(元),$$
:::

:::fragment
因此彩票发行单位发行 10 万张彩票的创收利润为
:::

:::fragment
$$100000\times 1.2=120000\text{(元)}.$$
:::

:::notes
来源：第四章原课件第 15 页。
:::

<!-- slide -->
---
id: "ch04-p016"
title: "投资决策：期望收益"
type: "normal"
original: "16"
---

:::columns
:::column
:::example 实例 3
某人有 10 万元现金，想投资于某项目。预估成功的机会为 30%，可得利润 8 万元；失败的机会为 70%，将损失 2 万元。

若存入银行，同期间的利率为 5%，问是否作此项投资？
:::
:::
:::column
:::fragment
**解**

设 $X$ 为投资利润，则

$$
\begin{array}{c|cc}X & 8 & -2\\\hline p & 0.3 & 0.7\end{array}
$$
:::

:::fragment
$$
E(X)=8\times0.3-2\times0.7=1\ (\text{万元})
$$
:::

:::fragment
存入银行的利息：$10\times5\%=0.5$ 万元。
:::

:::fragment
**结论：故应选择投资。**
:::
:::
:::

:::notes
来源：第四章原课件第 16 页。
:::

<!-- slide -->
---
id: "ch04-p016-1"
title: "投资决策：投资风险"
type: "normal"
original: "16"
---

:::columns
:::column
:::example 实例 3.5
某人有 10 万元现金，想投资于某项目。预估成功的机会为 30%，可得利润 8 万元；失败的机会为 70%，将损失 2 万元。

若存入银行，同期间的利率为 5%，问是否作此项投资？

是否可以向亲友借款90万从而凑齐100万，作此项投资？
:::
:::
:::column
:::fragment
**解**

设 $X$ 为投资利润，则

$$
\begin{array}{c|cc}X & 80 & -20\\\hline p & 0.3 & 0.7\end{array}
$$
:::

:::fragment
$$
E(X)=80\times0.3-20\times0.7=10\ (\text{万元})
$$
:::

:::fragment
存入银行的利息：$100\times5\%=5$ 万元。
:::

:::fragment
但是，如果失败发生（70%的概率），将损失20万，损失所有本金之后倒欠10万，影响正常生活。
:::

:::fragment
**结论：故不应选择借债（加杠杆）投资。**
:::
:::
:::

:::notes
来源：第四章原课件第 16 页。
:::



<!-- slide -->
---
id: "ch04-p017"
title: "商店销售：先使用后付款"
type: "normal"
original: "17"
---

:::example 实例 4
某商店对某种家用电器的销售采用先使用后付款的方式，记使用寿命为 $X$（以年计），规定：

:::columns
:::column
$$
\begin{array}{c|c}\text{寿命（年）}&\text{付款（元）}\\\hline X\le1&1500\\1<X\le2&2000\\2<X\le3&2500\\X>3&3000\end{array}
$$
:::
:::column
设寿命 $X$ 服从指数分布，概率密度为

$$
f(x)=\begin{cases}\frac1{10}e^{-x/10},&x>0,\\0,&x\le0.\end{cases}
$$

试求一台家用电器收费 $Y$ 的数学期望。
:::
:::
:::

:::notes
来源：第四章原课件第 17 页。
:::

<!-- slide -->
---
id: "ch04-p018"
title: "商店销售：各区间的概率"
type: "normal"
original: "18"
---

**解**

$$
P\{X\le 1\}=\int_{0}^{1} \frac{1}{10}\text{e}^{-{x}/{10}}\mathrm{d}x
$$

$$
=1-\text{e}^{-0.1}
$$

$$
=0.0952,
$$

:::fragment
$$
\begin{gathered}P\{1 < X\le 2\}=\int_{1}^{2} \frac{1}{10}\text{e}^{-{x}/{10}}\mathrm{d}x\\=\text{e}^{-0.1}-\text{e}^{-0.2} =0.0861,\\P\{2 < X\le 3\}=\int_{2}^{3} \frac{1}{10}\text{e}^{-{x}/{10}}\mathrm{d}x\end{gathered}
$$
:::

:::fragment
$$
=\text{e}^{-0.2}-\text{e}^{-0.3}=0.0779,
$$
:::

:::notes
来源：第四章原课件第 18 页。
:::

<!-- slide -->
---
id: "ch04-p019"
title: "商店销售：期望收费"
type: "normal"
original: "19"
---

$$
P\{X>3\}=\int_3^{+\infty}\frac1{10}e^{-x/10}\,\mathrm dx=e^{-0.3}=0.7408
$$

:::fragment
因而一台收费 $Y$ 的分布律为

$$
\begin{array}{c|cccc}Y & 1500 & 2000 & 2500 & 3000\\\hline p_k & 0.0952 & 0.0861 & 0.0779 & 0.7408\end{array}
$$
:::

:::fragment
:::note 结论
$$
E(Y)=2732.15
$$

即平均一台家用电器收费 2732.15 元。
:::
:::

:::notes
来源：第四章原课件第 19 页。
:::

<!-- slide -->
---
id: "ch04-p020"
title: "分组验血：两种方法"
type: "normal"
original: "20"
---

:::example 实例 5
在一个人数很多的团体中普查某种疾病，为此要抽验 $N$ 个人的血，可以用两种方法进行：

**(i) 分别化验**：将每个人的血分别去化验，这就需化验 $N$ 次。

**(ii) 分组化验**：按 $k$ 个人一组，把从 $k$ 个人抽来的血混合在一起化验。如果混合血液呈阴性反应，说明 $k$ 个人的血都呈阴性反应，这组血只需验一次。若呈阳性，则再对这 $k$ 个人的血液分别化验，这组血共最多需化验 $k+1$ 次。
:::

:::notes
来源：第四章原课件第 20 页。
:::

<!-- slide -->
---
id: "ch04-p021"
title: "分组验血：概率模型"
type: "normal"
original: "21"
---

:::example 分组验血
假设每个人化验呈阳性的概率为 $p$，且这些人的化验反应相互独立。试说明当 $p$ 较小时，选取适当的 $k$，按第二种方法可以减少化验次数，并说明 $k$ 取什么值时最适宜。
:::

:::fragment
**解**

阳性概率为 $p$，阴性概率为 $q=1-p$。
:::

:::fragment
混合血呈阴性的概率为 $q^k$；呈阳性的概率为 $1-q^k$。
:::

:::fragment
设以 $k$ 个人为一组时，组内每人的血化验的次数为 $X$，则 $X$ 为随机变量。
:::

:::notes
来源：第四章原课件第 21 页。
:::

<!-- slide -->
---
id: "ch04-p022"
title: "分组验血：期望次数"
type: "normal"
original: "22"
---

$$
\begin{array}{c|cc}X & \frac1k & \frac{k+1}k\\\hline p_k & q^k & 1-q^k\end{array}
$$

:::fragment
$X$ 的数学期望为

$$
E(X)=\frac1kq^k+\left(1+\frac1k\right)(1-q^k)=1-q^k+\frac1k
$$
:::

:::fragment
$N$ 个人平均需化验的次数为

$$
N\left(1-q^k+\frac1k\right)
$$
:::

:::notes
来源：第四章原课件第 22 页。
:::

<!-- slide -->
---
id: "ch04-p023"
title: "分组验血：最优分组"
type: "normal"
original: "23"
---

因此$,$只要选择$k$使

:::fragment
$$
1-q^{k}+\frac{1}{k} < 1,
$$
:::

:::fragment
则$N$个人平均需化验的次数$< N.$
:::

:::fragment
当$p$固定时$,$选取$k$使得
:::

:::fragment
$L=1-q^{k}+\frac{1}{k}$小于$1$且取到最小值$,$
:::

:::fragment
此时可得到最好的分组方法$.$
:::

:::notes
来源：第四章原课件第 23 页。
:::

<!-- slide -->
---
id: "ch04-p024"
title: "候车时间：问题与到站规律"
type: "normal"
original: "24"
---

:::example 实例 6
按规定，某车站每天 8:00–9:00、9:00–10:00 都恰有一辆客车到站，但到站时刻是随机的，且两者到站时间相互独立，其规律为

$$
\begin{array}{c|ccc}\text{到站时刻}&8{:}10\,/\,9{:}10&8{:}30\,/\,9{:}30&8{:}50\,/\,9{:}50\\\hline\text{概率}&\frac16&\frac36&\frac26\end{array}
$$

(i) 一旅客 8:00 到车站，求候车时间的数学期望。

(ii) 一旅客 8:20 到车站，求候车时间的数学期望。
:::

:::notes
来源：第四章原课件第 24 页。
:::

<!-- slide -->
---
id: "ch04-p025"
title: "候车时间：8:00 到站"
type: "normal"
original: "25"
---

**解**

设旅客的候车时间为 $X$（以分计）。

**(i) 8:00 到站**，$X$ 的分布律为

$$
\begin{array}{c|ccc}X & 10 & 30 & 50\\\hline p_k & \frac16 & \frac36 & \frac26\end{array}
$$

:::fragment
$$
E(X)=10\times\frac16+30\times\frac36+50\times\frac26=33.33\ (\text{分})
$$
:::

:::notes
来源：第四章原课件第 25 页。
:::

<!-- slide -->
---
id: "ch04-p026"
title: "候车时间：8:20 到站"
type: "normal"
original: "26"
---

**(ii) 8:20 到站**，$X$ 的分布律为

$$
\begin{array}{c|ccccc}X & 10 & 30 & 50 & 70 & 90\\\hline p_k & \frac36 & \frac26 & \frac16\times\frac16 & \frac16\times\frac36 & \frac16\times\frac26\end{array}
$$

:::fragment
$$
\begin{aligned}E(X)&=10\times\frac36+30\times\frac26+50\times\frac16\times\frac16\\&\quad+70\times\frac16\times\frac36+90\times\frac16\times\frac26\\&=27.22\ (\text{分}).\end{aligned}
$$
:::

:::notes
来源：第四章原课件第 26 页。
:::

<!-- slide -->
---
id: "ch04-p027"
title: "连续型随机变量的数学期望"
type: "normal"
original: "27"
---

:::definition
设连续型随机变量 $X$ 的概率密度为 $f(x)$。若积分 $\int_{-\infty}^{+\infty}xf(x)\,\mathrm dx$ **绝对收敛**，则称积分的值为 $X$ 的数学期望，记为 $E(X)$，即

$$
E(X)=\int_{-\infty}^{+\infty}xf(x)\,\mathrm dx
$$
:::

:::notes
来源：第四章原课件第 27 页。
:::

<!-- slide -->
---
id: "ch04-p028"
title: "银行窗口：平均等待时间"
type: "normal"
original: "28"
---

:::columns
:::column
:::example 实例 7
设顾客在某银行窗口等待服务的时间 $X$（以分计）服从指数分布，其概率密度为

$$
f(x)=\begin{cases}\frac15e^{-x/5},&x>0,\\0,&x\le0.\end{cases}
$$

试求顾客等待服务的平均时间。
:::
:::
:::column
:::fragment
**解**

$$
\begin{aligned}E(X)&=\int_{-\infty}^{+\infty}xf(x)\,\mathrm dx\\&=\int_0^{+\infty}x\cdot\frac15e^{-x/5}\,\mathrm dx\\&=5\ (\text{分钟}).\end{aligned}
$$
:::

:::fragment
:::note 结论
顾客平均等待 5 分钟就可得到服务。
:::
:::
:::
:::

:::notes
来源：第四章原课件第 28 页。
:::

<!-- slide -->
---
id: "ch04-p029"
title: "数学期望的性质：常数与倍数"
type: "normal"
original: "29"
---

:::columns
:::column
:::theorem 性质 1
设 $C$ 是常数，则有

$$
E(C)=C
$$
:::

:::fragment
**证明**

$$
E(X)=E(C)=1\times C=C
$$
:::
:::
:::column
:::fragment
:::theorem 性质 2
设 $X$ 是随机变量、$C$ 是常数，则有

$$
E(CX)=CE(X)
$$
:::
:::

:::fragment
**证明**

$$
\begin{aligned}E(CX)&=\sum_kCx_kp_k\\&=C\sum_kx_kp_k=CE(X).\end{aligned}
$$
:::

:::fragment
例如：$E(X)=5$，则

$$
E(3X)=3E(X)=3\times5=15
$$
:::
:::
:::

:::notes
来源：第四章原课件第 29 页。
:::

<!-- slide -->
---
id: "ch04-p030"
title: "数学期望的性质：和与乘积"
type: "normal"
original: "30"
---
:::columns
:::column
:::theorem 性质 3
设$X$, $Y$是两个随机变量, 则有
:::
:::fragment
$$
E(X+Y)=E(X)+E(Y).
$$
:::

:::fragment
**证明**

$$
E(X+Y)=\sum_{k} (x_{k}+y_{k})p_{k}
$$
:::

:::fragment
$$
=\sum_{k} x_{k}p_{k}+\sum_{k} y_{k}p_{k} =E(X)+E(Y).
$$
:::
:::

:::column
:::fragment
:::theorem 性质 4
设$X$, $Y$ 是相互独立的随机变量, 则有
:::
:::

:::fragment
$$
E(XY)=E(X)E(Y).
$$
:::

:::fragment
**说明** 连续型随机变量 $X$ 的数学期望与离散型随机变量数学期望的性质类似.
:::
:::
:::

:::notes
来源：第四章原课件第 30 页。
:::

<!-- slide -->
---
id: "ch04-p031"
title: "机场班车：停车次数"
type: "normal"
original: "31"
---

:::example 实例 8
一机场班车载有 20 位旅客自机场开出，旅客有 10 个车站可以下车。到达一个车站没有旅客下车就不停车，以 $X$ 表示停车次数，求 $E(X)$。

设每位旅客在各站下车是等可能的，各旅客是否下车相互独立。
:::

:::fragment
**解**

引入随机变量

$$
X_i=\begin{cases}0,&\text{在第 }i\text{ 站没有人下车},\\1,&\text{在第 }i\text{ 站有人下车}.\end{cases}\quad i=1,2,\ldots,10
$$
:::

:::fragment
$$
X=X_1+X_2+\cdots+X_{10}
$$
:::

:::notes
来源：第四章原课件第 31 页。
:::

<!-- slide -->
---
id: "ch04-p032"
title: "机场班车：期望停车次数"
type: "normal"
original: "32"
---

$$
\begin{gathered}\text{则有} P\{X_{i}=0\}=\left( \frac{9}{10}\right) ^{20}, P\{X_{i}=1\}=1-\left( \frac{9}{10}\right) ^{20},\\\text{由此} E(X_{i})=1-\left( \frac{9}{10}\right) ^{20}, i=1,2,\cdots . i=1,2,\cdots ,10.\end{gathered}
$$

:::fragment
得$E(X)=E(X_{1}+X_{2}+\cdots +X_{10})$
:::

:::fragment
$$
\begin{gathered}=E(X_{1})+E(X_{2})+\cdots +E(X_{10})\\=10\left[ 1-\left( \frac{9}{10}\right) ^{20}\right] =8.784(\text{次}).\end{gathered}
$$
:::

:::notes
来源：第四章原课件第 32 页。
:::

<!-- slide -->
---
id: "ch04-p033"
title: "电路：电压的均值"
type: "normal"
original: "33"
---

:::example 实例 9
一电路中电流 $I$（A）与电阻 $R$（Ω）是两个相互独立的随机变量，其概率密度分别为

:::columns
:::column
$$
g(i)=\begin{cases}2i,&0\le x\le1,\\0,&\text{其他}.\end{cases}
$$
:::
:::column
$$
h(r)=\begin{cases}\frac{r^2}9,&0\le r\le3,\\0,&\text{其他}.\end{cases}
$$
:::
:::

试求电压 $V=IR$ 的均值。
:::

:::notes
来源：第四章原课件第 33 页。
:::

<!-- slide -->
---
id: "ch04-p034"
title: "随机变量函数：平方变换"
type: "normal"
original: "34"
---

:::example 例
设随机变量 $X$ 的分布律为

$$
\begin{array}{c|cccc}X & -1 & 0 & 1 & 2\\\hline p_k & p_1 & p_2 & p_3 & p_4\end{array}
$$

若 $Y=g(X)=X^2$，求 $E(Y)$。
:::

:::fragment
**解**

先求 $Y=X^2$ 的分布律：

$$
\begin{array}{c|ccc}Y=X^2 & 0 & 1 & 4\\\hline p & p_2 & p_1+p_3 & p_4\end{array}
$$
:::

:::notes
来源：第四章原课件第 34 页。
:::

<!-- slide -->
---
id: "ch04-p035"
title: "离散型函数的数学期望"
type: "normal"
original: "35"
---

$$
\begin{aligned}E(Y)&=E(g(X))=E(X^2)\\&=0\cdot p_2+1\cdot(p_1+p_2)+4\cdot p_4\\&=0\cdot p_2+(-1)^2\cdot p_1+1^2\cdot p_2+2^2\cdot p_4\\&=\sum_{k=1}^4g(x_k)P\{X=x_k\}.\end{aligned}
$$

:::fragment
:::theorem 离散型函数的数学期望
若 $Y=g(X)$，且 $P\{X=x_k\}=p_k$，$k=1,2,\ldots$，则

$$
E(g(X))=\sum_{k=1}^{\infty}g(x_k)p_k
$$
:::
:::

:::notes
来源：第四章原课件第 35 页。
:::

<!-- slide -->
---
id: "ch04-p036"
title: "连续型与二维离散型函数的期望"
type: "normal"
original: "36"
---

:::theorem 连续型函数的数学期望
若 $X$ 是连续型随机变量，概率密度为 $f(x)$，则

$$
E(g(X))=\int_{-\infty }^{+\infty } g(x)f(x)\mathrm{d}x.
$$
:::

:::fragment
:::theorem 二维离散型函数的数学期望
设 $X,Y$ 为离散型随机变量，$g(x,y)$ 为二元函数，则

$$
E[g(X,Y)]=\sum_i\sum_jg(x_i,y_j)p_{ij}
$$

其中 $(X,Y)$ 的联合概率分布为 $p_{ij}$。
:::
:::

:::notes
来源：第四章原课件第 36 页。
:::

<!-- slide -->
---
id: "ch04-p037"
title: "二维连续型函数的数学期望"
type: "normal"
original: "37"
---

:::theorem 二维连续型函数的数学期望
设 $X,Y$ 为连续型随机变量，$g(x,y)$ 为二元函数，则

$$
E[g(X,Y)]=\int_{-\infty }^{+\infty } \int_{-\infty }^{+\infty } g(x,y)f(x,y)\mathrm{d}x\mathrm{d}y.
$$

其中 $(X,Y)$ 的联合概率密度为 $f(x,y)$。
:::

:::notes
来源：第四章原课件第 37 页。
:::

<!-- slide -->
---
id: "ch04-p038"
title: "联合分布：问题与边缘分布"
type: "normal"
original: "38"
---

:::example 实例 10
设 $(X,Y)$ 的分布律为

$$
\begin{array}{c|ccc}Y\backslash X&1&2&3\\\hline-1&0.2&0.1&0\\0&0.1&0&0.3\\1&0.1&0.1&0.1\end{array}
$$

求 $E(X)$、$E(Y)$、$E(Y/X)$、$E[(X-Y)^2]$。
:::

:::fragment
**解**

$X$ 的分布律为

$$
\begin{array}{c|ccc}X & 1 & 2 & 3\\\hline p & 0.4 & 0.2 & 0.4\end{array}
$$
:::

:::notes
来源：第四章原课件第 38 页。
:::

<!-- slide -->
---
id: "ch04-p039"
title: "联合分布：均值与比值变换"
type: "normal"
original: "39"
---

$$
E(X)=1\times0.4+2\times0.2+3\times0.4=2
$$

:::fragment
:::columns
:::column
$Y$ 的分布律为

$$
\begin{array}{c|ccc}Y & -1 & 0 & 1\\\hline p & 0.3 & 0.4 & 0.3\end{array}
$$
:::
:::column
$$
E(Y)=-1\times0.3+0\times0.4+1\times0.3=0
$$
:::
:::
:::

:::fragment
由于

$$
\begin{array}{c|ccccccc}p&0.2&0.1&0.1&0.1&0.1&0.3&0.1\\\hline(X,Y)&(1,-1)&(1,0)&(1,1)&(2,-1)&(2,1)&(3,0)&(3,1)\\Y/X&-1&0&1&-\frac12&\frac12&0&\frac13\end{array}
$$
:::

:::notes
来源：第四章原课件第 39 页。
:::

<!-- slide -->
---
id: "ch04-p040"
title: "联合分布：函数的数学期望"
type: "normal"
original: "40"
---

$$
\begin{aligned}E\!\left(\frac YX\right)&=-1\times0.2+0\times0.1+1\times0.1-\frac12\times0.1\\&\quad+\frac12\times0.1+0\times0.3+\frac13\times0.1=-\frac1{15}.\end{aligned}
$$

:::fragment
$$
\begin{array}{c|ccccccc}p&0.2&0.1&0.1&0.1&0.1&0.3&0.1\\\hline(X,Y)&(1,-1)&(1,0)&(1,1)&(2,-1)&(2,1)&(3,0)&(3,1)\\(X-Y)^2&4&1&0&9&1&9&4\end{array}
$$
:::

:::fragment
$$
E[(X-Y)^2]=4\times0.3+1\times0.2+0\times0.1+9\times0.4=5
$$
:::

:::notes
来源：第四章原课件第 40 页。
:::

<!-- slide -->
---
id: "ch04-p041"
title: "风速与机翼正压力"
type: "normal"
original: "41"
---

:::example 例 11
设风速 $V$ 在 $(0,a)$ 上服从均匀分布，飞机机翼受到的正压力 $W$ 是 $V$ 的函数：

$$
W=kV^2,\quad k>0\text{ 为常数}
$$

求 $W$ 的数学期望。
:::

:::notes
来源：第四章原课件第 41 页。
:::

<!-- slide -->
---
id: "ch04-p042"
title: "机翼受力示意图"
type: "normal"
original: "42"
---

![飞机机翼受力示意图](images/slide-042-shape-3.png)

:::notes
来源：第四章原课件第 42 页。
:::

<!-- slide -->
---
id: "ch04-p043"
title: "二维连续型函数：期望例题"
type: "normal"
original: "43"
---

:::example 例 12
设随机变量 $(X,Y)$ 的概率密度为

$$
f(x,y)=\begin{cases}\frac{3}{2x^3y^2},&\frac1x<y<x,\ x>1,\\0,&\text{其他}.\end{cases}
$$

求数学期望 $E(Y)$、$E(1/(XY))$。
:::

:::notes
来源：第四章原课件第 43 页。
:::

<!-- slide -->
---
id: "ch04-p044"
title: "产品产量：利润最大化"
type: "normal"
original: "44"
---

:::example 例 13
某公司计划开发一种新产品市场，并试图确定该产品的产量。他们估计出售一件产品可获利 $m$ 元，而积压一件产品导致 $n$ 元的损失。他们预测销售量 $Y$（件）服从指数分布，其概率密度为

$$
f_Y(y)=\begin{cases}\frac1\theta e^{-y/\theta},&y>0,\\0,&y\le0.\end{cases}\quad\theta>0
$$

若要获得利润的数学期望最大，应生产多少件产品？（$m,n,\theta$ 均为已知。）
:::

:::notes
来源：第四章原课件第 44 页。
:::

<!-- slide -->
---
id: "ch04-p045"
title: "产品产量：期望利润函数"
type: "normal"
original: "45"
---
:::columns
:::column
**解** 设生产$x$件，则获利$Q$是$x$的函数:

:::fragment
$$
Q=Q(x)=\begin{cases}mY-n(x-Y), &Y < x\\
mx, &Y\ge x
\end{cases}
$$
:::

:::fragment
$$
\begin{aligned}
E(Q) &= \int_{0}^{+\infty} Q f_{Y}(y) \mathrm{d}y \\
&= \int_{0}^{x} [my - n(x - y)] \frac{1}{\theta} \mathrm{e}^{-y/\theta} \mathrm{d}y \\
&\quad + \int_{x}^{+\infty} mx \frac{1}{\theta} \mathrm{e}^{-y/\theta} \mathrm{d}y \\
&= (m+n)\theta - (m+n)\theta \mathrm{e}^{-x/\theta} - nx.
\end{aligned}
$$
:::

:::

:::column
:::fragment
令$\frac{\mathrm{d}}{\mathrm{d}x}E(Q)=(m+n)\text{e}^{-{x}/{\theta }}-n=0,$
:::

:::fragment
得$x=-\theta \ln (\frac{n}{m+n}).$
:::

:::fragment
又$\frac{\mathrm{d}^{2}}{\mathrm{d}x^{2}}E(Q)=\frac{-(m+n)}{\theta }\text{e}^{-{x}/{\theta }} < 0,$
:::

:::fragment
因此, 当$x=-\theta \ln (\frac{n}{m+n})$时, 

$E(Q)$取得最大值.
:::

:::
:::
:::notes
来源：第四章原课件第 45 页。
:::


<!-- slide -->
---
id: "ch04-p047"
title: "数学期望：小结"
type: "summary"
original: "47"
---

1. 数学期望是一个实数, 而非变量,它是一种加权平均, 与一般的平均值不同,它从本质上体现了随机变量 X 取可能值的真正的平均值.

:::fragment
2.  数学期望的性质
:::

:::fragment
:::card 
$E(C)=C$

$E(CX)=CE(X)$

$E(X+Y)=E(X)+E(Y)$

$X,Y\text{独立}\Rightarrow E(XY)=E(X)E(Y)$
:::
:::
:::notes
来源：第四章原课件第 47 页。
:::
