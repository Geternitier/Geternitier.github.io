---
title: "概率论"
description: "从随机事件和概率出发，梳理随机变量、概率分布、大数定律和中心极限定理。"
date: 2026-12-07
category: math
tags: ["随机事件", "随机变量", "概率分布", "大数定律", "中心极限定理"]
topic: "本科"
topicSlug: "undergraduate"
order: 10
slug: math-probability
---

## 1. 事件和概率

### 1.1 随机事件

#### 随机事件

若一个试验满足以下3个条件：

1. 试验可以在相同的条件下重复进行
2. 试验的所有可能结果明确可知，且不止一个
3. 每一次试验会出现哪一个结果，事先并不能确定

则称其为随机试验，简称试验。

大量重复试验中具有某种规律性的事件称为**随机事件**，简称事件。



#### 样本空间

试验中的每一个可能出现的试验结果称为该试验的一个**样本点**，全体样本点组成的集合称为该试验的**样本空间**。

1. 随机事件是样本空间的一个子集，样本空间的任意子集是随机事件。
2. 样本空间$\Omega$包含所有样本点，称为必然事件，$\varnothing$不含样本点为不可能事件。
3. 包含一个样本点的随机事件称为基本事件，包含多个样本点的随机事件称为复合事件。



#### 集合语言

样本空间$\Omega$中的事件$A,B$，

1. 事件$A$与$B$相等，记为$A=B$​。
2. 事件$A$不发生，记为$\overline A$，称为事件$A$的对立事件。
3. 事件$B$包含事件$A$，记为$A\subseteq B$，即事件$A$发生蕴含事件$B$发生。
4. 事件$A$和$B$同时发生，记为$AB$，即$A\cap B$。
   - $A$和$B$不同时发生，记为$AB=\varnothing$，称为$A$和$B$互斥。
5. 事件$A$和$B$至少有一个发生，记为$A+B$，即$A\cup B$​。
6. 事件$A$发生而$B$不发生，记为$A-B$，即$A\cap\overline B$。



### 1.2 概率

#### 定义

样本空间$\Omega$，若存在函数$P:\Omega\rightarrow \mathbb [0,1]$满足：

1. 非负性：$P(A)\ge 0$。

2. 规范性：$P(\Omega) = 1$。
3. 可数可加性：两两相斥的有限或可数个事件${A_i}$，有$P(\bigcup_{i=1}^\infty A_i)=\sum_{i=1}^\infty P(A_i)$。

则称$P(A)$为事件$A$的概率。



概率定义的蕴含性质：$\forall A\subset\Omega$，

1. 有界性：$0\le P(A)\le1$，$P(\varnothing) = 0$，$P(\Omega)=1$。
2. 加法公式：$P(A+B)=P(A)+P(B)-P(AB)$。
3. 减法公式：$P(A-B)=P(A\overline B)=P(A)-P(AB)$。
4. 补集性质：$P(\overline A)=1-P(A)$；若$A\subset B$，$P(B-A)=P(B)-P(A)$。
   - 保序性：若$A\subset B$，$P(B)\ge P(A)$。



需要注意的是，由于在无限样本空间中，存在概率为0的样本点，下述概率反推事件不成立：

1. $P(A)=1$不能推出$A=\Omega$。
2. $P(A)=0$不能推出$A=\varnothing$。



#### 条件概率

称$B$在$A$发生的条件下发生的概率为**条件概率**，记为$P(B|A)$。

1. 若$P(A)\gt0$，则$P(B|A)=\frac{P(AB)}{P(A)}$，即$P(AB)=P(A)P(B|A)$，也称乘法公式。
2. $A$对$B$发生的概率没有影响，即$P(B|A)=P(B)$，称$A$和$B$相互**独立**。
   - 此时，$P(AB)=P(A)P(B)$。
   - $A$和$B$相互独立时，$\overline A$与$B$、$A$与$\overline B$、$\overline A$与$\overline B$也相互独立。
3. 事件$A_1,\dots,A_n$相互独立，指任取$j\le n$个事件都满足$P(A_1'\dots A_j')=P(A_1')\dots P(A_j')$。
   - 独立事件组的任意子集的运算事件之间也独立。

条件概率的蕴含性质：$A_1,...,A_n\subset\Omega$两两互斥且$\sum_{i=1}^n A_i=\Omega$，称$A_1,...,A_n$为**完备事件组**；

1. 全局概率：$A_1,\dots,A_n$为完备事件组，则$\forall B\subseteq \Omega$有$B=\sum_{i=1}^nA_iB$，于是$P(B)=\Sigma_{i=1}^nP(A_iB)=\Sigma_{i=1}^nP(A_i)P(B|A_i)$。

2. 局部概率：$A_1,\dots,A_n$为完备事件组，则$\forall B\subset\Omega$有$P(A_jB)=P(B|A_j)P(A_j)$，于是$P(A_j|B)=\frac{P(A_j)P(B|A_j)}{P(B)}$。



## 2. 概率分布

### 2.1 随机变量

#### 随机变量

样本空间$\Omega$，若存在函数$X:\Omega\rightarrow E$，将样本点映射到可测空间$E$，称$X$是一个随机变量；

对$E$的子集$B$，有$P_X(B)=P(X^{-1}(B))$，称为$X$的概率分布。



若$X:\Omega\rightarrow\mathbb R$，称$X$为**一维随机变量**。

1. 称$F(x)=P(X\le x)$一维随机变量$X$的**概率分布函数**。

2. $F$非负、单调不减、右连续，左极限为0，右极限为1。

3. 若存在非负函数$f(x)$，满足$\forall x$有$F(x)=\int_{-\infty}^xf(t)dt$，

   则称$X$为**连续随机变量**，$f(x)$为其**概率密度函数**。

连续随机变量的性质：

1. 若$f(x)$在$x$连续，那么$F'(x)=f(x)$；
2. $X$在任意一点概率为0，即$P(X=x)=0$。



若$X:\Omega\rightarrow\mathbb R^2$，称$X$为**二维随机变量**。

1. $F(x,y)=P(X\le x,Y\le y)$为二维随机变量$(X,Y)$的概率分布函数，又称联合分布。

2. 若存在非负函数$f(x,y)$，满足$\forall x,y\in \mathbb R$有$F(x,y)=\int_{-\infty}^x\int_{-\infty}^yf\mathrm dS$，

   则称$(X,Y)$为**二维连续随机变量**，$f$为其概率密度函数。

3. $X,Y$的一维概率分布是$(X,Y)$关于$X,Y$的**边缘分布**，记作$F_X(x),F_Y(y)$。

4. $X=x$时$Y=y$的**条件概率密度**记为$f_{Y|X}(y|x)$。

概率密度和分布的计算：已知概率密度$f(x,y)$，$F=\int_{-\infty}^x\int_{-\infty}^yf\mathrm dS$，

1. 边缘概率密度$f_X(x)=\int_{-\infty}^{+\infty}f\mathrm dy,f_Y(y)=\int_{-\infty}^{+\infty}f\mathrm dx$；
2. 条件概率密度$f_{X|Y}=\frac{f}{f_Y},f_{Y|X}=\frac{f}{f_X}$；
3. 若对任意$x,y$，有$f=f_Xf_Y$，则称随机变量$X,Y$相互独立。



#### 数据特征

1. 随机变量$X$的算术平均值称为**数学期望**，记为$E(X)$，简称**期望**。

   - 离散：$E(X)=\sum_{i=1}^n x_iP(X=x_i)$；
   - 连续：$E(X)=\int_Vxf\mathrm d\sigma$，其中$V$是$X$的值域；

2. $E(X^k)$称为$X$的$k$阶**原点矩**，1阶原点矩就是期望。

3. $E((X-EX)^k)$称为$X$的$k$阶**中心矩**。

   - 2阶中心矩就是**方差**，记为$\sigma^2(X)$或$D(X)$；
   - $\sqrt{D(X)}$称为**标准差**，也记为$\sigma(X)$。

4. $E(X^kY^l)$称为$(X,Y)$的$k+l$混合矩。

   $E((X-EX)^k(Y-EY)^l)$称为$(X,Y)$的$k+l$混合中心矩。

5. $(X,Y)$的$1+1$混合中心矩称为**协方差**，记为$\mathrm{Cov}(X,Y)$。

   - $\mathrm{Cov}(X,Y)=E((X-EX)(Y-EY))=E(XY)-E(X)E(Y)$。
   - 当随机变量$X,Y$相互独立，$\mathrm{Cov}(X,Y)=0$。

6. 相关系数：$\rho_{XY}=\frac{\mathrm{Cov}(X,Y)}{\sqrt{D(X)D(Y)}}$称为$(X,Y)$的相关系数。

   - 若$\rho_{XY}=0$，称$X$与$Y$不相关，即$X$与$Y$没有线性关系。
     - $X,Y$相互独立，则$X,Y$不相关；$X,Y$不相关，未必相互独立。
   - $|\rho_{XY}|\le1$。
   - $|\rho_{XY}|=1$的充要条件是$X,Y$几乎处处线性相关。
     - 即存在常数$a\ne0,b$，使得$Y=aX+b$几乎处处成立。



矩的计算性质：常数$C$，随机变量$X,Y,Z$，

1. 期望：
   1. $E(C)=C$，$E(CX)=CE(X)$。
   2. $E(X+Y)=E(X)+E(Y)$。
   3. $X$和$Y$相互独立，则$E(XY)=E(X)E(Y)$。
2. 方差：
   1. $D(k)=0$，$D(k+X)=D(X)$，$D(kX)=k^2D(X)$。
   2. $D(X)=E(X^2)-E(X)^2$。
   3. $X$与$Y$相互独立，则$D(X+Y)=D(X-Y)=D(X)+D(Y)$。
3. 协方差：
   1. $\mathrm{Cov}(X+Y,Z)=\mathrm{Cov}(X,Z)+\mathrm{Cov}(Y,Z)$。
   2. $D(X+Y)=D(X)+D(Y)+2\mathrm{Cov}(X,Y)$。
   3. $D(X-Y)=D(X)+D(Y)-2\mathrm{Cov}(X,Y)$。

随机变量标准化：随机变量$(X,Y)$

1. $X^*=\frac{X-E(X)}{\sqrt{D(X)}},Y^*=\frac{Y-E(Y)}{\sqrt{D(Y)}}$，称$(X^*,Y^*)$为标准化随机变量。
2. $(X,Y)$的相关系数为$(X^*,Y^*)$的协方差。



### 3.2 概率分布

#### 离散分布

连续进行$n$次独立重复试验，概率为$p$的事件$A$发生$X$次，称$X$服从参数$n$，$p$的**二项分布**，记$X\sim B(n,p)$。

1. $P(X=k)=C_n^kp^k(1-p)^{n-k}$；
2. $E(X)=np$；$D(X)=np(1-p)$；
3. 可加性：$X\sim \mathbb B(m,p)$和$Y\sim \mathbb B(n,p)$相互独立，则$X+Y\sim\mathbb B(m+n,p)$。



随机变量$X$，$P(X=k)=\frac{\lambda^k}{k!}e^{-\lambda},\lambda\gt0$，称$X$服从参数为$\lambda$的**泊松分布**，记$X\sim P(\lambda)$。

1. $P(X=k)=\frac{\lambda^k}{k!}e^{-\lambda},\lambda\gt0$；
2. $E(X)=\lambda$；$D(X)=\lambda$；
3. 泊松逼近定理：若$np$近似$\lambda$，则$\forall k\in\mathbb N$，有$\lim_{n\rightarrow\infty}(_k^n)p_n^k(1-p_n)^{n-k}=\frac{\lambda^k}{k!}e^{-\lambda}$。



连续进行独立重复试验，概率为$p$的事件$A$在前$X-1$次不发生，在第$X$次发生，称$X$服从参数为$p$的**几何分布**，记$X\sim\mathbb G(p)$。

1. $P(X=k)=(1-p)^{k-1}p$；
2. $E(X)=\frac 1 p$；$D(X)=\frac{1-p}{p^2}$；
3. 几何分布的无记忆性：$P(X\gt m+n|X\gt m)=P(X\gt n)$。



$N$件产品中有$M$件次品，任取$n$件产品有$X$件次品，称$X$服从参数为$N,M,n$的**超几何分布**，记$X\sim\mathbb H(N,M,n)$。

1. $P(X=k)=\frac{C_M^kC_{N-M}^{n-k}}{C_N^n}$；
2. $E(X)=n\frac M N$；$D(X)=n\frac M N\frac {N-M} N\frac {N-n}{N-1}$。



#### 连续分布

$X$在几何空间的一个子集上等可能地分布，称$X$服从**均匀分布**。

1. 一维：$X\sim\mathbb U(a,b),f(x)=\frac 1{b-a},x\in(a,b)$；$E(X)=\frac {a+b} 2,D(X)=\frac {(b-a)^2} {12}$。
2. 二维：$X\sim\mathbb U(G),f(x,y)=\frac1{S},(x,y)\in G$，其中$S$是$G$的面积。

**指数分布**：$X\sim\mathbb E(\lambda)$，$f(x)=\lambda e^{-\lambda x},x\gt 0,\lambda\gt 0$。

1. $E(X)=\frac 1 {\lambda},D(X)=\frac 1 {\lambda^2}$。
2. 指数分布的无记忆性：$P(X\gt s+t|X\gt s)=P(X\gt t),\forall s,t\gt 0$。

**正态分布**：$X\sim\mathbb N(\mu,\sigma^2)$，$f(x)=\frac{1}{\sqrt{2\pi}\sigma}e^{-\frac{(x-\mu)^2}{2\sigma^2}},x\in\mathbb R,\sigma\gt 0$。

1. $E(X)=\mu,D(X)=\sigma^2$。
2. $f$关于$x=\mu$对称，$\mu$是$f$的极大值点。
3. 正态分布的标准化：$Z=\frac{X-\mu} \sigma$，则$Z\sim\mathbb N(0,1)$。
4. 正态分布的和与差仍然是正态分布。
5. 二项分布和泊松分布逼近正态分布：
   1. $X\sim\mathbb B(n,p)$，则当$n\rightarrow\infty$，$\frac{X-np}{\sqrt{np(1-p)}}\sim\mathbb N(0,1)$。
   2. $X\sim P(\lambda)$，则当$n\rightarrow\infty$,$\frac{X-\lambda}{\sqrt\lambda}\sim\mathbb N(0,1)$。

**二维正态分布**：$(X,Y)\sim\mathbb N(\mu_1,\mu_2,\sigma_1^2,\sigma_2^2,\rho)$，

$$
f(x,y)=\frac{1}{2\pi\sigma_1\sigma_2\sqrt{1-\rho^2}}e^{-\frac1{2(1-\rho^2)}(\frac{(x-\mu_1)^2}{\sigma_1^2}-2\rho\frac{(x-\mu_1)(y-\mu_2)}{\sigma_1\sigma_2}+\frac{(y-\mu_2)^2}{\sigma_2^2})},x,y\in\mathbb R\text{。}
$$

1. $f_X(x)=\frac1{\sqrt{2\pi\sigma_1}}e^{-\frac{(x-\mu_1)^2}{2\sigma_1^2}},f_Y(y)=\frac1{\sqrt{2\pi\sigma_2}}e^{-\frac{(y-\mu_2)^2}{2\sigma_2^2}}$，

   即$X\sim N(\mu_1,\sigma_1^2),Y\sim N(\mu_2,\sigma_2^2)$，与$\rho$无关。

2. $\rho$即相关系数。$X,Y$相互独立时，$\rho=0$。



## 3. 极限定理

### 3.1 大数定律

随机变量$X\gt0$，$\forall \varepsilon\gt0$，设$I=\begin{cases}1,X\ge\varepsilon\\0,0\lt X\lt \varepsilon\end{cases}$，则$X\ge\varepsilon I$，$E(X)\ge E(\varepsilon I)=\varepsilon E(I)$，又因为$E(I)=P(X\ge\varepsilon)$，所以$P(X\ge\varepsilon)\le\frac{E(X)}\varepsilon$。

**马尔科夫不等式**：随机变量$X\gt0$，$\forall \varepsilon\gt0$，有$P(X\ge\varepsilon)\le\frac{E(X)}\varepsilon$。

代入方差，可得$P((X-\mu)^2\ge\varepsilon^2)\le\frac{\sigma^2}{\varepsilon^2}$，即$P(|X-\mu|\ge\varepsilon)\le\frac{\sigma^2}{\varepsilon^2}$。

**切比雪夫不等式**：随机变量$X$，期望$E(X)=\mu$，方差$D(X)=\sigma^2$，

$\forall \varepsilon\gt0$，有$P(|X-\mu|\ge\varepsilon)\le\frac{\sigma^2}{\varepsilon^2}$，即$P(|X-\mu|\lt\varepsilon)\ge1-\frac{\sigma^2}{\varepsilon^2}$。

**二项分布大数定律**：$X_n\sim\mathbb B(n,p)$，$\forall\varepsilon\gt0$，有$\lim_{n\rightarrow\infty}P(|\frac{x_n}{n}-p|\lt\varepsilon)=1$。

**切比雪夫大数定律**：独立随机变量$X_1,...,X_n$有$E(X_i)=\mu$和$D(X_i)=\sigma_i^2$，$\forall \varepsilon\gt0$，则$\lim_{n\rightarrow\infty}P(|\frac1n\sum_{i=1}^n X_i-\mu|\lt\varepsilon)=1$。

**独立同分布大数定律**：$X$的独立同分布随机变量$X_1,...,X_n$，$E(X)=\mu$存在，则$\forall\varepsilon\gt0$，有$\lim_{n\rightarrow\infty} P(|\frac1n\sum_{i=1}^nX_i-\mu|<\varepsilon)=1$。

**弱大数定律**：$X$的独立同分布随机变量$X_1,...,X_n$，$E(X)$存在，则$\overline X_n$依概率收敛于$EX$，$\forall\varepsilon\gt0$，有$\lim_{n\rightarrow\infty} P(|\frac1n\sum_{i=1}^nX_i-E(X)|<\varepsilon)=1$。

大数定律告诉我们可以用频率近似替代概率，用样本均值近似替代总体均值。



### 3.3 中心极限定理

**二项分布中心极限定理**：

$X_n\sim\mathbb B(n,p)$，则$\lim_{n\rightarrow\infty}P(\frac{X_n-np}{\sqrt{np(1-p)}}\le x)=\frac1{\sqrt{2\pi}}\int_{-\infty}^xe^{-\frac{t^2}2}dt$。

**独立同分布中心极限定理**：独立同分布随机变量$X_1,...,X_n$，$E(X_i)=\mu,D(X_i)=\sigma^2$，$Y_n=\frac{\Sigma_{i=1}^n(X_i-\mu)}{\sqrt n\sigma}$，则有$\lim_{n\rightarrow\infty}P(Y_n\le x)=\int_{-\infty}^x\frac1{\sqrt{2\pi}}e^{-\frac{t^2}2}dt$。
