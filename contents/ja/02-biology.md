# がんの生物学

<!-- MAGI -->
> この章の本文は AI（MAGI）が出典をもとに書いた初稿で、専門家の査読はまだ受けていません。誤りや古くなった記述は、出典を添えた Issue または Pull Request で指摘してください。

## この章で扱うこと

正常な細胞はどのような仕組みの破綻によってがんになるのか。

第1章「[がんとは何か](01-what-is-cancer.md)」では、がんを、一つの細胞に始まり、少数の能力（ホールマーク）を段階的に獲得していった細胞集団として定義した。
本章では、その枠組みであるハナハンとワインバーグの「がんのホールマーク（hallmarks of cancer）」が 2000 年の提唱から 2011 年・2022 年の改訂を経てどう変わってきたかを詳しく見ていく[^hanahan2000][^hanahan2011][^hanahan2022]。
このホールマークの系譜を背骨とし、その土台となった古典的な仮説——クローン進化説[^nowell1976]、ツーヒット仮説[^knudson1971]、多段階発がんモデル[^fearon1990]——とあわせて、がんの生物学の基本的な考え方を説明する。

腫瘍と周囲の組織・免疫・血管との関わりは第3章「[腫瘍と宿主](03-tumor-and-host.md)」で詳しく扱う。

## がんのホールマーク

### 2000 年：六つの獲得形質

ハナハンとワインバーグは 2000 年の総説で、多様ながんに共通して見られる性質を、がん細胞が段階的に獲得する六つの能力として整理した[^hanahan2000]。

1. 増殖シグナルの自給（self-sufficiency in growth signals）
2. 増殖抑制シグナルへの不応答（insensitivity to anti-growth signals）
3. アポトーシスの回避（evading apoptosis）
4. 無限の複製能（limitless replicative potential）
5. 持続的な血管新生（sustained angiogenesis）
6. 組織浸潤と転移（tissue invasion and metastasis）

この総説は、がんの多様な遺伝子変化を個別に列挙するのではなく、それらが細胞にもたらす少数の機能的な変化に還元して理解しようとした点に意義がある。
また、腫瘍をがん細胞だけの塊ではなく、正常な細胞も含む複雑な組織として捉える視点を示した[^hanahan2000]。

### 2011 年：「次世代」への拡張

2011 年の改訂では、六つのホールマークが次のように言い換えられた[^hanahan2011]。

| 2000 年の表現 | 2011 年の表現 |
| --- | --- |
| 増殖シグナルの自給 | 増殖シグナルの維持（sustaining proliferative signaling） |
| 増殖抑制シグナルへの不応答 | 増殖抑制因子の回避（evading growth suppressors） |
| アポトーシスの回避 | 細胞死への抵抗（resisting cell death） |
| 無限の複製能 | 無限の複製能の獲得（enabling replicative immortality） |
| 持続的な血管新生 | 血管新生の誘導（inducing angiogenesis） |
| 組織浸潤と転移 | 浸潤と転移の活性化（activating invasion and metastasis） |

さらに、次の二つが加えられた[^hanahan2011]。

- **ホールマークの獲得を可能にする特性（enabling characteristics）**: ゲノムの不安定性と変異（genome instability and mutation）、腫瘍を促進する炎症（tumor-promoting inflammation）。ゲノムの不安定性はホールマークの獲得を早める遺伝的多様性を生み、炎症は複数のホールマークの機能を後押しする。
- **新たなホールマークの候補（emerging hallmarks）**: エネルギー代謝の再プログラム化（reprogramming energy metabolism）、免疫による破壊の回避（evading immune destruction）。

また、腫瘍には一見正常な細胞が動員されており、それらが「腫瘍微小環境（tumor microenvironment）」を形作ってホールマークの獲得に寄与することが強調された[^hanahan2011]。

### 2022 年：新しい次元

2022 年、ハナハンは単著でさらなる拡張を提案した[^hanahan2022]。

- **表現型の可塑性と分化の破綻**（phenotypic plasticity and disrupted differentiation）を、独立したホールマークの候補とする。
- **非変異性のエピジェネティックな再プログラム化**（nonmutational epigenetic reprogramming）と**多様なマイクロバイオーム**（polymorphic microbiomes）を、ホールマークの獲得を可能にする特性に加える。
- **老化細胞**（senescent cells）を、腫瘍微小環境で機能的に重要な細胞の種類に加える。

この論文はホールマークを、がんの表現型と遺伝子型の膨大な複雑さを暫定的な原理へと絞り込む「発見的な道具（heuristic tool）」と位置づけている[^hanahan2022]。
ホールマークは確定した法則の一覧ではなく、知見の蓄積に応じて改訂され続ける整理の枠組みとして読むべきである。

### 各ホールマークの分子的な中身

ホールマークは抽象的な「能力」の一覧だが、それぞれの背後には具体的な遺伝子と経路がある。
代表的な対応を下の表に示す。個々の遺伝子については、本章の以下の節で改めて取り上げる。

| ホールマーク | 代表的な分子の変化 |
| --- | --- |
| 増殖シグナルの維持 | 受容体型チロシンキナーゼ（EGFR、HER2 など）の変異・増幅、*RAS* の活性化変異、*MYC* の過剰発現[^prior2012][^dang2012] |
| 増殖抑制因子の回避 | がん抑制遺伝子 *RB1*・*TP53* の不活化[^friend1986][^vogelstein2000] |
| 細胞死への抵抗 | p53 による細胞死の誘導の喪失、BCL-2 などの抗アポトーシス因子の過剰[^vogelstein2000] |
| 無限の複製能の獲得 | テロメラーゼの再活性化などによるテロメアの維持[^hanahan2011] |
| 血管新生の誘導 | VEGF などの血管新生因子の産生（第3章参照）[^folkman1971] |
| 浸潤と転移の活性化 | 上皮間葉転換（EMT）など、細胞の接着と運動の変化（第3章参照）[^lambert2017] |
| エネルギー代謝の再プログラム化 | 好気的解糖への依存（ワールブルク効果）[^vanderheiden2009] |
| 免疫による破壊の回避 | 抗原提示の低下、PD-L1 などによる免疫の抑制（第3章参照） |


## 発がんの機構と多段階発がん

### クローン進化

ノーウェルは 1976 年に、多くの腫瘍は単一の細胞から生じ、もとのクローンの中で獲得された遺伝的な変異にもとづいて、より悪性度の高い亜集団が順に選択されることで腫瘍が進展する、という考えを提唱した[^nowell1976]。
腫瘍の細胞集団は正常な細胞よりも遺伝的に不安定であり、この不安定性と選択の過程の結果として、進行したがんは核型の上でも生物学的にも患者ごとに大きく異なる。
ノーウェルは同じ論文で、そのため治療は患者ごとに個別化する必要があり、さらに治療に抵抗性をもつ亜集団の出現によって治療が阻まれうることも指摘している[^nowell1976]。

がんを細胞集団の中で起きる進化の過程として捉えるこの見方は、現在の腫瘍内の不均一性や薬剤耐性の理解の出発点になっている。

### 多段階発がんモデル

フィアロンとフォーゲルシュタインは 1990 年に、大腸がんを例として、正常な上皮から腺腫（良性の腫瘍）を経てがんに至る過程を、遺伝子の変化の積み重ねとして説明するモデルを示した[^fearon1990]。
このモデルの要点は次のとおりである。

- 大腸の腫瘍は、がん遺伝子の活性化とがん抑制遺伝子の不活化の両方を伴う変異によって生じる。
- 悪性の腫瘍が生じるには少なくとも 4〜5 個の遺伝子の変異が必要であり、良性の腫瘍ではより少ない。
- 変化には好まれる順序があるものの、腫瘍の生物学的な性質を決めるのは順序よりも変化の総体（蓄積）である。

このモデルでは、組織の形態の変化（過形成、早期・中期・後期の腺腫、がん、転移）に、第5染色体長腕（5q）の欠失、DNA の低メチル化、*ras* 遺伝子の変異、18q の欠失、17p の欠失といった分子の変化が対応づけられた[^fearon1990]。
組織の段階と分子の変化を一対一に近い形で結びつけたこの図式は、多段階発がんの典型例として広く参照されている。

その後、5q で失われていた遺伝子として家族性大腸腺腫症の原因遺伝子 *APC* が同定され[^kinzler1991]、17p の欠失の標的は *TP53* であることが明らかになった[^vogelstein2000]。
こうして、モデルの各段階は具体的な遺伝子の名前で語られるようになった。

ゲノム全体を読む技術が普及した 2010 年代には、多数の腫瘍のゲノム解析から、がんの全体像がより定量的に描かれるようになった[^vogelstein2013]。
フォーゲルシュタインらの整理によれば、大腸がんや乳がんのような一般的な固形がんでは、腫瘍の増殖に直接寄与する「ドライバー」変異は一つの腫瘍あたりおおむね数個から 10 個程度で、それ以外の大多数の変異は増殖に寄与しない「パッセンジャー」変異である[^vogelstein2013]。
また、多数の腫瘍に繰り返し見つかるドライバー遺伝子は百数十個程度に限られ、それらは細胞の運命・生存・ゲノムの維持に関わる十数個の経路にまとめられるとされた[^vogelstein2013]。


## がん遺伝子とがん抑制遺伝子

がんに関わる遺伝子は、大きく二つに分けて考えられる。
活性化によって細胞の増殖を促す**がん遺伝子**（oncogene）と、不活化によって増殖の歯止めが失われる**がん抑制遺伝子**（tumor suppressor gene）である。
多段階発がんモデルは、大腸がんがこの両方の変化を伴って生じることを示した[^fearon1990]。

### ツーヒット仮説

がん抑制遺伝子の考え方の起点の一つが、クヌドソンが 1971 年に網膜芽細胞腫（小児の眼のがん）の統計的な解析から導いたツーヒット仮説である[^knudson1971]。
クヌドソンは 48 例の観察と既報にもとづき、網膜芽細胞腫は二つの変異によって生じると考えた。

- **遺伝性の型**: 一つ目の変異が生殖細胞を通じて受け継がれ、二つ目の変異が体細胞に生じる。
- **非遺伝性の型**: 二つの変異がいずれも体細胞に生じる。

一つ目の変異を受け継いだ人では、二つ目の変異によって一人あたり平均およそ三つの腫瘍が生じると見積もられ、ポアソン分布を用いると、腫瘍が生じない保因者、片眼だけに生じる人、両眼に生じる人がいることをこの数で説明できる[^knudson1971]。

遺伝性の型では腫瘍が両眼に多発しやすいという観察を、変異の回数という単純な仮定で説明したことが、この仮説の強みであった。

1986 年、フレンドらは網膜芽細胞腫と骨肉腫の発生にかかわる遺伝子を含む DNA 断片を単離し、これが後に *RB1* と呼ばれる遺伝子となった[^friend1986]。
両方の対立遺伝子が失われてはじめて機能が失われる、という *RB1* の性質は、がん抑制遺伝子という概念の原型となった。

### がん遺伝子とがん抑制遺伝子の違い

がん遺伝子とがん抑制遺伝子は、しばしば車のアクセルとブレーキにたとえられる。

| | がん遺伝子 | がん抑制遺伝子 |
| --- | --- | --- |
| 正常での役割 | 増殖を促す（アクセル） | 増殖を抑える、傷ついた細胞を止める（ブレーキ） |
| がんでの変化 | 機能が強まる（活性化変異、増幅、転座） | 機能が失われる（欠失、不活化変異、メチル化による沈黙） |
| 必要な変化の数 | 二つの対立遺伝子のうち一つで足りることが多い（優性に働く） | 原則として二つとも失われる必要がある（ツーヒット） |
| 代表例 | *RAS*、*MYC*、*EGFR*、*HER2*（*ERBB2*）、*BCR-ABL* | *TP53*、*RB1*、*APC*、*BRCA1*/*BRCA2* |

### 代表的ながん遺伝子

- **RAS**: 細胞の外からの増殖シグナルを内部へ伝える分子スイッチ（低分子量 GTP 結合タンパク質）である。*KRAS*・*NRAS*・*HRAS* の三つがあり、ヒトのがん全体のおよそ 4 分の 1 で、いずれかに活性化変異が見られると見積もられている[^prior2012]。変異した RAS はスイッチが入りっぱなしになり、増殖シグナルを出し続ける。長く「創薬が不可能な標的」とされてきたが、2021 年には KRAS G12C 変異を標的とする薬剤ソトラシブの臨床成績が報告された[^skoulidis2021]。
- **MYC**: 多数の遺伝子の転写を調節する転写因子で、細胞の増殖・代謝・タンパク質合成を広く促す。多くのがんで遺伝子の増幅や転座によって過剰に発現している[^dang2012]。
- **BCR-ABL**: 第 9 染色体と第 22 染色体の転座（フィラデルフィア染色体）によって生じる融合遺伝子で、常に活性化したチロシンキナーゼをつくり、慢性骨髄性白血病の原因となる[^rowley1973][^druker2001]。

### 代表的ながん抑制遺伝子

- **TP53**: 「ゲノムの守護者」とも呼ばれる転写因子 p53 をコードする。DNA の損傷やがん遺伝子の異常な活性化などのストレスを感知すると、細胞周期を止めて修復させるか、修復できなければアポトーシスや老化を誘導する[^vogelstein2000]。ヒトのがんで最も高頻度に変異している遺伝子の一つであり、p53 の経路はほぼすべてのがんで何らかの形で損なわれていると考えられている[^vogelstein2000]。
- **RB1**: 細胞周期の G1 期から S 期への進行を抑える。ツーヒット仮説の対象となった遺伝子である[^knudson1971][^friend1986]。
- **APC**: Wnt シグナルを抑える。家族性大腸腺腫症の原因遺伝子で、大腸がんの多段階発がんの最初期に失われることが多い[^kinzler1991]。
- **BRCA1/BRCA2**: 相同組換えによる DNA 二本鎖切断の修復に関わり、生殖細胞系列の変異は遺伝性乳がん卵巣がんの原因となる（第7章参照）[^miki1994]。


## 遺伝子変異とゲノムの不安定性

がん細胞の集団は正常な細胞よりも遺伝的に不安定であり、その不安定性が亜集団の選択と腫瘍の進展を駆動するという見方は、ノーウェルのクローン進化説にすでに含まれていた[^nowell1976]。
2011 年の改訂では、ゲノムの不安定性と変異が、ホールマークの獲得を早める遺伝的多様性を生み出す特性として明示された[^hanahan2011]。

ゲノムの不安定性は、大きく二つの型に分けて理解されてきた[^lengauer1998]。

- **染色体の不安定性**（chromosomal instability, CIN）: 細胞分裂のたびに染色体の数や構造の異常が高い頻度で生じる状態。多くの固形がんに見られる。
- **マイクロサテライト不安定性**（microsatellite instability, MSI）: DNA の複製の誤りを正すミスマッチ修復の機能が失われ、短い繰り返し配列（マイクロサテライト）の長さが変わる変異が蓄積する状態。リンチ症候群に伴う大腸がんなどで見られる。

DNA の修復機構の異常は、がんの原因であると同時に治療の手がかりにもなる。
たとえばミスマッチ修復の欠損した腫瘍は変異が非常に多く、免疫に「異物」として認識されやすいため、免疫チェックポイント阻害薬がよく効くことが示されている[^le2015]。

### 変異シグネチャー

変異は、その原因によって残す「指紋」が異なる。
たとえば、たばこの煙に含まれる化学物質と紫外線とでは、どの塩基がどの塩基に置き換わりやすいかの傾向が違う。
アレクサンドロフらは、数千例の腫瘍のゲノムに含まれる変異を数学的に分解し、20 種類以上の**変異シグネチャー**（mutational signature）を抽出した[^alexandrov2013]。
シグネチャーの中には、加齢、喫煙、紫外線、APOBEC 酵素の活性、DNA 修復の欠損などと結びつくものがあり、腫瘍のゲノムから、それがどのような過程を経て生じたかをさかのぼって推定できるようになった[^alexandrov2013]。


## エピジェネティクス

遺伝子の塩基配列を変えずに遺伝子の働きを変える仕組みを、エピジェネティクスと呼ぶ。
多段階発がんモデルには、すでに DNA の低メチル化が分子の変化の一つとして含まれていた[^fearon1990]。
2022 年の改訂では、DNA の変異を伴わないエピジェネティックな再プログラム化が、ホールマークの獲得を可能にする独立した特性として提案された[^hanahan2022]。

エピジェネティックな制御の主な担い手は次のとおりである[^baylin2011]。

- **DNA メチル化**: シトシン塩基（主に CpG 配列）へのメチル基の付加。遺伝子の上流（プロモーター）の CpG アイランドがメチル化されると、その遺伝子の転写は抑えられる。
- **ヒストン修飾**: DNA が巻きつくタンパク質であるヒストンのアセチル化・メチル化など。クロマチンの開き具合を変え、遺伝子の働きやすさを調節する。
- **クロマチンの構造**: クロマチンを再構築する複合体などが、ゲノムのどの領域を読めるようにするかを決める。

がん細胞では、ゲノム全体としては DNA のメチル化が低下する一方で、がん抑制遺伝子のプロモーターなど特定の領域では過剰なメチル化が起こるという、一見矛盾した変化が同時に見られる[^baylin2011]。
ゲノム全体の低メチル化は、1983 年にファインバーグとフォーゲルシュタインがヒトのがんで初めて報告した[^feinberg1983]。
プロモーターの過剰なメチル化によって沈黙したがん抑制遺伝子は、塩基配列の変異がなくても機能を失っており、ツーヒットの「一撃」の代わりになりうる[^baylin2011]。
また、ゲノム解析の進展によって、クロマチンの調節にかかわる遺伝子そのものが多くのがんで変異していることも分かってきた[^baylin2011]。

エピジェネティックな変化は、塩基配列の変化と違って原理的には元に戻せる。
このため、DNA メチル化酵素やヒストン脱アセチル化酵素を阻害する薬剤が、一部の造血器腫瘍の治療に用いられている[^baylin2011]。


## がん細胞の代謝

2011 年の改訂では、エネルギー代謝の再プログラム化が新たなホールマークの候補として加えられた[^hanahan2011]。
その代表例が、酸素があってもがん細胞が解糖系に強く依存する現象で、20 世紀前半にワールブルクが報告したことから「ワールブルク効果」と呼ばれる[^hanahan2011]。

ワールブルクは 1956 年の論文で、がん細胞は酸素があっても大量のブドウ糖を乳酸へと分解する（好気的解糖）ことを示し、その原因を呼吸（ミトコンドリアでの酸化的リン酸化）の障害に求めた[^warburg1956]。
しかし、その後の研究で、多くのがん細胞のミトコンドリアは機能しており、呼吸の障害が主な原因であるという説明は支持されていない[^vanderheiden2009]。

現在では、好気的解糖は、急速に増える細胞の需要に合わせた適応として理解されている[^vanderheiden2009]。
解糖はエネルギー（ATP）を得る効率では呼吸に劣るが、ブドウ糖の分解の途中でできる代謝物を、核酸・脂質・アミノ酸といった新しい細胞を作る材料に回すことができる。
増殖する細胞にとっては、エネルギーの効率よりも材料の供給が重要であり、正常な細胞でも盛んに増殖するリンパ球などでは同様の代謝が見られる[^vanderheiden2009]。
この代謝の切り替えには、増殖シグナルの経路や MYC などのがん遺伝子が関わっている[^dang2012][^vanderheiden2009]。

がん細胞がブドウ糖を盛んに取り込む性質は、診断に利用されている。
放射性同位元素で標識したブドウ糖の類似物質（FDG）を投与し、その集まり方を画像化する FDG-PET は、がんの広がりや転移の検索に用いられる（第4章「[診断](04-diagnosis.md)」参照）[^vanderheiden2009]。

[^hanahan2000]: Douglas Hanahan and Robert A. Weinberg, "The Hallmarks of Cancer," *Cell* 100, no. 1 (2000): 57–70, https://doi.org/10.1016/S0092-8674(00)81683-9. PMID: 10647931.

[^hanahan2011]: Douglas Hanahan and Robert A. Weinberg, "Hallmarks of Cancer: The Next Generation," *Cell* 144, no. 5 (2011): 646–674, https://doi.org/10.1016/j.cell.2011.02.013. PMID: 21376230.

[^hanahan2022]: Douglas Hanahan, "Hallmarks of Cancer: New Dimensions," *Cancer Discovery* 12, no. 1 (2022): 31–46, https://doi.org/10.1158/2159-8290.CD-21-1059. PMID: 35022204.

[^nowell1976]: Peter C. Nowell, "The Clonal Evolution of Tumor Cell Populations," *Science* 194, no. 4260 (1976): 23–28, https://doi.org/10.1126/science.959840. PMID: 959840.

[^knudson1971]: Alfred G. Knudson Jr., "Mutation and Cancer: Statistical Study of Retinoblastoma," *Proceedings of the National Academy of Sciences of the United States of America* 68, no. 4 (1971): 820–823, https://doi.org/10.1073/pnas.68.4.820. PMID: 5279523.

[^fearon1990]: Eric R. Fearon and Bert Vogelstein, "A Genetic Model for Colorectal Tumorigenesis," *Cell* 61, no. 5 (1990): 759–767, https://doi.org/10.1016/0092-8674(90)90186-I. PMID: 2188735.
[^prior2012]: Ian A. Prior, Paul D. Lewis, and Carla Mattos, "A Comprehensive Survey of Ras Mutations in Cancer," *Cancer Research* 72, no. 10 (2012): 2457–2467, https://doi.org/10.1158/0008-5472.CAN-11-2612. PMID: 22589270.

[^dang2012]: Chi V. Dang, "MYC on the Path to Cancer," *Cell* 149, no. 1 (2012): 22–35, https://doi.org/10.1016/j.cell.2012.03.003. PMID: 22464321.

[^friend1986]: Stephen H. Friend et al., "A Human DNA Segment with Properties of the Gene That Predisposes to Retinoblastoma and Osteosarcoma," *Nature* 323, no. 6089 (1986): 643–646, https://doi.org/10.1038/323643a0. PMID: 2877398.

[^vogelstein2000]: Bert Vogelstein, David Lane, and Arnold J. Levine, "Surfing the p53 Network," *Nature* 408, no. 6810 (2000): 307–310, https://doi.org/10.1038/35042675. PMID: 11099028.

[^folkman1971]: Judah Folkman, "Tumor Angiogenesis: Therapeutic Implications," *New England Journal of Medicine* 285, no. 21 (1971): 1182–1186, https://doi.org/10.1056/NEJM197111182852108. PMID: 4938153.

[^lambert2017]: Arthur W. Lambert, Diwakar R. Pattabiraman, and Robert A. Weinberg, "Emerging Biological Principles of Metastasis," *Cell* 168, no. 4 (2017): 670–691, https://doi.org/10.1016/j.cell.2016.11.037. PMID: 28187288.

[^vanderheiden2009]: Matthew G. Vander Heiden, Lewis C. Cantley, and Craig B. Thompson, "Understanding the Warburg Effect: The Metabolic Requirements of Cell Proliferation," *Science* 324, no. 5930 (2009): 1029–1033, https://doi.org/10.1126/science.1160809. PMID: 19460998.

[^kinzler1991]: Kenneth W. Kinzler et al., "Identification of FAP Locus Genes from Chromosome 5q21," *Science* 253, no. 5020 (1991): 661–665, https://doi.org/10.1126/science.1651562. PMID: 1651562.

[^vogelstein2013]: Bert Vogelstein et al., "Cancer Genome Landscapes," *Science* 339, no. 6127 (2013): 1546–1558, https://doi.org/10.1126/science.1235122. PMID: 23539594.

[^skoulidis2021]: Ferdinandos Skoulidis et al., "Sotorasib for Lung Cancers with *KRAS* p.G12C Mutation," *New England Journal of Medicine* 384, no. 25 (2021): 2371–2381, https://doi.org/10.1056/NEJMoa2103695. PMID: 34096690.

[^rowley1973]: Janet D. Rowley, "A New Consistent Chromosomal Abnormality in Chronic Myelogenous Leukaemia Identified by Quinacrine Fluorescence and Giemsa Staining," *Nature* 243, no. 5405 (1973): 290–293, https://doi.org/10.1038/243290a0. PMID: 4126434.

[^druker2001]: Brian J. Druker et al., "Efficacy and Safety of a Specific Inhibitor of the BCR-ABL Tyrosine Kinase in Chronic Myeloid Leukemia," *New England Journal of Medicine* 344, no. 14 (2001): 1031–1037, https://doi.org/10.1056/NEJM200104053441401. PMID: 11287972.

[^miki1994]: Yoshio Miki et al., "A Strong Candidate for the Breast and Ovarian Cancer Susceptibility Gene *BRCA1*," *Science* 266, no. 5182 (1994): 66–71, https://doi.org/10.1126/science.7545954. PMID: 7545954.

[^lengauer1998]: Christoph Lengauer, Kenneth W. Kinzler, and Bert Vogelstein, "Genetic Instabilities in Human Cancers," *Nature* 396, no. 6712 (1998): 643–649, https://doi.org/10.1038/25292. PMID: 9872311.

[^le2015]: Dung T. Le et al., "PD-1 Blockade in Tumors with Mismatch-Repair Deficiency," *New England Journal of Medicine* 372, no. 26 (2015): 2509–2520, https://doi.org/10.1056/NEJMoa1500596. PMID: 26028255.

[^alexandrov2013]: Ludmil B. Alexandrov et al., "Signatures of Mutational Processes in Human Cancer," *Nature* 500, no. 7463 (2013): 415–421, https://doi.org/10.1038/nature12477. PMID: 23945592.

[^baylin2011]: Stephen B. Baylin and Peter A. Jones, "A Decade of Exploring the Cancer Epigenome — Biological and Translational Implications," *Nature Reviews Cancer* 11, no. 10 (2011): 726–734, https://doi.org/10.1038/nrc3130. PMID: 21941284.

[^feinberg1983]: Andrew P. Feinberg and Bert Vogelstein, "Hypomethylation Distinguishes Genes of Some Human Cancers from Their Normal Counterparts," *Nature* 301, no. 5895 (1983): 89–92, https://doi.org/10.1038/301089a0. PMID: 6185846.

[^warburg1956]: Otto Warburg, "On the Origin of Cancer Cells," *Science* 123, no. 3191 (1956): 309–314, https://doi.org/10.1126/science.123.3191.309. PMID: 13298683.
<!-- /MAGI -->
