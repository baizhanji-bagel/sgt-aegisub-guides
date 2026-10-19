/**
 * ASS / SSA 与 SubRip 的 TextMate 语法。
 *
 * Shiki 内置列表里没有这两种语言，这里手写一份最小可用的：
 * - ASS：分区标题、`Key: Value`、事件行（Dialogue 等）、时间戳、`&H...&` 颜色、`{\tag}` 覆写标签
 * - SRT：序号、时间轴箭头、时间戳、HTML 风格标签、偶尔混进来的 ASS 覆写标签
 *
 * 作用域名沿用 TextMate 惯例，颜色由主题（github-*-high-contrast）自动映射。
 */

/** @type {import('shiki').LanguageRegistration} */
export const ass = {
  name: 'ass',
  scopeName: 'source.ass',
  aliases: ['ssa'],
  patterns: [
    { include: '#comment' },
    { include: '#section' },
    { include: '#event' },
    { include: '#property' },
    { include: '#timestamp' },
    { include: '#color' },
    { include: '#override' },
  ],
  repository: {
    comment: {
      match: ';.*$',
      name: 'comment.line.semicolon.ass',
    },
    section: {
      match: '^\\s*\\[[^\\]]*\\]',
      name: 'entity.name.section.ass',
    },
    event: {
      match: '^\\s*(Dialogue|Comment|Picture|Sound|Movie|Command)(\\s*)(:)',
      captures: {
        1: { name: 'keyword.control.event.ass' },
        3: { name: 'punctuation.separator.key-value.ass' },
      },
    },
    property: {
      match: '^\\s*([A-Za-z][A-Za-z0-9 ]*?)(:)',
      captures: {
        1: { name: 'support.type.property-name.ass' },
        2: { name: 'punctuation.separator.key-value.ass' },
      },
    },
    timestamp: {
      match: '\\b\\d+:\\d{2}:\\d{2}[.,]\\d{2,3}\\b',
      name: 'constant.numeric.timestamp.ass',
    },
    color: {
      match: '&H[0-9A-Fa-f]{1,8}&',
      name: 'constant.other.color.ass',
    },
    override: {
      begin: '\\{',
      end: '\\}',
      name: 'meta.tag.override.ass',
      patterns: [
        { match: '\\\\[a-zA-Z]{1,4}(?=[^a-zA-Z]|$)', name: 'support.function.tag.ass' },
        { match: '&H[0-9A-Fa-f]+&?', name: 'constant.other.color.ass' },
        { match: '-?\\d+(?:\\.\\d+)?', name: 'constant.numeric.ass' },
      ],
    },
  },
};

/** @type {import('shiki').LanguageRegistration} */
export const srt = {
  name: 'srt',
  scopeName: 'source.srt',
  aliases: ['subrip'],
  patterns: [
    { include: '#timestamp' },
    { include: '#arrow' },
    { include: '#index' },
    { include: '#tag' },
    { include: '#assOverride' },
  ],
  repository: {
    timestamp: {
      match: '\\d{1,2}:\\d{2}:\\d{2}[,.]\\d{1,3}',
      name: 'constant.numeric.timestamp.srt',
    },
    arrow: {
      match: '-->',
      name: 'keyword.operator.arrow.srt',
    },
    index: {
      match: '^\\s*\\d+\\s*$',
      name: 'constant.numeric.index.srt',
    },
    tag: {
      match: '</?[a-zA-Z][^>]*>',
      name: 'entity.name.tag.srt',
    },
    assOverride: {
      begin: '\\{',
      end: '\\}',
      name: 'meta.tag.override.srt',
      patterns: [
        { match: '\\\\[a-zA-Z]{1,4}(?=[^a-zA-Z]|$)', name: 'support.function.tag.srt' },
        { match: '-?\\d+(?:\\.\\d+)?', name: 'constant.numeric.srt' },
      ],
    },
  },
};
