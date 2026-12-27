// Hides a comment that tells people to run malware: a command that fetches a program and starts it, or an archive with a
// password, which no virus scanner can look into.
// Run by .github/workflows/scam-comments.yml for every repository that calls it. The samples that try the rules are in
// scam-comments.test.js.
//
// Such comments come from new accounts, minutes after an issue is opened, and look like help. Only strangers are judged.
// A hidden comment stays readable behind "Show comment", and whoever may write to the repository can show it again. An
// installer of a known project is written the same way, and so is a warning that quotes the command: both are hidden too.

const STRANGERS = new Set(['NONE', 'FIRST_TIMER', 'FIRST_TIME_CONTRIBUTOR']);

// Each gap has a limit, so that no comment, however it is made, keeps a computer busy.
const LINE = String.raw`[^\n]{0,500}`;
const TEXT = String.raw`[\s\S]{0,2000}`;
const EVAL = String.raw`\b(?:iex|invoke-expression)\b`;
const FETCH = String.raw`(?:\b(?:irm|iwr|invoke-restmethod|invoke-webrequest|start-bitstransfer|curl|wget)(?:\.exe)?(?:\s+["'($\w-]|\()|\.download(?:string|data|file)\w{0,9}\s*\(|\.getstringasync\s*\()`;
const NET = String.raw`\b(?:curl|wget)(?:\.exe)?\s+(?![\s|]|\d[\d.]{0,20}\s*\|)`; // not the columns of a table
const SUDO = String.raw`(?:sudo\s+(?:-\S{1,30}\s+){0,5})?(?:[^\s|]{0,100}/)?`;
const SHELL = String.raw`(?:ba|z|da|k)?sh`;
// The interpreter gets no script of its own (-c, a file) and is not only asked to read (-n), so it runs what comes in.
const OPTIONS = String.raw`(?:\s+-(?![a-z]{0,8}[cn])[a-z]{1,9}){0,5}`;
const BARE = String.raw`\s*(?:$|[;&|)"'\n\x60<*#]|\d?>|[.,](?:\s|$)|--?(?:\s|$))`;
const DISGUISE = String.raw`(?:["')]\s*-f\s*["'(\[]|frombase64string|\[char\]|-join\b)`;
const PROGRAM = String.raw`[\w.-]{1,80}\.(?:exe|ps1|bat|cmd|msi|vbs|hta|scr|sh)`;
// What stands before the name of a file that is started. Without it a file is only read, compared or deleted.
const STARTER = String.raw`(?:sudo|start|start-process|run|open|launch|execute|install|cmd\S{0,4}\s+/c|${SHELL}${OPTIONS}|python[\d.]{0,9}|msiexec\S{0,4}\s+/i|chmod\s+\S{0,6}[x1357]\S{0,3}|(?:powershell|pwsh)[^\n;&|]{0,200}\s-f(?:ile)?|\.|&)`;
const START = String.raw`(?:[;&|\n]|\b(?:then|and)\b)\s*(?:(?:[^\s"'\x60;&|]{0,100}/)?${STARTER}\s+["'\x60]?){0,3}["'\x60]?(?:[^\s"'\x60;&|]{0,100}[\\/])?`;
const ARCHIVE = String.raw`https?:\S{1,300}\.(?:zip|rar|7z|exe|msi|scr)\b`;
const PASSWORD = String.raw`(?<!\b(?:lobby|game|server)\s)\bpass(?:word|code)?\b\s*(?:is\b|[:=-])`;
const SCAMS = [
  ['PowerShell runs what it fetches', `${EVAL}(?:${LINE}|[\\s("'&{$]{1,50})${FETCH}|${FETCH}${TEXT}\\|[\\s&.("']{0,20}${EVAL}|${FETCH}${TEXT}${EVAL}\\s+["'(]{0,5}\\$`],
  ['PowerShell runs what it fetches', String.raw`\[scriptblock\]::create\s*\(${LINE}${FETCH}|${FETCH}${TEXT}\[scriptblock\]::create\s*\(`],
  ['PowerShell runs a disguised text', `(?:${EVAL}|${FETCH})${LINE}${DISGUISE}`],
  ['PowerShell gets an encoded command', String.raw`\b(?:powershell|pwsh)(?:\.exe)?\b[^\n;&|]{0,300}\s[-/]e(?:c|n|nc|nco\w{0,11})?\s+["']?[a-z0-9+/=]{16,}`],
  ['a shell runs what is fetched', String.raw`${NET}[^;\n]{0,500}\|\s*${SUDO}${SHELL}${OPTIONS}${BARE}`],
  ['an interpreter runs what is fetched', String.raw`${NET}[^;\n]{0,500}\|\s*${SUDO}(?:python[\d.]{0,9}|node|perl|ruby|php|pwsh|powershell|cmd)(?:\.exe)?${BARE}`],
  ['a shell runs what is fetched', String.raw`(?:\b${SHELL}|\beval|\bsource)\s+(?:-\w{1,9}\s+){0,5}["']?(?:<\(|\$\()\s*(?:curl|wget)\b`],
  ['a shell runs a disguised text', String.raw`\bbase64\s+(?:-d|--decode)\b${LINE}\|\s*${SUDO}${SHELL}${OPTIONS}${BARE}`],
  ['a file is fetched and started', String.raw`${FETCH}${LINE}\b(${PROGRAM})\b${LINE}${START}\1(?![\w-])`],
  ['a Windows program runs an address', String.raw`\bmshta(?:\.exe)?\s+["']?(?:https?:|javascript:|vbscript:|\\\\)|\bregsvr32\b${LINE}/i:["']?http|\brundll32(?:\.exe)?\s+["']?javascript:|\bmsiexec\b${LINE}\s[-/](?:i|package)\s*["']?https?:|\bcertutil\b${LINE}[-/]urlcache`],
  ['an archive with a password', String.raw`${ARCHIVE}[\s\S]{0,300}${PASSWORD}|${PASSWORD}[\s\S]{0,300}${ARCHIVE}`],
].map(([why, pattern]) => [why, new RegExp(pattern, 'i')]);

// What hides a word from a search: invisible characters, an escape of PowerShell or cmd in the middle of it, pieces that
// are put together, wide and styled letters, and curly quotes, which PowerShell takes as straight ones.
const plain = (text) => text.normalize('NFKC').replace(/[\u2018-\u201B]/g, "'").replace(/[\u201C-\u201E]/g, '"').replace(/[\u00AD\u200B-\u200F\u2060-\u2064\uFEFF]/g, '').replace(/(?<=\w)[`^](?=\w)/g, '').replace(/(['"])\s*\+\s*\1/g, '')
  .replace(/[^\S\n]+/g, ' ');

// The text as GitHub shows it, which is what people copy: HTML's comments, tags and entities, Markdown's escapes, and the
// marks of bold and struck text can all stand in the middle of a word.
const NAMED = { amp: '&', apos: "'", colon: ':', dollar: '$', gt: '>', lbrace: '{', lpar: '(', lt: '<', nbsp: ' ', period: '.', quot: '"', rbrace: '}', rpar: ')', shy: '', sol: '/', verbar: '|', vert: '|', zwj: '', zwnj: '' };
const shown = (text) => text.replace(/<!--[^]{0,2000}?-->/g, '').replace(/<\/?(?!https?:)[a-z][^<>]{0,300}>/gi, '')
  .replace(/&(?:#(\d{1,6})|#x([\da-f]{1,5})|([a-z]{2,8}));/gi, (entity, decimal, hex, name) => (name ? NAMED[name.toLowerCase()] ?? entity : String.fromCodePoint(decimal ?? parseInt(hex, 16))))
  .replace(/\\(?=[!-/:-@[-`{-~])/g, '').replace(/\*+|~~/g, '');

/** Why <text> looks like a scam, or an empty text. */
function scam(text) {
  // A shell joins a line that ends in a backslash with the next one, but after a Windows path or a comment none is meant.
  const read = [text, text.replace(/\\\r?\n/g, '')].flatMap((lines) => [plain(lines), plain(shown(lines))]);
  return SCAMS.find(([, pattern]) => read.some((one) => pattern.test(one)))?.[0] ?? '';
}

module.exports = async ({ github, context, core }) => {
  // Read again: a run that had to wait must not judge what stood there before an edit.
  const answer = await github.rest.issues.getComment({ ...context.repo, comment_id: context.payload.comment.id }).catch((error) => {
    if (error.status !== 404) throw error; // it was deleted meanwhile
  });
  const comment = answer?.data;
  const why = STRANGERS.has(comment?.author_association) ? scam(comment.body) : '';
  if (!why) return;
  await github.graphql('mutation($id: ID!) { minimizeComment(input: { subjectId: $id, classifier: SPAM }) { minimizedComment { isMinimized } } }', { id: comment.node_id });
  core.notice(`Hid ${comment.html_url} of ${comment.user.login}: ${why}. If that is wrong, "Unhide" in the comment's menu shows it again. If it is right, the account can be blocked and reported.`);
};
module.exports.scam = scam;
