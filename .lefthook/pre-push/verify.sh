#!/bin/sh
# lefthook 2.x 会跳过没有 push 文件的 pre-push run job，整棵树的检查只能写成 script job。
set -e
bun run typecheck
bun run test
