---
title: "高等代数 · 矩阵"
description: "梳理矩阵乘法、可逆性与相抵，并用分块矩阵处理复杂运算。"
date: 2026-10-26
category: math
tags: ["高等代数","矩阵","行列式"]
topic: "高等代数"
topicSlug: "advanced-algebra"
order: 2
slug: algebra-matrices
---

## 3.1 代数结构

### 形式定义

由$mn$个数排成$m$行$n$列的数表，称为$m\times n$矩阵，这$mn$个数称为矩阵的元素。

$$
\boldsymbol A=\begin{pmatrix}a_{11}&a_{12}&...&a_{1n}\\ a_{21}&a_{22}&...&a_{2n}\\  ...&...&&...\\a_{m1}&a_{m2}&...&a_{mn} \end{pmatrix}
$$

1. 通常表示为$\boldsymbol A=(a_{ij})_{m\times n}$，也可记为$\boldsymbol A_{m\times n}$。
2. 将$\boldsymbol A=(a_{ij})_{m\times n}$的行列互换得到的矩阵$(a_{ji})_{n\times m}$称为$\boldsymbol A$的**转置**，记为$\boldsymbol A^T$。

若矩阵$\boldsymbol A,\boldsymbol B$的行数相等，列数相等，且对应位置元素相等，则称$\boldsymbol A$和$\boldsymbol B$相等，记为$\boldsymbol A=\boldsymbol B$。

常用矩阵定义：

1. $n\times n$矩阵称为$n$阶矩阵，或$n$阶方阵。
2. 元素全为0的矩阵称为**零矩阵**，记为$\boldsymbol 0$。
3. 主对角线以外的元素全为0的方阵称为**对角矩阵**。
   1. 主对角元为$d_1,\dots,d_n$的对角矩阵记为$\mathrm{diag}(d_1,\dots,d_n)$。
   2. 主对角线元素全为$1$的对角矩阵称为**单位矩阵**，记为$\boldsymbol I$。
   3. 主对角线元素全为$k$的对角矩阵称为**数量矩阵**，记为$k\boldsymbol I$。
4. 只有第$i$行$j$列元素为1，其余元素为0的矩阵称为**基本矩阵**，记为$\boldsymbol E_{ij}$。
5. 若矩阵$\boldsymbol A$满足$\boldsymbol A^T=\boldsymbol A$，称$\boldsymbol A$为**对称矩阵**。
   - 对称矩阵$\boldsymbol A,\boldsymbol B$的积$\boldsymbol A\boldsymbol B$是对称矩阵，当且仅当$\boldsymbol A\boldsymbol B=(\boldsymbol A\boldsymbol B)^T$=$\boldsymbol B^T\boldsymbol A^T=\boldsymbol B\boldsymbol A$。
6. 若矩阵$\boldsymbol A$满足$\boldsymbol A^T=-\boldsymbol A$，称$\boldsymbol A$为**反对称矩阵**。
   - 数域$K$上奇数阶反对称矩阵的行列式为0。



### 线性运算

数域$K$上的矩阵可表示为向量组，矩阵的线性运算相当于对每一个构成向量进行线性运算。

1. **矩阵加法**：$\boldsymbol A=(a_{ij})_{m\times n},\boldsymbol B=(b_{ij})_{m\times n}$，则$\boldsymbol C=(a_{ij}+b_{ij})_{m\times n}$称为$\boldsymbol A$与$\boldsymbol B$的**和**，记为$\boldsymbol C=\boldsymbol A+\boldsymbol B$。
2. **矩阵数乘**：$\boldsymbol A=(a_{ij})_{m\times n}$，则$\boldsymbol C=(ka_{ij})_{m\times n}$称为$k$和$\boldsymbol A$的**数量乘积**，记为$\boldsymbol C=k\boldsymbol A$。

于是$K,K^{m\times n}$以及矩阵加法、矩阵数乘满足线性空间的规定：

1. $(K^{m\times n},+)$构成交换群，即满足加法交换律、结合律，有零元$\boldsymbol 0$和加法逆元。
2. 矩阵和标量构成标量乘法，有标量单位元和标乘结合律。
3. 标量乘法和矩阵加法满足矩阵分配律和标量分配律。

$K^{m\times n}$是$K$上的线性空间。



## 3.2 矩阵乘法

### 定义

线性组合是复合加法和数乘的重要向量运算，由线性组合可以延伸出矩阵乘法。

1. $\boldsymbol A\boldsymbol x=\boldsymbol b$，表示$\boldsymbol A$的列向量组以$\boldsymbol x$的每维坐标为系数的线性组合是$\boldsymbol b$；
   - 系数矩阵是线性映射$\boldsymbol A:K^n\rightarrow K^m$；
2. $\boldsymbol A\boldsymbol X=\boldsymbol B$，表示对$\boldsymbol X$的每个第$i$列向量$\boldsymbol x_i$和$\boldsymbol B$的第$i$列向量$\boldsymbol b_i$，有$\boldsymbol A\boldsymbol x_i=\boldsymbol b_i$。
3. $\boldsymbol A\boldsymbol B=\boldsymbol C$：
   - $\boldsymbol A$的列数等于$\boldsymbol B$的行数，这样的两个矩阵才能相乘；
   - $\boldsymbol C$的行数等于$\boldsymbol A$的行数，$\boldsymbol C$的列数等于$\boldsymbol B$的列数；
   - 系数矩阵是线性映射$\boldsymbol A:K^{n\times p}\rightarrow K^{m\times p}$；
   - 数值计算可得$\boldsymbol C$的第$i$行$j$列元素$c_{ij}$等于$\boldsymbol A$的第$i$行向量和$\boldsymbol B$的第$j$列向量的内积。
4. 用线性组合可以证明$(\boldsymbol A\boldsymbol B)\boldsymbol C=\boldsymbol A(\boldsymbol B\boldsymbol C)$，因此$\boldsymbol A\boldsymbol B$相当于$\boldsymbol A$和$\boldsymbol B$的**复合映射**。

至此，我们收获了线性映射、线性组合、数值计算的一个统一。

**矩阵乘法**：

1. 设矩阵$\boldsymbol A=(a_{ij})_{m\times n},\boldsymbol B=(b_{ij})_{n\times p},\boldsymbol C=(c_{ij})_{m\times p}$；
2. 若$c_{ij}=\sum_{k=1}^na_{ik}b_{kj}$，称$\boldsymbol C$为$\boldsymbol A$和$\boldsymbol B$的乘积，记为$\boldsymbol C=\boldsymbol A\boldsymbol B$。



### 性质

**矩阵乘法的规律**：

1. 结合律：$(\boldsymbol A\boldsymbol B)\boldsymbol C=\boldsymbol A(\boldsymbol B\boldsymbol C)$。
2. 分配律：$(\boldsymbol A+\boldsymbol B)\boldsymbol C=\boldsymbol A\boldsymbol C+\boldsymbol B\boldsymbol C,\boldsymbol A(\boldsymbol B+\boldsymbol C)=\boldsymbol A\boldsymbol B+\boldsymbol A\boldsymbol C$。
3. 不满足交换律，$\boldsymbol A\boldsymbol B$可能不等于$\boldsymbol B\boldsymbol A$。
4. 不满足消去律，$\boldsymbol A\boldsymbol C=\boldsymbol B\boldsymbol C$不能推出$\boldsymbol A=\boldsymbol B$。
   - $\boldsymbol A\boldsymbol X=\boldsymbol B\boldsymbol X$说明$\boldsymbol A$和$\boldsymbol B$作为映射的交集非空，但不代表两个映射相同。
5. 矩阵乘法和数乘：$k(\boldsymbol A\boldsymbol B)=(k\boldsymbol A)\boldsymbol B=\boldsymbol A(k\boldsymbol B)$。
6. 矩阵乘法和转置：$(\boldsymbol A\boldsymbol B)^T=\boldsymbol B^T\boldsymbol A^T$。

$(\boldsymbol M_{m\times n},+,\cdot)$构成含1环。

矩阵乘法的计算性质：

上三角矩阵$\boldsymbol A,\boldsymbol B$的积仍是上三角矩阵，且$\boldsymbol A\boldsymbol B$的主对角元为$\boldsymbol A,\boldsymbol B$对应位置对角元的积。



### 秩和行列式

矩阵乘法和秩的讨论：

1. $\boldsymbol A\boldsymbol X=\boldsymbol B$中，$\boldsymbol B$的每个列向量都是$\boldsymbol A$的列向量组的线性表示，于是$r(\boldsymbol B)\le r(\boldsymbol A)$；
2. $r(\boldsymbol B)=r(\boldsymbol B^T)$，而$r(\boldsymbol B^T)\le r(\boldsymbol X^T)=r(\boldsymbol X)$，于是$r(\boldsymbol B)\le r(\boldsymbol X)$；
3. 综上，$r(\boldsymbol B)\le\mathrm{min}\{r(\boldsymbol A),r(\boldsymbol X)\}$。

矩阵乘法和行列式的讨论：

1. $n$阶方阵$\boldsymbol A,\boldsymbol B$，$|\boldsymbol A||\boldsymbol B|=\begin{vmatrix}\boldsymbol A&\boldsymbol 0\\\boldsymbol -\boldsymbol I&\boldsymbol B\end{vmatrix}=\begin{vmatrix}\boldsymbol 0&\boldsymbol A\boldsymbol B\\-\boldsymbol I&\boldsymbol B\end{vmatrix}$；
3. 由Laplace定理$\begin{vmatrix}\boldsymbol 0&\boldsymbol A\boldsymbol B\\-\boldsymbol I&\boldsymbol B\end{vmatrix}=|\boldsymbol A\boldsymbol B|$，于是有$|\boldsymbol A\boldsymbol B|=|\boldsymbol A||\boldsymbol B|$。

**矩阵乘法的秩和行列式规律**：

1. $\boldsymbol A\boldsymbol B=\boldsymbol C$，有$r(\boldsymbol C)\le\mathrm{min}\{r(\boldsymbol A),r(\boldsymbol B)\}$；
2. $n$阶方阵$\boldsymbol A,\boldsymbol B$，有$|\boldsymbol A\boldsymbol B|=|\boldsymbol A||\boldsymbol B|$；
3. 矩阵$\boldsymbol A_{m\times n},\boldsymbol B_{n\times m}$，
   1. $m\gt n$，则$r(\boldsymbol A\boldsymbol B)\lt m$，于是$|\boldsymbol A\boldsymbol B|=0$；
   2. $m\le n$，$|\boldsymbol A\boldsymbol B|$为所有$\boldsymbol A$的$m$阶子式和$\boldsymbol B$的$m$阶子式的乘积之和。
   3. $r\le n$，$\boldsymbol A\boldsymbol B$的任意$r$阶子式是所有$\boldsymbol A$的$r$阶子式和$\boldsymbol B$的$r$阶子式的乘积之和。



## 3.3 可逆矩阵

### 定义

矩阵可逆的讨论：

1. 如果一个映射可逆，那么这个映射是双射。
2. 矩阵$\boldsymbol A_{m\times n}$是以$K^n$为定义域，$K^m$为陪域的映射，$\boldsymbol A$可逆，则$\boldsymbol A$是双射；
3. $\boldsymbol A$是单射，因此$\boldsymbol A$的列向量组线性无关，$\boldsymbol A$的列秩为$n$；
4. $\boldsymbol A$是满射，因此$\boldsymbol A$张成$K^m$，$\boldsymbol A$的行秩为$m$；
5. 由于矩阵的行秩和列秩相等，$m=n$，$\boldsymbol A$是满秩方阵。
6. $\boldsymbol A$可逆，则对任意$\boldsymbol x$，有$\boldsymbol A\boldsymbol A^{-1}\boldsymbol x=\boldsymbol A^{-1}\boldsymbol A\boldsymbol x=\boldsymbol x$，于是$\boldsymbol A\boldsymbol A^{-1}=\boldsymbol A^{-1}\boldsymbol A=\boldsymbol I$。

一些额外讨论：

1. $K^n$的子空间到$K^m$的子空间的线性映射也可以是双射，$n\ne m$；
2. 然而，这样的双射对应的矩阵不是可逆映射，因为矩阵的定义域是整个$K^n$；
3. 此时，两个子空间的维数$r$相同，如果仅以这$r$维搭建矩阵，可得$r$阶可逆矩阵。

**可逆矩阵**：

矩阵$\boldsymbol A$，若存在矩阵$\boldsymbol A^{-1}$使得$\boldsymbol A\boldsymbol A^{-1}=\boldsymbol A^{-1}\boldsymbol A=\boldsymbol I$，称$\boldsymbol A$**可逆**，$\boldsymbol A^{-1}$为$\boldsymbol A$的**逆矩阵**。

1. $\boldsymbol A$可逆当且仅当$\boldsymbol A$是满秩方阵。
2. 若$\boldsymbol A$可逆，则$\boldsymbol A$的逆矩阵$\boldsymbol A^{-1}$唯一，且$(\boldsymbol A^{-1})^{-1}=\boldsymbol A$。
3. $(\boldsymbol A\boldsymbol B)^{-1}=\boldsymbol B^{-1}\boldsymbol A^{-1}$，$(\boldsymbol A_1\boldsymbol A_2\dots\boldsymbol A_s)^{-1}=\boldsymbol A_s^{-1}\dots\boldsymbol A_2^{-1}\boldsymbol A_1^{-1}$。
4. 若$\boldsymbol A$可逆，则$\boldsymbol A^T$可逆，$(\boldsymbol A^T)^{-1}=(\boldsymbol A^{-1})^T$。



### 初等矩阵

由单位矩阵经过一次初等变换得到的矩阵称为**初等矩阵**。

1. 矩阵做一次初等行变换，相当于左乘一个对应的初等矩阵；
2. 矩阵做一次初等列变换，相当于右乘一个对应的初等矩阵。

初等矩阵和可逆矩阵的关系：

1. 初等矩阵是满秩方阵，因此是可逆矩阵；
2. 若干个初等矩阵的乘积是可逆矩阵；
3. 矩阵可逆，则它可以通过行初等变换化为单位矩阵，即左乘一系列行初等矩阵；
4. 可逆矩阵可表示为一系列行初等矩阵的乘积。
5. 初等变换不改变矩阵的秩，因此可逆矩阵乘以一个矩阵，也不改变矩阵的秩。



### 求逆

矩阵求逆的讨论（克莱默法则）：

1. 求$\boldsymbol A$的逆矩阵，等价于解$\boldsymbol A\boldsymbol X=\boldsymbol I$；
2. $\boldsymbol A$是$n\times n$矩阵，因此可以使用克莱默法则计算每一个解向量；
3. 设$\boldsymbol e_{i}$表示第$i$位为1的列单位向量，$\boldsymbol B_{ij}$为把$\boldsymbol A$的第$j$个列向量替换为$\boldsymbol e_i$的矩阵；
4. $\boldsymbol X$的第$i$个列向量为$(\frac{|\boldsymbol B_{i1}|}{|\boldsymbol A|},\dots,\frac{|\boldsymbol B_{in}|}{|\boldsymbol A|})$，$\boldsymbol X=(\frac{|\boldsymbol B_{ij}|}{|\boldsymbol A|})_{n\times n}^T$；
5. 注意到$|\boldsymbol B_{ij}|$就是$\boldsymbol A$的$i$行$j$列元素的**代数余子式**$A_{ij}$，$\boldsymbol X=\frac1{|\boldsymbol A|}(A_{ij})_{n\times n}^T$。

矩阵求逆的讨论（初等变换）：

1. 求$\boldsymbol A$的逆矩阵，等价于解$\boldsymbol A\boldsymbol X=\boldsymbol I$；
2. 两边左乘逆矩阵有$\boldsymbol A^{-1}\boldsymbol A\boldsymbol X=\boldsymbol X=\boldsymbol A^{-1}\boldsymbol I$；
3. $\boldsymbol A^{-1}$可分解成一系列初等行变换，左乘$\boldsymbol A^{-1}$就是进行了这一系列初等行变换；
4. $\boldsymbol A$进行这一系列初等行变换得到$\boldsymbol I$，$\boldsymbol I$进行这一系列初等行变换得到$\boldsymbol A^{-1}$；
5. 增广矩阵$(\boldsymbol A,\boldsymbol I)$化为行简化阶梯形矩阵后，右端矩阵就是$\boldsymbol A^{-1}$。

**伴随矩阵**：

给定方阵$\boldsymbol A$，把$\boldsymbol A$的$(i,j)$位代数余子式$A_{ij}$，矩阵$(A_{ij})_{n\times n}^T$称为$\boldsymbol A$的**伴随矩阵**，记为$\boldsymbol A^*$。

1. $\boldsymbol A\boldsymbol A^*=|\boldsymbol A|\boldsymbol I$；
2. $\boldsymbol A^{-1}=\frac1{|\boldsymbol A|}\boldsymbol A^*$。

**矩阵求逆**：

1. 先计算伴随矩阵，然后使用$\boldsymbol A^{-1}=\frac1{|\boldsymbol A|}\boldsymbol A^*$计算逆矩阵。
2. 写出增广矩阵$(\boldsymbol A,\boldsymbol I)$，化为行简化阶梯形矩阵，右端矩阵就是$\boldsymbol A^{-1}$。



### 矩阵相抵

数域$K$上的$s\times n$矩阵$\boldsymbol A,\boldsymbol B$，若$\boldsymbol A$经一系列初等变换能化为$\boldsymbol B$，称$\boldsymbol A$和$\boldsymbol B$是**相抵**的。

1. $\boldsymbol A$和$\boldsymbol B$相抵，则存在可逆矩阵$\boldsymbol P,\boldsymbol Q$，使$\boldsymbol P\boldsymbol A\boldsymbol Q=\boldsymbol B$。
2. 秩为$r$的非零矩阵一定相抵于$\begin{pmatrix}\boldsymbol I_r&\boldsymbol 0\\\boldsymbol 0&\boldsymbol 0\end{pmatrix}$，称其为矩阵的**相抵标准形**。
3. 两个矩阵相抵当且仅当它们的秩相等。



## 3.4 矩阵分块

矩阵的子式也称为矩阵的**子矩阵**，若通过将矩阵的行分为$m$组，列分为$n$组，可将矩阵视为$m\times n$个子矩阵构成的矩阵，这称为**矩阵分块**。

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
