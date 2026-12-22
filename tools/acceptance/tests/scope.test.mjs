import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm, readFile, symlink } from 'node:fs/promises';
import { execFileSync, spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';

const script = fileURLToPath(new URL('../scope.py', import.meta.url));
const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8' }).trim();

async function fixture(t) {
  const cwd = await mkdtemp(join(tmpdir(), 'acceptance-scope-'));
  t.after(() => rm(cwd, { recursive: true, force: true }));
  git(cwd, 'init', '-q');
  git(cwd, 'config', 'user.name', 'Scope test');
  git(cwd, 'config', 'user.email', 'scope@example.invalid');
  await mkdir(join(cwd, 'site'));
  await writeFile(join(cwd, 'site/index.html'), 'original\n');
  await writeFile(join(cwd, 'runtime.txt'), 'runtime\n');
  git(cwd, 'add', '.');
  git(cwd, 'commit', '-qm', 'base');
  return { cwd, base: git(cwd, 'rev-parse', 'HEAD') };
}

function select({ cwd, base }, event = 'pull_request', overrides = {}, eligible = true) {
  // Inject only at the unit boundary; production always invokes the real adapter.
  const code = "import runpy,sys; scope=runpy.run_path(sys.argv[1]); value,reason=scope['required'](lambda: sys.argv[2]); print('required='+str(value).lower()); print('Acceptance scope: '+reason,file=sys.stderr)";
  const result = spawnSync('python3', ['-c', code, script, eligible ? 'verified fixture' : ''], { cwd, encoding: 'utf8',
    env: { ...process.env, EVENT_NAME: event, BASE_SHA: base,
      HEAD_SHA: git(cwd, 'rev-parse', 'HEAD'), ...overrides } });
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stderr, /Acceptance scope:/);
  return result.stdout.trim();
}

function commit(cwd) {
  git(cwd, 'add', '-A');
  git(cwd, 'commit', '-qm', 'candidate');
}

test('site-only additions, modifications and deletions permit exemption only on PR', async t => {
  for (const operation of ['add', 'modify', 'delete']) {
    const f = await fixture(t);
    if (operation === 'delete') await rm(join(f.cwd, 'site/index.html'));
    else await writeFile(join(f.cwd, operation === 'add' ? 'site/new\npage.html' : 'site/index.html'), 'new\n');
    commit(f.cwd);
    assert.equal(select(f), 'required=false');
    assert.equal(select(f, 'push'), 'required=true');
  }
});

test('mixed and outside-only changes require full production', async t => {
  for (const mixed of [false, true]) {
    const f = await fixture(t);
    await writeFile(join(f.cwd, 'runtime.txt'), 'changed\n');
    if (mixed) await writeFile(join(f.cwd, 'site/index.html'), 'changed\n');
    commit(f.cwd);
    assert.equal(select(f), 'required=true');
  }
});

test('moves across site boundary and similarly named paths require production', async t => {
  for (const [from, to] of [['runtime.txt', 'site/runtime.txt'],
    ['site/index.html', 'index.html'], ['runtime.txt', 'site-other.txt']]) {
    const f = await fixture(t);
    git(f.cwd, 'mv', from, to);
    commit(f.cwd);
    assert.equal(select(f), 'required=true');
  }
});

test('complete PR diff retains earlier product changes after a site-only final commit', async t => {
  const f = await fixture(t);
  await writeFile(join(f.cwd, 'runtime.txt'), 'changed\n');
  commit(f.cwd);
  await writeFile(join(f.cwd, 'site/index.html'), 'changed\n');
  commit(f.cwd);
  assert.equal(select(f), 'required=true');
});

test('manual, unknown, empty or unavailable comparisons always require production', async t => {
  const f = await fixture(t);
  assert.equal(select(f), 'required=true');
  await writeFile(join(f.cwd, 'site/index.html'), 'changed\n');
  commit(f.cwd);
  for (const event of ['workflow_dispatch', 'unknown']) assert.equal(select(f, event), 'required=true');
  for (const overrides of [{ BASE_SHA: '' }, { BASE_SHA: '0'.repeat(40) },
    { BASE_SHA: 'f'.repeat(40) }, { HEAD_SHA: '' }, { HEAD_SHA: 'bad' }]) {
    assert.equal(select(f, 'pull_request', overrides), 'required=true');
  }
});

test('workflow keeps required job and gates setup, production and artifacts with the same scope', async () => {
  const workflow = await readFile(new URL('../../../.github/workflows/acceptance.yml', import.meta.url), 'utf8');
  assert.match(workflow, /  pull_request:/);
  assert.doesNotMatch(workflow, /  push:/);
  assert.match(workflow, /  workflow_dispatch:/);
  assert.doesNotMatch(workflow, /paths-ignore:|paths:/);
  assert.match(workflow, /  acceptance:\n    needs: \[scope, composition, site\]\n    if: always\(\)\n    runs-on:/);
  assert.match(workflow, /fetch-depth: 0/);
  assert.match(workflow, /github.event.pull_request.base.sha/);
  assert.match(workflow, /github.event.before/);
  assert.match(workflow, /HEAD_SHA: \$\{\{ github.event.pull_request.head.sha \|\| github.sha \}\}/);
  assert.match(workflow, /python3 tools\/acceptance\/scope.py >> "\$GITHUB_OUTPUT"/);
  assert.match(workflow, /composition:\n    needs: scope\n    if: needs.scope.outputs.required == 'true'/);
  assert.match(workflow, /Produce and accept exact final package/);
  assert.match(workflow, /Preserve available acceptance evidence and exact payload\n        if: always\(\)/);
  assert.match(workflow, /No package qualification was performed/);
  const scope=workflow.split('  scope:')[1].split('  composition:')[0];
  assert.match(scope,/pull-requests: read/);assert.match(scope,/GH_TOKEN: /);
  assert.doesNotMatch(scope,/\bwrite\b/);
  assert.match(workflow,/qualified_artifact:.*required == 'true'.*candidate-.*\|\| ''/);
  assert.match(workflow,/needs.scope.outputs.site_required == 'true'/);

});

test('recognized README, Usage and demo pin inputs alone and combined permit exemption only with publication',async t=>{
 for(const paths of [['README.md'],['docs/usage.md'],['tools/site/demo-runtime.json'],['README.md','docs/usage.md','tools/site/demo-runtime.json','site/index.html']]){
  const f=await fixture(t);await mkdir(join(f.cwd,'docs'),{recursive:true});await mkdir(join(f.cwd,'tools/site'),{recursive:true});
  for(const path of paths)await writeFile(join(f.cwd,path),'changed');
  commit(f.cwd);assert.equal(select(f),'required=false');assert.equal(select(f,'pull_request',{},false),'required=true');
 }
});
test('unknown adjacent paths, nonregular changes and dirty or mismatched checkout remain conservative',async t=>{
 for(const path of ['docs/site.md','tools/site/docs-example.json','README.md.bak','site-other/file']){
  const f=await fixture(t);await mkdir(join(f.cwd,path.split('/').slice(0,-1).join('/')),{recursive:true});
  await writeFile(join(f.cwd,path),'changed');commit(f.cwd);assert.equal(select(f),'required=true');
 }
 const f=await fixture(t);await symlink('../runtime.txt',join(f.cwd,'site/link'));commit(f.cwd);assert.equal(select(f),'required=true');
 const g=await fixture(t);await writeFile(join(g.cwd,'site/index.html'),'changed');commit(g.cwd);
 assert.equal(select(g,'pull_request',{HEAD_SHA:g.base}),'required=true');
 await writeFile(join(g.cwd,'site/index.html'),'dirty');assert.equal(select(g),'required=true');
});
