#!/usr/bin/env node
// 本文（contents/<lang>/*.md）の書式を検査する。依存パッケージなし（Node.js 22+）。
//
//   - ファイル名が「2 桁の数字-英小文字の slug.md」になっているか（例: 01-introduction.md）
//   - 本文に H1（# 見出し）がちょうど 1 つあるか（サイトの章タイトルになる）
//   - 相対リンク・画像の参照先が存在するか
//   - 引用 [@key] が contents/references.bib に登録されているか
//
// 使い方: node scripts/check-contents.mjs [repoRoot]
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const FILE_NAME = /^\d{2}-[a-z0-9]+(?:-[a-z0-9]+)*\.md$/;

/** BibTeX からキーの集合を取り出す（% で始まるコメント行は無視） */
export function parseBibKeys(bib) {
  const keys = new Set();
  for (const line of bib.split('\n')) {
    if (line.trimStart().startsWith('%')) continue;
    const m = line.match(/^\s*@\w+\s*\{\s*([^,\s]+)\s*,/);
    if (m) keys.add(m[1]);
  }
  return keys;
}

/** コードブロック・インラインコード・HTML コメントを除いた本文 */
function stripCode(markdown) {
  return markdown
    .replace(/^(```|~~~)[\s\S]*?^\1/gm, '')
    .replace(/`[^`\n]*`/g, '')
    .replace(/<!--[\s\S]*?-->/g, '');
}

/** 1 ファイル分の検査。問題の一覧（文字列）を返す */
export function checkFile(filePath, { bibKeys = new Set() } = {}) {
  const problems = [];
  const name = path.basename(filePath);
  const text = stripCode(readFileSync(filePath, 'utf8'));

  if (!FILE_NAME.test(name)) {
    problems.push(`file name should look like "01-introduction.md"`);
  }

  const h1 = text.match(/^#\s+\S.*$/gm) ?? [];
  if (h1.length !== 1) problems.push(`expected exactly one H1 heading, found ${h1.length}`);

  for (const [, url] of text.matchAll(/!?\[[^\]]*\]\(\s*<?([^)\s>]+)>?(?:\s+"[^"]*")?\s*\)/g)) {
    if (/^[a-z][a-z0-9+.-]*:|^\/\/|^#/i.test(url)) continue;
    const target = path.resolve(path.dirname(filePath), decodeURI(url.split('#')[0]));
    if (!existsSync(target)) problems.push(`broken relative link: ${url}`);
  }

  for (const [, key] of text.matchAll(/\[@([^\]\s;,]+)/g)) {
    if (!bibKeys.has(key)) problems.push(`citation key not found in references.bib: @${key}`);
  }

  return problems;
}

/** リポジトリ全体の検査。{ file, problems }[] を返す */
export function checkContents(repoRoot) {
  const contentsDir = path.join(repoRoot, 'contents');
  const bibPath = path.join(contentsDir, 'references.bib');
  const bibKeys = existsSync(bibPath) ? parseBibKeys(readFileSync(bibPath, 'utf8')) : new Set();

  const results = [];
  for (const lang of readdirSync(contentsDir)) {
    const langDir = path.join(contentsDir, lang);
    if (!statSync(langDir).isDirectory()) continue;
    for (const name of readdirSync(langDir).filter((n) => n.endsWith('.md')).sort()) {
      const file = path.join(langDir, name);
      results.push({ file: path.relative(repoRoot, file), problems: checkFile(file, { bibKeys }) });
    }
  }
  return results;
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const root = path.resolve(process.argv[2] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
  const results = checkContents(root);
  let count = 0;
  for (const { file, problems } of results) {
    for (const problem of problems) {
      count++;
      console.error(`${file}: ${problem}`);
    }
  }
  if (count > 0) {
    console.error(`\n${count} problem(s) found.`);
    process.exit(1);
  }
  console.log(`✓ ${results.length} file(s) checked, no problems.`);
}
