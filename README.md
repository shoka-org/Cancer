# Cancer

**『Cancer』** は、がんを扱うオープンソースの教科書です。誰でも読めて、誰でも編集に参加できます。
[Shoka（書架）](https://shoka-org.github.io/) に並ぶ最初の一冊です。

- 読む: https://shoka-org.github.io/cancer/
- 本文: [`contents/ja/`](contents/ja/)
- 状態: **初稿**（全 9 章に AI による出典つきの初稿あり。専門家の査読待ち）

> 本書は教育を目的とした教科書であり、個別の診断・治療についての医療上の助言ではありません。

## Overview

この本は、Git を使って共同で書く教科書プロジェクトです。本文は Markdown で書かれ、変更はすべて Issue と Pull Request を通して公開の場で議論・記録されます。

がんという現象を、細胞・個人・社会という複数の尺度から説明し、記述ごとに検証可能な出典を示すことを目指します。医学の知見は更新され続けるため、一度書いて終わりではなく、読者と執筆者が継続的に改訂していける形を大切にします。

章立てのたたき台は [まえがき](contents/ja/00-preface.md) の「本書の構成」にあります。

## 対象読者

- 生命科学・医学・薬学・看護学・工学などを学びはじめた学生
- がんの研究や医療に関わる分野へ進もうとしている人
- がんを体系的に知りたいと考えた一般の読者

高校で学ぶ程度の生物学を前提とし、それを超える用語は本文中で説明します。詳しくは [まえがき](contents/ja/00-preface.md) を参照してください。

## 編集と Pull Request

最も中心的な貢献は、本文の執筆と改訂です。標準的な **Issue → fork → Pull Request → レビュー → マージ** の流れで進めます。

1. 誤り・分かりにくい箇所・加えたい内容を [Issue](https://github.com/shoka-org/cancer/issues) で共有する（テンプレートあり）。
2. fork して `contents/ja/` を編集し、根拠となる文献を脚注（`[^key]`）で示す（[引用ガイド](docs/citations.md)）。
3. `node scripts/check-contents.mjs` で書式を確認する。
4. テンプレートに沿って Pull Request を送る。

医学的・科学的な記述には、必ず検証できる出典を添えてください。手順の詳細は [CONTRIBUTING.md](CONTRIBUTING.md) と [docs/contributing.md](docs/contributing.md) にあります。

### リポジトリの構成

```text
.github/          Issue / Pull Request テンプレート、CI
contents/ja/      日本語版の本文（1 ファイル = 1 章）
docs/             執筆ガイド・引用ガイド・ガバナンス
figs/             図版
publication/      印刷版・電子書籍版の生成設定（準備中）
scripts/          検査スクリプト
tests/            scripts/ のテスト
```

## 貢献者のクレジット

本文の執筆だけでなく、さまざまな貢献がこの本を支えます。

- 本文の執筆・改訂、文献調査
- 専門分野からの査読
- 図版の作成
- 翻訳
- Issue と Pull Request の整理
- サイトや執筆ツールの開発

すべての貢献は Git の履歴と Pull Request に公開で記録されます（仮名での参加も可能です）。
コミットに表れない貢献（査読、図版の監修など）も、Pull Request や Issue で明記して記録します。
印刷版・電子書籍版を作る際には、これらの記録をもとに謝辞を作成します。

## ガバナンス

当面は shoka-org のメンテナーが運営し、継続的な貢献者をレビュアー・メンテナーとして迎えながら、段階的にコミュニティへ運営を開いていきます。
変更の規模に応じた承認ルールや、意見が分かれたときの決め方は [docs/governance.md](docs/governance.md) にまとめています。

## 引用方法

[CITATION.cff](CITATION.cff) を用意しています（GitHub の「Cite this repository」からも利用できます）。BibTeX の例:

```bibtex
@book{shoka_cancer,
  title     = {Cancer},
  author    = {{The Shoka Cancer Contributors}},
  publisher = {Shoka},
  url       = {https://github.com/shoka-org/cancer},
  note      = {Open-source textbook, accessed YYYY-MM-DD}
}
```

継続的に改訂されるため、引用時にはアクセス日、可能であればコミットのハッシュを記録してください。

## ライセンス

このリポジトリの本文・図版・ドキュメントを含むすべての内容は、特に明記がない限り [CC0 1.0 Universal](LICENSE) のもとでパブリックドメインに提供されます。
翻訳や改変を含め、許可を得ずに自由に利用できます。出典表示の義務はありませんが、[引用方法](#引用方法) に沿って出典を示してもらえると助かります。

貢献することで、その貢献が CC0 1.0 のもとで提供されることに同意したものとみなします。
