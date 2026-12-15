---
title: "线代提纲"
description: "从线性空间和矩阵出发，梳理线性方程组的解、线性映射、相似对角化与二次型。"
date: 2026-12-07
category: math
tags: ["线性代数", "行列式", "齐次线性方程组", "相似对角化", "二次型"]
topic: "本科"
topicSlug: "undergraduate"
order: 5
slug: math-linear-algebra-outline
---

## 1. 线性空间

### 1.1 代数定义

#### 线性空间

集合 $V$、域 $F$和定义在其上的加法 $+$ 和标量乘法 $\cdot$，若满足

1. $V$ 的元素称为**向量**，$F$ 的元素称为**标量**。
2. $(V,+)$ 构成**交换群**，即：
   1. 加法交换律：$\forall \boldsymbol a,\boldsymbol b\in V,\boldsymbol a+\boldsymbol b=\boldsymbol b+\boldsymbol a$。
   2. 加法结合律：$\forall \boldsymbol a,\boldsymbol b,\boldsymbol c\in V,(\boldsymbol a+\boldsymbol b)+\boldsymbol c=\boldsymbol a+(\boldsymbol b+\boldsymbol c)$。
   3. 加法单位元：$\exists\boldsymbol 0\in V,\forall\boldsymbol a\in V,\boldsymbol 0+\boldsymbol a=\boldsymbol a$。
   4. 加法逆元：$\forall\boldsymbol a\in V,\exists(-\boldsymbol a)\in V,\boldsymbol a+(-\boldsymbol a)=\boldsymbol 0$。
3. 向量和标量构成**标量乘法**：
   1. 单位元：$\forall\boldsymbol a\in V,1\cdot\boldsymbol a=\boldsymbol a$。
   2. 结合律：$\forall\boldsymbol a\in V,\forall k,l\in F,k\cdot(l\boldsymbol a)=kl\cdot\boldsymbol a$。
4. 标量乘法和向量加法满足**分配律**：
   1. 向量分配律：$\forall \boldsymbol a,\boldsymbol b\in V,\forall k\in F,k\cdot(\boldsymbol a+\boldsymbol b)=k\boldsymbol a+k\boldsymbol b$。
   2. 标量分配律：$\forall\boldsymbol a\in V,\forall k,l\in F,(k+l)\boldsymbol a=k\boldsymbol a+l\boldsymbol a$。

则称 $V$ 是 $F$ 上的**线性空间**。

线性空间的基本性质：

1. 零元唯一，$\forall k\in F,\boldsymbol a\in V$有$0\boldsymbol a=\boldsymbol 0,k\boldsymbol 0=\boldsymbol 0$；若 $k\boldsymbol a=\boldsymbol 0$，则 $k=0$ 或 $\boldsymbol a=\boldsymbol 0$；
2. 每个元素的负元唯一，$\forall \boldsymbol a\in V$有$(-1)\boldsymbol a=-\boldsymbol a$。



#### 向量空间

给定数域 $K$，定义 $K$ 上的 $n$ 维向量集合 $K^n$ 表示 $\{(a_1,\dots,a_n):a_i\in K,i=1,2,\dots,n\}$。

1. 称 $K^n$ 的元素为**向量**，一般记为 $\boldsymbol a=(a_1,\dots,a_n),\boldsymbol b=(b_1,\dots,b_n)$。
2. $\boldsymbol a=\boldsymbol b$ 当且仅当对任意 $i=1,\dots,n$ 有 $a_i=b_i$，称 $a_i$ 为 $\boldsymbol a$ 的第 $i$ 个分量。
3. 规定**向量加法**：$\boldsymbol a+\boldsymbol b=(a_1+b_1,...,a_n+b_n)$。
4. 规定**向量数乘**：$k\boldsymbol a=(ka_1,\dots,ka_n),k\in K$。

于是$K,K^n$以及向量加法、向量数乘满足线性空间的规定。

$K^n$是$K$上的线性空间，也称$K^n$是$K$上的$n$维**向量空间**。



### 1.2 基和维数

#### 线性表示

给定向量组 $\boldsymbol a_1,\dots,\boldsymbol a_s\in V$，若对 $\boldsymbol b\in V$，存在 $s$ 个数 $k_1,\dots,k_s\in F$ 使得 $\boldsymbol b=\sum_{i=1}^sk_i\boldsymbol a_i$，则称 $\boldsymbol b$ 可由$\boldsymbol a_1,\dots,\boldsymbol a_s$**线性表示**，是 $\boldsymbol a_1,\dots,\boldsymbol a_s$ 以 $k_1,\dots,k_s$ 为**系数**的**线性组合**。

1. 若向量组 $\boldsymbol B$ 中的每个向量都可由 $\boldsymbol A$ 线性表示，称 $\boldsymbol B$ 可由 $\boldsymbol A$ 线性表示；
2. 若 $\boldsymbol A$ 和 $\boldsymbol B$ 可相互线性表示，称向量组 $\boldsymbol A$ 和 $\boldsymbol B$ **等价**，记为 $\boldsymbol A\cong\boldsymbol B$。

若 $V$ 的非空子集 $U$ 满足 $\forall\boldsymbol a,\boldsymbol b\in U$ 有 $\boldsymbol a+\boldsymbol b\in U$，且 $\forall\boldsymbol a\in U,k\in K$ 有 $k\boldsymbol a\in U$，此时 $U$也是 $F$ 上的线性空间，称 $U$ 为 $V$ 的**线性子空间**。

1. $\{\boldsymbol 0\}$ 和 $V$ 也是 $V$ 的线性子空间，称为**平凡子空间**；$\{\boldsymbol 0\}$称为**零子空间**。
2. 向量组 $\boldsymbol A=(\boldsymbol a_1,\dots,\boldsymbol a_s)$的所有线性组合构成的子空间称为 $\boldsymbol A$ **张成**的子空间，记为 $\mathrm{span}\boldsymbol A$。
3. 线性子空间的交与和：设$V_1,V_2$是$V$的线性子空间，则有
   1. $V_1\cap V_2$也是$V$的线性子空间；$V_1\cup V_2$未必是$V$的线性子空间；
   2. 取$V_1+V_2=\{\boldsymbol a_1+\boldsymbol a_2:\boldsymbol a_1\in V_1,\boldsymbol a_2\in V_2\}$，称$V_1+V_2$为线性子空间的**和**。
4. 若$\forall\boldsymbol a\in V_1+V_2$都存在唯一的$\boldsymbol a_1\in V_1,\boldsymbol a_2\in V_2$，使得$\boldsymbol a=\boldsymbol a_1+\boldsymbol a_2$，称$V_1+V_2$为**直和**，记为$V_1\oplus V_2$。此时$V_1\cap V_2=\{\boldsymbol 0\}$。

若向量组 $\boldsymbol A$ 线性表示张成空间中任意向量的方式唯一，称向量组 $\boldsymbol A$ **线性无关**，反之称 $\boldsymbol A$ **线性相关**。

1. 当 $\boldsymbol A$ 线性无关，$\boldsymbol A$ 线性表示 $\boldsymbol 0$ 的方式唯一，即 $\boldsymbol A\boldsymbol 0=\boldsymbol 0$。
2. 当 $\boldsymbol A$ 线性相关，存在非零向量 $\boldsymbol x$ 使 $\boldsymbol A\boldsymbol x=\boldsymbol 0$。
   1. 包含 $\boldsymbol 0$ 的向量组一定线性相关，向量组 $(\boldsymbol 0)$ 线性相关。
   2. $\boldsymbol A$ 中至少存在一个向量，可以由其他向量线性表示。



#### 基和维数

$U$为$K^n$的线性子空间。若向量组$\boldsymbol E$张成$U$且线性表示任意向量的方式唯一，称$\boldsymbol E$为$U$的一个**基**。

向量组中向量个数称为向量组的长度。线性空间$U$的**维数**是$U$的基的长度，记为$\mathrm{dim}U$。

有限维线性空间中基长度的唯一性：

1. 线性无关的向量组称为无关组，张成 $U$ 的向量组称为张成组。
2. 张成组可以通过删减向量的方式生成基，无关组可以通过扩充向量的方式生成基；
3. 张成组的长度 $\ge$ 基的长度 $\ge$ 无关组的长度。
   1. 若张成组的长度小于基，那么它不能张成 $U$；
   2. 若无关组的长度大于基，那么它线性相关。
   3. 最小张成组的长度=基的长度=最大无关组的长度。
4. $U$ 的基长度唯一。

**线性子空间的维数公式**：

1. $V_1,V_2$ 是 $V$ 的线性子空间，则 $\dim V_1+\dim V_2=\dim(V_1+V_2)+\dim(V_1\cap V_2)$。
2. $V_1+V_2$ 是直和，则 $\dim V_1+\dim V_2=\dim(V_1+V_2)$。



#### 坐标变换

设$V$是域$F$上的$n$维线性空间，给定$V$的两组基$\boldsymbol A=(\boldsymbol a_1,\boldsymbol a_2,\dots,\boldsymbol a_n)$和$\boldsymbol B=(\boldsymbol b_1,\boldsymbol b_2,\dots,\boldsymbol b_n)$。

1. 存在唯一可逆矩阵 $\boldsymbol P$ 满足 $\boldsymbol B=\boldsymbol A\boldsymbol P$，称 $\boldsymbol P$ 是 $\boldsymbol A$ 到 $\boldsymbol B$ 的**过渡矩阵**。
2. 向量在 $\boldsymbol A$ 的坐标为 $\boldsymbol x$，在 $\boldsymbol B$ 的坐标为 $\boldsymbol y$，有 $\boldsymbol A\boldsymbol x=\boldsymbol B\boldsymbol y$，于是 $\boldsymbol x=\boldsymbol P\boldsymbol y$。



## 2. 矩阵

### 2.1 代数定义

#### 形式定义

$mn$ 个数排成 $m$ 行 $n$ 列的数表，称为 $m\times n$ **矩阵**，这 $mn$ 个数称为矩阵的元素。

$\boldsymbol A=\begin{pmatrix}a_{11}&a_{12}&...&a_{1n}\\ a_{21}&a_{22}&...&a_{2n}\\  ...&...&&...\\a_{m1}&a_{m2}&...&a_{mn} \end{pmatrix}$

1. 通常表示为$\boldsymbol A=(a_{ij})_{m\times n}$，记为$\boldsymbol A_{m\times n}$。
2. 将$\boldsymbol A=(a_{ij})_{m\times n}$的行列互换得到的矩阵 $(a_{ji})_{n\times m}$ 称为 $\boldsymbol A$ 的**转置**，记为 $\boldsymbol A^T$。
3. 若矩阵 $\boldsymbol A,\boldsymbol B$ 的行列数相等，且对应位置元素相等，称 $\boldsymbol A$ 和 $\boldsymbol B$ **相等**，记为 $\boldsymbol A=\boldsymbol B$。

常用矩阵定义：

1. $n\times n$ 矩阵称为 $n$ 阶矩阵或 $n$ 阶**方阵**。
2. 元素全为 $0$ 的矩阵称为**零矩阵**，记为 $\boldsymbol 0$。
3. 主对角线以外的元素全为 $0$ 的方阵称为**对角矩阵**。
   1. 主对角元为 $d_1,\dots,d_n$ 的对角矩阵记为 $\mathrm{diag}(d_1,\dots,d_n)$。
   2. 主对角线元素全为 $1$ 的对角矩阵称为**单位矩阵**，记为 $\boldsymbol I$。
   3. 主对角线元素全为 $k$ 的对角矩阵称为**数量矩阵**，记为 $k\boldsymbol I$。
4. 只有第 $i$ 行 $j$ 列元素为 $1$，其余元素为 $0$ 的矩阵称为**基本矩阵**，记为 $\boldsymbol E_{ij}$。
5. 若矩阵 $\boldsymbol A$ 满足 $\boldsymbol A^T=\boldsymbol A$，称 $\boldsymbol A$ 为**对称矩阵**。
   - 对称矩阵 $\boldsymbol A,\boldsymbol B$ 的积 $\boldsymbol A\boldsymbol B$ 是对称矩阵，当且仅当 $\boldsymbol A\boldsymbol B=(\boldsymbol A\boldsymbol B)^T$=$\boldsymbol B^T\boldsymbol A^T=\boldsymbol B\boldsymbol A$。
6. 若矩阵 $\boldsymbol A$ 满足$\boldsymbol A^T=-\boldsymbol A$，称 $\boldsymbol A$ 为**反对称矩阵**。
   - 数域 $K$ 上奇数阶反对称矩阵的行列式为0。



#### 线性运算

数域$K$上的矩阵可表示为向量组，矩阵的线性运算相当于对每一个构成向量进行线性运算。

1. **矩阵加法**：$\boldsymbol A=(a_{ij})_{m\times n},\boldsymbol B=(b_{ij})_{m\times n}$，则$\boldsymbol C=(a_{ij}+b_{ij})_{m\times n}$称为$\boldsymbol A$与$\boldsymbol B$的**和**，记为$\boldsymbol C=\boldsymbol A+\boldsymbol B$。
2. **矩阵数乘**：$\boldsymbol A=(a_{ij})_{m\times n}$，则$\boldsymbol C=(ka_{ij})_{m\times n}$称为$k$和$\boldsymbol A$的**数量乘积**，记为$\boldsymbol C=k\boldsymbol A$。

于是 $K,K^{m\times n}$ 以及矩阵加法、矩阵数乘满足线性空间的规定：

1. $(K^{m\times n},+)$ 构成交换群，即满足加法交换律、结合律，有零元 $\boldsymbol 0$ 和加法逆元。
2. 矩阵和标量构成标量乘法，有标量单位元和标乘结合律。
3. 标量乘法和矩阵加法满足矩阵分配律和标量分配律。

$K^{m\times n}$ 是 $K$ 上的线性空间。



#### 矩阵的秩

$\boldsymbol A$ 最长的无关子向量组称为它的**极大无关组**，极大无关组长度称为 $\boldsymbol A$ 的**秩**，记为$r(\boldsymbol A)$。

1. $\boldsymbol A$ 的极大无关组是 $\mathrm{span}\boldsymbol A$ 的一个基，秩是 $\mathrm{span}\boldsymbol A$ 的维数。
2. $\boldsymbol A$ 线性无关当且仅当 $\boldsymbol A$ 的长度等于它的秩。

矩阵 $\boldsymbol A$ 的列向量组的秩称为**列秩**，行向量组的秩称为**行秩**。实际上，矩阵的行秩和列秩相等，且初等变换不改变行秩和列秩。于是行秩和列秩统称为**秩**，记为 $r(\boldsymbol A)$。

1. 矩阵的秩等于其非零子式的最高阶数。
2. 秩为 $n$ 的 $n$ 阶方阵 $\boldsymbol A$ 称为**满秩矩阵**，$\boldsymbol A$ 满秩当且仅当 $|\boldsymbol A|\ne0$。



### 2.2 行列式

#### 形式定义

$n$阶矩阵$\boldsymbol A=(a_{ij})_{m\times n}$的行列式为

$\boldsymbol A=\begin{vmatrix}a_{11}&a_{12}&\dots&a_{1n}\\ a_{21}&a_{22}&\dots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{m1}&a_{m2}&\dots&a_{mn}\end{vmatrix}=\sum_{j_1j_2\dots j_n}(-1)^{\tau(j_1j_2\dots j_n)}a_{1j_1}a_{2j_2}\dots a_{nj_n}$

其中$\sum_{j_1j_2\dots j_n}$表示遍历$1,2,\dots,n$的所有$n$元排列$j_1j_2\dots j_n$求和。

**三角行列式**：

1. 行列式左上角到右下角的连线称为**主对角线**，右上角到左下角的连线称为**反对角线**。
2. 主对角线下方全为0的行列式称为**上三角行列式**，上三角行列式的值为主对角线元素的积。

**子式**：子式、主子式、顺序主子式、余子式的概念同等适用于矩阵。

1. 行列式的任意$k$行$k$列交点元素构成的行列式称为行列式的**$\boldsymbol k$阶子式**。
2. 若子式所选取的行和列具有相同的坐标，称该子式为行列式的**主子式**。
3. 行列式前$k$行$k$列交点元素构成的子式称为行列式的**顺序主子式**。
4. 行列式除去第$i$行和第$j$列得到的行列式$M_{ij}$称为元素$a_{ij}$的**余子式**。
   - $A_{ij}=(-1)^{i+j}M_{ij}$称为元素$a_{ij}$的**代数余子式**。
5. 设子式由行列式的$i_1,\dots,i_k$行，$j_1,\dots,j_k$列指定，
   - 原行列式除去这$k$行$k$列得到的行列式$M$称为该**子式的余子式**。
   - $(-1)^{i_1+\dots+i_k+j_1+\dots+j_k}M$称为该**子式的代数余子式**。



#### 值的性质

**变换性质**：

1. $|\boldsymbol A^T|=|\boldsymbol A|$，行列式转置值不变，因此行列式所有行的性质都能适用于列。
2. 初等行变换：下述性质类似地对初等列变换适用
   1. 两行互换，行列式的值取负。于是两行相等的行列式值为0。
   2. 任一行元素的公因子可以提出到行列式外。于是两行相互成比例的行列式值为0。
   3. 某行每个元素都可表示为两数之和，则行列式可以按该行分解为两行列式的和。
      - 把某行的$k$倍加到另一行，行列式的值不变。

**展开式**：

1. 行列式的值等于它的某行元素与各自代数余子式的乘积和，即$|\boldsymbol A|=\sum_{j=1}^na_{ij}A_{ij}$。
2. 行列式的某行元素与另一行相应元素的代数余子式的乘积和为0，$\sum_{j=1}^na_{ij}A_{kj}=0$。
3. **Laplace定理**：行列式的值等于任取$k$行中所有$k$阶子式与其代数余子式乘积的和。
   - $\begin{vmatrix}\boldsymbol A&\boldsymbol 0\\\boldsymbol D&\boldsymbol B\end{vmatrix}=|\boldsymbol A||\boldsymbol B|$，其中$\boldsymbol A,\boldsymbol B$都是方阵。
   - $\begin{vmatrix}\boldsymbol 0&\boldsymbol A\\\boldsymbol B&\boldsymbol D\end{vmatrix}=(-1)^{mn}|\boldsymbol A||\boldsymbol B|$，其中$\boldsymbol A$为$m$阶方阵，$\boldsymbol B$为$n$阶方阵。



#### 克莱默法则

对于含$n$个方程的$n$元线性方程组$\boldsymbol A\boldsymbol x=\boldsymbol b$，可以用系数行列式来判断其是否有唯一解，用系数行列式和右端矩阵来求唯一解。

**定理**：克莱默法则

1. 含$n$个方程的$n$元线性方程组$\boldsymbol A\boldsymbol x=\boldsymbol b$有唯一解的充要条件是$|\boldsymbol A|$不为0。
2. 当$|\boldsymbol A|\ne0$，$\boldsymbol A\boldsymbol x=\boldsymbol b$的解为$x_k=\frac{|\boldsymbol B_k|}{|\boldsymbol A|},1\le k\le n$。



### 2.3 矩阵乘法

#### 定义和性质

设矩阵 $\boldsymbol A=(a_{ij})_{m\times n},\boldsymbol B=(b_{ij})_{n\times p},\boldsymbol C=(c_{ij})_{m\times p}$，若 $c_{ij}=\sum_{k=1}^na_{ik}b_{kj}$，称 $\boldsymbol C$ 为 $\boldsymbol A$ 和 $\boldsymbol B$ 的乘积，记为$\boldsymbol C=\boldsymbol A\boldsymbol B$。

基本性质：

1. 结合律：$(\boldsymbol A\boldsymbol B)\boldsymbol C=\boldsymbol A(\boldsymbol B\boldsymbol C)$。
2. 分配律：$(\boldsymbol A+\boldsymbol B)\boldsymbol C=\boldsymbol A\boldsymbol C+\boldsymbol B\boldsymbol C,\boldsymbol A(\boldsymbol B+\boldsymbol C)=\boldsymbol A\boldsymbol B+\boldsymbol A\boldsymbol C$。
3. 不满足交换律，$\boldsymbol A\boldsymbol B$ 可能不等于 $\boldsymbol B\boldsymbol A$。
4. 不满足消去律，$\boldsymbol A\boldsymbol C=\boldsymbol B\boldsymbol C$ 不能推出 $\boldsymbol A=\boldsymbol B$。
   - $\boldsymbol A\boldsymbol X=\boldsymbol B\boldsymbol X$ 说明 $\boldsymbol A$ 和 $\boldsymbol B$ 作为映射的交集非空，但不代表两个映射相同。
5. 矩阵乘法和数乘：$k(\boldsymbol A\boldsymbol B)=(k\boldsymbol A)\boldsymbol B=\boldsymbol A(k\boldsymbol B)$。
6. 矩阵乘法和转置：$(\boldsymbol A\boldsymbol B)^T=\boldsymbol B^T\boldsymbol A^T$。

拓展计算性质：

上三角矩阵 $\boldsymbol A,\boldsymbol B$ 的积仍是上三角矩阵，且 $\boldsymbol A\boldsymbol B$ 的主对角元为 $\boldsymbol A,\boldsymbol B$ 对应位置对角元的积。



#### 秩和行列式

1. $\boldsymbol A\boldsymbol B=\boldsymbol C$，有 $r(\boldsymbol C)\le\mathrm{min}\{r(\boldsymbol A),r(\boldsymbol B)\}$；
2. $n$ 阶方阵 $\boldsymbol A,\boldsymbol B$，有 $|\boldsymbol A\boldsymbol B|=|\boldsymbol A||\boldsymbol B|$；
3. 矩阵 $\boldsymbol A_{m\times n},\boldsymbol B_{n\times m}$，
   1. $m\gt n$，则 $r(\boldsymbol A\boldsymbol B)\lt m$，于是 $|\boldsymbol A\boldsymbol B|=0$；
   2. $m\le n$，$|\boldsymbol A\boldsymbol B|$为所有 $\boldsymbol A$ 的 $m$ 阶子式和 $\boldsymbol B$ 的 $m$ 阶子式的乘积之和。
   3. $r\le n$，$\boldsymbol A\boldsymbol B$ 的任意 $r$ 阶子式是所有 $\boldsymbol A$ 的 $r$ 阶子式和 $\boldsymbol B$ 的 $r$ 阶子式的乘积之和。



### 2.4 可逆矩阵

#### 定义

矩阵 $\boldsymbol A$，若存在矩阵$\boldsymbol A^{-1}$ 使得 $\boldsymbol A\boldsymbol A^{-1}=\boldsymbol A^{-1}\boldsymbol A=\boldsymbol I$，称 $\boldsymbol A$ **可逆**，$\boldsymbol A^{-1}$ 为 $\boldsymbol A$ 的**逆矩阵**。

1. $\boldsymbol A$ 可逆当且仅当 $\boldsymbol A$ 是满秩方阵。
2. 若 $\boldsymbol A$ 可逆，则 $\boldsymbol A$ 的逆矩阵 $\boldsymbol A^{-1}$ 唯一，且 $(\boldsymbol A^{-1})^{-1}=\boldsymbol A$。
3. $(\boldsymbol A\boldsymbol B)^{-1}=\boldsymbol B^{-1}\boldsymbol A^{-1}$，$(\boldsymbol A_1\boldsymbol A_2\dots\boldsymbol A_s)^{-1}=\boldsymbol A_s^{-1}\dots\boldsymbol A_2^{-1}\boldsymbol A_1^{-1}$。
4. 若 $\boldsymbol A$ 可逆，则 $\boldsymbol A^T$ 可逆，$(\boldsymbol A^T)^{-1}=(\boldsymbol A^{-1})^T$。



#### 初等矩阵

由单位矩阵经过一次初等变换得到的矩阵称为**初等矩阵**。

1. 矩阵做一次初等行变换，相当于左乘一个对应的初等矩阵；
2. 矩阵做一次初等列变换，相当于右乘一个对应的初等矩阵。

初等矩阵的性质：

1. 初等矩阵可逆，若干个初等矩阵的乘积可逆；
2. 矩阵可逆，则可经一系列初等变换为单位矩阵，因此可逆矩阵可表示为一系列初等矩阵的乘积。
3. 初等变换不改变矩阵的秩，因此可逆矩阵乘以一个矩阵，也不改变矩阵的秩。



#### 求逆矩阵

方阵 $\boldsymbol A$ 的 $(i,j)$ 位代数余子式$A_{ij}$，矩阵 $(A_{ij})_{n\times n}^T$ 称为 $\boldsymbol A$ 的**伴随矩阵**，记为 $\boldsymbol A^*$。

1. $\boldsymbol A\boldsymbol A^*=|\boldsymbol A|\boldsymbol I$；
2. $\boldsymbol A^{-1}=\frac1{|\boldsymbol A|}\boldsymbol A^*$。

**伴随矩阵法**求逆：先计算伴随矩阵，然后使用 $\boldsymbol A^{-1}=\frac1{|\boldsymbol A|}\boldsymbol A^*$ 计算逆矩阵。（即用克莱默法则解 $\boldsymbol A\boldsymbol X=\boldsymbol I$）

**初等变换法**求逆：写出增广矩阵 $(\boldsymbol A,\boldsymbol I)$，化为行简化阶梯形矩阵，右端矩阵就是 $\boldsymbol A^{-1}$。



### 2.5 矩阵分块

矩阵的子式也称为矩阵的**子矩阵**，若通过将矩阵的行分为 $m$ 组，列分为 $n$ 组，可将矩阵视为 $m\times n$ 个子矩阵构成的矩阵，这称为**矩阵分块**。

**分块矩阵运算**：

1. 加法：$(\boldsymbol A_{ij})_{m\times n}+(\boldsymbol B_{ij})_{m\times n}=(\boldsymbol A_{ij}+\boldsymbol B_{ij})_{m\times n}$。
2. 数乘：$k(\boldsymbol A_{ij})_{m\times n}=(k\boldsymbol A_{ij})_{m\times n}$。
3. 乘法：$(\boldsymbol A_{ij})_{m\times n}(B_{ij})_{n\times p}=(\sum_{k=1}^n\boldsymbol A_{ik}\boldsymbol B_{kj})_{m\times p}$。
   - 要求左矩阵每个列组所含的列数对应地等于右矩阵行组所含行数。

**分块矩阵初等变换**：

初等行变换：

1. 互换两个块行；
2. 用一个可逆矩阵左乘某一块行中的每一个块；
3. 用一个矩阵左乘某一块行中的每一个块并对应地加到另一个块行。

初等列变换：

1. 互换两个块列；
2. 用一个可逆矩阵右乘某一块列中的每一个块；
3. 用一个矩阵右乘某一块列中的每一个块并对应地加到另一个块列。

单位矩阵分块后，进行一次初等变换得到的矩阵称为**分块初等矩阵**。

1. 进行分块初等行变换，等价于左乘一个对应的分块初等矩阵。
2. 进行分块初等列变换，等价于右乘一个对应的分块初等矩阵。

**分块对角**：

1. 主对角线上的子矩阵都是方阵，其余子矩阵都是零矩阵的分块矩阵称为**分块对角矩阵**。
2. 主对角线上的子矩阵都是方阵，主对角线下方子矩阵都是零的矩阵称为**分块上三角矩阵**。
   - 分块三角矩阵的行列式为主对角子矩阵的行列式的积。

使用分块矩阵得到的推论：

1. $\begin{vmatrix}\boldsymbol I_m&\boldsymbol B\\\boldsymbol A&\boldsymbol I_n\end{vmatrix}=|\boldsymbol I_n-\boldsymbol A\boldsymbol B|=|\boldsymbol I_m-\boldsymbol B\boldsymbol A|$。初等变换化为分块三角矩阵可得。
2. $n+r(\boldsymbol A\boldsymbol B)\ge r(\boldsymbol A)+r(\boldsymbol B)$：
   - $\begin{pmatrix}\boldsymbol I_n&\boldsymbol 0\\\boldsymbol 0&\boldsymbol A\boldsymbol B\end{pmatrix}=\begin{pmatrix}\boldsymbol I_n&0\\\boldsymbol A&\boldsymbol A\boldsymbol B\end{pmatrix}=\begin{pmatrix}\boldsymbol I_n&-\boldsymbol B\\\boldsymbol A&\boldsymbol 0\end{pmatrix}=\begin{pmatrix}\boldsymbol B&\boldsymbol I_n\\\boldsymbol 0&\boldsymbol A\end{pmatrix}$。



## 3. 线性方程组

### 3.1 形式和定义

由若干个$n$元一次方程构成的方程组称为 $n$ 元**线性方程组**，其基本形式为

$\begin{cases}a_{11}x_1+...+a_{1n}x_n=b_1\\...\\a_{m1}x_n+...+a_{mn}x_n=b_m \end{cases}$，其中 $a_{ij}$ 为系数，$b_i$ 为常数，$x_i$ 为未知数。

记 $\boldsymbol A=\begin{pmatrix}a_{11}&a_{12}&\dots&a_{1n}\\ a_{21}&a_{22}&\dots&a_{2n}\\\vdots&\vdots&\ddots&\vdots\\a_{m1}&a_{m2}&\dots&a_{mn} \end{pmatrix},\boldsymbol x=\begin{pmatrix}{}x_{1}\\x_{2}\\\vdots\\x_n \end{pmatrix}\boldsymbol b=\begin{pmatrix}{}b_{1}\\b_{2}\\\vdots\\b_{m}\end{pmatrix}$，

则方程组可表示为 $\boldsymbol A\boldsymbol x=\boldsymbol b$，称 $\boldsymbol A$ 为系数矩阵，$\boldsymbol x$ 为未知向量，$\boldsymbol b$ 为右端向量。

1. **解向量**是代替未知向量使方程组成立的向量，解向量的集合称为方程组的解集。
2. 具有相同解集的两个方程组称为**同解**方程组，同解关系是等价关系。
3. 方程组的某一个解称为**特解**，所有解的集合称为**通解**。
4. 对方程组进行的下述三种变换称为**初等变换**：
   1. 把一个方程的倍数加到另一个方程上；
   2. 互换两个方程的位置；
   3. 用一个非零数乘以某个方程。
5. 常数项全为0的线性方程组称为**齐次线性方程组**，否则为非齐次线性方程组。
   - 非齐次线性方程组对应的齐次线性方程组的通解称为**齐次通解**。



矩阵相关定义：

1. 矩阵 $\boldsymbol B=(\boldsymbol A\;\boldsymbol b)$ 称为 $\boldsymbol A\boldsymbol x=\boldsymbol b$ 的**增广矩阵**。
2. 矩阵 $\boldsymbol J$ 称为**阶梯形矩阵**，若满足：
   1. $\boldsymbol J$ 的零行（元素全为0的行）都在下方；
   2. 非零行的第一个非0元称为**主元**；$\boldsymbol J$ 的主元的列坐标逐行严格递增。
3. 矩阵 $\boldsymbol J$ 称为**行简化阶梯形矩阵**，若满足：
   1. $\boldsymbol J$ 为阶梯形矩阵；
   2. $\boldsymbol J$ 的主元都是 1；
   3. $\boldsymbol J$ 的每个主元所在列的其余元素都是 0。
4. 线性方程组的初等变换对应矩阵的**行初等变换**：
   1. 把某一行的倍数加到另一行上；
   2. 互换两行的位置；
   3. 用一个非零数乘以某一行。
5. 增广矩阵的行简化阶梯形矩阵中，主元对应的未知量称为**主变量**，其他变量为**次变量**。



### 3.2 高斯消元法

求解方程组的过程，就是通过初等变换消元，逐个得到单一未知量值。以矩阵形式而言，就是通过行初等变换，将增广矩阵化为行简化阶梯形矩阵，观察矩阵得到解向量。这个方法称为**初等变换法**，也称**高斯消元法**。

**定理**：任一矩阵都可以经过一系列行初等变换，化为行简化阶梯形矩阵。

解的结构讨论：增广矩阵行初等变换化为行简化阶梯形矩阵后，可以观察矩阵获得解

1. 若系数矩阵部分的主元数少于增广矩阵的主元数，说明有方程$0=d\neq0$，此时无解。
2. 若所有变量都是主变量，此时方程组简化为$x_1=d_1,...,x_n=d_n$，得唯一解。
3. 若存在次变量，由于主变量和次变量可以按比例转换，有无穷多解。
   1. 不妨设主变量为 $x_1,...,x_r$，次变量为 $x_{r+1},...,x_n$，
   2. 方程组简化为 $\begin{cases}x_1+\sum_{i=r+1}^nk_{1i}x_i=d_1\\...\\x_r+\sum_{i=r+1}^nk_{ri}x_i=d_r\end{cases}$；
   3. 取主变量 $x_i=d_i,1\le i\le r$，次变量为 0，可得一个特解；
   4. 给次变量取值，并按方程组给主变量加上对应的值，可得无穷多个解。

**齐次通解**：上述的主变量和次变量的关系就是齐次通解

1. 简化后的方程组 $\begin{cases}x_1+\sum_{i=r+1}^nk_{1i}x_i=0\\...\\x_r+\sum_{i=r+1}^nk_{ri}x_i=0\end{cases}$；
2. 取某个次变量 $x_i=-1,r+1\le i\le n$，其他次变量为 0，主变量 $x_j=k_{ji}$，方程组成立；
3. 可得 $n-r$ 个特解，这些特解的任意线性组合就是齐次通解，
4. 齐次通解形式为 $\boldsymbol x=\sum_{i=r+1}^nk_i\boldsymbol x_i$，其中 $\boldsymbol x=\begin{pmatrix}x_1\\...\\x_r\\x_{r+1}\\...\\x_n\end{pmatrix}$，$\boldsymbol x_i=\begin{pmatrix}k_{1i}\\...\\k_{ri}\\0\\...\\0\end{pmatrix}-\boldsymbol e_{i}$。
   - $\boldsymbol e_i$表示第$i$位为1，其余位为0的标准向量。



### 3.3 解的结构

以向量空间的视角，可以给出线性方程组的一个总结。

$n$ 元线性方程组 $\boldsymbol A\boldsymbol x=\boldsymbol b$ 的可解性：

1. 无解：
   - 系数矩阵的行简化主元数少于增广矩阵，即 $r(\boldsymbol A)\lt r(\boldsymbol A,\boldsymbol b)$；
   - $\boldsymbol b$ 不能由 $\boldsymbol A$ 线性表示，$\boldsymbol b\notin\mathrm{span}\boldsymbol A$。
2. 唯一解：
   - 所有未知量都是系数矩阵的主变量，即$r(\boldsymbol A)=n$；
   - $\boldsymbol b$ 由 $\boldsymbol A$ 唯一地线性表示，即 $\boldsymbol A$ 线性无关且 $\boldsymbol b\in\mathrm{span}\boldsymbol A$。
3. 无穷多解：
   - 系数矩阵中存在次变量，即$r(\boldsymbol A)\lt n$且$r(\boldsymbol A)=r(\boldsymbol A,\boldsymbol b)$，主变量的数量即秩；
   - $\boldsymbol b$由$\boldsymbol A$不唯一地线性表示，即$\boldsymbol A$线性相关且$\boldsymbol b\in\mathrm{span}\boldsymbol A$。

$n$ 元齐次线性方程组 $\boldsymbol A\boldsymbol x=\boldsymbol 0$ 的解的结构：

1. $\boldsymbol A\boldsymbol x=\boldsymbol 0$ 的解空间 $W$ 是定义域 $K^n$ 的一个线性子空间。
2. 称 $W$ 的一个基为 $\boldsymbol A\boldsymbol x=\boldsymbol 0$ 的一个基础解系。
3. $\mathrm{dim}W=n-r(\boldsymbol A)$。
   - 由高斯消元法，$n-r$ 个次变量都可各自构造一个线性无关特解，构成一个基。

$n$ 元非齐次线性方程组 $\boldsymbol A\boldsymbol x=\boldsymbol b$ 的解的结构：

1. 设 $\boldsymbol A\boldsymbol x=\boldsymbol b$ 的一个特解为 $\boldsymbol\eta$，对应的齐次解空间为 $W$。
2. $\boldsymbol A\boldsymbol x=\boldsymbol b$ 的解空间 $U=\{\boldsymbol\eta+\boldsymbol x:\boldsymbol x\in W\}$。

称 $U$ 为线性子空间 $W$ 平移 $\boldsymbol\eta$ 得到的**仿射子空间**，或 $W$ 型的**线性流形**，$W$ 是流形的**方向子空间**。也称 $U$ 是模 $W$ 的**陪集**。



## 4. 线性映射

### 4.1 代数定义

#### 同态和同构

两个代数结构之间保持运算的映射称为**同态**；同态若是双射，称为**同构**。

线性空间 $V,W$，若存在 $\mathcal A:V\rightarrow W$，保持线性运算，即

1. $\forall x,y\in V$ 有 $\mathcal A(x+y)=\mathcal A(x)+\mathcal A(y)$；
2. $\forall x\in V,k\in F$ 有 $\mathcal A(kx)=k\mathcal A(x)$。

则 $\mathcal A$ 是 $V$ 到 $W$ 的一个**同态**，记为 $\mathrm{Hom}(V,W)$。此时称 $\mathcal A$ 为一个**线性映射**。

1. 映射0到0：$\mathcal A(0_V)=0_W$；
2. 单向维持线性相关性：$\boldsymbol a_1,\dots,\boldsymbol a_n\in V$线性相关，则$\boldsymbol A(\boldsymbol a_1),\dots,\boldsymbol A(\boldsymbol a_n)$线性相关；

若 $\mathcal A$ 是既是同态也是双射，称$\mathcal A$是$V$到$W$的**同构**，此时记$V\cong W$。

1. 维持线性相关性：$\boldsymbol a_1,\dots,\boldsymbol a_n\in V$线性相关当且仅当$\boldsymbol A(\boldsymbol a_1),\dots,\boldsymbol A(\boldsymbol a_n)$线性相关；
2. 映射基到基：$\boldsymbol e_1,\dots,\boldsymbol e_n$是$V$的基当且仅当$\boldsymbol A(\boldsymbol e_1),\dots,\boldsymbol A(\boldsymbol e_n)$为$W$的基。
3. 同构映射是双射，显然线性映射是同构当且仅当它是**可逆**的。

两个有限维线性空间同构的充要条件是它们维数相等。

**线性映射的运算**：

1. $+$：加法保持映射结果的加法，$(\mathcal A+\mathcal B)\boldsymbol v=\mathcal A\boldsymbol v+\mathcal B\boldsymbol v$。
2. $\cdot$：数乘保持映射结果的数乘，$(k\cdot\mathcal A)\boldsymbol v=k\cdot(\mathcal A\boldsymbol v)$。
3. $\circ$：乘法是映射的复合，$\mathcal A(\mathcal B\boldsymbol v)=(\mathcal A\circ\mathcal B)\boldsymbol v$。

于是$(\mathrm{Hom}(V,W),+,\cdot)$构成$F$上的线性空间，$(\mathrm{Hom}(V,V),+,\times)$构成含1环。



#### 线性变换

线性空间 $V$ 到 $V$ 自身的线性映射称为**线性变换**。

线性空间 $V$，$U$ 和 $W$ 是 $V$ 的线性子空间，$V=U\oplus W$，则 $\forall\boldsymbol a\in V$，存在唯一 $\boldsymbol a_1\in U,\boldsymbol a_2\in W$ 使得$\boldsymbol a=\boldsymbol a_1+\boldsymbol a_2$，称把 $\boldsymbol a$ 映射到 $\boldsymbol a_1$ 的线性映射为 $V$ 在 $U$ 上的**投影**，记为 $\mathcal P_U$。

1. $\mathcal P(\boldsymbol a)=\begin{cases}\boldsymbol a,\boldsymbol a\in U\\\boldsymbol 0,\boldsymbol a\in W\end{cases}$，于是$\mathcal P_U^2=\mathcal P_U$；
2. $\mathcal P_U\mathcal P_W=\mathcal 0$；
3. $\mathcal P_U+\mathcal P_W=\mathcal 1$。

若线性变换$\mathcal A^2=\mathcal A$，称$\mathcal A$为**幂等变换**；若线性变换$\mathcal A,\mathcal B$有$\mathcal A\mathcal B=\mathcal 0$，称$\mathcal A$和$\mathcal B$**正交**。

若线性变换$\mathcal A^l=\mathcal 0$，称$\mathcal A$为**幂零指数**为$l$的**幂零变换**。



#### 核与像

$\mathcal A\in\mathrm{Hom}(V,W)$，称$\{\boldsymbol a\in V:\mathcal A\boldsymbol a=\boldsymbol 0\}$为$\mathcal A$的**核**，记为$\mathrm{Ker}\mathcal A$；称$\mathcal A$的值域为$\mathcal A$的**像**，记为$\mathrm{Im}\mathcal A$；称$\dim\mathrm{Im}\mathcal A$为$\mathcal A$的**秩**，$\dim\mathrm{Ker}\mathcal A$为$\mathcal A$的**零度**。

1. $\mathrm{Ker}\mathcal A$是$V$的线性子空间；$\mathrm{Im}\mathcal A$是$W$的线性子空间。
2. $\mathrm{Ker}\mathcal A=\{\boldsymbol 0\}$当且仅当$\mathcal A$是单射；$\mathrm{Im}\mathcal A=W$当且仅当$\mathcal A$是满射。

**第一同构定理**：$V/\mathrm{Ker}\mathcal A\cong\mathrm{Im}\mathcal A$。

1. $\dim\mathrm{Ker}\mathcal A+\dim\mathrm{Im}\mathcal A=\dim V$；
2. $\mathcal A$是单射当且仅当$\mathcal A$是满射；
3. $\mathrm{Ker}\mathcal A\cap\mathrm{Im}\mathcal A=\{\boldsymbol 0\}$当且仅当$V=\mathrm{Ker}\mathcal A\oplus\mathrm{Im}\mathcal A$；
4. 若$\mathcal A$幂等，则$\mathcal A$是投影且有$V=\mathrm{Ker}\mathcal A\oplus\mathrm{Im}\mathcal A$。



#### 矩阵表示

线性空间$V$的基$\boldsymbol V=(\boldsymbol v_1,\dots,\boldsymbol v_n)$，$W$的基$\boldsymbol W=(\boldsymbol w_1,\dots,\boldsymbol w_m)$，则

1. $\forall\mathcal A\in\mathrm{Hom}(V,W)$，$\mathcal A\boldsymbol v_i$可以唯一地由$\boldsymbol W$线性表示，即$\mathcal A\boldsymbol v_i=\boldsymbol W\boldsymbol a_i$；
2. 存在与$\mathcal A$对应的唯一矩阵$\boldsymbol A=(\boldsymbol a_1,\dots,\boldsymbol a_n)$满足$\mathcal A\boldsymbol V=\boldsymbol W\boldsymbol A$。

称这样的矩阵$\boldsymbol A$是线性映射$\mathcal A$的矩阵。

1. $\mathcal A$到$\boldsymbol A$的映射是$\mathrm{Hom}(V,W)$到$\boldsymbol M_{m\times n}$的同构，于是$\dim\mathrm{Hom}(V,W)=\dim V\dim W$；
2. $\mathrm{rank}\mathcal A=\mathrm{rank}\boldsymbol A$。



线性映射矩阵和坐标变换的讨论：

1. 向量$\vec v$在$\boldsymbol V$的坐标为$\boldsymbol x=(x_1,\dots,x_n)$，$\mathcal A\vec v$在$\boldsymbol W$的坐标为$\boldsymbol y=(y_1,\dots,y_m)$；
2. $\vec v=\boldsymbol V\boldsymbol x,\mathcal A\vec v=\boldsymbol W\boldsymbol y$，即$\mathcal A\boldsymbol V\boldsymbol x=\boldsymbol W\boldsymbol y$；
3. 又$\mathcal A\boldsymbol V=\boldsymbol W\boldsymbol A$，代入得$\boldsymbol W\boldsymbol A\boldsymbol x=\boldsymbol W\boldsymbol y$；
4. $\boldsymbol W$可逆，故$\boldsymbol A\boldsymbol x=\boldsymbol y$。

线性变换在不同基下矩阵表示的讨论：

1. 基$\boldsymbol U=(\boldsymbol u_1,\boldsymbol u_2,\dots,\boldsymbol u_n)$，基$\boldsymbol V=(\boldsymbol v_1,\boldsymbol v_2,\dots,\boldsymbol v_n)$，过渡矩阵$\boldsymbol P$；
2. $\mathcal A$在$\boldsymbol U$的矩阵$\boldsymbol A=(\boldsymbol a_1,\boldsymbol a_2,\dots,\boldsymbol a_n)$，在$\boldsymbol V$的矩阵$\boldsymbol B=(\boldsymbol b_1,\boldsymbol b_2,\dots,\boldsymbol b_n)$；
3. 向量$\vec v$在$\boldsymbol U$下的坐标为$\boldsymbol x=(x_1,x_2,\dots,x_n)$，在$\boldsymbol V$下的坐标为$\boldsymbol y=(y_1,y_2,\dots,y_n)$；
4. 根据坐标变换规律，$\boldsymbol x=\boldsymbol P\boldsymbol y$，$\boldsymbol A\boldsymbol x=\boldsymbol P(\boldsymbol B\boldsymbol y)$，代入可得$\boldsymbol A\boldsymbol P\boldsymbol y=\boldsymbol P\boldsymbol B\boldsymbol y$；
5. 又$\boldsymbol P$为可逆矩阵，因此$\boldsymbol P^{-1}\boldsymbol A\boldsymbol P=\boldsymbol B$。



### 4.2 相似对角化

#### 相似定义

$\mathcal A\in\mathrm{Hom}(V,V)$在基$\boldsymbol a_1,\dots,\boldsymbol a_n$的矩阵为$\boldsymbol A$，在基$\boldsymbol b_1,\dots,\boldsymbol b_n$的矩阵为$\boldsymbol B$，基$\boldsymbol a_1,\dots,\boldsymbol a_n$到$\boldsymbol b_1,\dots,\boldsymbol b_n$的过渡矩阵为$\boldsymbol P$，则$\boldsymbol B=\boldsymbol P^{-1}\boldsymbol A\boldsymbol P$，称$\boldsymbol A$和$\boldsymbol B$相似，记为$\boldsymbol A\sim \boldsymbol B$。

若$\boldsymbol A\sim \boldsymbol B$，

1. $\mathrm{rank}\boldsymbol A=\mathrm{rank}\boldsymbol B$；
2. $|\boldsymbol A|=|\boldsymbol B|$；



#### 不变子空间

$\mathcal A\in\mathrm{Hom}(V,V)$，若$V$的线性子空间$W$满足$\forall\boldsymbol a\in W$有$\mathcal A\boldsymbol a\in W$，称$W$是$\mathcal A$的**不变子空间**。

1. $\{\boldsymbol 0\},V$都是$\mathcal A$的不变子空间，称为**平凡不变子空间**；
2. $\mathrm{Ker}\mathcal A,\mathrm{Im}\mathcal A$是$\mathcal A$的不变子空间；
3. $\mathcal A\mathcal B=\mathcal B\mathcal A$，则$\mathrm{Ker}\mathcal B,\mathrm{Im}B$也是$\mathcal A$的不变子空间。
4. $\mathcal A$在$W$上的**限制**$\mathcal A|W$（即把定义域限制在$W$上）是$W$上的线性变换。

若$W$是$\mathcal A$的不变子空间，$\boldsymbol a_1,\dots,\boldsymbol a_r$是$W$的基，则$\mathcal A$在基$\boldsymbol a_1,\dots,\boldsymbol a_r,\boldsymbol a_{r+1},\dots,\boldsymbol a_n$下的矩阵为

$$
\begin{pmatrix}a_{11}&\dots&a_{1r}&a_{1,r+1}&\dots&a_{1n}\\\vdots&&\vdots&\vdots&&\vdots\\a_{r1}&\dots&a_{rr}&a_{r,r+1}&\dots&a_{rn}\\0&\dots&0&a_{r+1,r+1}&\dots&a_{r+1,n}\\\vdots&&\vdots&\vdots&&\vdots\\0&\dots&0&a_{n,r+1}&\dots&a_{nn} \end{pmatrix}=\begin{pmatrix}\boldsymbol A_1&\boldsymbol A_2\\\boldsymbol 0&\boldsymbol A_3\end{pmatrix}\text{，}
$$

其中$\boldsymbol A_1$是$\mathcal A|W$在基$\boldsymbol a_1,\dots,\boldsymbol a_r$下的矩阵。

1. 若$V$可以分解为$\mathcal A$的不变子空间$W_1,\dots,W_s$的直和，$W_i$的基是$V$的基的子向量组，$\mathcal A|W_i$在各自基的矩阵为$\boldsymbol A_i$，则$\mathcal A$在整体基的矩阵可表示为分块对角矩阵$\mathrm{diag}(\boldsymbol A_1,\dots,\boldsymbol A_s)$。
2. 可以通过相似变换，将线性变换降维分解为多个不变子空间内的线性变换。

若$n$维线性空间$V$是线性变换$\mathcal A$的所有一维不变子空间的直和，此时$\mathcal A$可分解为$n$个数乘，对应矩阵为对角矩阵。



#### 特征子空间

$\mathcal A\in\mathrm{Hom}(V,V)$，若存在$\boldsymbol a\in V,\lambda\in F$满足$\mathcal A\boldsymbol a=\lambda\boldsymbol a$，称$\lambda$是$\mathcal A$的**特征值**，$\boldsymbol a$是$\mathcal A$属于$\lambda$的一个**特征向量**，$\mathcal A$属于$\lambda$的所有特征向量构成的集合$\{\boldsymbol a\in V:\mathcal A\boldsymbol a=\lambda\boldsymbol a\}$是$V$的不变子空间，称为**特征子空间**。

1. $\mathcal A$属于$\lambda$的特征子空间等于$\mathrm{Ker}(\mathcal A-\lambda\mathcal 1)$；
2. $\mathcal A$属于不同特征值的特征子空间的交为零空间；
   1. 不同特征子空间的基线性无关；
   2. 属于不同特征值的特征向量线性无关。

**特征多项式**：使用矩阵可以方便地计算特征向量。

1. $\boldsymbol A\boldsymbol x=\lambda\boldsymbol x$，于是$(\lambda\boldsymbol I-\boldsymbol A)\boldsymbol x=\boldsymbol 0$；
2. 称$\lambda\boldsymbol I-\boldsymbol A$为$\boldsymbol A$的**特征矩阵**，其行列式$|\lambda\boldsymbol I-\boldsymbol A|$为$\boldsymbol A$的**特征多项式**；
3. $|\lambda\boldsymbol I-\boldsymbol A|=0$称为$\boldsymbol A$的**特征方程**，根称为$\boldsymbol A$的**特征根**，$\boldsymbol A$的特征值一定是特征根；
4. 将特征值$\lambda_i$代入特征方程，其解集就是$\boldsymbol A$属于$\lambda_i$的特征子空间。

特征多项式的讨论：

$|\lambda\boldsymbol I-\boldsymbol A|=\begin{vmatrix}\lambda-a_{11}&-a_{12}&\dots&-a_{1n}\\-a_{21}&\lambda-a_{22}&\dots&-a_{a_2n}\\\vdots&\vdots&&\vdots\\-a_{n1}&-a_{n2}&\dots&\lambda-a_{nn} \end{vmatrix}=0$。

1. $|\lambda\boldsymbol I-\boldsymbol A|$是以$\lambda$为不定元的$n$次多项式；
2. $\lambda^n$系数为1，$\lambda^{n-1}$系数为$-\sum_{i=1}^na_{ii}$，常数项为$(-1)^n|\boldsymbol A|$；
3. $\lambda^{n-k}$系数为$(-1)^k$乘以$\boldsymbol A$的所有$k$阶主子式的和；
4. $|\lambda\boldsymbol I-\boldsymbol A|$有$n$个复根，它们的和为$\sum_{i=1}^na_{ii}$，积为$|\boldsymbol A|$。
5. 在复数域上，矩阵一定有$n$个特征值（含重数），在实数域上，矩阵未必有$n$个特征值。
6. $|\lambda I-\boldsymbol P^{-1}\boldsymbol A\boldsymbol P|=|\boldsymbol P^{-1}||\lambda\boldsymbol I-\boldsymbol A||\boldsymbol P|=|\lambda\boldsymbol I-\boldsymbol A|$，相似矩阵具有相同特征多项式。

**相似不变量总结**：

1. 相似矩阵具有相同的秩；
2. 相似矩阵具有相同的行列式值；
3. 相似矩阵具有相同的特征多项式和特征值；
4. 称方阵$\boldsymbol A$主对角线上元素之和为**迹**，记为$\mathrm{tr}\boldsymbol A$，相似矩阵具有相同的迹。



#### 对角化

特征子空间的讨论：

1. $\lambda$的特征子空间就是$(\lambda\boldsymbol I-\boldsymbol A)\boldsymbol x=\boldsymbol 0$的解，也就是$\lambda\boldsymbol I-\boldsymbol A$的核；
2. 由于$|\lambda\boldsymbol I-\boldsymbol A|=0$，特征子空间的维数大于等于1，称特征子空间的维数为$\lambda$的**几何重数**；
3. 称$\lambda$作为$|\lambda\boldsymbol I-\boldsymbol A|=0$的根的重数为$\lambda$的**代数重数**，$1\le$几何重数$\le$代数重数；
4. 可以发现特征子空间的直和未必是整个线性空间。

当$\mathcal A\in\mathrm{Hom}(V,V)$的特征子空间的直和是$V$，$V$可分解为$n$个一维不变子空间，线性变换可分解为$n$个数乘变换。在这$n$个一维子空间的基下，$\mathcal A$的矩阵是对角矩阵，此时称线性变换**可对角化**。

$n$维线性空间$V$上的线性变换$\mathcal A$可对角化的几个**充要条件**：

1. $\mathcal A$的所有特征子空间的直和为$V$。
2. $\mathcal A$的所有特征子空间维数和为$n$。
3. $\mathcal A$有$n$个线性无关的特征向量（以这些特征向量为基，$\mathcal A$的矩阵为对角矩阵）。
4. $\mathcal A$的每个特征值的几何重数等于代数重数。

常用充分条件：$\mathcal A$有$n$个不同特征值，则$\mathcal A$可对角化。



## 5. 双线性函数



### 5.1 双线性函数

#### 双线性函数

$V$是域$F$上的线性空间，若映射$f:V\times V\rightarrow F$满足，对任意$\boldsymbol a_1,\boldsymbol a_2,\boldsymbol b_1,\boldsymbol b_2,\boldsymbol a,\boldsymbol b\in V,k_1,k_2\in F$，满足

1. $f(k_1\boldsymbol a_1+k_2\boldsymbol a_2,\boldsymbol b)=k_1f(\boldsymbol a_1,\boldsymbol b)+k_2f(\boldsymbol a_2,\boldsymbol b)$；
2. $f(\boldsymbol a,k_1\boldsymbol b_1+k_2\boldsymbol b_2)=k_1f(\boldsymbol a,\boldsymbol b_1)+k_2f(\boldsymbol a,\boldsymbol b_2)$。

称$f$是一个**双线性函数**。

坐标和双线性函数值的讨论：

1. 取定基$\boldsymbol U=(\boldsymbol u_1,\boldsymbol u_2,\dots,\boldsymbol u_n)$；
2. 对任意$\boldsymbol\alpha,\boldsymbol\beta\in V$，坐标分别为$\boldsymbol x=(x_1,\dots,x_n)^T,\boldsymbol y=(y_1,\dots,y_n)^T$；
3. $f(\boldsymbol\alpha,\boldsymbol\beta)=f(\boldsymbol U\boldsymbol x,\boldsymbol U\boldsymbol y)=f(\sum_{i=1}^nx_i\boldsymbol u_i,\sum_{i=1}^ny_i\boldsymbol u_i)=\sum_{i=1}^n\sum_{j=1}^nx_iy_if(\boldsymbol u_i,\boldsymbol u_j)$；
4. $$
   f(\boldsymbol\alpha,\boldsymbol\beta)=\boldsymbol x^T\begin{pmatrix}f(\boldsymbol u_1,\boldsymbol u_1)&f(\boldsymbol u_1,\boldsymbol u_2)&\dots&f(\boldsymbol u_1,\boldsymbol u_n)\\f(\boldsymbol u_2,\boldsymbol u_1)&f(\boldsymbol u_2,\boldsymbol u_2)&\dots&f(\boldsymbol u_2,\boldsymbol u_n)\\\vdots&\vdots&&\vdots\\f(\boldsymbol u_n,\boldsymbol u_1)&f(\boldsymbol u_n,\boldsymbol u_2)&\dots&f(\boldsymbol u_n,\boldsymbol u_n)\end{pmatrix}\boldsymbol y\text{。}
   $$



#### 度量矩阵

称矩阵$\boldsymbol A=(f(\boldsymbol u_i,\boldsymbol u_j))_{n\times n}$为$f$的**度量矩阵**。

1. $f$ 和基唯一确定一个度量矩阵；
2. $\boldsymbol A,\boldsymbol B\in\boldsymbol M_n$，若对任意$\boldsymbol x,\boldsymbol y\in V$有$\boldsymbol x^T\boldsymbol A\boldsymbol y=\boldsymbol x^T\boldsymbol B\boldsymbol y$，则$\boldsymbol A=\boldsymbol B$。

左根和右根的讨论：

1. $\{\boldsymbol a\in V:f(\boldsymbol a,\boldsymbol b)=0,\forall\boldsymbol b\in V\}$称为$f$的**左根**，它是$\boldsymbol x^T\boldsymbol A=\boldsymbol 0$的解；
2. $\{\boldsymbol b\in V:f(\boldsymbol a,\boldsymbol b),\forall\boldsymbol a\in V\}$称为$f$的**右根**，它是$\boldsymbol A\boldsymbol y=\boldsymbol 0$的解；
3. $\boldsymbol x^T\boldsymbol A=\boldsymbol 0$可转置转化为$\boldsymbol A^T\boldsymbol x=\boldsymbol 0$；
4. 显然，当$\boldsymbol A$可逆，左根和右根都是$\{\boldsymbol 0\}$。

若$f$的左根和右根都是$\{\boldsymbol 0\}$，称$f$是**非退化**的，反之称$f$是**退化**的。



度量矩阵和坐标变换的讨论：

1. 基$\boldsymbol U=(\boldsymbol u_1,\boldsymbol u_2,\dots,\boldsymbol u_n)$，基$\boldsymbol V=(\boldsymbol v_1,\boldsymbol v_2,\dots,\boldsymbol v_n)$，过渡矩阵$\boldsymbol P$；

2. $f$在$\boldsymbol U$的度量矩阵$\boldsymbol A$，在$\boldsymbol V$的度量矩阵$\boldsymbol B$；

3. 向量$\boldsymbol\alpha$在$\boldsymbol U$下的坐标为$\boldsymbol x=(x_1,x_2,\dots,x_n)$，在$\boldsymbol V$下的坐标为$\boldsymbol P^{-1}\boldsymbol x$；

   向量$\boldsymbol\beta$在$\boldsymbol U$下的坐标为$\boldsymbol y=(y_1,y_2,\dots,y_n)$，在$\boldsymbol V$下的坐标为$\boldsymbol P^{-1}\boldsymbol y$；

4. $f(\boldsymbol\alpha,\boldsymbol\beta)=\boldsymbol x^T\boldsymbol A\boldsymbol y=(\boldsymbol P^{-1}\boldsymbol x)^T\boldsymbol B(\boldsymbol P^{-1}\boldsymbol y)=\boldsymbol x^T(\boldsymbol P^T)^{-1}\boldsymbol B\boldsymbol P^{-1}\boldsymbol y$；

5. $\boldsymbol P$可逆，$\boldsymbol A=(\boldsymbol P^T)^{-1}\boldsymbol B\boldsymbol P^{-1}$，于是$\boldsymbol P^T\boldsymbol A\boldsymbol P=\boldsymbol B$。



#### 合同变换

方阵$\boldsymbol A,\boldsymbol B$，若存在同阶可逆方阵$\boldsymbol P$满足$\boldsymbol B=\boldsymbol P^T\boldsymbol A\boldsymbol P$，称$\boldsymbol A$**合同**$\boldsymbol B$，记为$\boldsymbol A\simeq \boldsymbol B$。

1. 合同矩阵是相同双线性函数在不同基下的度量矩阵。
2. 合同矩阵具有相同的秩。



双线性函数的**对称**和**反对称**：

1. 双线性函数$f$，若$\forall\boldsymbol a,\boldsymbol b\in V$，满足$f(\boldsymbol a,\boldsymbol b)=f(\boldsymbol b,\boldsymbol a)$，称$f$是**对称**的；
2. 双线性函数$f$，若$\forall\boldsymbol a,\boldsymbol b\in V$，满足$f(\boldsymbol a,\boldsymbol b)=-f(\boldsymbol b,\boldsymbol a)$，称$f$是**反对称**的；
3. 对称双线性函数的度量矩阵是对称的，反对称双线性函数的度量矩阵是反对称的。

对称矩阵简化的讨论：

1. 若$f=0$，则度量矩阵为零矩阵；
2. 给定一组基$\boldsymbol u_1,\boldsymbol u_2,\dots,\boldsymbol u_n$，假设对前$r$个向量有$f(\boldsymbol u_i,\boldsymbol u_i)\ne0$；
3. $f(\boldsymbol u_1,\boldsymbol u_1)\ne0$，对其余$n-1$个向量，令$0=f(\boldsymbol u_1,\boldsymbol u_i+k_i\boldsymbol u_1)$，可得$k_i=-\frac{f(\boldsymbol u_1,\boldsymbol u_i)}{f(\boldsymbol u_1,\boldsymbol u_1)}$；
4. 设基为$\boldsymbol u_1,\boldsymbol u_2+k_2\boldsymbol u_1,\dots,\boldsymbol u_n+k_n\boldsymbol u_n$，则对任意$2\le i\le n$，$f(\boldsymbol u_1,\boldsymbol u_i+k_i\boldsymbol u_i)=0$；
5. 此时矩阵已经化为$(1,1)$位置为1，首行首列其余元素为0的矩阵；
6. 对$\boldsymbol u_2+k_2\boldsymbol u_1$开始的$n-1$个向量递归地重复上述过程，最终度量矩阵会化简为对角矩阵。

**定理**：域上$n$维线性空间$V$上的对称双线性函数$f$，存在$V$的基使得$f$的度量矩阵为对角矩阵。

域上$n$阶对称矩阵$\boldsymbol A$能合同于一个对角矩阵，这个对角矩阵称为$\boldsymbol A$的**合同标准形**。

**定理**：$n$阶对称矩阵$\boldsymbol A_1,\boldsymbol A_2$，$m$阶对称矩阵$\boldsymbol B_1,\boldsymbol B_2$，若$\begin{pmatrix}\boldsymbol A_1&\boldsymbol 0\\\boldsymbol 0&\boldsymbol B_1\end{pmatrix}\simeq\begin{pmatrix}\boldsymbol A_2&\boldsymbol 0\\\boldsymbol 0&\boldsymbol B_2\end{pmatrix}$且$\boldsymbol A_1\simeq\boldsymbol A_2$，则$\boldsymbol B_1\simeq\boldsymbol B_2$。



反对称矩阵简化的讨论：

1. 双线性函数$f$是反对称的，当且仅当$\forall \boldsymbol a\in V$有$f(\boldsymbol a,\boldsymbol a)=0$；（$f(\boldsymbol a,\boldsymbol a)=-f(\boldsymbol a,\boldsymbol a)$）
2. 类似对称矩阵，可以简化度量矩阵为

   $$
   \mathrm{diag}(\begin{pmatrix}0&1\\-1&0\end{pmatrix},\dots,\begin{pmatrix}0&1\\-1&0\end{pmatrix},0,\dots,0)\text{。}
   $$
3. 这样的分块对角矩阵称为反对称矩阵的**合同标准形**。
4. 域上反对称矩阵的秩是偶数。



设$f$是域上线性空间$V$的对称或反对称双线性函数，$W$是$V$的线性子空间，称$\{\boldsymbol a\in V:f(\boldsymbol a,\boldsymbol b)=0,\forall \boldsymbol b\in W\}$是$W$关于$f$的**正交补空间**。



### 5.2 二次型

#### 二次型

若双线性函数$f$的两个自变量都为$\boldsymbol x=(x_1,x_2,\dots,x_n)$，则函数可写成$f(\boldsymbol x)=\sum_{i=1}^n\sum_{j=1}^na_{ij}x_ix_j$的二次齐次多项式形式，称这样的多项式为**二次型**。

1. 若$f$的度量矩阵为$\boldsymbol A$，记二次型为$\boldsymbol x^T\boldsymbol A\boldsymbol x$；
2. 同一双线性函数在不同基上对应合同的矩阵$\boldsymbol A,\boldsymbol B$和二次型，称两个二次型等价，记为$\boldsymbol x^T\boldsymbol A\boldsymbol x\cong\boldsymbol y^T\boldsymbol B\boldsymbol y$；
3. 二次型一定对称，可合同对角化为$f(\boldsymbol y)=\sum_{i=1}^nd_iy_i^2$，称为二次型的**标准形**。

**规范形**：

1. 实二次型可简化为$f(\boldsymbol z)=z_1^2+\dots+z_p^2-z_{p+1}^2-\dots-z_r^2$，称为**实二次型的规范形**。
   1. 规范形中的正项数称为**正惯性指数**，负项数称为**负惯性指数**。
   2. 实二次型的规范形唯一；
   3. 等价的实二次型具有相同的规范形，即相同的秩和正负惯性指数。
2. 复二次型可简化为$f(\boldsymbol z)=\sum_{i=1}^nz_i^2$，称为**复二次型的规范形**。
   1. 复二次型的规范形唯一；
   2. 等价的复二次型具有相同的规范形，即相同的秩。



#### 正定性

若实二次型$\boldsymbol x^T\boldsymbol A\boldsymbol x$满足$\forall\boldsymbol x\in\mathbb R^n$有$\boldsymbol x^T\boldsymbol A\boldsymbol x\gt0$，称$\boldsymbol x^T\boldsymbol A\boldsymbol x$为**正定**的，$\boldsymbol A$为**正定矩阵**。

1. $n$元实二次型正定当且仅当其正惯性指数为$n$。
2. 正定矩阵$\boldsymbol A$合同于$\boldsymbol I$；
3. 矩阵正定当且仅当其任意$k$阶顺序主子式大于0。

若实二次型$\boldsymbol x^T\boldsymbol A\boldsymbol x$满足$\forall\boldsymbol x\in\mathbb R^n$有$\boldsymbol x^T\boldsymbol A\boldsymbol x\ge0$，称$\boldsymbol x^T\boldsymbol A\boldsymbol x$为**半正定**的，$\boldsymbol A$为**半正定矩阵**。

1. $n$元实二次型正定当且仅当其正惯性指数等于它的秩。
2. 正定矩阵$\boldsymbol A$合同于$\mathrm{diag}(\boldsymbol I,\boldsymbol O)$；
3. 矩阵半正定，则其任意$k$阶顺序主子式大于等于0。



若对称双线性函数$f$的度量矩阵是正定的，则称$f$是正定的。

称$\mathbb R$上线性空间$V$的正定对称双线性函数是$V$上的一个**内积**。
