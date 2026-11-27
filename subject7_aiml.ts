import type { SyllabusSubject } from '../../types/nsct';
import { docLink, ytSearch } from './helpers';

const SID = 'ai-ml';

export const aimlSubject: SyllabusSubject = {
  id: SID,
  code: 'NSCT-07',
  name: 'AI / Machine Learning and Data Analytics',
  shortName: 'AI & ML',
  weightage: 10,
  mockQuestionCount: 10,
  description:
    'Artificial Intelligence, supervised/unsupervised/ensemble Machine Learning, mathematical foundations, EDA, model evaluation metrics (Precision, Recall, F1, ROC-AUC), neural networks, NLP, CV, and AI ethics.',
  focusNote:
    'Accounts for 10% of the NSCT blueprint. High yield on Confusion Matrix numericals (Precision, Recall, F1), Bias-Variance trade-off, Overfitting/Regularization, Gradient Descent, and ML algorithm selection.',
  topics: [
    {
      id: 'ai-01',
      subjectId: SID,
      order: 1,
      title: 'Introduction to AI, ML and Data Analytics',
      subtopics: ['AI vs ML vs Deep Learning', 'Supervised, Unsupervised, Reinforcement Learning', 'Search Agents (BFS, A*, Minimax)', 'Data Analytics Lifecycle'],
      studyContent: {
        summary:
          'Artificial Intelligence encompasses intelligent agents and search; Machine Learning learns patterns from data; Deep Learning uses multi-layer neural networks to learn hierarchical representations.',
        definitions: [
          { term: 'Supervised Learning', definition: 'Learns mapping f: X -> Y from labeled input-output pairs (Classification for discrete labels, Regression for continuous values).' },
          { term: 'Unsupervised Learning', definition: 'Discovers hidden structure from unlabeled data X (Clustering, Dimensionality Reduction, Anomaly Detection).' },
          { term: 'Reinforcement Learning', definition: 'Agent learns a policy by taking actions in an environment to maximize cumulative discounted reward.' },
        ],
        coreConcepts: [
          'Hierarchy: Deep Learning subset of Machine Learning subset of Artificial Intelligence.',
          'Informed search `A*`: f(n) = g(n) + h(n) finds optimal path whenever heuristic h(n) is admissible (never overestimates true remaining cost).',
          'Analytics progression: Descriptive (what happened) -> Diagnostic (why) -> Predictive (what will happen) -> Prescriptive (what should we do).',
        ],
        advancedConcepts: [
          'Semi-supervised and Self-supervised learning (used to pretrain modern foundation language models).',
        ],
        practicalExample: {
          title: 'Classifying Tasks Correctly',
          description: 'Predicting house price in PKR -> Regression (Supervised). Grouping shoppers without labels -> Clustering (Unsupervised). Game-playing bot -> Reinforcement Learning.',
        },
        formulasAndDetails: [
          'A* evaluation: f(n) = g(n) + h(n) (admissible iff h(n) <= h*(n))',
        ],
        commonMisconceptions: [
          'Thinking Logistic Regression is a regression task (despite its name, it is binary/multiclass CLASSIFICATION!).',
        ],
        examKeyPoints: [
          'Distinguish AI/ML/DL, Supervised/Unsupervised/RL, and remember Logistic Regression = Classification.',
        ],
        studyOrder: {
          studyFirst: 'AI/ML/DL hierarchy and learning paradigms',
          dependencies: 'Foundation for all ML & Deep Learning topics',
          memorize: 'A* admissibility; 4 analytics stages; Logistic Regression is classification',
          understandPractically: 'Mapping business problems to Supervised/Unsupervised/RL',
          frequentlyConfused: 'Classification vs Clustering; Regression vs Logistic Regression',
          numericalPractice: 'Computing A* f(n) = g(n) + h(n) node expansions',
        },
      },
      resources: [
        ytSearch('ai01-v1', SID, 'ai-01', 'AI vs ML vs Deep Learning & Learning Types', 'StatQuest with Josh Starmer', 'Beginner', 'AI vs ML vs deep learning supervised unsupervised reinforcement'),
        docLink('ai01-d1', SID, 'ai-01', 'Machine Learning Overview', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/machine-learning/'),
      ],
    },
    {
      id: 'ai-02',
      subjectId: SID,
      order: 2,
      title: 'Mathematical Foundations',
      subtopics: ['Vectors, Matrices & Dot Products', 'Eigenvalues & Eigenvectors', 'Partial Derivatives & Gradients', 'Probability, Variance & Bayes'],
      studyContent: {
        summary:
          'Linear algebra represents datasets and weights, multivariate calculus drives gradient optimization, and probability quantifies uncertainty.',
        definitions: [
          { term: 'Gradient (nabla L)', definition: 'Vector of partial derivatives pointing in the direction of steepest ASCENDING slope; gradient descent steps in the opposite (-nabla L) direction.' },
          { term: 'Cosine Similarity', definition: 'Dot product normalized by vector magnitudes: (A . B) / (||A|| * ||B||), measuring angle alignment in [-1, 1].' },
        ],
        coreConcepts: [
          'Matrix multiplication (m x n) * (n x p) -> (m x p) requires inner dimensions to match.',
          'Variance Var(X) = E[(X - mu)^2]; Covariance Cov(X, Y) = E[(X - mu_X)(Y - mu_Y)]; Pearson Correlation r in [-1, 1].',
          'Eigenvectors Av = lambda*v identify principal variance directions in PCA.',
        ],
        advancedConcepts: [
          'L1 norm (Manhattan: sum |w_i|) encourages sparsity; L2 norm (Euclidean: sqrt(sum w_i^2)) shrinks weights smoothly.',
        ],
        practicalExample: {
          title: 'Cosine Similarity Between Embeddings',
          description: 'For A = [1, 0] and B = [1, 1], dot = 1, ||A|| = 1, ||B|| = sqrt(2), cosine similarity = 1/sqrt(2) ≈ 0.707.',
        },
        formulasAndDetails: [
          'Cosine similarity = (A . B) / (||A|| ||B||)',
          'Gradient Descent update: theta = theta - alpha * nabla J(theta)',
        ],
        commonMisconceptions: [
          'Confusing correlation r = 0 with statistical independence (non-linear relationships like Y = X^2 symmetric around 0 can have r = 0!).',
        ],
        examKeyPoints: [
          'Practice dot products, cosine similarity, matrix output dimensions, and partial derivative gradient updates.',
        ],
        studyOrder: {
          studyFirst: 'Matrix dimensions, dot product, and gradient descent update rule',
          dependencies: 'Underpins Linear Regression, PCA, SVM, and Neural Networks',
          memorize: 'Cosine similarity & Gradient Descent update formulas',
          understandPractically: 'Computing one gradient step on a quadratic loss',
          frequentlyConfused: 'Covariance (unbounded units) vs Correlation (normalized [-1, 1])',
          numericalPractice: 'Dot product, cosine similarity, and 1-step gradient updates',
        },
      },
      resources: [
        ytSearch('ai02-v1', SID, 'ai-02', 'Linear Algebra & Calculus for ML', '3Blue1Brown', 'Intermediate', '3Blue1Brown essence of linear algebra gradient descent'),
        docLink('ai02-d1', SID, 'ai-02', 'Mathematics for Machine Learning', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/mathematics-for-machine-learning/'),
      ],
    },
    {
      id: 'ai-03',
      subjectId: SID,
      order: 3,
      title: 'Python for AI and Data Analytics',
      subtopics: ['NumPy Vectorization & Broadcasting', 'Pandas DataFrames (loc vs iloc, groupby)', 'Matplotlib & Seaborn', 'Scikit-Learn Estimator API'],
      studyContent: {
        summary:
          'Python’s scientific stack (NumPy, Pandas, Scikit-Learn) achieves C-speed vectorized array math and clean tabular/modeling workflows.',
        definitions: [
          { term: 'Broadcasting (NumPy)', definition: 'Implicitly expanding compatible smaller array shapes (dimension 1 or trailing match) during vectorized arithmetic without copying memory.' },
          { term: 'loc vs iloc (Pandas)', definition: '`loc` indexes by label (inclusive end slice); `iloc` indexes by integer position (exclusive end slice).' },
        ],
        coreConcepts: [
          'Vectorized NumPy operations eliminate slow Python `for` loops.',
          'Scikit-Learn pipeline rule: call `fit_transform()` ONLY on training data, then `transform()` ONLY on validation/test data to prevent data leakage!',
        ],
        advancedConcepts: [
          'Axis convention: `axis=0` aggregates DOWN rows (per column); `axis=1` aggregates ACROSS columns (per row).',
        ],
        practicalExample: {
          title: 'NumPy Axis & Broadcasting Output',
          description: 'Adding shape (3, 4) array + shape (4,) array broadcasts across all 3 rows yielding shape (3, 4).',
          code: `import numpy as np\nX = np.array([[1, 2], [3, 4]])\nprint(X.sum(axis=0)) # [4, 6] (column sums)`,
          language: 'python',
        },
        formulasAndDetails: [
          'axis=0 -> collapse rows (column-wise); axis=1 -> collapse columns (row-wise)',
        ],
        commonMisconceptions: [
          'Calling `scaler.fit_transform(X_test)` on test data (causes data leakage!).',
          'Swapping `axis=0` and `axis=1` in NumPy/Pandas.',
        ],
        examKeyPoints: [
          'Know `loc` vs `iloc`, `axis=0` vs `axis=1`, broadcasting compatibility, and `fit` on train only.',
        ],
        studyOrder: {
          studyFirst: 'NumPy shapes/axes and Pandas loc/iloc',
          dependencies: 'Applied in Data Preprocessing and EDA',
          memorize: 'axis=0 vs axis=1; loc (label, inclusive) vs iloc (int, exclusive)',
          understandPractically: 'Writing Scikit-Learn Pipelines to prevent leakage',
          frequentlyConfused: 'fit_transform (train) vs transform (test)',
          numericalPractice: 'Predicting NumPy output shapes after broadcasting',
        },
      },
      resources: [
        ytSearch('ai03-v1', SID, 'ai-03', 'NumPy, Pandas & Scikit-Learn Tutorial', 'Corey Schafer', 'Beginner', 'Corey Schafer pandas tutorial numpy vectorization'),
        docLink('ai03-d1', SID, 'ai-03', 'Scikit-Learn Getting Started', 'Scikit-Learn Docs', 'Beginner', 'https://scikit-learn.org/stable/getting_started.html'),
      ],
    },
    {
      id: 'ai-04',
      subjectId: SID,
      order: 4,
      title: 'Data Collection and Pre-processing',
      subtopics: ['Missing Value Imputation', 'Outlier Handling', 'Feature Scaling (Min-Max vs Standardization)', 'Categorical Encoding (One-Hot vs Ordinal)'],
      studyContent: {
        summary:
          'Raw data requires cleaning, imputation, categorical encoding, and scaling before distance-based or gradient-based algorithms can train accurately.',
        definitions: [
          { term: 'Standardization (Z-Score)', definition: 'Transforms feature to mean 0 and unit variance: z = (x - mu) / sigma. Less sensitive to outliers than Min-Max.' },
          { term: 'Min-Max Normalization', definition: 'Scales values into [0, 1]: (x - min) / (max - min). Sensitive to extreme outliers.' },
        ],
        coreConcepts: [
          'Missing values: drop only if rare/MCAR; impute mean (symmetric numeric), median (skewed numeric), or mode (categorical).',
          'Encoding: Label/Ordinal encoding implies numeric order (0 < 1 < 2)—use One-Hot Encoding for nominal categories (e.g., City) so models don’t invent false ordering!',
          'Distance/gradient models (KNN, SVM, K-Means, Linear/Logistic Regression, Neural Nets, PCA) REQUIRE scaling; tree-based models (Decision Trees, Random Forest, XGBoost) are scale-invariant.',
        ],
        advancedConcepts: [
          'Dummy variable trap: dropping one column in One-Hot Encoding avoids perfect multicollinearity in unregularized Linear Regression.',
        ],
        practicalExample: {
          title: 'Z-Score & Min-Max Calculation',
          description: 'For values [10, 20, 30]: mean=20, min=10, max=30 -> Min-Max(20) = (20-10)/(30-10) = 0.5.',
        },
        formulasAndDetails: [
          'Min-Max: (x - x_min) / (x_max - x_min)',
          'Z-Score: (x - mu) / sigma',
        ],
        commonMisconceptions: [
          'Using Label Encoding (Lahore=0, Karachi=1, Islamabad=2) on nominal features fed to Linear Regression or KNN.',
        ],
        examKeyPoints: [
          'Know which algorithms need scaling (KNN/SVM/K-Means/PCA/NN) vs which do not (Decision Trees/RF), and Z-score vs Min-Max.',
        ],
        studyOrder: {
          studyFirst: 'Missing value strategy, One-Hot vs Label encoding, and Scaling',
          dependencies: 'Feeds directly into Feature Engineering and Model Training',
          memorize: 'Min-Max and Z-Score formulas; tree scale invariance',
          understandPractically: 'Avoiding data leakage during imputation and scaling',
          frequentlyConfused: 'Normalization ([0,1]) vs Standardization (mean 0, std 1)',
          numericalPractice: 'Computing Min-Max and Z-score values for small arrays',
        },
      },
      resources: [
        ytSearch('ai04-v1', SID, 'ai-04', 'Data Preprocessing, Scaling & Encoding', 'StatQuest with Josh Starmer', 'Beginner', 'feature scaling normalization standardization one hot encoding'),
        docLink('ai04-d1', SID, 'ai-04', 'Scikit-Learn Preprocessing Guide', 'Scikit-Learn Docs', 'Intermediate', 'https://scikit-learn.org/stable/modules/preprocessing.html'),
      ],
    },
    {
      id: 'ai-05',
      subjectId: SID,
      order: 5,
      title: 'Exploratory Data Analysis (EDA)',
      subtopics: ['Univariate & Bivariate Analysis', 'Histograms, Boxplots & Scatter Plots', 'Correlation Heatmaps & Multicollinearity', 'Class Imbalance Inspection'],
      studyContent: {
        summary:
          'EDA summarizes distributions, relationships, skewness, outliers, and class imbalance visually and statistically before selecting models.',
        definitions: [
          { term: 'Boxplot Components', definition: 'Displays Q1 (25th), Median Q2 (50th), Q3 (75th), whiskers at 1.5*IQR, and outlier points beyond.' },
          { term: 'Class Imbalance', definition: 'Severe skew in target label counts (e.g., 99% legitimate vs 1% fraud), rendering raw accuracy misleading.' },
        ],
        coreConcepts: [
          'Skewness check: right-skewed targets (prices, counts) often benefit from log(1 + x) transformation.',
          'High correlation between two predictor features signals multicollinearity (inflates linear regression coefficient variance).',
          'Checking target balance early dictates whether stratified splits, SMOTE, class weights, or F1/PR-AUC metrics are required.',
        ],
        advancedConcepts: [
          'VIF (Variance Inflation Factor = 1 / (1 - R_j^2)) quantifies multicollinearity (> 5 or 10 signals concern).',
        ],
        practicalExample: {
          title: 'IQR Outlier Detection',
          description: 'With Q1 = 20, Q3 = 40: IQR = 20, upper fence = 40 + 1.5*20 = 70. Value 75 is flagged as an outlier.',
        },
        formulasAndDetails: [
          'IQR = Q3 - Q1 | Fences: [Q1 - 1.5*IQR, Q3 + 1.5*IQR]',
        ],
        commonMisconceptions: [
          'Deleting every statistical outlier blindly without checking if it represents genuine rare events (like fraud or hardware failure).',
        ],
        examKeyPoints: [
          'Practice reading Boxplot quartiles/IQR fences and interpreting correlation matrices.',
        ],
        studyOrder: {
          studyFirst: 'Distributions, Boxplot IQR, and Correlation vs Causation',
          dependencies: 'Follows Data-Driven Problem Solving & Preprocessing',
          memorize: '1.5*IQR outlier rule and boxplot quartiles',
          understandPractically: 'Choosing appropriate plots (histogram, boxplot, scatter, heatmap)',
          frequentlyConfused: 'Pearson correlation (linear) vs Spearman correlation (monotonic rank)',
          numericalPractice: 'Computing Q1, Q2, Q3, IQR, and outlier fences',
        },
      },
      resources: [
        ytSearch('ai05-v1', SID, 'ai-05', 'Exploratory Data Analysis & Boxplots', 'StatQuest with Josh Starmer', 'Beginner', 'StatQuest boxplots correlation covariance EDA'),
        docLink('ai05-d1', SID, 'ai-05', 'Exploratory Data Analysis in Python', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/what-is-exploratory-data-analysis/'),
      ],
    },
    {
      id: 'ai-06',
      subjectId: SID,
      order: 6,
      title: 'Supervised Learning',
      subtopics: ['Linear & Logistic Regression', 'Decision Trees (Gini & Entropy)', 'Support Vector Machines (SVM & Kernel Trick)', 'K-Nearest Neighbors (KNN) & Naive Bayes'],
      studyContent: {
        summary:
          'Supervised algorithms learn predictive boundaries from labeled data—spanning parametric linear models, margin-maximizing SVMs, probabilistic Naive Bayes, instance-based KNN, and interpretable Decision Trees.',
        definitions: [
          { term: 'Entropy & Information Gain', definition: 'Entropy H(S) = -sum(p_i * log2(p_i)) measures impurity (0 = pure, 1 = 50/50 binary); ID3/C4.5 maximize Information Gain.' },
          { term: 'Gini Impurity', definition: 'Gini = 1 - sum(p_i^2) (0 = pure, 0.5 = 50/50 binary); default fast splitting metric in CART.' },
          { term: 'Support Vector Machine (SVM)', definition: 'Finds the maximum-margin hyperplane separating classes; uses the Kernel Trick (RBF, Poly) for non-linear boundaries.' },
        ],
        coreConcepts: [
          'Linear Regression minimizes MSE via OLS or Gradient Descent; L2 (Ridge) shrinks weights, L1 (Lasso) zeroes irrelevant weights for feature selection.',
          'Logistic Regression applies Sigmoid `1 / (1 + e^-z)` and minimizes Binary Cross-Entropy (Log Loss)—NOT MSE (MSE makes logistic loss non-convex!).',
          'KNN: non-parametric lazy learner (O(1) train, slow O(nd) inference); small K -> overfitting/high variance; large K -> underfitting/high bias.',
          'Naive Bayes assumes conditional independence among features given the class label; uses Laplace smoothing (+1) to avoid zero probabilities.',
        ],
        advancedConcepts: [
          'SVM decision boundary depends ONLY on Support Vectors—points outside the margin can be removed without moving the hyperplane!',
        ],
        practicalExample: {
          title: 'Computing Binary Entropy & Gini',
          description: 'Node with 3 Pos and 3 Neg: p=0.5 -> Entropy = -2*(0.5*log2(0.5)) = 1.0 bit; Gini = 1 - (0.25 + 0.25) = 0.5.',
        },
        formulasAndDetails: [
          'Sigmoid: sigma(z) = 1 / (1 + e^(-z))',
          'Entropy: H(S) = -sum(p_i log2 p_i) | Gini: 1 - sum(p_i^2)',
          'Ridge (L2): Loss + lambda*sum(w_i^2) | Lasso (L1): Loss + lambda*sum(|w_i|)',
        ],
        commonMisconceptions: [
          'Thinking small K in KNN causes high bias (small K = complex jagged boundary = LOW bias, HIGH variance!).',
        ],
        examKeyPoints: [
          'Master Entropy/Gini calculations, Ridge vs Lasso, KNN K-value bias-variance effect, and SVM support vectors.',
        ],
        studyOrder: {
          studyFirst: 'Linear/Logistic Regression, then Trees, KNN, SVM, Naive Bayes',
          dependencies: 'Core of Machine Learning section',
          memorize: 'Entropy, Gini, Sigmoid, Ridge vs Lasso, Naive Bayes independence assumption',
          understandPractically: 'Computing Information Gain for a 1-level tree split',
          frequentlyConfused: 'Small K vs Large K bias-variance; Ridge vs Lasso sparsity',
          numericalPractice: 'Gini/Entropy split calculations and Naive Bayes posterior math',
        },
      },
      resources: [
        ytSearch('ai06-v1', SID, 'ai-06', 'Regression, Decision Trees, SVM, KNN & Naive Bayes', 'StatQuest with Josh Starmer', 'Intermediate', 'StatQuest logistic regression decision trees SVM KNN Naive Bayes'),
        docLink('ai06-d1', SID, 'ai-06', 'Supervised Learning Algorithms', 'Scikit-Learn Docs', 'Intermediate', 'https://scikit-learn.org/stable/supervised_learning.html'),
      ],
    },
    {
      id: 'ai-07',
      subjectId: SID,
      order: 7,
      title: 'Ensemble Learning',
      subtopics: ['Bagging & Random Forests', 'Boosting (AdaBoost, Gradient Boosting, XGBoost)', 'Stacking', 'Variance vs Bias Reduction'],
      studyContent: {
        summary:
          'Ensemble methods combine multiple weak or base learners to achieve stronger generalization than any single model—Bagging reduces variance in parallel, while Boosting reduces bias sequentially.',
        definitions: [
          { term: 'Bagging (Bootstrap Aggregating)', definition: 'Trains independent models in parallel on bootstrap samples (with replacement) and averages/votes predictions to cut VARIANCE.' },
          { term: 'Boosting', definition: 'Trains models sequentially where each new model focuses on errors/residuals of previous models to reduce BIAS.' },
        ],
        coreConcepts: [
          'Random Forest = Bagging Decision Trees + random feature subset selection (`sqrt(p)` features per split) to decorrelate trees.',
          'Out-Of-Bag (OOB) validation in Bagging: each bootstrap sample leaves out ~36.8% (`1/e`) of rows, serving as free internal validation.',
          'Gradient Boosting fits each new tree to the negative gradient (pseudo-residuals) of the loss function.',
        ],
        advancedConcepts: [
          'Boosting is more prone to overfitting noisy labels than Random Forest if learning rate or tree count is too high.',
        ],
        practicalExample: {
          title: 'Why Random Forest Subsamples Features',
          description: 'If one feature is overwhelmingly strong, standard bagged trees all split on it at the root and become correlated; random feature subsets force diverse trees.',
        },
        formulasAndDetails: [
          'OOB probability per row: (1 - 1/n)^n -> 1/e ≈ 36.8%',
          'Bagging -> Variance reduction (parallel) | Boosting -> Bias reduction (sequential)',
        ],
        commonMisconceptions: [
          'Thinking Random Forests can be trained sequentially like Boosting, or swapping which reduces variance vs bias.',
        ],
        examKeyPoints: [
          'Memorize Bagging/RF = parallel, variance reduction; Boosting/XGBoost = sequential, bias reduction; OOB ~36.8%.',
        ],
        studyOrder: {
          studyFirst: 'Bagging vs Boosting principles and Random Forest feature subsampling',
          dependencies: 'Extends Decision Trees and Bias-Variance theory',
          memorize: 'Parallel Bagging (variance) vs Sequential Boosting (bias)',
          understandPractically: 'Choosing RF vs Gradient Boosting on noisy vs structured tabular data',
          frequentlyConfused: 'Bagging vs Boosting; Random Forest vs Extra Trees',
          numericalPractice: 'OOB fraction and majority-vote ensemble outputs',
        },
      },
      resources: [
        ytSearch('ai07-v1', SID, 'ai-07', 'Random Forests, AdaBoost & Gradient Boosting', 'StatQuest with Josh Starmer', 'Intermediate', 'StatQuest random forest gradient boost AdaBoost'),
        docLink('ai07-d1', SID, 'ai-07', 'Ensemble Methods in Scikit-Learn', 'Scikit-Learn Docs', 'Intermediate', 'https://scikit-learn.org/stable/modules/ensemble.html'),
      ],
    },
    {
      id: 'ai-08',
      subjectId: SID,
      order: 8,
      title: 'Unsupervised Learning',
      subtopics: ['K-Means Clustering & Elbow Method', 'Hierarchical Clustering & Dendrograms', 'DBSCAN Density Clustering', 'PCA (Principal Component Analysis)'],
      studyContent: {
        summary:
          'Unsupervised learning discovers clusters and low-dimensional latent subspaces without labeled targets.',
        definitions: [
          { term: 'K-Means', definition: 'Iterative centroid clustering minimizing Within-Cluster Sum of Squares (WCSS); assumes spherical equal-size clusters and requires K upfront.' },
          { term: 'PCA', definition: 'Orthogonal linear transformation projecting data onto uncorrelated principal components ordered by maximum variance explained.' },
        ],
        coreConcepts: [
          'K-Means steps: Initialize K centroids (K-Means++ improves stability) -> Assign points to nearest centroid -> Update centroids to cluster means -> Repeat until convergence.',
          'Agglomerative Hierarchical Clustering starts with N singleton clusters and merges closest pairs (Single/Complete/Average linkage) forming a Dendrogram.',
          'DBSCAN discovers arbitrary non-spherical cluster shapes and explicitly flags noise/outliers without needing K upfront.',
          'ALWAYS standardize features before K-Means and PCA so high-magnitude features do not dominate Euclidean distance or variance!',
        ],
        advancedConcepts: [
          'Silhouette score in [-1, 1] measures cohesion vs separation: `(b - a) / max(a, b)`.',
        ],
        practicalExample: {
          title: '1-Step K-Means Centroid Update',
          description: 'Cluster points (2, 4) and (4, 8) yield updated centroid ((2+4)/2, (4+8)/2) = (3, 6).',
        },
        formulasAndDetails: [
          'Silhouette: s = (b - a) / max(a, b) in [-1, 1]',
          'PCA covariance matrix is symmetric -> orthogonal eigenvectors',
        ],
        commonMisconceptions: [
          'Thinking K-Means always converges to the global optimum (it converges to a local minimum dependent on initialization!).',
        ],
        examKeyPoints: [
          'Know K-Means vs DBSCAN vs Hierarchical strengths, why PCA requires scaling, and Silhouette score interpretation.',
        ],
        studyOrder: {
          studyFirst: 'K-Means algorithm, Hierarchical linkage, and PCA intuition',
          dependencies: 'Uses Linear Algebra eigenvalues and Distance metrics',
          memorize: 'K-Means assumes spherical clusters & needs scaling; DBSCAN handles arbitrary shapes & noise',
          understandPractically: 'Executing 1–2 K-Means assignment/update iterations by hand',
          frequentlyConfused: 'PCA (unsupervised variance maximization) vs LDA (supervised class separation)',
          numericalPractice: '2D Euclidean centroid updates and variance-explained percentages',
        },
      },
      resources: [
        ytSearch('ai08-v1', SID, 'ai-08', 'K-Means, Hierarchical Clustering & PCA', 'StatQuest with Josh Starmer', 'Intermediate', 'StatQuest K-means hierarchical clustering PCA'),
        docLink('ai08-d1', SID, 'ai-08', 'Clustering & Decomposition Docs', 'Scikit-Learn Docs', 'Intermediate', 'https://scikit-learn.org/stable/modules/clustering.html'),
      ],
    },
    {
      id: 'ai-09',
      subjectId: SID,
      order: 9,
      title: 'Model Evaluation and Validation',
      subtopics: ['Bias-Variance Trade-off', 'Overfitting vs Underfitting', 'K-Fold Cross-Validation', 'Confusion Matrix, Precision, Recall, F1 & ROC-AUC'],
      studyContent: {
        summary:
          'Rigorous evaluation diagnoses underfitting (high bias) vs overfitting (high variance) and scores classifiers using confusion-matrix metrics tailored to domain cost.',
        definitions: [
          { term: 'Precision', definition: 'TP / (TP + FP) — Out of predicted positives, how many are truly positive? Critical when False Positives are costly (spam filter).' },
          { term: 'Recall (Sensitivity / TPR)', definition: 'TP / (TP + FN) — Out of actual positives, how many did we catch? Critical when False Negatives are dangerous (cancer screening, fraud).' },
          { term: 'F1-Score', definition: 'Harmonic mean of Precision and Recall: 2 * P * R / (P + R).' },
        ],
        coreConcepts: [
          'High Bias (Underfitting): BOTH training error and validation error are high. Fix: more features, more complex model, lower regularization.',
          'High Variance (Overfitting): training error is very low, validation error is high (large gap). Fix: more training data, regularization (L1/L2/dropout), pruning, simpler model.',
          'K-Fold Cross-Validation splits training data into K folds; Stratified K-Fold preserves class proportions.',
          'ROC Curve plots TPR (Recall) vs FPR = FP / (FP + TN) across probability thresholds; AUC = 0.5 is random guessing, 1.0 is perfect.',
        ],
        advancedConcepts: [
          'On heavily imbalanced datasets, Precision-Recall AUC (PR-AUC) is more informative than ROC-AUC because massive TN keeps FPR artificially low.',
        ],
        diagramType: 'bias_variance',
        practicalExample: {
          title: 'Confusion Matrix Metric Calculation',
          description: 'TP=40, FP=10, FN=20, TN=30: Precision = 40/50 = 0.80; Recall = 40/60 = 0.667; F1 = 2*(0.8*0.667)/(0.8+0.667) = 0.727; Accuracy = 70/100 = 70%.',
        },
        formulasAndDetails: [
          'Accuracy = (TP + TN) / Total',
          'Precision = TP / (TP + FP) | Recall = TP / (TP + FN)',
          'F1 = 2 * P * R / (P + R) = 2TP / (2TP + FP + FN)',
          'Specificity = TN / (TN + FP) | FPR = 1 - Specificity',
        ],
        commonMisconceptions: [
          'Using simple arithmetic average (P+R)/2 instead of harmonic mean for F1-score.',
          'Relying on Accuracy when 99% of examples belong to one class.',
        ],
        examKeyPoints: [
          'CONFUSION MATRIX NUMERICALS ARE GUARANTEED IN NSCT! Memorize Precision, Recall, F1, Specificity, and Bias vs Variance fixes.',
        ],
        studyOrder: {
          studyFirst: 'Confusion Matrix formulas and Bias-Variance diagnosis',
          dependencies: 'Applies across all Supervised & Deep Learning models',
          memorize: 'Precision, Recall, F1, Accuracy, FPR formulas; High Bias vs High Variance remedies',
          understandPractically: 'Choosing Precision vs Recall optimization based on domain risk',
          frequentlyConfused: 'Precision (denominator TP+FP) vs Recall (denominator TP+FN)',
          numericalPractice: 'Computing all metrics from 2x2 confusion matrices',
        },
      },
      resources: [
        ytSearch('ai09-v1', SID, 'ai-09', 'Confusion Matrix, Precision/Recall, ROC-AUC & Bias-Variance', 'StatQuest with Josh Starmer', 'Intermediate', 'StatQuest confusion matrix ROC AUC bias variance cross validation'),
        docLink('ai09-d1', SID, 'ai-09', 'Model Evaluation & Scoring', 'Scikit-Learn Docs', 'Intermediate', 'https://scikit-learn.org/stable/modules/model_evaluation.html'),
      ],
    },
    {
      id: 'ai-10',
      subjectId: SID,
      order: 10,
      title: 'Feature Engineering and Selection',
      subtopics: ['Polynomial & Interaction Features', 'Filter, Wrapper & Embedded Selection', 'Mutual Information & Chi-Square', 'Curse of Dimensionality'],
      studyContent: {
        summary:
          'Feature engineering crafts informative inputs, while feature selection discards redundant/noisy dimensions to combat the Curse of Dimensionality.',
        definitions: [
          { term: 'Curse of Dimensionality', definition: 'As feature count d grows exponentially, data points become sparse and Euclidean distances converge, degrading KNN/clustering.' },
        ],
        coreConcepts: [
          'Filter methods (Correlation, Chi-Square, Mutual Information): fast, model-agnostic pre-filtering.',
          'Wrapper methods (RFE, Forward/Backward Selection): evaluate subsets using actual model cross-validation (accurate, computationally expensive).',
          'Embedded methods (L1 Lasso, Decision Tree feature importance): select features naturally during training.',
        ],
        advancedConcepts: [
          'Always perform feature selection inside cross-validation folds to avoid optimistic selection bias.',
        ],
        practicalExample: {
          title: 'Embedded Selection via Lasso',
          description: 'L1 penalty geometry has diamond corners on coordinate axes, driving uninformative feature weights cleanly to 0.',
        },
        formulasAndDetails: [
          '3 Selection Families: Filter (statistical) | Wrapper (search+model) | Embedded (built-in)',
        ],
        commonMisconceptions: [
          'Running feature selection on the entire dataset BEFORE train/test splitting (leaks test information!).',
        ],
        examKeyPoints: [
          'Classify Filter vs Wrapper vs Embedded methods and understand the Curse of Dimensionality.',
        ],
        studyOrder: {
          studyFirst: 'Filter vs Wrapper vs Embedded selection and Curse of Dimensionality',
          dependencies: 'Bridges Preprocessing and Model Evaluation',
          memorize: 'Filter/Wrapper/Embedded examples (Chi2 / RFE / Lasso)',
          understandPractically: 'Engineering date/ratio interaction features without leakage',
          frequentlyConfused: 'Feature Selection (keeps subset of originals) vs Feature Extraction/PCA (projects to new axes)',
          numericalPractice: 'Dimensionality volume growth in high-d spaces',
        },
      },
      resources: [
        ytSearch('ai10-v1', SID, 'ai-10', 'Feature Engineering & Selection Methods', 'StatQuest with Josh Starmer', 'Intermediate', 'feature selection filter wrapper embedded curse of dimensionality'),
        docLink('ai10-d1', SID, 'ai-10', 'Feature Selection in Scikit-Learn', 'Scikit-Learn Docs', 'Intermediate', 'https://scikit-learn.org/stable/modules/feature_selection.html'),
      ],
    },
    {
      id: 'ai-11',
      subjectId: SID,
      order: 11,
      title: 'Deep Learning Fundamentals',
      subtopics: ['Perceptron & Multi-Layer Perceptron (MLP)', 'Activation Functions (ReLU, Sigmoid, Tanh, Softmax)', 'Backpropagation & Chain Rule', 'Optimizers (SGD, Momentum, Adam) & Dropout'],
      studyContent: {
        summary:
          'Deep Neural Networks stack parameterized linear layers with non-linear activations, trained via backpropagation and adaptive gradient optimizers.',
        definitions: [
          { term: 'Activation Function', definition: 'Non-linearity applied after `Wx + b`; without non-linear activations, any depth of stacked layers collapses to a single linear model!' },
          { term: 'Vanishing Gradient', definition: 'Gradients shrink exponentially toward 0 in early layers when saturating activations (Sigmoid/Tanh) are chained deeply.' },
        ],
        coreConcepts: [
          'ReLU (`max(0, x)`) mitigates vanishing gradients for positive inputs and is fast; LeakyReLU prevents "dying ReLU" when x < 0.',
          'Output layer pairing: Binary classification -> Sigmoid + Binary Cross-Entropy; Multiclass -> Softmax + Categorical Cross-Entropy; Regression -> Linear + MSE.',
          'Adam combines Momentum (first moment) and RMSProp (adaptive per-parameter second moment).',
          'Dropout randomly zeroes activations with probability p during training only (disabled/scaled at inference) to prevent co-adaptation overfitting.',
        ],
        advancedConcepts: [
          'Batch Normalization normalizes layer inputs per mini-batch, stabilizing and accelerating deep training.',
        ],
        practicalExample: {
          title: 'Counting Parameters in an MLP Layer',
          description: 'A Dense layer with 128 inputs and 64 neurons has (128 * 64) weights + 64 biases = 8,256 trainable parameters.',
        },
        formulasAndDetails: [
          'Dense layer params = (n_in * n_out) + n_out',
          'ReLU(x) = max(0, x) | Softmax(z_i) = e^(z_i) / sum(e^(z_j))',
        ],
        commonMisconceptions: [
          'Keeping Dropout active during test/inference time (must be turned off during evaluation!).',
          'Thinking a deep linear network without activation functions can learn XOR.',
        ],
        examKeyPoints: [
          'Know parameter counting, why non-linear activations are mandatory (XOR), Sigmoid vs ReLU vs Softmax, and Dropout train-vs-eval behavior.',
        ],
        studyOrder: {
          studyFirst: 'Perceptron, non-linear activations, and Backpropagation chain rule',
          dependencies: 'Feeds into CNNs, RNNs, and Transformers',
          memorize: 'Dense parameter count formula; Output activation+loss pairs; ReLU vs Sigmoid',
          understandPractically: 'Computing Softmax probabilities and parameter totals',
          frequentlyConfused: 'Epoch (full dataset pass) vs Iteration/Step (1 batch update)',
          numericalPractice: 'Counting MLP trainable parameters and Softmax outputs',
        },
      },
      resources: [
        ytSearch('ai11-v1', SID, 'ai-11', 'Neural Networks & Backpropagation', '3Blue1Brown', 'Intermediate', '3Blue1Brown neural networks backpropagation'),
        docLink('ai11-d1', SID, 'ai-11', 'Deep Learning Basics', 'MIT OpenCourseWare', 'Intermediate', 'https://ocw.mit.edu/'),
      ],
    },
    {
      id: 'ai-12',
      subjectId: SID,
      order: 12,
      title: 'Advanced Deep Learning',
      subtopics: ['CNN Architecture (Conv, Padding, Stride, Pooling)', 'RNNs, LSTM & Vanishing Gradients', 'Self-Attention & Transformers', 'Transfer Learning & Fine-Tuning'],
      studyContent: {
        summary:
          'Specialized deep architectures exploit structural inductive biases: CNNs capture spatial locality, RNNs/LSTMs model sequential recurrence, and Transformers model global context via parallel self-attention.',
        definitions: [
          { term: 'Convolution Output Size', definition: 'floor((W - K + 2P) / S) + 1 for input width W, kernel K, padding P, stride S.' },
          { term: 'Self-Attention', definition: 'Computes pairwise token relevance via `softmax((Q * K^T) / sqrt(d_k)) * V`, enabling parallel O(1) path length between any two tokens.' },
        ],
        coreConcepts: [
          'CNNs achieve weight sharing and translation equivariance via small sliding kernels + Pooling downsampling.',
          'LSTMs use Forget, Input, and Output gates plus a constant-error-carousel Cell State to preserve long-range sequence gradients.',
          'Transformers replace sequential recurrence with Multi-Head Self-Attention + Positional Encodings.',
        ],
        advancedConcepts: [
          'Residual skip connections (`y = F(x) + x` in ResNet) allow gradients to flow directly across very deep networks.',
        ],
        practicalExample: {
          title: 'CNN Output Dimension Formula',
          description: 'Input 32x32, 3x3 kernel (K=3), padding P=1, stride S=1 -> floor((32 - 3 + 2)/1) + 1 = 32x32.',
        },
        formulasAndDetails: [
          'Conv output dim = floor((W - K + 2P) / S) + 1',
          'Scaled Dot-Product Attention: softmax(Q K^T / sqrt(d_k)) V',
        ],
        commonMisconceptions: [
          'Thinking Transformers preserve token order automatically without Positional Encodings (self-attention alone is permutation-equivariant!).',
        ],
        examKeyPoints: [
          'Memorize the CNN output dimension formula and why Transformers scale dot products by `1/sqrt(d_k)` and require positional encodings.',
        ],
        studyOrder: {
          studyFirst: 'CNN convolution math, LSTM gates, and Transformer Q/K/V attention',
          dependencies: 'Extends Deep Learning Fundamentals to CV & NLP',
          memorize: 'floor((W - K + 2P)/S) + 1; Attention formula; Positional Encoding necessity',
          understandPractically: 'Calculating feature-map spatial dimensions across Conv+Pool layers',
          frequentlyConfused: 'RNN sequential bottleneck vs Transformer parallel attention',
          numericalPractice: 'CNN output dimensions and parameter counts vs Dense layers',
        },
      },
      resources: [
        ytSearch('ai12-v1', SID, 'ai-12', 'CNNs, LSTMs & Transformers Attention', '3Blue1Brown', 'Advanced', '3Blue1Brown transformers attention CNN LSTM'),
        docLink('ai12-d1', SID, 'ai-12', 'Convolutional & Attention Networks', 'Stanford CS231n', 'Advanced', 'https://cs231n.github.io/convolutional-networks/'),
      ],
    },
    {
      id: 'ai-13',
      subjectId: SID,
      order: 13,
      title: 'Natural Language Processing',
      subtopics: ['Tokenization, Stemming & Lemmatization', 'Bag of Words & TF-IDF', 'Word Embeddings (Word2Vec)', 'LLMs & RAG Basics'],
      studyContent: {
        summary:
          'NLP transforms unstructured text into dense semantic representations—progressing from sparse TF-IDF counts to Word2Vec embeddings and Transformer language models.',
        definitions: [
          { term: 'TF-IDF', definition: 'Term Frequency * Inverse Document Frequency: rewards words frequent in one document but rare across the overall corpus.' },
          { term: 'Stemming vs Lemmatization', definition: 'Stemming crudely chops suffixes ("studies"->"studi"); Lemmatization uses vocabulary/morphology to return valid dictionary roots ("better"->"good").' },
        ],
        coreConcepts: [
          'Subword tokenization (BPE / WordPiece) balances character flexibility and word vocabulary size, eliminating out-of-vocabulary failures.',
          'Word2Vec (CBOW / Skip-Gram) maps semantically similar words nearby in vector space (`king - man + woman ≈ queen`).',
          'Bag-of-Words loses word order ("dog bites man" == "man bites dog").',
        ],
        advancedConcepts: [
          'Retrieval-Augmented Generation (RAG) grounds LLM responses by injecting retrieved relevant vector-search chunks into the prompt context.',
        ],
        practicalExample: {
          title: 'TF-IDF Intuition',
          description: 'Common stopwords ("the", "is") appear in 100% of documents -> IDF = log(N / N) = 0 -> TF-IDF weight drops to zero.',
        },
        formulasAndDetails: [
          'IDF(t) = log(N / df(t))',
        ],
        commonMisconceptions: [
          'Assuming Bag-of-Words or TF-IDF preserves word ordering or syntax.',
        ],
        examKeyPoints: [
          'Contrast Stemming vs Lemmatization, BoW vs Word2Vec, and compute TF-IDF weights.',
        ],
        studyOrder: {
          studyFirst: 'Text preprocessing (stem/lemma), TF-IDF, and Word2Vec',
          dependencies: 'Connects Cosine Similarity & Transformers',
          memorize: 'TF-IDF intuition (IDF=0 for universal words); Stemming vs Lemmatization',
          understandPractically: 'Computing TF-IDF on a 3-document mini corpus',
          frequentlyConfused: 'Stemming (rule-based chop) vs Lemmatization (dictionary root)',
          numericalPractice: 'TF, IDF, and TF-IDF calculation',
        },
      },
      resources: [
        ytSearch('ai13-v1', SID, 'ai-13', 'NLP: TF-IDF, Word2Vec & Transformers', 'StatQuest with Josh Starmer', 'Intermediate', 'StatQuest word2vec TF-IDF transformers NLP'),
        docLink('ai13-d1', SID, 'ai-13', 'Stanford CS224N NLP Resources', 'Stanford Online', 'Advanced', 'https://web.stanford.edu/class/cs224n/'),
      ],
    },
    {
      id: 'ai-14',
      subjectId: SID,
      order: 14,
      title: 'Computer Vision',
      subtopics: ['Image Representation & Color Channels', 'Filters, Edge Detection (Sobel) & Morphological Ops', 'Classification, Object Detection (YOLO) & Segmentation', 'IoU (Intersection over Union) & mAP'],
      studyContent: {
        summary:
          'Computer Vision processes pixel tensors to classify images, localize bounding boxes (IoU/YOLO), and segment pixels semantically or by instance.',
        definitions: [
          { term: 'IoU (Intersection over Union)', definition: 'Area of overlap between predicted and ground-truth bounding boxes divided by area of their union, in [0, 1].' },
          { term: 'Semantic vs Instance Segmentation', definition: 'Semantic labels every pixel by class (all cars share one mask); Instance distinguishes individual objects (car 1, car 2).' },
        ],
        coreConcepts: [
          'An RGB image of size H x W has tensor shape (H, W, 3); grayscale has 1 channel.',
          'Sobel filters compute horizontal/vertical intensity gradients to detect edges.',
          'Non-Maximum Suppression (NMS) removes overlapping duplicate bounding boxes keeping highest-confidence detections.',
        ],
        advancedConcepts: [
          'Data augmentation (random horizontal flips, crops, color jitter) expands effective training variety without overfitting.',
        ],
        practicalExample: {
          title: 'Calculating IoU',
          description: 'If Predicted box [0,0,4,4] (area 16) and True box [2,0,6,4] (area 16) overlap on [2,0,4,4] (area 8): Union = 16 + 16 - 8 = 24 -> IoU = 8/24 = 0.333.',
        },
        formulasAndDetails: [
          'IoU = Area(A intersect B) / (Area(A) + Area(B) - Area(A intersect B))',
        ],
        commonMisconceptions: [
          'Confusing Object Detection (bounding box + class) with Semantic Segmentation (pixel-wise mask without instance separation).',
        ],
        examKeyPoints: [
          'Practice IoU bounding box math and know Classification vs Detection vs Semantic/Instance Segmentation.',
        ],
        studyOrder: {
          studyFirst: 'Pixel tensors, CV task taxonomy, and IoU metric',
          dependencies: 'Applies CNNs',
          memorize: 'IoU formula; Semantic vs Instance segmentation; NMS purpose',
          understandPractically: 'Calculating 2D bounding-box IoU overlaps',
          frequentlyConfused: 'Object Detection vs Semantic Segmentation vs Instance Segmentation',
          numericalPractice: 'IoU overlap area calculations',
        },
      },
      resources: [
        ytSearch('ai14-v1', SID, 'ai-14', 'Computer Vision: Detection, Segmentation & IoU', 'Stanford Online', 'Intermediate', 'Stanford CS231n object detection semantic segmentation IoU'),
        docLink('ai14-d1', SID, 'ai-14', 'Stanford CS231n Computer Vision Notes', 'Stanford University', 'Intermediate', 'https://cs231n.github.io/'),
      ],
    },
    {
      id: 'ai-15',
      subjectId: SID,
      order: 15,
      title: 'Big Data Analytics (Introductory)',
      subtopics: ['5 Vs of Big Data', 'HDFS Distributed Storage', 'MapReduce Paradigm', 'Spark In-Memory Processing & Streaming'],
      studyContent: {
        summary:
          'Big Data systems scale horizontally across commodity clusters to store and process massive datasets using distributed file systems, MapReduce, and in-memory engines like Apache Spark.',
        definitions: [
          { term: '5 Vs of Big Data', definition: 'Volume (scale), Velocity (ingestion speed), Variety (structured/semi/unstructured), Veracity (trust/quality), Value.' },
          { term: 'MapReduce', definition: 'Batch processing model splitting work into parallel Map (key-value emit), Shuffle/Sort (group by key), and Reduce (aggregate) phases.' },
        ],
        coreConcepts: [
          'HDFS splits large files into blocks (typically 128 MB) replicated across DataNodes (default replication factor 3) coordinated by a NameNode.',
          'Apache Spark outperforms Hadoop MapReduce for iterative ML workloads by caching RDDs/DataFrames in RAM instead of writing intermediate stages to disk.',
          'Batch processing (high throughput, scheduled) vs Stream processing (Apache Kafka/Flink low-latency continuous events).',
        ],
        advancedConcepts: [
          'Data skew in Shuffle causes "straggler" reducer tasks unless salted keys are used.',
        ],
        practicalExample: {
          title: 'WordCount in MapReduce',
          description: 'Map emits `(word, 1)` -> Shuffle groups identical words (`("data", [1, 1, 1])`) -> Reduce sums counts `("data", 3)`.',
        },
        formulasAndDetails: [
          'HDFS default block = 128 MB | default replication = 3x',
        ],
        commonMisconceptions: [
          'Thinking MapReduce is faster than Spark for iterative gradient descent (disk I/O between MapReduce steps makes it much slower).',
        ],
        examKeyPoints: [
          'Know the 5 Vs, HDFS NameNode vs DataNode, and why Spark beats MapReduce on iterative ML.',
        ],
        studyOrder: {
          studyFirst: '5 Vs, HDFS architecture, and MapReduce vs Spark',
          dependencies: 'Connects Databases (Data Warehousing) & Distributed Systems',
          memorize: '5 Vs; NameNode (metadata) vs DataNode (blocks); Spark in-memory advantage',
          understandPractically: 'Tracing a Map -> Shuffle -> Reduce pipeline',
          frequentlyConfused: 'Hadoop MapReduce (disk-staged batch) vs Spark (in-memory DAG)',
          numericalPractice: 'HDFS storage footprint with replication factor 3',
        },
      },
      resources: [
        ytSearch('ai15-v1', SID, 'ai-15', 'Big Data, HDFS, MapReduce & Spark', 'freeCodeCamp', 'Beginner', 'Hadoop HDFS MapReduce Apache Spark explained'),
        docLink('ai15-d1', SID, 'ai-15', 'Big Data & MapReduce Overview', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/map-reduce-in-hadoop/'),
      ],
    },
    {
      id: 'ai-16',
      subjectId: SID,
      order: 16,
      title: 'Model Deployment and MLOps Basics',
      subtopics: ['Model Serialization & Serving APIs', 'Data Drift vs Concept Drift', 'Model Versioning & Monitoring', 'CI/CD/CT Pipelines'],
      studyContent: {
        summary:
          'MLOps bridges experimental notebooks and reliable production services via reproducible pipelines, model registries, inference APIs, and continuous drift monitoring.',
        definitions: [
          { term: 'Data (Covariate) Drift', definition: 'Input feature distribution P(X) changes over time (e.g., inflation shifts income ranges) even if true X->Y relationship stays constant.' },
          { term: 'Concept Drift', definition: 'Underlying relationship P(Y|X) changes (e.g., fraud patterns or consumer preferences shift), invalidating old decision boundaries.' },
        ],
        coreConcepts: [
          'Reproducibility requires versioning code, hyperparameters, model artifacts, AND training data snapshots.',
          'Latency vs Throughput: online REST/gRPC inference optimizes single-request latency; batch scoring optimizes throughput.',
          'Shadow deployment and A/B testing validate live accuracy safely before full traffic cutover.',
        ],
        advancedConcepts: [
          'Feature Stores prevent training-serving skew by sharing identical feature transformation definitions offline and online.',
        ],
        practicalExample: {
          title: 'Data Drift vs Concept Drift',
          description: 'Older houses entering a portal = Data Drift. Remote work suddenly changing how square footage affects rent = Concept Drift.',
        },
        formulasAndDetails: [
          'Data Drift = P(X) shifts | Concept Drift = P(Y|X) shifts',
        ],
        commonMisconceptions: [
          'Assuming a model with 95% test accuracy stays accurate indefinitely after deployment without monitoring.',
        ],
        examKeyPoints: [
          'Clearly distinguish Data Drift P(X) from Concept Drift P(Y|X) and know training-serving skew.',
        ],
        studyOrder: {
          studyFirst: 'Data Drift vs Concept Drift and Serving patterns',
          dependencies: 'Applies SE CI/CD to Machine Learning',
          memorize: 'Data Drift P(X) vs Concept Drift P(Y|X)',
          understandPractically: 'Designing retraining triggers based on monitored drift metrics',
          frequentlyConfused: 'Data Drift vs Concept Drift',
          numericalPractice: 'Inference latency & throughput budgeting',
        },
      },
      resources: [
        ytSearch('ai16-v1', SID, 'ai-16', 'MLOps, Model Deployment & Drift Monitoring', 'freeCodeCamp', 'Intermediate', 'MLOps data drift concept drift model deployment'),
        docLink('ai16-d1', SID, 'ai-16', 'MLOps Concepts Overview', 'Microsoft Learn', 'Intermediate', 'https://learn.microsoft.com/en-us/azure/machine-learning/concept-model-management-and-deployment'),
      ],
    },
    {
      id: 'ai-17',
      subjectId: SID,
      order: 17,
      title: 'AI Ethics, Security and Privacy',
      subtopics: ['Algorithmic Bias & Fairness', 'Explainable AI (SHAP, LIME)', 'Privacy (Differential Privacy, Federated Learning)', 'Adversarial Attacks & Prompt Injection'],
      studyContent: {
        summary:
          'Responsible AI ensures equitable decisions, transparent interpretability, privacy-preserving training, and resilience against adversarial manipulation.',
        definitions: [
          { term: 'Federated Learning', definition: 'Trains a shared global model across decentralized user devices by sending weight updates instead of raw private data.' },
          { term: 'Differential Privacy', definition: 'Injects calibrated mathematical noise so output statistics cannot reveal whether any single individual’s record was in the dataset.' },
        ],
        coreConcepts: [
          'Removing protected attributes (gender, zip code) alone does NOT guarantee fairness because correlated proxy features remain!',
          'Explainability: SHAP (Shapley game-theoretic global/local feature attributions) and LIME (local surrogate explanations).',
          'AI Security threats: Data Poisoning (corrupting training data), Adversarial Examples (tiny input perturbations fooling classifiers), Model Extraction, Prompt Injection.',
        ],
        advancedConcepts: [
          'Fairness definitions (Demographic Parity vs Equalized Odds) can conflict mathematically when base rates differ across groups.',
        ],
        practicalExample: {
          title: 'Proxy Bias Trap',
          description: 'Dropping race/ethnicity while keeping postal code in a hiring model still reproduces historical geographic bias.',
        },
        formulasAndDetails: [
          'Interpretability: Intrinsic (Linear/Small Trees) vs Post-Hoc (SHAP, LIME)',
        ],
        commonMisconceptions: [
          'Thinking "dropping sensitive columns = unbiased model" (proxy variables preserve bias).',
        ],
        examKeyPoints: [
          'Know Federated Learning vs Differential Privacy, Proxy Bias, SHAP/LIME, and Data Poisoning vs Adversarial Evasion.',
        ],
        studyOrder: {
          studyFirst: 'Algorithmic bias/proxies, Federated Learning, and Explainability',
          dependencies: 'Connects ML to Cyber Security & Privacy',
          memorize: 'SHAP/LIME; Federated Learning vs Differential Privacy; Proxy bias',
          understandPractically: 'Auditing datasets for proxy leakage and adversarial risks',
          frequentlyConfused: 'Data Poisoning (train-time attack) vs Adversarial Evasion (inference-time attack)',
          numericalPractice: 'Evaluating group TPR/FPR disparity across confusion matrices',
        },
      },
      resources: [
        ytSearch('ai17-v1', SID, 'ai-17', 'AI Ethics, Fairness, SHAP & Federated Learning', 'StatQuest with Josh Starmer', 'Intermediate', 'AI ethics algorithmic fairness SHAP LIME federated learning'),
        docLink('ai17-d1', SID, 'ai-17', 'NIST AI Risk Management Framework', 'NIST', 'Intermediate', 'https://www.nist.gov/itl/ai-risk-management-framework'),
      ],
    },
  ],
};
