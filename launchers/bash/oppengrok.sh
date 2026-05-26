#!/usr/bin/env bash
# ============================================================
# OppenAgent Launcher - Bash (tmux fallback)
# ============================================================
set -euo pipefail

WINDOWS=${1:-4}
TABS=${2:-10}
WORKSPACE=${3:-$(pwd)}
CMD=${4:-grok}

echo -e "\e[32m☢️ OppenAgent Initializing...\e[0m"

# Tmux implementation as a cross-platform fallback
tmux new-session -s oppenagent -d

for w in $(seq 1 $WINDOWS); do
  tmux new-window -t oppenagent:$w -n "Window-$w"
  
  for t in $(seq 1 $TABS); do
    if [ $t -eq 1 ]; then
      tmux send-keys -t oppenagent:$w "cd \"$WORKSPACE\" && $CMD" C-m
    else
      tmux split-window -h -t oppenagent:$w
      tmux select-layout -t oppenagent:$w tiled
      tmux send-keys -t oppenagent:$w "cd \"$WORKSPACE\" && $CMD" C-m
    fi
  done
done

echo -e "\e[32mBOOM: Swarm deployed. Attach with: tmux attach-session -t oppenagent\e[0m"
