---
title: "多维微积分"
description: "从偏导数和全微分到反函数与隐函数定理，再到曲线积分、曲面积分和向量场。"
date: 2026-12-07
category: math
tags: ["偏导数", "全微分", "隐函数定理", "梯度", "散度", "旋度"]
topic: "本科"
topicSlug: "undergraduate"
order: 8
slug: math-multivariable-calculus
---

## 1. 偏导数和全微分

### 1.1 偏导数

$f:\mathbb R^n\rightarrow\mathbb R$在$P(x_1,...,x_n)$的$\delta$邻域内有定义，若$\lim_{\Delta x_i\rightarrow0} \frac{f(P+\Delta x_i) - f(P)}{\Delta x_i},i=1,...,n$存在，称其为$f$在点$P$处对$x_i$的**偏导数**$f'_i(P)$，记为$\frac{\partial f}{\partial x_i}$。

1. 若$f$在点$P$处对每个自变量的偏导数都存在，称$f$在点$P$处**可偏导**。
2. 若$f$在开区域$G$中的每一点可偏导，称$f$在$G$上可偏导。

若$f$的偏导数可以继续求偏导，则有二阶偏导数$f''_{ij}$，其中$i,j=1,...,n$，记为$\frac{\partial^2 f}{\partial x_i^2},\frac{\partial^2 f}{\partial x_i\partial x_j}$。

1. 若二阶混合偏导数$f''_{ij},f''_{ji}$在$P$处都**连续**，则两者相等。
2. 若$f\in C^k$，则$f^{(k)}$与求导次序无关，仅取决于变量的求导次数。

可偏导和连续性：

1. 连续不一定可偏导；
2. 可偏导不一定连续：可偏导仅反映了自变量变化方向的连续性；
3. $f$在$N_\delta(P)$可偏导，且所有偏导数在$N_\delta(P)$有界，则$f$在$P$处连续。
   - $N_\delta(P)$内$f$的总变化量可拆分为各自变量变化量的线性组合，即**可微**。



### 1.2 全微分

$f:\mathbb R^n\rightarrow\mathbb R$在点$P$的某邻域内有定义，

1. 自变量$\boldsymbol x$的增量表示为$\Delta\boldsymbol x=(\Delta x_1,...,\Delta x_2)$，增量长度$\rho=|\Delta\boldsymbol x|$。

2. $\rho\rightarrow0_+$时，若$f$在点$P$的全增量可表示为$\Delta f=\boldsymbol a\cdot\Delta\boldsymbol x+o(\rho)$，

   其中$\boldsymbol a=(a_1,...,a_n)$仅与点$P$有关而与增量$\Delta\boldsymbol x$无关，称$f$在点$P$处**可微**。

3. $\boldsymbol a\cdot\Delta\boldsymbol x$称为$f$在$P$处的**全微分**，记为$\mathrm df=\boldsymbol a\cdot\Delta\boldsymbol x$。

4. $f$在$P$处可微，则$f$在$P$处**连续且可偏导**，$a_i=f'_i=\frac{\partial f}{\partial x_i}$。



可微的蕴含概念：

1. $f$在$P$的某邻域可偏导，且偏导数在$P$连续，则称$f$在$P$**连续可微**，此时$f$在$P$可微。

2. 若$f$在开区域$G$上每一点都连续可微，则称函数$f$在$G$上连续可微。

3. 若$\mathrm dz$可微，称$f$二阶可微，称$dz$的全微分是$f$的二阶微分，记为$\mathrm d^2 z$。

4. 若$\mathrm d^{n-1} z$可微，则称$f$是$n$阶可微的，称$\mathrm d^{n-1}$的全微分为$f$的$n$阶微分，记为$\mathrm d^n z$。



### 1.3 偏导定理

复合函数的偏导：

1. $\boldsymbol y(\boldsymbol x):\mathbb R^n\rightarrow\mathbb R^m$在$\boldsymbol x$处可偏导，$z(\boldsymbol y):\mathbb R^m\rightarrow\mathbb R$在$\boldsymbol y$处可微；
2. $z(\boldsymbol y)$在点$\boldsymbol x$处可偏导，且$\frac{\partial z}{\partial x_i}=\sum_{j=1}^m\frac{\partial z}{\partial y_j}\frac{\partial y_j}{\partial x_i},i=1,...,n$。



隐函数的偏导：$F:\mathbb R^{n+1}\rightarrow\mathbb R$，$F(\boldsymbol x,y)=0,\boldsymbol x=(x_1,...,x_n)\in\mathbb R^n$。

1. $F$在$P(\boldsymbol x,y)$的某邻域连续一阶可偏导，$F(P)=0$且$F'_y(P)\neq0$。
2. 则$F$在$P$确定函数$y=y(\boldsymbol x)$，且$\frac{\partial y}{\partial x_i}=-\frac{F'_{x_i}}{F'_y}$。



### 1.3 二元极值

设函数在区域$G$中有定义，$P$是$G$的内点。若存在$P$的$\delta$去心邻域$D\subseteq G$，使得当$P_0\in D$时，恒有$f(P_0)\le f(P)$ ，则称$f(P)$是$f$在$G$上的极大值，$P$为$f$的极大值点。

1. $f$在$P$可偏导，$f(P)$是函数$f$的极值，则$f'_x(P)=f'_y(P)=0$。

   - $f$在$P$可偏导，$f'_x(P)=f'_y(P)=0$，则称$P$是$f$的驻点。
   - 可微函数只能在驻点取极值，二元函数只能在驻点和不可偏导点取极值。
   - 函数的最值点只可能在边界或极值点处。
2. 判别：$f$在$N_\delta(P)$二阶连续可微，$P$为驻点，$A=f''_{xx}(P),B=f''_{xy}(P),C=f''_{yy}(P)$，

   - 若$B^2-AC\lt0$，
     - $A\lt0$，$P$为极大值点。
     - $A\gt0$，$P$为极小值点。
   - 若$B^2-AC\gt0$，$f(x_0,y_0)$不是极值。
   - 若$B^2-AC=0$，$f(x_0,y_0)$不一定是极值。

条件最值：设$f(x,y,z),\varphi(x,y,z)$连续可微，且$\varphi'_z\neq0$，求$f$满足$\varphi=0$时的最值。

构造$F(x,y,z,\lambda)=f+\lambda\varphi$ ，解方程组获得可疑极值点，代入计算最值。

$\begin{cases}F_x'=f_x'+\lambda\varphi_x'=0\\F_y'=f_y'+\lambda\varphi_y'=0\\F_z'=f_z'+\lambda\varphi_z'=0\\\varphi=0 \end{cases}$



## 2. 多维微分

### 2.1 偏导矩阵

$\boldsymbol f:\mathbb R^n\rightarrow\mathbb R^m$由$m$个函数$f_1,...,f_m:\mathbb R^n\rightarrow\mathbb R$构成，接受$n$个自变量，返回一个$m$维向量。

1. 以每个$f_i$对自变量的$n$个偏导数为行向量构成的$m\times n$矩阵称为$\boldsymbol f$的偏导矩阵，记为$D\boldsymbol f$。
   1. $D\boldsymbol f=(a_{ij})_{m\times n}$，其中$a_{ij}=\frac{\partial f_i}{\partial x_j}$。
   2. 若$m=n$，$D\boldsymbol f$的行列式记作$|D\boldsymbol f|=\frac{\partial(y_1,...,y_m)}{\partial(x_1,...,x_n)}$，是局部体积微元的缩放倍率。
2. 一维函数$f$的偏导矩阵是一个行向量，称为**梯度**，记为$\mathrm{grad}f=\nabla f$。
3. 梯度是一个$n$元$n$维函数，其偏导矩阵是$n\times n$的矩阵，又称Hessian矩阵，记为$\boldsymbol H$。
   - 驻点$\boldsymbol x$，$\boldsymbol H(\boldsymbol x)$正定，$\boldsymbol x$为严格极小值点；$\boldsymbol H(\boldsymbol x)$负定，$\boldsymbol x$为严格极大值点。



### 2.2 复合函数

若$\boldsymbol y=\boldsymbol f(\boldsymbol x),\boldsymbol z=\boldsymbol g(\boldsymbol y)$，则$D(\boldsymbol g\circ\boldsymbol f)=D\boldsymbol g\cdot D\boldsymbol f$。



### 2.3 反函数定理

$\boldsymbol f:\mathbb R^n\rightarrow\mathbb R^n$在开集$E$连续可微，若$D\boldsymbol f$在一些点$\boldsymbol x\in E$可逆，即$|D\boldsymbol f|\neq0$，$\boldsymbol y=\boldsymbol f(\boldsymbol x)$，则

1. 存在开集$U,V\in\mathbb R^n$满足$\boldsymbol x\in U,\boldsymbol y\in V$，$\boldsymbol f$是$U$到$V$的双射。
2. $\boldsymbol f$有从$V$到$U$的反函数$\boldsymbol f^{-1}$。
3. $D\boldsymbol f^{-1}=(D\boldsymbol f)^{-1}$，$|D\boldsymbol f^{-1}|=|D\boldsymbol f|^{-1}$。



### 2.4 隐函数定理

$\boldsymbol F:\mathbb R^{m+n}\rightarrow\mathbb R^m$，$\boldsymbol F(\boldsymbol x,\boldsymbol y)=\boldsymbol 0$。

1. $\boldsymbol x$为$n$维，$\boldsymbol y$为$m$维，$(\boldsymbol x,\boldsymbol y)$指两者构成的$m+n$维向量。
2. $\boldsymbol F$在点$P(\boldsymbol x,\boldsymbol y)$的某邻域连续一阶可偏导，$F(P)=0$且$D_{\boldsymbol y}\boldsymbol F(P)$可逆。
3. 则$\boldsymbol F$在$P$的某邻域确定函数$\boldsymbol y=\boldsymbol f(\boldsymbol x)$，$D\boldsymbol f(\boldsymbol x)=-D_{\boldsymbol y}\boldsymbol F(P)^{-1}D_{\boldsymbol x}\boldsymbol F(P)$。



## 3. 多维积分

### 3.1 曲线积分

设二维空间中曲线$\begin{cases}x=x(t)\\y=y(t)\end{cases}$，$\boldsymbol f:\mathbb R^2\rightarrow\mathbb R^2$，$L$是曲线的一个光滑片段。

$\boldsymbol f$对$L$的积分为$\int_L\boldsymbol f\mathrm d\boldsymbol s$，其中$\mathrm d\boldsymbol s=(\mathrm dx,\mathrm dy)$。

于是$\int_L\boldsymbol f\mathrm d\boldsymbol s=\int_L(\boldsymbol f_x\mathrm dx+\boldsymbol f_y\mathrm dy)=\int_L(\boldsymbol f_xx'_t+\boldsymbol f_yy'_t)\mathrm dt$。

类似地，可以推广到$n$维空间的曲线积分。



### 3.2 曲面积分

设三维空间中曲面$\begin{cases}x=x(u,v)\\y=y(u,v)\\z=z(u,v)\end{cases}$，函数$\boldsymbol f:\mathbb R^3\rightarrow\mathbb R^3$，$\Sigma$是曲面的一个区域。

$\boldsymbol f$对$\Sigma$的曲面积分为$\iint_\Sigma\boldsymbol f\mathrm d\boldsymbol\sigma$，其中$\mathrm d\boldsymbol\sigma$是$\Sigma$有方向的面积微元。

1. 偏导向量$\vec e_u=(x'_u,y'_u,z'_u),\vec e_v=(x'_v,y'_v,z'_v)$，$\mathrm d\boldsymbol\sigma=(\vec e_u\times\vec e_v)\mathrm du\mathrm dv$。
2. $\iint_\Sigma\boldsymbol f\mathrm d\boldsymbol\sigma=\iint_\Sigma\boldsymbol f(\vec e_u\times\vec e_v)\mathrm du\mathrm dv=\iint_\Sigma f'_x\mathrm dy\mathrm dz+f'_y\mathrm dx\mathrm dz+ f'_z\mathrm dx\mathrm dy$。
3. 设$(\cos\alpha,\cos\beta,\cos\gamma)$为面积微元的单位法向量的方向余弦，$\iint_\Sigma(P\cos\alpha,Q\cos\beta,R\cos\gamma)\mathrm d\boldsymbol\sigma=\iint_\Sigma P\mathrm dy\mathrm dz+Q\mathrm dz\mathrm dx+R\mathrm dx\mathrm dy$。



### 3.3 微积分基本定理

#### 一元微积分

$f$在$[a,b]$连续，若存在函数$F$在$[a,b]$连续且可导，且满足$F'(x)=f(x)$，则$f$在$[a,b]$可积，且$\int_a^bf(x)\mathrm dx=F(b)-F(a)$。



#### 全微分和线积分

设二维空间中曲线$\begin{cases}x=x(t)\\y=y(t)\end{cases}$，$L$是曲线的一个光滑片段，起始点$P$，终止点$Q$。

$F:\mathbb R^2\rightarrow\mathbb R$，其偏导数$\nabla F=\boldsymbol f:\mathbb R^2\rightarrow\mathbb R^2$，

$\int_L\boldsymbol f\mathrm d\boldsymbol s=\int_L(F'_x\mathrm dx+F'_y\mathrm dy)=\int_L(\frac{\partial F}{\partial x}\frac{\partial x}{\partial t}+\frac{\partial F}{\partial y}\frac{\partial y}{\partial t})\mathrm dt=\int_LF'_t\mathrm dt=F(Q)-F(P)$。



### 3.4 梯度、散度和旋度

#### 格林公式

设平面有界闭区域$D$由分段光滑曲线$L$围成，$P(x,y),Q(x,y)$在$D$上具有一阶偏导数，$L$取逆时针方向，则$\int_LP\mathrm dx+Q\mathrm dy=\int_D(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y})\mathrm d\sigma$。

解题思路：

1. 曲线封闭且区域内无不可偏导点，直接套用公式；
2. 曲线不封闭，可添加特殊连线构成公式条件；
3. 曲线封闭但区域内有不可偏导点，若除该点外$\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y}=0$，可更换积分路径。



#### 高斯公式与散度

空间有界闭区域$\Omega$由分段光滑曲面$\Sigma$围成，$P(x,y,z),Q(x,y,z),R(x,y,z)$在$\Omega$上具有一阶连续偏导数，则$\int_\Sigma P\mathrm dy\mathrm dz+Q\mathrm dx\mathrm dz+R\mathrm dx\mathrm dy=\int_\Omega(\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z})\mathrm dV$。

解题思路：

1. 曲面封闭且区域内无不可偏导点，直接套用公式；
2. 曲面不封闭，可添加特殊面构成公式条件；
3. 曲面封闭但区域内有不可偏导点，若除该点外$\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}=0$，可更换积分路径。



$\boldsymbol F=(P,Q,R)$表示通过空间中某个场，其通过某个面积元的通量密度$\lim_{\Sigma\rightarrow p}\frac{\int_{\Sigma}F\mathrm dS}{V}=\frac{\partial P}{\partial x}+\frac{\partial Q}{\partial y}+\frac{\partial R}{\partial z}$，称通量密度为**散度**，记为$\mathrm{div}\boldsymbol F=\nabla\boldsymbol F$。

其中，算子$\nabla$表示$(\frac{\partial}{\partial x},\frac{\partial}{\partial y},\frac{\partial}{\partial z})$。



#### 斯托克斯公式与旋度

$\oint_L P\mathrm dx+Q\mathrm dy+R\mathrm dz=\iint(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z})\mathrm dy\mathrm dz+(\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x})\mathrm dz\mathrm dx+(\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y})\mathrm dx\mathrm dy$

称环量密度$\nabla\times\boldsymbol F=(\frac{\partial R}{\partial y}-\frac{\partial Q}{\partial z},\frac{\partial P}{\partial z}-\frac{\partial R}{\partial x},\frac{\partial Q}{\partial x}-\frac{\partial P}{\partial y})$为旋度，记为$\mathrm {rot}\boldsymbol F$。



#### 梯度、散度和旋度

梯度的旋度为$\vec 0$，旋度的散度为$0$。

1. 路径无关的线积分：积分函数为梯度，积分与路径无关，环路积分为0，旋度为0。
   - 一元微积分基本定理
   - 全微分形式积分基本定理
2. 曲面无关的面积分：积分函数为旋度，积分与曲线所围曲面无关，通量积分为0，散度为0。
