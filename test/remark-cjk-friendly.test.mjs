import assert from 'node:assert/strict';
import test from 'node:test';
import { compile } from '@mdx-js/mdx';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import rehypeKatex from 'rehype-katex';
import remarkCjkFriendly from 'remark-cjk-friendly';
import remarkMath from 'remark-math';
import rehypeCjkSpacing from '../src/utils/rehype-cjk-spacing.mjs';

const markdown = await createMarkdownProcessor({
  remarkPlugins: [remarkCjkFriendly, remarkMath],
  rehypePlugins: [rehypeKatex, rehypeCjkSpacing],
  smartypants: false,
  syntaxHighlight: false,
  gfm: true,
});

async function render(source) {
  const { code } = await markdown.render(source);
  assert.equal(code.includes('**'), false, code);
  return code;
}

test('L111 quotes stay one strong span', async () => {
  const code = await render('方法论：坚持**“两点论”和“重点论”的统一**，既要全面看问题，又要抓主要矛盾和矛盾的主要方面。');
  assert.match(code, /方法论：坚持<strong>“两点论”和“重点论”的统一<\/strong>，既要全面看问题/u);
});

test('L213 bold terms stay apart from the conjunction', async () => {
  const code = await render('实践标准是**确定性（绝对性）**和**不确定性（相对性）**的统一：');
  assert.match(code, /实践标准是<strong>确定性（绝对性）<\/strong>和<strong>不确定性（相对性）<\/strong>的统一：/u);
  assert.equal(code.includes('<strong>和</strong>'), false);
});

test('L449 closing parenthesis does not block strong', async () => {
  const code = await render('1. **不变资本（c）**是以生产资料形态存在的资本，通过工人的具体劳动转移到新产品中去，不发生价值增殖。');
  assert.match(code, /<strong>不变资本（c）<\/strong>是以生产资料形态存在的资本/u);
});

test('L36 book title and three magic weapons are separate strong spans', async () => {
  const code = await render('- 1939 年**《〈共产党人〉发刊词》**：首次提出**统一战线、武装斗争、党的建设**“三大法宝”，把党的建设称为“伟大的工程”。');
  assert.match(code, /1939 年<strong>《〈共产党人〉发刊词》<\/strong>：首次提出<strong>统一战线、武装斗争、党的建设<\/strong>“三大法宝”/u);
  assert.equal(code.includes('<strong>：首次提出</strong>'), false);
});

test('L71 three quoted terms are strong and the connectors are not', async () => {
  const code = await render('- 增强**“四个意识”**（政治意识、大局意识、核心意识、看齐意识）、坚定**“四个自信”**、做到**“两个维护”**。');
  assert.match(code, /增强<strong>“四个意识”<\/strong>（政治意识、大局意识、核心意识、看齐意识）、坚定<strong>“四个自信”<\/strong>、做到<strong>“两个维护”<\/strong>。/u);
  assert.equal(code.includes('<strong>（政治意识'), false);
  assert.equal(code.includes('<strong>、做到</strong>'), false);
  assert.equal(code.includes('<strong>、坚定'), false);
});

test('L145 bold wraps the inline formula and the following Chinese', async () => {
  const code = await render('称为行列式的**$\\boldsymbol k$阶子式**。');
  assert.match(code, /称为行列式的 <strong><span class="katex">[\s\S]*<\/span> 阶子式<\/strong>。/u);
  assert.match(code, /class="katex"[\s\S]*k[\s\S]*阶子式<\/strong>/u);
});

test('MDX receives the same CJK emphasis plugin', async () => {
  const file = await compile('坚持**“两点论”和“重点论”的统一**，', {
    remarkPlugins: [remarkCjkFriendly],
  });
  const source = String(file);
  assert.match(source, /两点论”和“重点论”的统一/u);
  assert.equal(source.includes('**'), false);
  assert.match(source, /strong/u);
});
