#!/bin/bash
# query.sh <game folder> <your letter> <command> ...: map questions from public information
python3 "$(cd "$(dirname "$0")" && pwd)/query.py" "$@"
