# GitHub Action
The repository workflow builds the local Action bundle using `pnpm build` and `node scripts/package.mjs` before calling `uses: ./packages/github-action`. Supply baseline and candidate paths and a direction of request or response. The wrapper uses the shared engine, writes only a status and finding count to the job summary, and runs its analysis child under a deadline.

Local adapter tests assert exits 0 (pass), 1 (breaking), 2 (invalid input) and 3 (incomplete). The public read-only workflow exercises all four outcomes through the packaged launcher and actual Action steps on all six runners. [Public matrix](https://github.com/Abhitechdev/PayloadProof/actions/runs/47274827878)
