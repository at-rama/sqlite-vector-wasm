import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {root} from '../package/package.mjs';
import {sourceCommit} from '../site/documentation.mjs';
import {eligibleSource} from '../site/eligibility.mjs';
import {sourceAt} from '../site/source-at.mjs';
import {httpReader,repositoryName} from '../release/state.mjs';

// No stable-history or candidate fallback: only the exact head's completed publication.
export async function publishedScope({repository,commit,readAt,get,directory}) {
 const result=await eligibleSource({repository,commit,readAt,get,directory});
 assert.equal(result?.sourceCommit,commit);
 assert.equal(result.kind,'completed-publication');
 const {selection:s,publication:p,promotion:c}=result;
 assert.equal(c?.status,'complete');
 assert.equal(s?.mode,'published');assert.equal(s.engine,'sqliteVector');
 assert.ok(Number.isSafeInteger(s.releaseId)&&s.releaseId>0);
 assert.equal(s.releaseId,c.releaseId);
 assert.match(s.commit,/^[a-f0-9]{40}$/);assert.equal(s.commit,p.commit);
 assert.ok(typeof s.version==='string'&&s.version.length>0);assert.equal(s.version,p.version);
 assert.match(s.publicationSha256,/^[a-f0-9]{64}$/);
 assert.match(s.archiveSha256,/^[a-f0-9]{64}$/);assert.equal(s.archiveSha256,p.archive.sha256);
 assert.ok(s.publicationUrl&&s.archiveUrl);
 return {sourceCommit:commit,releaseId:s.releaseId,commit:s.commit,version:s.version,
  publicationSha256:s.publicationSha256,archiveSha256:s.archiveSha256};
}

async function main(env) {
 const repository=repositoryName(env.GITHUB_REPOSITORY),commit=sourceCommit(root);
 assert.equal(env.GITHUB_EVENT_NAME,'pull_request');assert.equal(env.EVENT_NAME,'pull_request');
 assert.equal(commit,env.HEAD_SHA);assert.ok(env.GH_TOKEN,'Missing read-only GitHub token');
 const event=JSON.parse(await readFile(env.GITHUB_EVENT_PATH,'utf8')),pr=event.pull_request;
 assert.equal(event.repository?.full_name,repository);assert.equal(pr?.state,'open');
 assert.equal(pr.base?.repo?.full_name,repository);assert.equal(pr.base.sha,env.BASE_SHA);
 assert.equal(pr.head?.sha,commit);
 const get=httpReader(env.GH_TOKEN);
 const readAt=(sha,path,optional=false)=>sourceAt({repository,commit:sha,path,optional,get,localCommit:commit,directory:root});
 console.log(JSON.stringify(await publishedScope({repository,commit,readAt,get,directory:root})));
}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)
 main(process.env).catch(error=>{console.error('Published scope unavailable:',error.message);process.exitCode=1;});
