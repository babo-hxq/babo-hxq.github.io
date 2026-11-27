---
title: 机器学习笔记
published: 2026-11-20
description: 从模型评估、线性模型和决策树，到支持向量机、集成学习、聚类与隐马尔可夫模型，按章节整理概念和公式。
category: 学习笔记
tags: [机器学习]
lang: zh-CN
---

## 绪论

### NFL定理

**在 $f$ 均匀分布的条件下**（ $f$ 代表学习的真实目标函数），对于任意算法模型 $\mathfrak{L}_{a}$ ，他们的期望性能都相同（与算法模型无关）

$$
\begin{aligned}
\sum_{f} E_{o t e}\left(\mathfrak{L}_{a} \mid X, f\right) & =\sum_{f} \sum_{h} \sum_{\boldsymbol{x} \in \mathcal{X}-X} P(\boldsymbol{x}) \mathbb{I}(h(\boldsymbol{x}) \neq f(\boldsymbol{x})) P\left(h \mid X, \mathfrak{L}_{a}\right) \\
& =\sum_{\boldsymbol{x} \in \mathcal{X}-X} P(\boldsymbol{x}) \sum_{h} P\left(h \mid X, \mathfrak{L}_{a}\right) \sum_{f} \mathbb{I}(h(\boldsymbol{x}) \neq f(\boldsymbol{x})) \\
& =\sum_{\boldsymbol{x} \in \mathcal{X}-X} P(\boldsymbol{x}) \sum_{h} P\left(h \mid X, \mathfrak{L}_{a}\right) \frac{1}{2}^{2} 2^{|\mathcal{X}|} \\
& =\frac{1}{2^{2}}{ }^{|\mathcal{X}|} \sum_{\boldsymbol{x} \in \mathcal{X}-X} P(\boldsymbol{x}) \sum_{h} P\left(h \mid X, \mathfrak{L}_{a}\right) \\
& =2^{|\mathcal{X}|-1} \sum_{\boldsymbol{x} \in \mathcal{X}-X} P(\boldsymbol{x}) \cdot 1
\end{aligned}
$$

## 模型评估与选择

### 性能度量

- 均方误差（主要利用于回归任务）：

$$
E(f ; D)=\frac{1}{m} \sum_{i=1}^{m}\left(f\left(\boldsymbol{x}_{i}\right)-y_{i}\right)^{2}
$$

- F1度量：

$$
F1 = \frac{2 \times P\times R}{P + R}
$$

​ $P=\frac{TP}{TP+FP}$ 表示**查准率**， $R=\frac{TP}{TP+FN}$ 表示**查全率**

- 泛化误差：

$$
E(f ; D)=E_D [(f(x;D)-y_D)^2]=var(x)+bias^2(x)+\varepsilon^2
$$

​ $var(x)=E_D[(f(x;D)-\overline{f}(x))^2]$ 表示方差，反映取同样大小的训练集变动带来学习效果的影响

​ $bias^2(x)=(\overline{f}(x)-y)^2$ 表示偏差，表现模型的拟合能力，反映模型与真实结果的偏离程度

$\varepsilon^2 = E_D[(y_D-y)^2]$ 表示噪声，表现数据集与真实标签的差别，反映问题难度

​ $y$ 表示真实标签， $y_D$ 表示数据集中获得的标签， $D$ 即为数据集

## 线性模型

### 基本形式

$$
f(x) = w_1x+w_2x+...+w_dx+b \\ f(\boldsymbol{x})=\boldsymbol{w}^T\boldsymbol{x}+b
$$

### 线性回归

- 均方误差作为回归问题最常用的性能度量

$$
\begin{aligned}
\left(w^{*}, b^{*}\right) & =\underset{(w, b)}{\arg \min } \sum_{i=1}^{m}\left(f\left(x_{i}\right)-y_{i}\right)^{2} \\
& =\underset{(w, b)}{\arg \min } \sum_{i=1}^{m}\left(y_{i}-w x_{i}-b\right)^{2}
\end{aligned}
$$

$$
\hat{\boldsymbol{w}}^{*}=\underset{\hat{\boldsymbol{w}}}{\arg \min }(\boldsymbol{y}-\mathbf{X} \hat{\boldsymbol{w}})^{\mathrm{T}}(\boldsymbol{y}-\mathbf{X} \hat{\boldsymbol{w}}) \\
\hat{\boldsymbol{w}}^{*}=(\mathbf{X}^{\mathrm{T}}\mathbf{X})^{-1}\mathbf{X}^{\mathrm{T}}\boldsymbol{y}
$$

$\hat{\boldsymbol w}$ 表示将 $\boldsymbol w$ 和 $b$ 吸收为一个列向量， $\hat{\boldsymbol w}^{*}$ 即表示目标模型参数

$\mathbf{X}$ 表示以样本为行向量形成的矩阵（最后一列为 $1$ ，与 $b$ 对应）

### 逻辑回归（对数几率回归）

- 对数几率函数（正反例的可能性比值）： $ln\frac{y}{1-y}$

$$
\ell(\boldsymbol{w}, b)=\sum_{i=1}^{m} \ln p\left(y_{i} \mid \boldsymbol{x}_{i} ; \boldsymbol{w}, b\right) \qquad (1)
\\

 \begin{align}
 \begin{cases} 
p (y = 1 \mid \boldsymbol x) = \frac{e^{\boldsymbol {w}^T \boldsymbol{x}+b}}{1+e^{\boldsymbol {w}^T \boldsymbol{x}+b}} 
\\\\
p (y = 0 \mid \boldsymbol x) = \frac{1}{1+e^{\boldsymbol {w}^T \boldsymbol{x}+b}}
\end{cases}

 \end{align}
 \\
 
 \ell(\boldsymbol{\beta})=\sum_{i=1}^{m}\left(y_{i} \ln {p(y_i \mid \hat{\boldsymbol{x}}_i ; \boldsymbol \beta)} + (1-y_i) \ln{p(y_i \mid\hat{\boldsymbol{x}}_i ; \boldsymbol \beta)}\right)  \qquad (2)

\\
 \ell(\boldsymbol{\beta})=\sum_{i=1}^{m}\left(-y_{i} \boldsymbol{\beta}^{\mathrm{T}} \hat{\boldsymbol{x}}_{i}+\ln \left(1+e^{\boldsymbol{\beta}^{\mathrm{T}} \hat{\boldsymbol{x}}_{i}}\right)\right)  \qquad (3)
 \\
 \boldsymbol {\beta^*} = \underset{\boldsymbol {\beta}}{\arg \min } \ell(\boldsymbol {\beta}) \qquad (4)
$$

$ p\left(y_i \mid \boldsymbol{x}_i \right)$ 表示在输入为 $\boldsymbol{x}_{i}$ 的条件下，预测正确（输出也为 $y_{i}$ ）的概率；所以公式（1）即表示，所有预测正确的概率乘积，并通过最大似然法取对数后的求和公式

$\boldsymbol{\beta} = (\boldsymbol{w}; b), \hat{\boldsymbol{x}}_i=(\boldsymbol x ; 1)$ 表示吸收向量；公式（2）将求和部分展开分成两部分讨论；公式（3）为带入 $p$ 值推导出的结果，利用梯度下降法、牛顿法等均可求解公式（4）最优解

### 线性判别分析（LDA）

- 主要思想（解决分类问题）：通过降维将加高维度的样本**投影**到较低维度，降低维度后，**希望同类样本之间的方差较大，两类样本中心之间的协方差较小**，因此有最大化目标：

$$
\begin{aligned}
J & =\frac{\left\|\boldsymbol{w}^{\mathrm{T}} \boldsymbol{\mu}_{0}-\boldsymbol{w}^{\mathrm{T}} \boldsymbol{\mu}_{1}\right\|_{2}^{2}}{\boldsymbol{w}^{\mathrm{T}} \boldsymbol{\Sigma}_{0} \boldsymbol{w}+\boldsymbol{w}^{\mathrm{T}} \boldsymbol{\Sigma}_{1} \boldsymbol{w}} \\
& =\frac{\boldsymbol{w}^{\mathrm{T}}\left(\boldsymbol{\mu}_{0}-\boldsymbol{\mu}_{1}\right)\left(\boldsymbol{\mu}_{0}-\boldsymbol{\mu}_{1}\right)^{\mathrm{T}} \boldsymbol{w}}{\boldsymbol{w}^{\mathrm{T}}\left(\boldsymbol{\Sigma}_{0}+\boldsymbol{\Sigma}_{1}\right) \boldsymbol{w}}
\end{aligned}
$$

$\boldsymbol{w}^{\mathrm{T}} \boldsymbol{\mu}_{0}、\boldsymbol{w}^{\mathrm{T}} \boldsymbol{\mu}_{1}$ 为两类样本中心目标向量的投影； $\boldsymbol{\mu}$  为同类内均值向量（中心点向量）

$\boldsymbol{w}^{\mathrm{T}} \boldsymbol{\Sigma}_{0} \boldsymbol{w}、\boldsymbol{w}^{\mathrm{T}} \boldsymbol{\Sigma}_{1} \boldsymbol{w}$ 为两类样本内部样本点投影的协方差； $\boldsymbol{\Sigma}$  表示类内协方差

- 定义类内散度矩阵、类间散度矩阵：

  $$
  \begin{aligned}
  \mathbf{S}_{w} & =\boldsymbol{\Sigma}_{0}+\boldsymbol{\Sigma}_{1} \\
  & =\sum_{\boldsymbol{x} \in X_{0}}\left(\boldsymbol{x}-\boldsymbol{\mu}_{0}\right)\left(\boldsymbol{x}-\boldsymbol{\mu}_{0}\right)^{\mathrm{T}}+\sum_{\boldsymbol{x} \in X_{1}}\left(\boldsymbol{x}-\boldsymbol{\mu}_{1}\right)\left(\boldsymbol{x}-\boldsymbol{\mu}_{1}\right)^{\mathrm{T}}
  \end{aligned}
  $$

  $$
  \mathbf{S}_{b}=\left(\boldsymbol{\mu}_{0}-\boldsymbol{\mu}_{1}\right)\left(\boldsymbol{\mu}_{0}-\boldsymbol{\mu}_{1}\right)^{\mathrm{T}}
  $$

  - 重写最优化目标即为：

  $$
  \begin{array}{c}
  J=\frac{\boldsymbol{w}^{\mathrm{T}} \mathbf{S}_{b} \boldsymbol{w}}{\boldsymbol{w}^{\mathrm{T}} \mathbf{S}_{w} \boldsymbol{w}} .
  \end{array}
  $$

  - 最优化问题即为：

  $$
  \begin{array}{ll}
  \min _{\boldsymbol{w}} & -\boldsymbol{w}^{\mathrm{T}} \mathbf{S}_{b} \boldsymbol{w} \\
  \text { s.t. } & \boldsymbol{w}^{\mathrm{T}} \mathbf{S}_{\boldsymbol{w}} \boldsymbol{w}=1
  \end{array}
  $$

  - 最后通过拉格朗日乘子法解出最优解： $\boldsymbol{w} = \mathbf{S}_{w}^{-1}(\boldsymbol {\mu}_0-\boldsymbol {mu}_1)$  ，后续可对 $\mathbf {S}_w$ 进行特征值分解（复杂）

- 当遇到多分类问题时：思路和二分类相同，将样本投影到一个较低维度空间，能够将各个类进行较好的分别（监督降维技术）

- 类别不平衡问题：正负类分布不一定满足均匀分布

  - 原几率判定方案：

  $$
  若 \frac{y}{1-y} > 1，则预测为正类
  $$

  - 修正阈值后（ $ \frac{m^-}{m^+} $ 表示负类和正类样本数目的比值，类似为加权）：

    $$
    若\frac{y'}{1-y'} = \frac{y}{1-y} \times \frac{m^-}{m^+}  > 1，则预测为正类
    $$

## 决策树模型

### 生成决策树的流程

$TreeGenerator(D, A)$ （D为数据集，A为样本属性集）

1. $D$ 中结点是否已经全部为同一类
   - 是，以该类标记叶结点;return
   - 否，继续执行
2. $A$ 是否已为空或 $D$ 中个样本属性值均相同
   - 是，以最多样本类标记叶结点；return
   - 否，继续执行
3. 选取最优划分属性 $A^*$ ,循环取  $a_v \in A^*, D_v \in D(a_v)$ ， 建立子结点 $node$ 
   - 若 $D_v$ 为空， $node$ 标记为叶结点和根结点中最多的样本类
   - 若 $D_v$ 不空， $node = TreeGenerator(D_v, A_v)$ 

### 划分和选择条件

- **信息熵**：度量样本纯度（样本为同一类的可能性）的常用指标

  $$
  \operatorname{Ent}(D)=-\sum_{k=1}^{|\mathcal{Y}|} p_{k} \log _{2} p_{k}
  $$

  - $ p_k $ 表示样本集合 $D$ 中第 $k$ 类样本占的比例

  - **信息增益**：

  $$
  \operatorname{Gain}(D, a)=\operatorname{Ent}(D)-\sum_{v=1}^{V} \frac{\left|D^{v}\right|}{|D|} \operatorname{Ent}\left(D^{v}\right)
  $$

  - $a$ 表示属性； $D^v$ 表示 $a$ 属性对应为 $a^v$ 的样本集
  - 选取子结点划分的属性时，取信息增益最大的属性作为划分属性

- **信息增益率**

  $$
  \begin{array}{l}
  \operatorname{Gain\_ ratio}(D, a)=\frac{\operatorname{Gain}(D, a)}{\operatorname{IV}(a)}
  \\
  \operatorname{IV}(a)=-\sum_{v=1}^{V} \frac{\left|D^{v}\right|}{|D|} \log _{2} \frac{\left|D^{v}\right|}{|D|}
  \end{array}
  $$

  - 因为信息增益对**数目多的属性有偏好**，而信息增益率对**数目少的属性有偏好**。因此，通常先通过信息增益筛选部分属性，再通过增益率选取最佳划分属性

- **基尼指数**

  $$
  \begin{aligned}
  \operatorname{Gini}(D) & =\sum_{k=1}^{|\mathcal{Y}|} \sum_{k^{\prime} \neq k} p_{k} p_{k^{\prime}} 
  \\
  & =1-\sum_{k=1}^{|\mathcal{Y}|} p_{k}^{2}
  \\
  \operatorname{Gini\_index}(D,a) & = \sum_{v=1}^{V}\frac{\left| D^v \right|}{\left| D \right|}\operatorname{Gini}(D^v)
  \end{aligned}
  $$

  - $\operatorname{Gini}(D)$ （基尼值）反映了从数据集随机抽取两个样本，类别标记不一致的概率。因此 $\operatorname{Gini}(D)$ 越小， $D$ 的纯度越高。
  - $\operatorname{Gini\_index}(D,a)$ 为属性 $a$ 的基尼指数，取基尼指数最小的属性值为最优划分属性，即 $a_* = \operatorname{arg} \min_{a\in A} \operatorname{Gini\_index}(D,a)$

## 神经网络

### 误差

- $E_{k}=\frac{1}{2} \sum_{j=1}^{l}\left(\hat{y}_{j}^{k}-y_{j}^{k}\right)^{2}$ 表示网络在 $k$ 样本上的均方误差。 $\hat{y}_{j}^{k}$ 表示第 $k$ 个样本的第 $j$ 个输出神经元的输出值。
- $E=\frac{1}{m} \sum_{k=1}^{m}E_k$ 表示经过一轮训练得到训练集D上的累积误差（每个样本误差之和再平均）
  - 参数更新方法：
  - 标准BP：每个样本训练后进行一次更新
  - 累积BP：完成一轮训练后再通过累积误差进行参数更新
- $E=\lambda \frac{1}{m} \sum_{k=1}^{m} E_{k}+(1-\lambda) \sum_{i} w_{i}^{2}$ 为正则化误差，通过增加正则化项防止过拟合（**第一项为误差项，第二项为正则化项用于描述网络的复杂度**，$\lambda$ 表现两项的权重）

## 支持向量机

### 硬间隔和支持向量（SVM，分类问题）

- 主要思想：通过训练集D在样本空间找出一个划分超平面，应该尽量选择样本”正中间“的超平面，”容忍性“较好。点到超平面的距离公式：

  $$
  r=\frac{\left|\boldsymbol{w}^{\mathrm{T}} \boldsymbol{x}+b\right|}{\|\boldsymbol{w}\|}
  $$

- 对距离进行放缩变换，**取距离超平面最近的点 $ \boldsymbol{x}\_{1}$ 为基（即支持向量， $\boldsymbol{w}^{\mathrm{T}} \boldsymbol{x}_{1}+b =\pm 1$ ）**

$$
\left\{\begin{array}{ll}
\boldsymbol{w}^{\mathrm{T}} \boldsymbol{x}_{i}+b \geqslant+1, & y_{i}=+1 ; \\
\boldsymbol{w}^{\mathrm{T}} \boldsymbol{x}_{i}+b \leqslant-1, & y_{i}=-1 .
\end{array}\right.
$$

- 两类支持向量到超平面距离： $\frac{2}{\left \| w \right \| }$ （间隔）
- 支持向量机（SVM）的最优化问题：

$$
\begin{aligned}
\max _{\boldsymbol{w}, b} & \frac{2}{\|\boldsymbol{w}\|}
\longrightarrow \min _{\boldsymbol{w},b} \frac{1}{2}{\|\boldsymbol{w}\|}^2 
 \\
\text { s.t. } & y_{i}\left(\boldsymbol{w}^{\mathrm{T}} \boldsymbol{x}_{i}+b\right) \geqslant 1, \quad i=1,2, \ldots, m
\end{aligned}
$$

### 对偶问题

- 通常不等式约束问题可以采用拉格朗日函数+对偶问题得到无约束问题来求解
1. 为每条约束添加拉格朗日乘子 $\alpha_i \ge0$ ，得到该问题的拉格朗日函数:

   $$
   L(\boldsymbol{w}, b, \boldsymbol{\alpha})=\frac{1}{2}\|\boldsymbol{w}\|^{2}+\sum_{i=1}^{m} \alpha_{i}\left(1-y_{i}\left(\boldsymbol{w}^{\mathrm{T}} \boldsymbol{x}_{i}+b\right)\right)
   $$

2. 对目标参数求偏导并令导数等于0，得**仅与拉格朗日乘子相关的对偶函数** $\Gamma (\alpha )$ ，为原拉格朗日函数的下确界（ $\Gamma (\alpha ) \le L(\boldsymbol{w}, b, \boldsymbol{\alpha}) \le f(x) = \frac{1}{2}\|\boldsymbol{w}\|^{2}$ ），由此可得原问题的对偶问题：

   $$
   \begin{array}{l}
   \max _{\boldsymbol{\alpha}} \sum_{i=1}^{m} \alpha_{i}-\frac{1}{2} \sum_{i=1}^{m} \sum_{j=1}^{m} \alpha_{i} \alpha_{j} y_{i} y_{j} \boldsymbol{x}_{i}^{\mathrm{T}} \boldsymbol{x}_{j}\\\\
   \begin{array}{ll}
   \text { s.t. } & \sum_{i=1}^{m} \alpha_{i} y_{i}=0 \\
   & \alpha_{i} \geqslant 0, \quad i=1,2, \ldots, m
   \end{array}
   \end{array}
   $$

3. 解出拉格朗日乘子 $\alpha_i$ （SMO算法），即可求出 $\boldsymbol{w}、b$ 即可得到模型：

   $$
   \begin{aligned}
   f(\boldsymbol{x}) & =\boldsymbol{w}^{\mathrm{T}} \boldsymbol{x}+b \\
   & =\sum_{i=1}^{m} \alpha_{i} y_{i} \boldsymbol{x}_{i}^{\mathrm{T}} \boldsymbol{x}+b
   \end{aligned}
   $$

4. **KKT条件（由于朗格朗日乘子法用于解决等式约束问题，上述问题为不等式约束问题，所以转化为拉格朗日函数时，需要满足KKT条件）：**

$$
\begin{cases}
\alpha _i \ge 0
 \\\\
y_i f(x_i)-1 \ge 0
 \\\\
\alpha _i (y_if(x_i)-1)=0
\end{cases}
$$

### 核函数

- 核函数

$$
\kappa\left(\boldsymbol{x}_{i}, \boldsymbol{x}_{j}\right)=\left\langle\phi\left(\boldsymbol{x}_{i}\right), \phi\left(\boldsymbol{x}_{j}\right)\right\rangle=\phi\left(\boldsymbol{x}_{i}\right)^{\mathrm{T}} \phi\left(\boldsymbol{x}_{j}\right)
$$

- 常用核函数（**线性、多项式、高斯**）：

$$
\begin{aligned}
\text{线性核函数} \qquad
& \kappa(\boldsymbol{x}_i,\boldsymbol{x}_j)=\boldsymbol{x}_i^{\mathrm{T}}\boldsymbol{x}_j \\[6pt]

\text{多项式核函数} \qquad
& \kappa(\boldsymbol{x}_i,\boldsymbol{x}_j)=(\boldsymbol{x}_i^{\mathrm{T}}\boldsymbol{x}_j)^d,
\quad d\geqslant 1 \text{ 为多项式的次数} \\[6pt]

\text{高斯核函数} \qquad
& \kappa(\boldsymbol{x}_i,\boldsymbol{x}_j)=
\exp\left(-\frac{\left\|\boldsymbol{x}_i-\boldsymbol{x}_j\right\|^2}{2\sigma^2}\right),
\quad \sigma>0 \text{ 为高斯核的带宽（width）} \\[6pt]

\text{拉普拉斯核函数} \qquad
& \kappa(\boldsymbol{x}_i,\boldsymbol{x}_j)=
\exp\left(-\frac{\left\|\boldsymbol{x}_i-\boldsymbol{x}_j\right\|}{\sigma}\right),
\quad \sigma>0 \\[6pt]

\text{sigmoid核函数} \qquad
& \kappa(\boldsymbol{x}_i,\boldsymbol{x}_j)=
\tanh\left(\beta \boldsymbol{x}_i^{\mathrm{T}}\boldsymbol{x}_j+\theta\right),
\quad \tanh \text{ 为双曲正切函数},\ \beta>0,\ \theta<0
\end{aligned}
$$

### 软间隔与正则化

- 通过**对误差设置一定的容忍度**，允许样本出错

$$
\begin{array}{l}
\min _{\boldsymbol{w}, b} \frac{1}{2}\|\boldsymbol{w}\|^{2}+C \sum_{i=1}^{m} \ell_{0 / 1}\left(y_{i}\left(\boldsymbol{w}^{\mathrm{T}} \boldsymbol{x}_{i}+b\right)-1\right)\\
\\
\ell_{0 / 1}(z)=\left
\{\begin{array}{ll}
1, & \text { if } z<0 \\
0, & \text { otherwise }
\end{array}\right.
\end{array}
$$

- $\ell_{0 / 1}(z)$ 表示“0/1损失函数“，通过引入松弛变量 $\xi$ 表示和描述

  $$
  \begin{array}{l}
  \min _{\boldsymbol{w}, b} &\frac{1}{2}\|\boldsymbol{w}\|^{2}+C \sum_{i=1}^{m} \max \left(0,1-y_{i}\left(\boldsymbol{w}^{\mathrm{T}} \boldsymbol{x}_{i}+b\right)\right)\\
  \\
  \min _{\boldsymbol{w}, b, \xi_{i}} &\frac{1}{2}\|\boldsymbol{w}\|^{2}+C \sum_{i=1}^{m} \xi_{i}
  \\\\
  \text { s.t. } & y_i(\boldsymbol{w}^T\boldsymbol{x}_i+b) \ge 1-\xi_i
  \\ &\xi_i \ge 0, i=1,2,...,m
  
  \end{array}
  $$

  - 得出该问题的对偶问题：

  $$
  \begin{aligned}
  \max _{\boldsymbol{\alpha}} & \sum_{i=1}^{m} \alpha_{i}-\frac{1}{2} \sum_{i=1}^{m} \sum_{j=1}^{m} \alpha_{i} \alpha_{j} y_{i} y_{j} \boldsymbol{x}_{i}^{\mathrm{T}} \boldsymbol{x}_{j} \\
  \text { s.t. } & \sum_{i=1}^{m} \alpha_{i} y_{i}=0 \\
  & 0 \leqslant \alpha_{i} \leqslant C, \quad i=1,2, \ldots, m
  \end{aligned}
  $$

  - KKT条件要求（原问题两个不等式约束的两套KKT条件）：

    $$
    \left\{\begin{array}{l}
    \alpha_{i} \geqslant 0, \quad \mu_{i} \geqslant 0, \\
    y_{i} f\left(\boldsymbol{x}_{i}\right)-1+\xi_{i} \geqslant 0, \\
    \alpha_{i}\left(y_{i} f\left(\boldsymbol{x}_{i}\right)-1+\xi_{i}\right)=0, \\
    \xi_{i} \geqslant 0, \mu_{i} \xi_{i}=0 .
    \end{array}\right.
    $$

- 

- 正则化（预防过拟合）：

$$
\min _{f} \Omega(f)+C \sum_{i=1}^{m} \ell\left(f\left(\boldsymbol{x}_{i}\right), y_{i}\right),
$$

### 支持向量回归（SVR）

- 问题模型：

  $$
  \begin{array}{ll}
  \min _{\boldsymbol{w}, b, \xi_{i}} &\frac{1}{2}\|\boldsymbol{w}\|^{2}+C \sum_{i=1}^{m} (\xi_{i}+ \hat{\xi_{i}})
  \\\\
  \text { s.t. } & f\left(\boldsymbol{x}_{i}\right)-y_{i} \leqslant \epsilon+\xi_{i} \\
  & y_{i}-f\left(\boldsymbol{x}_{i}\right) \leqslant \epsilon+\hat{\xi}_{i} \\
  & \xi_{i} \geqslant 0, \hat{\xi}_{i} \geqslant 0, i=1,2, \ldots, m
  \end{array}
  $$

  - 其中， $\xi_i$ 和 $\hat \xi_i$ 分别为控制上下两个软间隔的松弛变量

- 通过对偶问题可得回归问题的解：

  $$
  \left\{\begin{matrix}
  f(x) =  \sum_{i=1}^{m} (\hat{\alpha_i}-\alpha_i)x_i^{\scriptsize T} x+b
   \\\\
  b = y_j+\epsilon -\sum_{i=1}^{m}(\hat{\alpha_i}-\alpha_i)x_i^{\scriptsize T} x
  \end{matrix}\right.
  $$

## 贝叶斯分类器

### 朴素贝叶斯分类器（属性独立）

- **样本各属性独立的前提**：

  $$
  P(c \mid \boldsymbol{x})=\frac{P(c) P(\boldsymbol{x} \mid c)}{P(\boldsymbol{x})}=\frac{P(c)}{P(\boldsymbol{x})} \prod_{i=1}^{d} P\left(x_{i} \mid c\right)
  $$

  - $x_i$ 表示样本的第 $i$ 个属性

- 主要思想：仅根据训练集数据的概率，推测测试（新增）样本的分类概率，**不需进行参数训练**

- 步骤：

  1. 根据数据集推算先验概率 $ P(c)=\frac{|D_c|}{|D|} $ ，即 $P(c_1)、P(c_2)...$

  2. 对新增样本的每个属性-值估计条件概率 $P(x_i | c) = \frac{|D_c,x_i|}{|D_c|}$ ，即在数据集 $c$ 类中，满足属性取值为 $x_i$ 的样本概率

     - 如果属性为连续值，则假定 $p(x_i|c)\sim{\mathcal N (\mu\_{c,i}, \sigma\_{c,i}^2)} $

       $$
       p\left(x_{i} \mid c\right)=\frac{1}{\sqrt{2 \pi} \sigma_{c, i}} \exp \left(-\frac{\left(x_{i}-\mu_{c, i}\right)^{2}}{2 \sigma_{c, i}^{2}}\right)
       $$

  3. 带入公式计算，比较后验概率大小（此时分母相同，仅需比较分子）

- “拉普拉斯修正”（防止某个属性在数据集不存在，导致结果抹零）：

  $$
  \begin{aligned}
  \hat P(c) &= \frac{|D_c|+1}{|D|+N} \\
  \hat P(x_i|c) &= \frac{|D_{c,x_i}|+1}{|D_c|+N_i}
  \end{aligned}
  $$

### 半朴素贝叶斯分类器（属性单一依赖）

- 主要思想：对于朴素贝叶斯分类器的苛刻条件（**所有属性必须独立，现实问题很难实现**）进行放松。半朴素贝叶斯即假定每个属性**最多**依赖一个其他属性， $pa_i$ 即为父属性

  $$
  P(c \mid x) \propto P(c) \prod_{i=1}^{d} P\left(x_{i} \mid c, p a_{i}\right)
  $$

- 设置方法：

  - SPODE方法：设所有属性都依赖某个“超父”属性，通过交叉验证选择模型
  - TAN方法：最大带权生成树+条件互信息

### 贝叶斯网（属性多依赖）

- 大致构建方案：
  1. 利用有向无环图（DAG）+条件概率表（CPT）搭建网络框架结构，判断属性之间依赖关系
  2. 利用“评分函数”对网络与数据的拟合度进行评分，得出最优贝叶斯网（信息论准则）
  3. 根据贝叶斯网，精确计算后验概率（当网络过于稠密时，无法精确推断，即过拟合，需要借助“近似推断”，采用吉布斯采样）

## 集成学习

- 概念：将前序**多种学习方法结合**的一种学习方法
- 个体学习器（基学习器、组件学习器）、集成学习器
- “同质”、“异质”组合

### 集成（组合）方法

- Boosting（AdaBoost）：个体学习器存在强依赖关系、通过串行生成的**序列化方案**

  - “加性模型“：最小化指数损失函数

  $$
  \begin{array}{l}
  H(\boldsymbol{x})=\sum_{t=1}^{T} \alpha_{t} h_{t}(\boldsymbol{x})\\
  \\
  \ell_{\exp }(H \mid \mathcal{D})=\mathbb{E}_{\boldsymbol{x} \sim \mathcal{D}}\left[e^{-f(\boldsymbol{x}) H(\boldsymbol{x})}\right]
  \end{array}
  $$

- Bagging：从**数据集**可重复采样得到采样集，由此得出各个基学习器

- 随机森林：从**属性集合**采样一些属性作为子集用于训练。同具有简单易实现、开销小、性能好等优点

### 结合策略

- 对于各个学习器给出的输出，结合给出最终输出

- 平均法：

  - 简单平均

    $$
    H(x)=\frac{1}{T} \sum^{T}_{i=1}h_i(x)
    $$

  - 加权平均

- 投票法：

  - 绝对多数投票

    $$
    H(\boldsymbol{x})=\left\{\begin{array}{ll}
    c_{j}, & \text { if } \sum_{i=1}^{T} h_{i}^{j}(\boldsymbol{x})>0.5 \sum_{k=1}^{N} \sum_{i=1}^{T} h_{i}^{k}(\boldsymbol{x}) \\
    \text { reject, } & \text { otherwise. }
    \end{array}\right.
    $$

    仅当票数过半进行预测标记，否则拒绝预测

  - 相对多数投票：最多票数

  - 加权投票

- 学习法：

  - Stacking：从初始学习器训练得到初级（个体）学习器，将初级学习器的输出作为次级训练集；次级训练集用于训练次级（结合）学习器

### 多样性

- 提高学习系统的泛化能力，每个个体学习器做到“好而不同”

- 误差分歧（单个学习器h对整个系统H的误差）：

  $$
  \begin{aligned}
  \bar{A}(h \mid \boldsymbol{x}) & =\sum_{i=1}^{T} w_{i} A\left(h_{i} \mid \boldsymbol{x}\right) \\
  & =\sum_{i=1}^{T} w_{i}\left(h_{i}(\boldsymbol{x})-H(\boldsymbol{x})\right)^{2}\\
  & =\bar{E}(h|x)-E(H|x)
  \end{aligned}
  $$

- 多样性度量：计算个体分类器的两两相似/不相似性

  - 公式中，a、d表示预测正确数量，b、c表示预测错误数量

  - 相关系数：

    $$
    \rho_{i j}=\frac{a d-b c}{\sqrt{(a+b)(a+c)(c+d)(b+d)}} .
    $$

  - Q统计量

    $$
    Q_{i j}=\frac{a d-b c}{ad+bc} .
    $$

  - $\kappa$ 统计

- 数据多样性增强：对输入属性、输出表示、算法参数添加噪声干扰

## 聚类

### 聚类任务和性能度量

- 簇：数据集样本划分为若干**不相交的子集**（聚类任务是一个无监督学习过程）
- 性能度量：（有效性指标，外部+内部）
  - 外部指标，“参考模型”：通过将模型和参考模型的分类结果进行统计，再通过度量系数计算（JC系数、FMI系数、RI系数）
  - 内部指标：通过计算簇内的样本距离关系，再通过系数指标计算（DBI指数，Dunn指数）

### 距离计算

- 闵可夫斯基距离：

  $$
  \operatorname{dist}_{\mathrm{mk}}\left(\boldsymbol{x}_{i}, \boldsymbol{x}_{j}\right)=\left(\sum_{u=1}^{n}\left|x_{i u}-x_{j u}\right|^{p}\right)^{\frac{1}{p}} \to \left \| x_i-x_j \right \|_p
  $$

  - 当p=2时，为欧式距离 $\operatorname{dist}*{\mathrm{mk}}\left(\boldsymbol{x}*{i}, \boldsymbol{x}\_{j}\right)= \left | x_i-x_j \right |\_2 $
  - 当p=1时，为曼哈顿距离 $\operatorname{dist}*{\mathrm{mk}}\left(\boldsymbol{x}*{i}, \boldsymbol{x}\_{j}\right)= \left | x_i-x_j \right |\_1 $

- 如果距离定义为离散属性

  - 如果为有序属性（1，2，3，4）则仍可利用闵可夫斯基距离

  - 如果为无序属性（火车，轮船，飞机）则可用VDM（Value Difference Metric）方法

    $$
    \operatorname{VDM}_{p}(a, b)=\sum_{i=1}^{k}\left|\frac{m_{u, a, i}}{m_{u, a}}-\frac{m_{u, b, i}}{m_{u, b}}\right|^{p}
    $$

    - $m_{u,a,i}$ 第 $i$ 个簇的属性 $u$ 上取值为 $a$ 的样本

    - $m_{u,a}$ 在属性 $u$ 上取值为 $a$ 的全部样本

  - 混合闵可夫斯基距离（加上VDM的计算，此外还可对各个样本距离添加权重，加权闵可夫斯基距离）：

    $$
    \textit{MinkovDM}_p(x_i, x_j) = \left( \sum_{u=1}^{n_c} |x_{iu} - x_{ju}|^p + \sum_{u=n_c+1}^{n} VDM_p(x_{iu}, x_{ju}) \right)^{\frac{1}{p}}
    $$

### 原型聚类

- k均值算法：

  - 最小化平方误差：

    $$
    E=\sum_{i=1}^{k} \sum_{x \in C_{i}}\left\|\boldsymbol{x}-\boldsymbol{\mu}_{i}\right\|_{2}^{2}
    $$

    $C$ 表示簇，共有k个簇（k均值算法前提已知簇的个数）

    $\mu_i$ 表示簇的中心均值向量

  - 算法流程（**直接对E进行最小化是一个NP难问题**）：

    - 通常采用贪心策略
      1. 随机取样本点作为中心均值向量
      2. 循环迭代：
         - 计算每个样本点的最近中心均值向量（归为该簇）
         - 更新计算均值向量
      3. 簇内样本不在变化，则完成分类

- 学习向量量化（LVQ）

  - 主要思想：利用一组原型向量刻画聚类的结构

  - 流程：

    1. 随机取一组向量 $\{p_1, p_2, \dots, p_q\}$

    2. 循环用样本对**最近的**原型向量进行调整（**同类靠近，异类排斥**）

       $$
       {p}^{\prime}=\boldsymbol{p}_{i^{*}} \pm \eta \cdot\left(\boldsymbol{x}_{j}-\boldsymbol{p}_{i^{*}}\right)
       $$

       $\boldsymbol{p}_{i^{*}}$ 表示 $i$ 簇的原型向量

## 概率图模型

### 隐马尔可夫模型

![隐马尔可夫模型示意图](files/image-20241231114623322.png)

- “马尔科夫链”：系统下一时刻的状态仅由当前状态决定，不依赖过去任何状态

- 隐马尔可夫模型的三组参数：

  - 状态转移概率（矩阵）： $a_{ij}=P(y_{t+1}=s_j|y_t=s_i)$ 
  - 输出观测概率（矩阵）： $b_{ij}=P(x_t=o_j|y_t=s_i)$
  - 初始状态概率： $\pi_i=P(y_1=s_i)$ 
