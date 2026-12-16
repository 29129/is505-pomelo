import { setTimeout as delay } from 'node:timers/promises'

const repository = '29129/is505-pomelo'
const productionBranch = 'examen'
const {
  VERCEL_GIT_COMMIT_REF: branch,
  VERCEL_GIT_COMMIT_SHA: sha,
  VERCEL_GIT_REPO_OWNER: owner,
  VERCEL_GIT_REPO_SLUG: repo
} = process.env

if (`${owner}/${repo}` !== repository || branch !== productionBranch || !/^[a-f0-9]{40}$/.test(sha ?? '')) {
  throw new Error(`Se requiere un commit verificable de ${repository} en la rama ${productionBranch}.`)
}

const endpoint = new URL(`https://api.github.com/repos/${repository}/actions/workflows/ci.yml/runs`)
endpoint.search = new URLSearchParams({ branch, event: 'push', head_sha: sha, per_page: '1' })

async function getRun() {
  try {
    const response = await fetch(endpoint, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'is505-pomelo-ci' },
      signal: AbortSignal.timeout(5000)
    })

    if (response.ok) {
      const { workflow_runs: runs } = await response.json()
      return runs?.find(run => run.head_sha === sha && run.head_branch === branch && run.event === 'push')
    }

    console.log(`GitHub Actions respondió HTTP ${response.status}. Volveré a consultar.`)
  } catch (error) {
    console.log(`La consulta a GitHub Actions no terminó (${error.name}). Volveré a consultar.`)
  }
}

async function requireSuccessfulRun() {
  for (let attempt = 0; attempt < 24; attempt++) {
    if (attempt > 0) await delay(10000)
    const run = await getRun()
    if (run?.status !== 'completed') continue

    if (run.conclusion !== 'success') {
      throw new Error(`GitHub Actions terminó con ${run.conclusion} para ${sha}. ${run.html_url}`)
    }

    console.log(`GitHub Actions aprobó el commit ${sha}. ${run.html_url}`)
    return
  }

  throw new Error(`No se pudo confirmar una ejecución exitosa de GitHub Actions para ${sha}.`)
}

await requireSuccessfulRun()
