---
title: "高等代数 · 线性空间"
description: "从向量空间公理出发，串联线性相关、基与维数、秩、子空间和商空间。"
date: 2026-10-26
category: math
tags: ["高等代数","向量空间","维数"]
topic: "高等代数"
topicSlug: "advanced-algebra"
order: 3
slug: algebra-vector-spaces
---

## 2.1 代数定义

### 线性空间

集合$V$、域$F$和定义在其上的加法$+$和标量乘法$\cdot$，若满足

1. $V$的元素称为向量，$F$的元素称为标量。
2. $(V,+)$构成交换群，即：
   1. 加法交换律：$\forall \boldsymbol a,\boldsymbol b\in V,\boldsymbol a+\boldsymbol b=\boldsymbol b+\boldsymbol a$。
   2. 加法结合律：$\forall \boldsymbol a,\boldsymbol b,\boldsymbol c\in V,(\boldsymbol a+\boldsymbol b)+\boldsymbol c=\boldsymbol a+(\boldsymbol b+\boldsymbol c)$。
   3. 加法单位元：$\exists\boldsymbol 0\in V,\forall\boldsymbol a\in V,\boldsymbol 0+\boldsymbol a=\boldsymbol a$。
   4. 加法逆元：$\forall\boldsymbol a\in V,\exists(-\boldsymbol a)\in V,\boldsymbol a+(-\boldsymbol a)=\boldsymbol 0$。
3. 向量和标量构成标量乘法：
   1. 单位元：$\forall\boldsymbol a\in V,1\cdot\boldsymbol a=\boldsymbol a$。
   2. 结合律：$\forall\boldsymbol a\in V,\forall k,l\in F,k\cdot(l\boldsymbol a)=kl\cdot\boldsymbol a$。
4. 标量乘法和向量加法满足分配律：
   1. 向量分配律：$\forall \boldsymbol a,\boldsymbol b\in V,\forall k\in F,k\cdot(\boldsymbol a+\boldsymbol b)=k\boldsymbol a+k\boldsymbol b$。
   2. 标量分配律：$\forall\boldsymbol a\in V,\forall k,l\in F,(k+l)\boldsymbol a=k\boldsymbol a+l\boldsymbol a$。

则称$V$是$F$上的**线性空间**。

线性空间的基本性质：

1. 零元唯一，每个元素的负元唯一；
2. $\forall k\in F,\boldsymbol a\in V$有$0\boldsymbol a=\boldsymbol 0,k\boldsymbol 0=\boldsymbol 0$；若$k\boldsymbol a=\boldsymbol 0$，则$k=0$或$\boldsymbol a=\boldsymbol 0$；
3. $\forall \boldsymbol a\in V$有$(-1)\boldsymbol a=-\boldsymbol a$。

**线性表示**：

1. 给定向量组$\boldsymbol a_1,\dots,\boldsymbol a_s\in V$和$s$个数$k_1,\dots,k_s\in F$，称向量$\sum_{i=1}^sk_i\boldsymbol a_i$为$\boldsymbol a_1,\dots,\boldsymbol a_s$以$k_1,\dots,k_s$为**系数**的**线性组合**。
2. 给定向量组$\boldsymbol a_1,\dots,\boldsymbol a_s\in V$，若对$\boldsymbol b\in V$，存在$s$个数$k_1,\dots,k_s\in F$使得$\boldsymbol b=\sum_{i=1}^sk_i\boldsymbol a_i$，则称$\boldsymbol b$可由$\boldsymbol a_1,\dots,\boldsymbol a_s$**线性表示**。

**线性子空间**：

如果$V$的一个非空子集$U$满足$\forall\boldsymbol a,\boldsymbol b\in U$有$\boldsymbol a+\boldsymbol b\in U$，且$\forall\boldsymbol a\in U,k\in K$有$k\boldsymbol a\in U$，此时$U$也是$F$上的线性空间，称$U$为$V$的**线性子空间**。

1. $\{\boldsymbol 0\},V$也是$V$的线性子空间，称为**平凡子空间**；$\{\boldsymbol 0\}$称为**零子空间**。
2. 向量组$\boldsymbol A=(\boldsymbol a_1,\dots,\boldsymbol a_s)$的所有线性组合构成的子空间称为$\boldsymbol A$**张成**子空间，记为$\mathrm{span}\boldsymbol A$。
3. 线性子空间的交与和：设$V_1,V_2$是$V$的线性子空间，则有
   1. $V_1\cap V_2$也是$V$的线性子空间；$V_1\cup V_2$未必是$V$的线性子空间；
   2. 取$V_1+V_2=\{\boldsymbol a_1+\boldsymbol a_2:\boldsymbol a_1\in V_1,\boldsymbol a_2\in V_2\}$，称$V_1+V_2$为线性子空间的**和**。
4. 若$\forall\boldsymbol a\in V_1+V_2$都存在唯一的$\boldsymbol a_1\in V_1,\boldsymbol a_2\in V_2$，使得$\boldsymbol a=\boldsymbol a_1+\boldsymbol a_2$，称$V_1+V_2$为**直和**，记为$V_1\oplus V_2$。此时$V_1\cap V_2=\{\boldsymbol 0\}$。



### 向量空间

给定数域$K$，定义$K$上的$n$维向量集合$K^n$表示$\{(a_1,\dots,a_n):a_i\in K,i=1,2,\dots,n\}$。

1. 称$K^n$的元素为向量，一般记为$\boldsymbol a=(a_1,\dots,a_n),\boldsymbol b=(b_1,\dots,b_n)$。
2. $\boldsymbol a=\boldsymbol b$当且仅当对任意$i=1,\dots,n$有$a_i=b_i$，称$a_i$为$\boldsymbol a$的第$i$个分量。
3. 规定**向量加法**：$\boldsymbol a+\boldsymbol b=(a_1+b_1,...,a_n+b_n)$。
4. 规定**向量数乘**：$k\boldsymbol a=(ka_1,\dots,ka_n),k\in K$。

于是$K,K^n$以及向量加法、向量数乘满足线性空间的规定。

$K^n$是$K$上的线性空间，也称$K^n$是$K$上的$n$维**向量空间**。



## 2.2 基和维数

### 线性无关

记$\boldsymbol A=(\boldsymbol a_1,\dots,\boldsymbol a_s),\boldsymbol x=(k_1,\dots,k_s)$，

1. $\boldsymbol a_1,\dots,\boldsymbol a_s$以$k_1,\dots,k_s$为系数的线性组合是以$\boldsymbol x$为自变量的函数$\boldsymbol A$；
2. $K^s$是$\boldsymbol A$的定义域，$\boldsymbol a_1,\dots,\boldsymbol a_s$张成的子空间是$\boldsymbol A$的值域。

解线性方程组$\boldsymbol A\boldsymbol x=\boldsymbol b$就是分析$\boldsymbol A$的函数性质。

1. 若$\boldsymbol b$不在$\boldsymbol A$的值域中，方程组无解；
2. 若$\boldsymbol A$线性表示$\boldsymbol b$的方式不唯一（$\boldsymbol A$不是单射），方程组有无穷多解；
3. 若$\boldsymbol A$线性表示$\boldsymbol b$的方式唯一（$\boldsymbol A$是单射），方程组有唯一解。
4. 若$\forall\boldsymbol b\in K^n$，方程组都有解，则$\boldsymbol A$张成$K^n$（$\boldsymbol A$是满射）；
5. 若$\forall\boldsymbol b\in K^n$，方程组都有唯一解，则$\boldsymbol A$是双射。

线性表示的唯一性讨论：

1. 若$\boldsymbol A$线性表示$\boldsymbol b$的方式不唯一，则有$\boldsymbol x_1,\boldsymbol x_2,\boldsymbol x_1\ne\boldsymbol x_2$使得$\boldsymbol A\boldsymbol x_1=\boldsymbol A\boldsymbol x_2$；
2. 于是有$\boldsymbol x_3=\boldsymbol x_2-\boldsymbol x_1\ne0$使得$\boldsymbol A\boldsymbol x_3=\boldsymbol 0$；
3. $\forall k\in K$，$\boldsymbol A\cdot k\boldsymbol x_3=\boldsymbol 0$，因此有无穷多$\boldsymbol x\in K^s$使$\boldsymbol A$线性表示$\boldsymbol 0$；
4. 任意向量$\boldsymbol b=\boldsymbol b+\boldsymbol 0$，因此$\boldsymbol A$能以无穷多的方式线性表示任意向量$\boldsymbol b$。
5. 因此若$\boldsymbol A$线性表示某个向量的方式唯一，那么$\boldsymbol A$线性表示任意向量的方式唯一。

**线性无关**：

当向量组$\boldsymbol A$线性表示任意向量的方式唯一，称向量组$\boldsymbol A$**线性无关**，反之称$\boldsymbol A$**线性相关**。

1. 当$\boldsymbol A$线性无关，$\boldsymbol A$线性表示$\boldsymbol 0$的方式唯一，即$\boldsymbol A\boldsymbol 0=\boldsymbol 0$。
2. 当$\boldsymbol A$线性相关，存在非零向量$\boldsymbol x$使$\boldsymbol A\boldsymbol x=\boldsymbol 0$。
   1. 包含$\boldsymbol 0$的向量组一定线性相关，向量组$(\boldsymbol 0)$线性相关。
   2. $\boldsymbol A$中至少存在一个向量，可以由其他向量线性表示。

若向量组$\boldsymbol B$中的每个向量都可由$\boldsymbol A$线性表示，称向量组$\boldsymbol A$和$\boldsymbol B$**等价**，记为$\boldsymbol A\cong\boldsymbol B$。



### 基和维数

$U$为$K^n$的线性子空间。若向量组$\boldsymbol E$张成$U$且线性表示任意向量的方式唯一，称$\boldsymbol E$为$U$的一个**基**。

向量组中向量个数称为向量组的长度。线性空间$U$的**维数**是$U$的基的长度，记为$\mathrm{dim}U$。

基长度唯一性的讨论（有限维）：

1. 线性无关的向量组称为无关组，张成$U$的向量组称为张成组。
2. 张成组可以通过删减向量的方式生成基：
   1. 若张成组线性无关，那么它是基；
   2. 若张成组线性相关，则其中存在冗余向量可由其他向量线性表示；
   3. 删除冗余向量，张成组仍然张成$U$；
   4. 重复至张成组线性无关。规定空向量组线性无关且张成$\{\boldsymbol 0\}$。
3. 无关组可以通过扩充向量的方式生成基：
   1. 若无关组张成$U$，那么它是基；
   2. 若无关组不张成$U$，则添加$U$中不能由无关组线性表示的向量；
   3. 添加向量后，无关组仍然无关；
   4. 重复至无关组张成$U$。
4. 张成组的长度$\ge$基的长度$\ge$无关组的长度。
   1. 若张成组的长度小于基，那么它不能张成$U$；
   2. 若无关组的长度大于基，那么它线性相关。
   3. 最小张成组的长度=基的长度=最大无关组的长度。
5. 基的长度唯一。
   - 若存在长度不同的基，则有短基的最小张成组长度大于长基的最大无关组长度，矛盾。

**线性子空间的维数公式**：

1. $V_1,V_2$是$V$的线性子空间，则$\dim V_1+\dim V_2=\dim(V_1+V_2)+\dim(V_1\cap V_2)$。
2. $V_1+V_2$是直和，则$\dim V_1+\dim V_2=\dim(V_1+V_2)$。



### 基和坐标变换

基变换的讨论：

1. 基$\boldsymbol A=(\boldsymbol a_1,\boldsymbol a_2,\dots,\boldsymbol a_n)$，$\boldsymbol B=(\boldsymbol b_1,\boldsymbol b_2,\dots,\boldsymbol b_n)$，设$\boldsymbol a_i$的第$j$个元素为$a_{ij}$；
2. $\boldsymbol B$中每个向量可由$\boldsymbol A$唯一地线性表示，即$\boldsymbol A\boldsymbol p_i=\boldsymbol b_i$；
3. 于是存在唯一矩阵$\boldsymbol P=(\boldsymbol p_1,\boldsymbol p_2,\dots,\boldsymbol p_n)$使得$\boldsymbol A\boldsymbol P=\boldsymbol B$，显然$\boldsymbol P$可逆。

坐标变换的讨论：

1. 向量$\vec v$在$\boldsymbol A$下的坐标$\boldsymbol x=(x_1,x_2,\dots,x_n)$，在$\boldsymbol B$下的坐标$\boldsymbol y=(y_1,y_2,\dots,y_n)$；
2. $\vec v=\sum_{i=1}^nx_i\boldsymbol a_i=\sum_{i=1}^ny_i\boldsymbol b_i$，即$\vec v=\boldsymbol A\boldsymbol x=\boldsymbol B\boldsymbol y$；
3. $\boldsymbol A\boldsymbol P=\boldsymbol B$代入可得$\boldsymbol A\boldsymbol x=\boldsymbol A\boldsymbol P\boldsymbol y$，又因为$\boldsymbol A$可逆，于是$\boldsymbol x=\boldsymbol P\boldsymbol y$，$\boldsymbol P^{-1}\boldsymbol x=\boldsymbol y$。

设$V$是域$F$上的$n$维线性空间，给定$V$的两组基$\boldsymbol A=(\boldsymbol a_1,\boldsymbol a_2,\dots,\boldsymbol a_n)$和$\boldsymbol B=(\boldsymbol b_1,\boldsymbol b_2,\dots,\boldsymbol b_n)$。

1. 存在唯一可逆矩阵$\boldsymbol P$满足$\boldsymbol B=\boldsymbol A\boldsymbol P$，称$\boldsymbol P$是$\boldsymbol A$到$\boldsymbol B$的**过渡矩阵**。
2. 向量在$\boldsymbol A$中的坐标为$\boldsymbol x$，在$\boldsymbol B$中的坐标为$\boldsymbol y$，则$\boldsymbol x=\boldsymbol P\boldsymbol y$。



## 2.3 秩和方程组

### 秩

**向量组的秩**：

$\boldsymbol A$最长的无关子向量组称为它的**极大无关组**，极大无关组长度称为$\boldsymbol A$的**秩**，记为$r(\boldsymbol A)$。

1. $\boldsymbol A$的极大无关组是$\mathrm{span}\boldsymbol A$的一个基，秩是$\mathrm{span}\boldsymbol A$的维数。
2. $\boldsymbol A$线性无关当且仅当$\boldsymbol A$的长度等于它的秩。

由张成组和无关组的讨论引出的一些推论：

1. $\boldsymbol A$和它的极大无关组等价，$\boldsymbol A$的任意不同极大无关组等价且含有相同的向量数。
2. 等价的向量组有相同的极大无关组和秩。
3. 若$\boldsymbol B$可由$\boldsymbol A$线性表示，则$r(\boldsymbol B)\le r(\boldsymbol A)$。

**矩阵的秩**：

矩阵$\boldsymbol A$的列向量组的秩称为**列秩**，行向量组的秩称为**行秩**。实际上，矩阵的行秩和列秩相等，且初等变换不改变行秩和列秩。于是行秩和列秩统称为**秩**，记为$r(\boldsymbol A)$。

1. 矩阵的秩等于其非零子式的最高阶数。
2. $n$阶方阵$\boldsymbol A$的秩为$n$，称其为**满秩矩阵**，$\boldsymbol A$满秩当且仅当$|\boldsymbol A|\ne0$。



### 线性方程组

以向量空间的视角，可以给出线性方程组的一个总结。

$n$元线性方程组$\boldsymbol A\boldsymbol x=\boldsymbol b$的可解性：

1. 无解：
   - 系数矩阵的行简化主元数少于增广矩阵，即$r(\boldsymbol A)\lt r(\boldsymbol A,\boldsymbol b)$；
   - $\boldsymbol b$不能由$\boldsymbol A$线性表示，$\boldsymbol b\notin\mathrm{span}\boldsymbol A$。
2. 唯一解：
   - 所有未知量都是系数矩阵的主变量，即$r(\boldsymbol A)=n$；
   - $\boldsymbol b$由$\boldsymbol A$唯一地线性表示，即$\boldsymbol A$线性无关且$\boldsymbol b\in\mathrm{span}\boldsymbol A$。
3. 无穷多解：
   - 系数矩阵中存在次变量，即$r(\boldsymbol A)\lt n$且$r(\boldsymbol A)=r(\boldsymbol A,\boldsymbol b)$，主变量的数量即秩；
   - $\boldsymbol b$由$\boldsymbol A$不唯一地线性表示，即$\boldsymbol A$线性相关且$\boldsymbol b\in\mathrm{span}\boldsymbol A$。

$n$元齐次线性方程组$\boldsymbol A\boldsymbol x=\boldsymbol 0$的解的结构：

1. $\boldsymbol A\boldsymbol x=\boldsymbol 0$的解空间$W$是定义域$K^n$的一个线性子空间。
2. 称$W$的一个基为$\boldsymbol A\boldsymbol x=\boldsymbol 0$的一个基础解系。
3. $\mathrm{dim}W=n-r(\boldsymbol A)$。
   - 由高斯消元法，$n-r$个次变量都可各自构造一个线性无关特解，构成一个基。

$n$元非齐次线性方程组$\boldsymbol A\boldsymbol x=\boldsymbol b$的解的结构：

1. 设$\boldsymbol A\boldsymbol x=\boldsymbol b$的一个特解为$\boldsymbol\eta$，对应的齐次解空间为$W$。
2. $\boldsymbol A\boldsymbol x=\boldsymbol b$的解空间$U=\{\boldsymbol\eta+\boldsymbol x:\boldsymbol x\in W\}$。

称$U$为线性子空间$W$平移$\boldsymbol\eta$得到的**仿射子空间**，或$W$型的**线性流形**，$W$是流形的**方向子空间**。也称$U$是模$W$的**陪集**。



## 2.4 商空间

域$F$上线性空间$V$的子空间$W$的所有线性流形构成的集合称为$V$对$W$的**商集**，记为$V/W$。

1. $V/W=\{\boldsymbol a+W:\boldsymbol a\in V\}$；
2. 规定加法：$(\boldsymbol a+W)+(\boldsymbol b+W)=\boldsymbol a+\boldsymbol b+W$，其中$\boldsymbol a,\boldsymbol b\in V$；
3. 规定数乘：$k(\boldsymbol a+W)=k\boldsymbol a+W$，其中$k\in F,\boldsymbol a\in V$；
4. $V/W$构成$F$上的线性空间。

商空间的维数和基：

1. $\dim (V/W)=\dim V-\dim W$；称$\dim(V/W)$为$W$在$V$中的余维数。
2. 设$V/W$的一个基为$\boldsymbol b_1+W,\dots,\boldsymbol b_t+W$，令$U=\mathrm{span}(\boldsymbol b_1,\dots,\boldsymbol b_t)$，则$V=W\oplus U$。
