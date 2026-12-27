#!/bin/bash
# 用法: dl_models.sh id=url [id=url ...]  下载效果图并压缩为 1280 宽 JPEG
cd "$(dirname "$0")/.." || exit 1
for kv in "$@"; do
  id="${kv%%=*}"; url="${kv#*=}"
  tmp="/tmp/${id}_raw.jpg"
  curl -sL -m 90 -o "$tmp" "$url" || { echo "FAIL $id"; continue; }
  sips -s format jpeg -s formatOptions 82 --resampleWidth 1280 "$tmp" --out "assets/models/${id}.jpg" >/dev/null 2>&1 && echo "OK $id" || echo "SIPFAIL $id"
done
