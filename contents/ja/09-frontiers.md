# 研究の最前線

<!-- MAGI -->
> この章の本文は AI（MAGI）が出典をもとに書いた初稿で、専門家の査読はまだ受けていません。誤りや古くなった記述は、出典を添えた Issue または Pull Request で指摘してください。
> 本章で扱う技術の多くは研究段階にあり、日常の診療で使えるとは限りません。

## この章で扱うこと

がん研究はいまどこまで進み、何が未解決なのか。

本章は、本書の中で最も早く古くなる章である。
そのため、個々の成果を網羅することよりも、研究がどのような道筋で進み、新しい技術が何を可能にし、どこに限界があるのかという見取り図を示すことを目指す。

まず、基礎研究の発見が臨床の治療になるまでの道のりを説明する。
続いて、腫瘍を細胞一つひとつの水準で、また組織の中の位置とともに読む単一細胞解析と空間解析、血液でがんを調べるリキッドバイオプシー、細胞療法とがんワクチンなどの新しい免疫療法、そして AI のがん研究への応用を取り上げる。
最後に、がん研究に残された大きな問いを整理する。

## 研究の進み方（基礎研究から臨床試験へ）

### 発見から治療へ

新しいがんの治療は、おおむね次のような段階を経て生まれる。

1. **基礎研究**: がんの仕組みを解明し、治療の標的となる分子や現象を見つける。
2. **前臨床研究**: 培養細胞や動物モデルで、候補となる薬や治療法の効果と安全性を調べる。
3. **臨床試験**: ヒトで効果と安全性を確かめる。
4. **承認と普及**: 規制当局の審査を経て承認され、診療ガイドラインに取り入れられる。
5. **市販後の評価**: 実際の診療で使われたデータから、長期の安全性や効果を評価する。

基礎研究の発見を臨床へ橋渡しする研究を**トランスレーショナル・リサーチ**と呼ぶ。
BCR-ABL の発見からイマチニブの臨床応用[^rowley1973][^druker2001]、PD-1 の発見から免疫チェックポイント阻害薬[^ishida1992][^topalian2012]への道のりは、その代表例である。

### 臨床試験の相

| 相 | 主な目的 | 規模の目安 |
| --- | --- | --- |
| 第 I 相 | 安全性を確かめ、推奨される投与量を決める | 少数（数十人程度） |
| 第 II 相 | 有効性の手がかりを得る（奏効率など） | 数十〜百数十人程度 |
| 第 III 相 | 標準治療と比べて優れているかを、ランダム化比較試験で確かめる | 数百〜数千人 |

がんの領域では、臨床試験に入った候補薬のうち、最終的に承認に至るものの割合が、他の疾患領域に比べて低いことが知られている[^wong2019]。
動物モデルでの効果がヒトでは再現されないこと、腫瘍の不均一性、適切な患者を選ぶバイオマーカーがないことなどが、その理由として挙げられる。

### 試験の設計の変化

分子標的薬と遺伝子検査の普及によって、臨床試験の設計も変わってきた。
一つの遺伝子異常をもつ多様ながんを一つの試験で扱う**バスケット試験**、一つのがんの患者を遺伝子異常ごとに異なる治療に振り分ける**アンブレラ試験**などが行われている。
ミスマッチ修復の欠損をもつ腫瘍への免疫チェックポイント阻害薬のように[^le2015]、臓器を問わない承認も生まれている。

### 大規模なゲノム研究

2000 年代後半からは、多数の腫瘍のゲノムを国際的に解析するプロジェクトが進められた。
米国のがんゲノムアトラス（TCGA）は、多くの種類のがんについて、ゲノム・遺伝子発現・エピゲノムなどのデータを体系的に集め、がんの種類を横断して比べる解析を進めた[^weinstein2013]。
さらに国際的な共同研究（PCAWG）は、2,600 を超える腫瘍の全ゲノムを解析し、がんのゲノムの全体像を描いた[^pcawg2020]。
こうしたデータは公開され、世界中の研究者が利用できる共有の資源となっている。

## 単一細胞解析と空間解析

### 腫瘍の中の多様性

一つの腫瘍の中には、遺伝子の変化や性質の異なるがん細胞が混在している（腫瘍内不均一性）。
ガーリンガーらは、腎細胞がんの一つの腫瘍の複数の部位を解析し、部位によって異なる変異が見つかることを示した[^gerlinger2012]。
一か所の生検だけでは腫瘍全体の姿を捉えきれないこと、そしてこの不均一性が治療抵抗性の源になりうることは、ノーウェルのクローン進化説[^nowell1976]の現代的な裏づけでもある。

### 単一細胞解析

従来のゲノム解析や遺伝子発現解析は、多数の細胞をすりつぶした平均を測っていた。
**単一細胞解析**は、細胞を一つずつ分けて、その遺伝子発現などを測る技術である。
ティロッシュらは、転移性の悪性黒色腫の腫瘍から数千個の細胞を取り出して単一細胞 RNA シーケンスを行い、がん細胞・免疫細胞・間質の細胞が多様な状態で共存する「生態系」としての腫瘍の姿を描き出した[^tirosh2016]。
単一細胞解析は、治療に抵抗する細胞の状態や、腫瘍微小環境（第3章参照）の細胞どうしのやりとりを調べる強力な手段となっている。

### 空間解析

単一細胞解析では、組織をばらばらにするため、細胞が組織のどこにあったかという情報が失われる。
**空間トランスクリプトミクス**は、組織の切片の上で、位置の情報を保ったまま遺伝子の発現を測る技術である[^stahl2016]。
がん細胞と免疫細胞がどこで接しているか、腫瘍の縁と中心で何が違うかといった、空間的な構造と機能の関係を調べられるようになった。

## リキッドバイオプシー

### 血液でがんを調べる

腫瘍の細胞が死ぬと、その DNA の断片が血液中に漏れ出す。
これを**循環腫瘍 DNA**（ctDNA）と呼ぶ。
血液などの体液から ctDNA や循環腫瘍細胞を調べる方法を、組織を採る生検（バイオプシー）に対して**リキッドバイオプシー**と呼ぶ[^wan2017]。

リキッドバイオプシーには、次のような用途が期待されている[^wan2017]。

| 用途 | 内容 |
| --- | --- |
| 治療薬の選択 | 組織の採取が難しいとき、血液から治療の標的となる遺伝子変異を調べる（すでに一部は診療で使われている） |
| 耐性の監視 | 治療中に、薬剤耐性をもたらす新しい変異の出現をとらえる |
| 微小残存病変の検出 | 手術の後に、画像では見えないがんの残りを ctDNA で検出し、再発の危険を見積もる |
| 早期発見 | 症状のない人の血液から、がんを見つける |

### 多がん早期発見の試み

コーエンらは、血液中の ctDNA の変異とタンパク質のマーカーを組み合わせた検査（CancerSEEK）で、8 種類のがんを手術で切除できる段階で検出し、発生した臓器の推定も試みた[^cohen2018]。
こうした多がん早期発見の検査は、検診の対象となっていないがんを見つけられる可能性がある。
一方で、早期のがんほど ctDNA の量が少なく検出が難しいこと、偽陽性や過剰診断の問題（第7章参照）、そして何よりも、検査によって**死亡が減るかどうか**がまだ示されていないことが、課題として残されている。

## 細胞療法と新しい免疫療法

### CAR-T 細胞療法の広がりと限界

CAR-T 細胞療法は、B 細胞性の白血病やリンパ腫などの造血器腫瘍で高い効果を示した[^maude2018][^june2018]。
しかし固形がんでは、まだ大きな成功に至っていない。
その理由として、がん細胞だけに発現し正常な細胞には発現しない標的が少ないこと、CAR-T 細胞が腫瘍の中に入り込みにくいこと、腫瘍微小環境が T 細胞の働きを抑えること（第3章参照）などが挙げられている[^june2018]。
これらを克服するため、複数の標的を認識する CAR、免疫の抑制に抵抗するよう改変した細胞、他人の細胞から作る既製品の細胞（同種 CAR-T）などの研究が進められている。

### 腫瘍浸潤リンパ球と TCR-T

腫瘍の中に入り込んでいる T 細胞（腫瘍浸潤リンパ球、TIL）を取り出して大量に増やし、体に戻す治療や、がんの抗原を認識する T 細胞受容体（TCR）の遺伝子を導入した T 細胞を使う治療（TCR-T）も研究されている[^rosenberg2015]。
これらは、細胞の表面の分子しか認識できない CAR と違い、細胞の中のタンパク質に由来する抗原も標的にできる。

### ネオアンチゲンとがんワクチン

がん細胞の遺伝子の変異からは、正常な細胞にはない異常なタンパク質の断片（**ネオアンチゲン**）が生まれ、免疫の標的となりうる。
変異の多い腫瘍ほど免疫チェックポイント阻害薬が効きやすいという観察は[^le2015]、ネオアンチゲンが免疫の攻撃の重要な目印であることを示唆している。

患者ごとの腫瘍のネオアンチゲンを解析し、それを狙う**個別化がんワクチン**を作る研究が進んでいる。
ロハスらは、膵がんの患者に対して、手術の後に個別化した mRNA ネオアンチゲンワクチンを、免疫チェックポイント阻害薬・化学療法と組み合わせて投与する第 I 相試験を行い、一部の患者でワクチンに反応する T 細胞が誘導されたことを報告した[^rojas2023]。
免疫療法が効きにくいとされてきた膵がんでの結果として注目されているが、少数の患者を対象とした初期の試験であり、効果の確認には今後の比較試験が必要である。

### 「創薬が不可能な標的」への挑戦

長く「創薬が不可能」とされてきた KRAS に対して、G12C 変異を標的とする薬剤が登場したことは[^skoulidis2021]、創薬の技術の進歩を象徴している。
他の KRAS の変異型や、MYC のような転写因子など、従来は狙えなかった標的に対する薬剤の開発も進められている。

## AI とがん研究

### 画像の診断

深層学習（AI の一分野、本書の姉妹書『AI』を参照）は、画像の認識で大きな進歩を遂げ、がんの診断への応用が進んでいる。

- **皮膚がん**: エステバらは、約 13 万枚の皮膚病変の画像で学習した深層学習のモデルが、皮膚がんの分類で皮膚科専門医と同等の性能を示したと報告した[^esteva2017]。
- **乳がん検診**: マッキニーらは、英国と米国のマンモグラフィの画像で、AI のシステムが乳がんの検出において放射線科医と同等以上の性能を示しうることを報告した[^mckinney2020]。
- **病理画像**: カターらは、通常の染色をした病理組織の画像だけから、消化器がんのマイクロサテライト不安定性を深層学習で予測できることを示した[^kather2019]。高価な遺伝子検査の対象者を絞り込むなどの用途が期待される。

### 研究の加速

AI は、診断だけでなく、研究そのものの進め方も変えつつある。
タンパク質の立体構造をアミノ酸配列から高い精度で予測する AlphaFold は[^jumper2021]、創薬の標的となるタンパク質の構造の理解を大きく進めた。
ほかにも、大量のゲノムデータの解析、新しい薬の候補となる分子の設計、臨床試験に適した患者の選択などに、AI が利用されている。

### 課題

医療への AI の応用には、次のような課題がある[^topol2019]。

- **検証**: 研究段階の高い性能が、別の病院や異なる患者集団でも再現されるか。後ろ向きのデータでの評価だけでなく、実際の診療での前向きな評価が必要である。
- **偏り**: 学習に使ったデータに偏りがあると、特定の集団で性能が下がるおそれがある。
- **説明可能性と責任**: AI がなぜその判断をしたのかが分かりにくく、誤りが生じたときの責任の所在が問題となる。
- **患者の利益**: 診断の精度が上がることが、患者の死亡の減少や QOL の改善に結びつくかを示す必要がある。

AI は医療者を置き換えるものではなく、医療者と患者の判断を支える道具として位置づけられることが多い[^topol2019]。

## 未解決の問い

最後に、がん研究に残された大きな問いを整理する。
これらは、本書の各章とも深くつながっている。

### 転移

転移はがんによる死亡の大部分の原因であるにもかかわらず、がんの生物学の中で最も理解の進んでいない領域とされてきた[^lambert2017]。
がん細胞がいつ、どのように原発巣を離れるのか、休眠中の細胞が何をきっかけに再び増え始めるのか、そして転移をどう防ぎ、治すのかは、依然として大きな課題である（第3章参照）。

### 治療抵抗性と腫瘍の進化

分子標的薬も免疫療法も、多くの場合、やがてがんが抵抗性を獲得する。
腫瘍内の不均一性とクローン進化[^gerlinger2012][^nowell1976]をふまえ、抵抗性の出現をあらかじめ見越した治療（薬の組み合わせや投与の順序の工夫など）を設計できるかが問われている。

### 免疫療法が効く人と効かない人

免疫チェックポイント阻害薬は一部の患者に長く続く効果をもたらすが、多くの患者には効かない。
その違いを生む要因を解明し、効かない腫瘍を効く腫瘍に変える方法を見つけることは、現在のがん研究の中心的な課題の一つである。

### がんの全体像の理解

ホールマークの枠組みは、2000 年、2011 年、2022 年と改訂され続けてきた[^hanahan2022]。
表現型の可塑性、エピジェネティックな再プログラム化、マイクロバイオームなど、新しい要素が加わるたびに、がんの理解はより複雑になっている。
ゲノムの解析は大きく進んだが[^pcawg2020][^alexandrov2020]、遺伝子の変化から腫瘍の振る舞いまでを統一的に説明することは、まだできていない。

### 早期発見と過剰診断

がんをより早く見つける技術が進む一方で、見つけたがんのどれが命にかかわり、どれが治療を必要としないのかを見分ける方法は十分ではない（第7章参照）。
早期発見の技術を、死亡を減らすことにどう結びつけるかが問われている。

### 公平性

新しい診断と治療の恩恵は、すべての人に等しく届いているわけではない。
国や地域、所得によって、がんの種類も、受けられる医療も大きく異なる（第1章参照）[^bray2024]。
高額な治療を社会としてどう支えるか、医療資源の乏しい地域でどう予防と治療を届けるかは、科学だけでなく社会の課題でもある（第8章参照）。

これらの問いに答えが出たとき、本章は書き換えられることになる。
その改訂に参加することも、本書の読者に開かれている。

[^rowley1973]: Janet D. Rowley, "A New Consistent Chromosomal Abnormality in Chronic Myelogenous Leukaemia Identified by Quinacrine Fluorescence and Giemsa Staining," *Nature* 243, no. 5405 (1973): 290–293, https://doi.org/10.1038/243290a0. PMID: 4126434.

[^druker2001]: Brian J. Druker et al., "Efficacy and Safety of a Specific Inhibitor of the BCR-ABL Tyrosine Kinase in Chronic Myeloid Leukemia," *New England Journal of Medicine* 344, no. 14 (2001): 1031–1037, https://doi.org/10.1056/NEJM200104053441401. PMID: 11287972.

[^ishida1992]: Yasumasa Ishida et al., "Induced Expression of PD-1, a Novel Member of the Immunoglobulin Gene Superfamily, upon Programmed Cell Death," *EMBO Journal* 11, no. 11 (1992): 3887–3895, https://doi.org/10.1002/j.1460-2075.1992.tb05481.x. PMID: 1396582.

[^topalian2012]: Suzanne L. Topalian et al., "Safety, Activity, and Immune Correlates of Anti–PD-1 Antibody in Cancer," *New England Journal of Medicine* 366, no. 26 (2012): 2443–2454, https://doi.org/10.1056/NEJMoa1200690. PMID: 22658127.

[^wong2019]: Chi Heem Wong, Kien Wei Siah, and Andrew W. Lo, "Estimation of Clinical Trial Success Rates and Related Parameters," *Biostatistics* 20, no. 2 (2019): 273–286, https://doi.org/10.1093/biostatistics/kxx069. PMID: 29394327.

[^le2015]: Dung T. Le et al., "PD-1 Blockade in Tumors with Mismatch-Repair Deficiency," *New England Journal of Medicine* 372, no. 26 (2015): 2509–2520, https://doi.org/10.1056/NEJMoa1500596. PMID: 26028255.

[^weinstein2013]: Cancer Genome Atlas Research Network et al., "The Cancer Genome Atlas Pan-Cancer Analysis Project," *Nature Genetics* 45, no. 10 (2013): 1113–1120, https://doi.org/10.1038/ng.2764. PMID: 24071849.

[^pcawg2020]: ICGC/TCGA Pan-Cancer Analysis of Whole Genomes Consortium, "Pan-Cancer Analysis of Whole Genomes," *Nature* 578, no. 7793 (2020): 82–93, https://doi.org/10.1038/s41586-020-1969-6.

[^gerlinger2012]: Marco Gerlinger et al., "Intratumor Heterogeneity and Branched Evolution Revealed by Multiregion Sequencing," *New England Journal of Medicine* 366, no. 10 (2012): 883–892, https://doi.org/10.1056/NEJMoa1113205. PMID: 22397650.

[^nowell1976]: Peter C. Nowell, "The Clonal Evolution of Tumor Cell Populations," *Science* 194, no. 4260 (1976): 23–28, https://doi.org/10.1126/science.959840. PMID: 959840.

[^tirosh2016]: Itay Tirosh et al., "Dissecting the Multicellular Ecosystem of Metastatic Melanoma by Single-Cell RNA-Seq," *Science* 352, no. 6282 (2016): 189–196, https://doi.org/10.1126/science.aad0501. PMID: 27124452.

[^stahl2016]: Patrik L. Ståhl et al., "Visualization and Analysis of Gene Expression in Tissue Sections by Spatial Transcriptomics," *Science* 353, no. 6294 (2016): 78–82, https://doi.org/10.1126/science.aaf2403. PMID: 27365449.

[^wan2017]: Jonathan C. M. Wan et al., "Liquid Biopsies Come of Age: Towards Implementation of Circulating Tumour DNA," *Nature Reviews Cancer* 17, no. 4 (2017): 223–238, https://doi.org/10.1038/nrc.2017.7. PMID: 28233803.

[^cohen2018]: Joshua D. Cohen et al., "Detection and Localization of Surgically Resectable Cancers with a Multi-Analyte Blood Test," *Science* 359, no. 6378 (2018): 926–930, https://doi.org/10.1126/science.aar3247. PMID: 29348365.

[^maude2018]: Shannon L. Maude et al., "Tisagenlecleucel in Children and Young Adults with B-Cell Lymphoblastic Leukemia," *New England Journal of Medicine* 378, no. 5 (2018): 439–448, https://doi.org/10.1056/NEJMoa1709866. PMID: 29385370.

[^june2018]: Carl H. June and Michel Sadelain, "Chimeric Antigen Receptor Therapy," *New England Journal of Medicine* 379, no. 1 (2018): 64–73, https://doi.org/10.1056/NEJMra1706169. PMID: 29972754.

[^rosenberg2015]: Steven A. Rosenberg and Nicholas P. Restifo, "Adoptive Cell Transfer as Personalized Immunotherapy for Human Cancer," *Science* 348, no. 6230 (2015): 62–68, https://doi.org/10.1126/science.aaa4967. PMID: 25838374.

[^rojas2023]: Luis A. Rojas et al., "Personalized RNA Neoantigen Vaccines Stimulate T Cells in Pancreatic Cancer," *Nature* 618, no. 7963 (2023): 144–150, https://doi.org/10.1038/s41586-023-06063-y. PMID: 37165196.

[^skoulidis2021]: Ferdinandos Skoulidis et al., "Sotorasib for Lung Cancers with *KRAS* p.G12C Mutation," *New England Journal of Medicine* 384, no. 25 (2021): 2371–2381, https://doi.org/10.1056/NEJMoa2103695. PMID: 34096690.

[^esteva2017]: Andre Esteva et al., "Dermatologist-Level Classification of Skin Cancer with Deep Neural Networks," *Nature* 542, no. 7639 (2017): 115–118, https://doi.org/10.1038/nature21056. PMID: 28117445.

[^mckinney2020]: Scott Mayer McKinney et al., "International Evaluation of an AI System for Breast Cancer Screening," *Nature* 577, no. 7788 (2020): 89–94, https://doi.org/10.1038/s41586-019-1799-6. PMID: 31894144.

[^kather2019]: Jakob Nikolas Kather et al., "Deep Learning Can Predict Microsatellite Instability Directly from Histology in Gastrointestinal Cancer," *Nature Medicine* 25, no. 7 (2019): 1054–1056, https://doi.org/10.1038/s41591-019-0462-y. PMID: 31160815.

[^jumper2021]: John Jumper et al., "Highly Accurate Protein Structure Prediction with AlphaFold," *Nature* 596, no. 7873 (2021): 583–589, https://doi.org/10.1038/s41586-021-03819-2. PMID: 34265844.

[^topol2019]: Eric J. Topol, "High-Performance Medicine: The Convergence of Human and Artificial Intelligence," *Nature Medicine* 25, no. 1 (2019): 44–56, https://doi.org/10.1038/s41591-018-0300-7. PMID: 30617339.

[^lambert2017]: Arthur W. Lambert, Diwakar R. Pattabiraman, and Robert A. Weinberg, "Emerging Biological Principles of Metastasis," *Cell* 168, no. 4 (2017): 670–691, https://doi.org/10.1016/j.cell.2016.11.037. PMID: 28187288.

[^hanahan2022]: Douglas Hanahan, "Hallmarks of Cancer: New Dimensions," *Cancer Discovery* 12, no. 1 (2022): 31–46, https://doi.org/10.1158/2159-8290.CD-21-1059. PMID: 35022204.

[^alexandrov2020]: Ludmil B. Alexandrov et al., "The Repertoire of Mutational Signatures in Human Cancer," *Nature* 578, no. 7793 (2020): 94–101, https://doi.org/10.1038/s41586-020-1943-3. PMID: 32025018.

[^bray2024]: Freddie Bray et al., "Global Cancer Statistics 2022: GLOBOCAN Estimates of Incidence and Mortality Worldwide for 36 Cancers in 185 Countries," *CA: A Cancer Journal for Clinicians* 74, no. 3 (2024): 229–263, https://doi.org/10.3322/caac.21834. PMID: 38572751.
<!-- /MAGI -->
