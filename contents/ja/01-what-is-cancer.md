# がんとは何か

<!-- MAGI -->
> この章の本文は AI（MAGI）が出典をもとに書いた初稿で、専門家の査読はまだ受けていません。誤りや古くなった記述は、出典を添えた Issue または Pull Request で指摘してください。

## この章で扱うこと

がんはどのように定義され、どのような歴史をたどって理解され、どれだけの人に起きているのか。

本章は本書全体の入口である。
まず、病理学・臨床で使われる「がん」の定義と、生物学から見たがんの捉え方を整理する。
次に、腫瘍がどのように分類され、名前をつけられているかを説明する。
そのうえで、古代の記述から分子標的薬・免疫療法に至るまでのがん研究と治療の歴史を概観し、最後に、罹患・死亡・生存という疫学の基本指標と、世界と日本のがんの状況を示す。

ここで登場する生物学の概念は第2章「[がんの生物学](02-biology.md)」と第3章「[腫瘍と宿主](03-tumor-and-host.md)」で、診断と治療の方法は第4章「[診断](04-diagnosis.md)」と第5章「[治療](05-treatment.md)」で詳しく扱う。

## がんの定義

### 腫瘍と悪性腫瘍

体の細胞は、必要なときに必要な数だけ増え、役目を終えると死んで入れ替わるよう、厳密に制御されている。
この制御を外れて、周囲の組織と無関係に自律的に増え続ける細胞の集まりを**腫瘍**（tumor、新生物 neoplasm）と呼ぶ。

腫瘍は、性質によって二つに大別される。

| | 良性腫瘍（benign tumor） | 悪性腫瘍（malignant tumor） |
| --- | --- | --- |
| 増え方 | ゆっくり、周囲を押しのけるように増える（膨張性） | 速いことが多く、周囲の組織に入り込む（浸潤性） |
| 境界 | 被膜をもち、境界がはっきりしていることが多い | 境界が不明瞭 |
| 転移 | しない | 血管・リンパ管などを通じて離れた場所に**転移**する |
| 細胞の顔つき | 正常な細胞に近い（分化している） | 正常な細胞から離れた形を示す（異型性が強い） |

臨床で「がん」と呼ぶのは悪性腫瘍である。
悪性腫瘍を良性腫瘍から区別する決定的な性質は、周囲の組織に入り込む**浸潤**（invasion）と、原発巣から離れた臓器で新たに増える**転移**（metastasis）である。
がんで亡くなる人の大部分は、原発巣そのものではなく転移によって命を落とすとされる[^lambert2017]。
ただし良性腫瘍でも、脳のように逃げ場のない場所にできれば命にかかわることがあり、「良性＝無害」ではない。

### 「がん」「癌」「肉腫」

日本語では、表記によって指す範囲が異なる慣習がある。

- **がん**（ひらがな）: 悪性腫瘍全体を指す。本書でも、特に断らない限りこの意味で使う。
- **癌**（漢字、癌腫 carcinoma）: 皮膚や消化管の内面、臓器の腺などを覆う**上皮**から生じる悪性腫瘍。肺がん・胃がん・大腸がん・乳がんなど、成人のがんの大部分はこれにあたる。
- **肉腫**（sarcoma）: 骨・筋肉・脂肪・血管などの**非上皮性**（間葉系）の組織から生じる悪性腫瘍。
- **造血器腫瘍**: 血液をつくる細胞やリンパ球から生じる白血病・悪性リンパ腫・多発性骨髄腫など。固まり（固形腫瘍）を作らないものも多い。

### 上皮内がんと前がん病変

上皮から生じたがん細胞が、上皮と下の組織を隔てる膜（基底膜）を越えずにとどまっている状態を**上皮内がん**（carcinoma in situ）と呼ぶ。
上皮内がんは浸潤していないため、原則として転移しない。
また、まだがんではないが、がんに進む可能性が高い組織の変化（大腸の腺腫、子宮頸部の異形成など）を**前がん病変**と呼ぶ。
こうした段階があることが、第7章「[予防と検診](07-prevention-and-screening.md)」で扱う検診の理論的な根拠になっている。

### 生物学から見たがん

がんを生物学的に捉える代表的な枠組みが、ハナハンとワインバーグによる「がんのホールマーク（hallmarks of cancer）」である。
この枠組みでは、がんを、正常な細胞が段階的に獲得した少数の能力の組み合わせとして定義する。
2000 年に示された最初の六つは、増殖シグナルの自給、増殖抑制シグナルへの不応答、アポトーシスの回避、無限の複製能、持続的な血管新生、組織浸潤と転移である[^hanahan2000]。

ホールマークはその後も改訂されている。
2011 年にはエネルギー代謝の再プログラム化と免疫による破壊の回避が候補として加わり、ゲノムの不安定性と炎症がこれらの能力の獲得を可能にする特性として位置づけられた[^hanahan2011]。
2022 年には表現型の可塑性などがさらに提案され、ホールマークは確定した法則ではなく、がんの複雑さを整理するための暫定的な「発見的な道具（heuristic tool）」であると明言されている[^hanahan2022]。

また、多くの腫瘍は単一の細胞から生じ、その子孫の集団の中で変異と選択が繰り返されることで進展する（クローン進化）[^nowell1976]。
つまり生物学的に見たがんとは、一つの細胞に始まり、遺伝子の変化の積み重ねによってこれらの能力を獲得していった細胞集団である。
各ホールマークの中身と、その獲得の仕組みは第2章「[がんの生物学](02-biology.md)」で詳しく扱う。

## 腫瘍の分類と命名

### 発生した組織による分類

腫瘍は、まず**どの組織の細胞から生じたか**によって分類される。
病理医は顕微鏡で見た細胞の形や並び方から、腫瘍がどの正常組織に似ているか（分化の方向）を判断する。

| 由来 | 良性の例 | 悪性の例 |
| --- | --- | --- |
| 腺上皮（分泌する上皮） | 腺腫（adenoma） | 腺癌（adenocarcinoma）：大腸・胃・肺・乳房・前立腺など |
| 扁平上皮（皮膚・食道など） | 乳頭腫（papilloma） | 扁平上皮癌（squamous cell carcinoma）：食道・子宮頸部・頭頸部・肺など |
| 脂肪 | 脂肪腫（lipoma） | 脂肪肉腫（liposarcoma） |
| 骨 | 骨腫（osteoma） | 骨肉腫（osteosarcoma） |
| 平滑筋 | 平滑筋腫（leiomyoma） | 平滑筋肉腫（leiomyosarcoma） |
| 造血・リンパ系 | — | 白血病、悪性リンパ腫、多発性骨髄腫 |
| 神経系 | 神経鞘腫、髄膜腫の多く | 膠芽腫（glioblastoma）など |
| 胚細胞 | 成熟奇形腫 | 精巣・卵巣の胚細胞腫瘍 |

英語の命名には規則性がある。
良性腫瘍は組織名に *-oma* をつけ（aden*oma*、lip*oma*）、上皮性の悪性腫瘍は *carcinoma*、非上皮性の悪性腫瘍は *sarcoma* をつける。
ただし、悪性黒色腫（melanoma）やリンパ腫（lymphoma）のように、*-oma* でも悪性のものがある歴史的な例外も多い。

### 標準となる分類体系

腫瘍の分類は、国際的に共有された体系に従って行われる。

- **WHO 腫瘍分類**（WHO Classification of Tumours）: 国際がん研究機関（IARC）が臓器系ごとに刊行する病理分類で、表紙の色から「ブルーブック」と呼ばれる。形態に加えて遺伝子の異常を診断基準に取り入れる方向で改訂が続いている[^who-blue-books]。
- **国際疾病分類 腫瘍学（ICD-O）**: 腫瘍の部位（topography）と組織型・性状（morphology）をコードで表す体系で、がん登録などの統計に使われる。

### 分化度・異型度と病期

同じ組織型の腫瘍でも、性質は一様ではない。
腫瘍細胞がどれだけ正常な細胞の形を保っているかを**分化度**、どれだけ正常から外れているかを**異型度**（grade）と呼び、一般に分化度が低い（異型度が高い）ほど増殖が速く、悪性度が高い。

一方、腫瘍が体のどこまで広がっているかを示すのが**病期**（stage）で、TNM 分類が代表的である。
病期は治療方針と予後の見通しを決める最も重要な情報の一つであり、第4章「[診断](04-diagnosis.md)」で詳しく扱う。

## がん研究と治療の歴史

### 古代から近世まで

がんは人類の歴史と同じくらい古い病気である。
紀元前 1600 年ごろのものとされる古代エジプトのパピルス（エドウィン・スミス・パピルス）には、乳房の腫瘤についての記述があり、治療法はないと記されている[^hajdu2011]。
古代ギリシアのヒポクラテスは、腫瘍から周囲に広がる血管の様子を蟹の脚に見立て、蟹を意味する *karkinos* という言葉を用いた。これが英語の cancer、carcinoma の語源となった[^hajdu2011]。
ローマ時代のガレノスは、がんを体液の一つである「黒胆汁」の過剰によるものと考え、この体液説は千年以上にわたって影響を持ち続けた[^hajdu2011]。
古代から、早期に見つけて潰瘍化する前に完全に切除することが最善の結果をもたらすという経験的な理解があったことも記録されている[^hajdu2011]。

### 病理学と原因の探究

18 世紀以降、がんは観察と実験の対象になっていく。
1775 年、英国の外科医パーシヴァル・ポットは、煙突掃除人に陰嚢のがんが多いことを報告し、煤への曝露という職業上の要因とがんを結びつけた。これは環境要因による発がんの最初期の記述として知られる。
19 世紀には、ドイツの病理学者ルドルフ・フィルヒョウが「すべての細胞は細胞から生じる」とする細胞病理学を打ち立て、がんを細胞の病気として捉える基礎を築いた。

日本の山極勝三郎と市川厚一は、ウサギの耳にコールタールを繰り返し塗り続けることで、人工的にがんを発生させることに世界で初めて成功した[^yamagiwa1918]。
化学物質による実験的な発がんを示したこの研究は、ポット以来の環境発がん説に実験的な裏づけを与えた。

### 三大治療の成立

19 世紀末から 20 世紀にかけて、現在につながる治療法が次々に生まれた。

- **外科療法**: 麻酔と消毒法の普及を背景に、米国のウィリアム・ハルステッドは 1894 年、乳がんに対して乳房・胸筋・腋窩リンパ節を一塊として切除する根治的乳房切除術の成績を報告した[^halsted1894]。がんは局所から順に広がるという考えに立ち、「大きく切るほど治る」という方針は半世紀以上続いた。その後、乳房温存手術と放射線療法の組み合わせが全乳房切除と同等の成績を示したことで、縮小手術へと方針が転換した[^fisher2002]。
- **放射線療法**: 1895 年のレントゲンによる X 線の発見、1898 年のキュリー夫妻によるラジウムの発見の直後から、放射線はがんの治療に用いられた。現在では、がん患者の約半数が経過中に放射線療法を受けるとされる[^baskar2012]。
- **薬物療法**: 1948 年、シドニー・ファーバーらは葉酸の働きを妨げるアミノプテリンによって、小児の急性白血病に一時的な寛解をもたらしたと報告した[^farber1948]。同じ時期、第二次世界大戦に関連した研究から生まれたナイトロジェンマスタードなども加わり、化学療法の時代が始まった[^devita2008]。1941 年には、ハギンスとホッジスが前立腺がんに対する去勢やエストロゲン投与の効果を報告し、ホルモン（内分泌）療法の道を開いた[^huggins1941]。

### 分子の時代

20 世紀後半には、がんを遺伝子の病気として理解する研究が進んだ。

| 年 | 出来事 |
| --- | --- |
| 1950 | ドールとヒルが、喫煙と肺がんの関連を症例対照研究で示す[^doll1950] |
| 1960 | ノーウェルとハンガーフォードが、慢性骨髄性白血病に特徴的な小さな染色体（フィラデルフィア染色体）を報告[^nowell1960] |
| 1971 | クヌドソンが網膜芽細胞腫の統計的解析から、がんが二つの変異によって生じるとするツーヒット仮説を提唱[^knudson1971] |
| 1971 | フォークマンが、腫瘍の増大は血管新生に依存し、それが治療標的になりうると提唱[^folkman1971] |
| 1973 | ラウリーが、フィラデルフィア染色体が第 9 染色体と第 22 染色体の転座によることを示す[^rowley1973] |
| 1976 | ノーウェルが、腫瘍は単一の細胞から生じ、変異と選択によって進展するとするクローン進化説を提唱[^nowell1976] |
| 1986 | 網膜芽細胞腫の原因遺伝子（*RB1*）がクローニングされ、がん抑制遺伝子の実体が示される[^friend1986] |
| 1990 | フィアロンとフォーゲルシュタインが、大腸がんを例に多段階発がんモデルを提示[^fearon1990] |
| 2000 | ハナハンとワインバーグが「がんのホールマーク」として六つの獲得形質を提唱[^hanahan2000] |
| 2001 | BCR-ABL を標的とするイマチニブが慢性骨髄性白血病に高い効果を示し、分子標的薬の象徴となる[^druker2001] |
| 2010 | 免疫チェックポイント分子 CTLA-4 を阻害するイピリムマブが、転移性悪性黒色腫で生存期間を延長[^hodi2010] |
| 2011 | ホールマークの改訂（獲得を可能にする特性と新たな候補の追加）[^hanahan2011] |
| 2013 | がんゲノムの大規模解析から、がんの駆動遺伝子と変異の全体像が整理される[^vogelstein2013] |
| 2022 | ハナハンによるさらなる拡張（表現型の可塑性、非変異性のエピジェネティックな再プログラム化など）[^hanahan2022] |

免疫チェックポイントの研究では、本庶佑らによる PD-1 の発見[^ishida1992]と、アリソンらによる CTLA-4 阻害の抗腫瘍効果の報告[^leach1996]が治療の基礎となった。

## 疫学の基本指標（罹患・死亡・生存）

がんの広がりを数で捉えるには、いくつかの指標を区別して読む必要がある。

| 指標 | 意味 | 読むときの注意 |
| --- | --- | --- |
| 罹患数・罹患率 | 一定期間（通常 1 年）に新たにがんと診断された人の数と、人口あたりの割合 | 検診の普及によって見かけ上増えることがある（第7章の過剰診断を参照） |
| 死亡数・死亡率 | 一定期間にがんで亡くなった人の数と、人口あたりの割合 | 死因の判定のしかたに左右される |
| 粗率と年齢調整率 | 粗率は実際の人口で割った値、年齢調整率は年齢構成を基準人口にそろえた値 | がんは高齢者に多いため、高齢化が進むと粗率は上がる。年次や地域の比較には年齢調整率を使う |
| 有病数 | ある時点でがんを経験し生存している人の数 | 生存率が上がるほど増える |
| 生存率 | 診断から一定期間後に生存している人の割合 | 5 年相対生存率（がん以外の死亡の影響を補正した値）がよく使われる |
| 累積罹患リスク | ある年齢までにがんと診断される確率 | 「生涯で 2 人に 1 人」などの表現の根拠となる |

年齢調整をしない粗い数字だけでは、「がんが増えた」のか「高齢者が増えた」のかを区別できない。
また、生存率の改善は、治療の進歩だけでなく、早期発見の増加や、本来は命にかかわらないがんの発見（過剰診断）によっても見かけ上生じうる[^welch2010]。

## 世界と日本のがんの状況

### 世界

国際がん研究機関（IARC）の推計（GLOBOCAN 2022）によれば、2022 年に世界で新たにがんと診断された人は約 2,000 万人、がんで亡くなった人は約 970 万人であった[^bray2024]。
罹患数が最も多いのは肺がんで、女性の乳がん、大腸がん、前立腺がん、胃がんが続く。
死亡数でも肺がんが最も多く、大腸がん、肝臓がん、乳がん、胃がんが続く[^bray2024]。
同じ推計は、人口の増加と高齢化によって、2050 年には新たな罹患が年間約 3,500 万人に達すると見込んでいる[^bray2024]。

がんの種類の分布は、国の経済状況によって大きく異なる。
所得の高い国では、乳がん・前立腺がん・大腸がんなど生活習慣や高齢化と関係の深いがんの割合が高い。
一方、所得の低い国では、子宮頸がん・肝臓がん・胃がんなど、感染と関係の深いがんの割合が相対的に高い[^bray2024][^demartel2020]。

### 日本

日本では、1981 年からがんが死因の第 1 位であり続けている[^ganjoho-stats]。
国立がん研究センターの集計では、年間におよそ 100 万人が新たにがんと診断され、およそ 38 万人ががんで亡くなっている[^ganjoho-stats]。
生涯のうちにがんと診断される確率は、男女ともおおよそ 2 人に 1 人である[^ganjoho-stats]。

部位別に見ると、罹患数では大腸・肺・胃・乳房・前立腺が上位を占め、死亡数では肺がんが最も多く、大腸がんがこれに続く[^ganjoho-stats]。
年齢調整した死亡率は 1990 年代半ばをピークに低下傾向にある一方、高齢化によって罹患数と死亡数の実数は増え続けてきた[^ganjoho-stats]。
胃がんと肝臓がんの減少は、ヘリコバクター・ピロリ菌や肝炎ウイルスへの感染が減ったことと関係していると考えられている（第7章「[予防と検診](07-prevention-and-screening.md)」参照）。

統計の数値は毎年更新される。
本書では個々の数値よりも、数値の読み方と傾向を重視し、最新の値は脚注の一次資料で確認することを勧める。

[^hanahan2000]: Douglas Hanahan and Robert A. Weinberg, "The Hallmarks of Cancer," *Cell* 100, no. 1 (2000): 57–70, https://doi.org/10.1016/S0092-8674(00)81683-9. PMID: 10647931.

[^hanahan2011]: Douglas Hanahan and Robert A. Weinberg, "Hallmarks of Cancer: The Next Generation," *Cell* 144, no. 5 (2011): 646–674, https://doi.org/10.1016/j.cell.2011.02.013. PMID: 21376230.

[^hanahan2022]: Douglas Hanahan, "Hallmarks of Cancer: New Dimensions," *Cancer Discovery* 12, no. 1 (2022): 31–46, https://doi.org/10.1158/2159-8290.CD-21-1059. PMID: 35022204.

[^nowell1976]: Peter C. Nowell, "The Clonal Evolution of Tumor Cell Populations," *Science* 194, no. 4260 (1976): 23–28, https://doi.org/10.1126/science.959840. PMID: 959840.

[^knudson1971]: Alfred G. Knudson Jr., "Mutation and Cancer: Statistical Study of Retinoblastoma," *Proceedings of the National Academy of Sciences of the United States of America* 68, no. 4 (1971): 820–823, https://doi.org/10.1073/pnas.68.4.820. PMID: 5279523.

[^fearon1990]: Eric R. Fearon and Bert Vogelstein, "A Genetic Model for Colorectal Tumorigenesis," *Cell* 61, no. 5 (1990): 759–767, https://doi.org/10.1016/0092-8674(90)90186-I. PMID: 2188735.

[^lambert2017]: Arthur W. Lambert, Diwakar R. Pattabiraman, and Robert A. Weinberg, "Emerging Biological Principles of Metastasis," *Cell* 168, no. 4 (2017): 670–691, https://doi.org/10.1016/j.cell.2016.11.037. PMID: 28187288.

[^who-blue-books]: International Agency for Research on Cancer, "WHO Classification of Tumours," IARC Publications, accessed December 13, 2026, https://publications.iarc.who.int/Book-And-Report-Series/Who-Classification-Of-Tumours.

[^hajdu2011]: Steven I. Hajdu, "A Note from History: Landmarks in History of Cancer, Part 1," *Cancer* 117, no. 5 (2011): 1097–1102, https://doi.org/10.1002/cncr.25553. PMID: 20960499.

[^yamagiwa1918]: Katsusaburo Yamagiwa and Koichi Ichikawa, "Experimental Study of the Pathogenesis of Carcinoma," *CA: A Cancer Journal for Clinicians* 27, no. 3 (1977): 174–181, https://doi.org/10.3322/canjclin.27.3.174. PMID: 406018. 原著は *Journal of Cancer Research* 3 (1918) に掲載された論文の再録。

[^halsted1894]: William S. Halsted, "The Results of Operations for the Cure of Cancer of the Breast Performed at the Johns Hopkins Hospital from June, 1889, to January, 1894," *Annals of Surgery* 20, no. 5 (1894): 497–555, https://doi.org/10.1097/00000658-189407000-00075. PMID: 17860107.

[^fisher2002]: Bernard Fisher et al., "Twenty-Year Follow-up of a Randomized Trial Comparing Total Mastectomy, Lumpectomy, and Lumpectomy plus Irradiation for the Treatment of Invasive Breast Cancer," *New England Journal of Medicine* 347, no. 16 (2002): 1233–1241, https://doi.org/10.1056/NEJMoa022152. PMID: 12393820.

[^baskar2012]: Rajamanickam Baskar et al., "Cancer and Radiation Therapy: Current Advances and Future Directions," *International Journal of Medical Sciences* 9, no. 3 (2012): 193–199, https://doi.org/10.7150/ijms.3635. PMID: 22408567.

[^farber1948]: Sidney Farber et al., "Temporary Remissions in Acute Leukemia in Children Produced by Folic Acid Antagonist, 4-Aminopteroyl-Glutamic Acid (Aminopterin)," *New England Journal of Medicine* 238, no. 23 (1948): 787–793, https://doi.org/10.1056/NEJM194806032382301. PMID: 18860765.

[^devita2008]: Vincent T. DeVita Jr. and Edward Chu, "A History of Cancer Chemotherapy," *Cancer Research* 68, no. 21 (2008): 8643–8653, https://doi.org/10.1158/0008-5472.CAN-07-6611. PMID: 18974103.

[^huggins1941]: Charles Huggins and Clarence V. Hodges, "Studies on Prostatic Cancer. I. The Effect of Castration, of Estrogen and of Androgen Injection on Serum Phosphatases in Metastatic Carcinoma of the Prostate," *Cancer Research* 1, no. 4 (1941): 293–297.

[^doll1950]: Richard Doll and A. Bradford Hill, "Smoking and Carcinoma of the Lung: Preliminary Report," *British Medical Journal* 2, no. 4682 (1950): 739–748, https://doi.org/10.1136/bmj.2.4682.739. PMID: 14772469.

[^nowell1960]: Peter C. Nowell and David A. Hungerford, "Chromosome Studies on Normal and Leukemic Human Leukocytes," *Journal of the National Cancer Institute* 25 (1960): 85–109. PMID: 14427847.

[^folkman1971]: Judah Folkman, "Tumor Angiogenesis: Therapeutic Implications," *New England Journal of Medicine* 285, no. 21 (1971): 1182–1186, https://doi.org/10.1056/NEJM197111182852108. PMID: 4938153.

[^rowley1973]: Janet D. Rowley, "A New Consistent Chromosomal Abnormality in Chronic Myelogenous Leukaemia Identified by Quinacrine Fluorescence and Giemsa Staining," *Nature* 243, no. 5405 (1973): 290–293, https://doi.org/10.1038/243290a0. PMID: 4126434.

[^friend1986]: Stephen H. Friend et al., "A Human DNA Segment with Properties of the Gene That Predisposes to Retinoblastoma and Osteosarcoma," *Nature* 323, no. 6089 (1986): 643–646, https://doi.org/10.1038/323643a0. PMID: 2877398.

[^druker2001]: Brian J. Druker et al., "Efficacy and Safety of a Specific Inhibitor of the BCR-ABL Tyrosine Kinase in Chronic Myeloid Leukemia," *New England Journal of Medicine* 344, no. 14 (2001): 1031–1037, https://doi.org/10.1056/NEJM200104053441401. PMID: 11287972.

[^hodi2010]: F. Stephen Hodi et al., "Improved Survival with Ipilimumab in Patients with Metastatic Melanoma," *New England Journal of Medicine* 363, no. 8 (2010): 711–723, https://doi.org/10.1056/NEJMoa1003466. PMID: 20525992.

[^vogelstein2013]: Bert Vogelstein et al., "Cancer Genome Landscapes," *Science* 339, no. 6127 (2013): 1546–1558, https://doi.org/10.1126/science.1235122. PMID: 23539594.

[^ishida1992]: Yasumasa Ishida et al., "Induced Expression of PD-1, a Novel Member of the Immunoglobulin Gene Superfamily, upon Programmed Cell Death," *EMBO Journal* 11, no. 11 (1992): 3887–3895, https://doi.org/10.1002/j.1460-2075.1992.tb05481.x. PMID: 1396582.

[^leach1996]: Dana R. Leach, Matthew F. Krummel, and James P. Allison, "Enhancement of Antitumor Immunity by CTLA-4 Blockade," *Science* 271, no. 5256 (1996): 1734–1736, https://doi.org/10.1126/science.271.5256.1734. PMID: 8596936.

[^welch2010]: H. Gilbert Welch and William C. Black, "Overdiagnosis in Cancer," *Journal of the National Cancer Institute* 102, no. 9 (2010): 605–613, https://doi.org/10.1093/jnci/djq099. PMID: 20413742.

[^bray2024]: Freddie Bray et al., "Global Cancer Statistics 2022: GLOBOCAN Estimates of Incidence and Mortality Worldwide for 36 Cancers in 185 Countries," *CA: A Cancer Journal for Clinicians* 74, no. 3 (2024): 229–263, https://doi.org/10.3322/caac.21834. PMID: 38572751.

[^demartel2020]: Catherine de Martel et al., "Global Burden of Cancer Attributable to Infections in 2018: A Worldwide Incidence Analysis," *Lancet Global Health* 8, no. 2 (2020): e180–e190, https://doi.org/10.1016/S2214-109X(19)30488-7. PMID: 31862245.

[^ganjoho-stats]: 国立がん研究センター がん情報サービス, 「最新がん統計」, 閲覧日 2026 年 12 月 13 日, https://ganjoho.jp/reg_stat/statistics/stat/summary.html.
<!-- /MAGI -->
