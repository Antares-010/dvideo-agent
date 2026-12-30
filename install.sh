#!/usr/bin/env bash
# ==============================================================================
# dvideo-agent — One-Command Skill Installer
# Cài toàn bộ bộ kỹ năng làm video vào Antigravity / Claude Code / Codex / Project
# ==============================================================================
set -euo pipefail

REPO_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
MODE="symlink"
DRY_RUN=0
UNINSTALL=0
TARGETS=()

usage() {
  cat << 'EOF'
dvideo-agent installer — Cài nhanh toàn bộ Video Agent Skills

Cách dùng:
  ./install.sh [tùy chọn]

Tùy chọn đích cài đặt (có thể chọn nhiều):
  --antigravity       Cài vào ~/.gemini/config/skills/ (Google Antigravity)
  --claude            Cài vào ~/.claude/skills/ (Claude Code)
  --codex             Cài vào ~/.codex/skills/ (OpenAI Codex)
  --project <path>    Cài vào <path>/.agents/skills/ (cho riêng 1 dự án)
  --all               Tự động cài vào tất cả agent đã có trên máy (mặc định nếu không truyền đích)

Tùy chọn chế độ:
  --copy              Sao chép bản sao độc lập thay vì tạo symlink (hữu ích nếu bạn định di chuyển repo)
  --dry-run           Chỉ xem trước danh sách sẽ cài, không thay đổi hệ thống
  --uninstall         Gỡ bỏ các skill của dvideo-agent khỏi đích đã chọn
  -h, --help          Hiển thị hướng dẫn này

Ví dụ:
  ./install.sh --antigravity
  ./install.sh --antigravity --claude
  ./install.sh --project /path/to/my-video-project
  ./install.sh --all --dry-run
EOF
}

while [[ $# -gt 0 ]]; do
  case "$1" in
    --antigravity) TARGETS+=("$HOME/.gemini/config/skills"); shift ;;
    --claude)      TARGETS+=("$HOME/.claude/skills"); shift ;;
    --codex)       TARGETS+=("$HOME/.codex/skills"); shift ;;
    --project)
      [[ $# -lt 2 ]] && { echo "Lỗi: --project cần đường dẫn thư mục." >&2; exit 1; }
      TARGETS+=("$(cd "$2" && pwd)/.agents/skills")
      shift 2
      ;;
    --all)
      [[ -d "$HOME/.gemini" ]] && TARGETS+=("$HOME/.gemini/config/skills")
      [[ -d "$HOME/.claude" ]] && TARGETS+=("$HOME/.claude/skills")
      [[ -d "$HOME/.codex" ]]  && TARGETS+=("$HOME/.codex/skills")
      shift
      ;;
    --copy)      MODE="copy"; shift ;;
    --dry-run)   DRY_RUN=1; shift ;;
    --uninstall) UNINSTALL=1; shift ;;
    -h|--help)   usage; exit 0 ;;
    *)           echo "Tùy chọn không hợp lệ: $1" >&2; usage; exit 1 ;;
  esac
done

# Default: detect installed agent directories, fallback to Antigravity
if [[ ${#TARGETS[@]} -eq 0 ]]; then
  [[ -d "$HOME/.gemini" ]] && TARGETS+=("$HOME/.gemini/config/skills")
  [[ -d "$HOME/.claude" ]] && TARGETS+=("$HOME/.claude/skills")
  if [[ ${#TARGETS[@]} -eq 0 ]]; then
    TARGETS+=("$HOME/.gemini/config/skills")
  fi
fi

# Collect all skill directories: root meta-skill + every leaf directory containing SKILL.md
declare -a SKILL_NAMES=("dvideo-agent")
declare -a SKILL_PATHS=("$REPO_DIR")

while IFS= read -r skill_md; do
  dir="$(dirname "$skill_md")"
  name="$(basename "$dir")"
  SKILL_NAMES+=("$name")
  SKILL_PATHS+=("$dir")
done < <(find "$REPO_DIR/skills" -name "SKILL.md" | sort)

echo "============================================================"
echo "  dvideo-agent installer (${#SKILL_NAMES[@]} skills)"
echo "  Chế độ: $([[ $UNINSTALL -eq 1 ]] && echo 'UNINSTALL' || echo "$MODE") $([[ $DRY_RUN -eq 1 ]] && echo '[DRY-RUN]')"
echo "============================================================"

for target in "${TARGETS[@]}"; do
  echo ""
  echo "→ Đích: $target"
  if [[ $DRY_RUN -eq 0 && $UNINSTALL -eq 0 ]]; then
    mkdir -p "$target"
  fi

  for i in "${!SKILL_NAMES[@]}"; do
    name="${SKILL_NAMES[$i]}"
    src="${SKILL_PATHS[$i]}"
    dest="$target/$name"

    if [[ $UNINSTALL -eq 1 ]]; then
      if [[ -L "$dest" || -d "$dest" ]]; then
        if [[ $DRY_RUN -eq 1 ]]; then
          echo "  [dry-run] sẽ gỡ: $dest"
        else
          rm -rf "$dest"
          echo "  ✓ Đã gỡ: $name"
        fi
      fi
      continue
    fi

    if [[ $DRY_RUN -eq 1 ]]; then
      echo "  [dry-run] $name  <=  ${src#$REPO_DIR/}"
      continue
    fi

    if [[ -L "$dest" ]]; then
      rm -f "$dest"
    elif [[ -d "$dest" ]]; then
      echo "  ! Bỏ qua $name (thư mục đã tồn tại, không phải symlink: $dest)"
      continue
    fi

    if [[ "$MODE" == "symlink" ]]; then
      ln -s "$src" "$dest"
    else
      if [[ "$name" == "dvideo-agent" ]]; then
        mkdir -p "$dest"
        cp "$REPO_DIR/SKILL.md" "$dest/SKILL.md"
      else
        cp -R "$src" "$dest"
      fi
    fi
    echo "  ✓ $name"
  done
done

echo ""
if [[ $DRY_RUN -eq 1 ]]; then
  echo "Hoàn tất chạy thử (--dry-run). Bỏ cờ --dry-run để cài thật."
elif [[ $UNINSTALL -eq 1 ]]; then
  echo "Đã gỡ bỏ dvideo-agent khỏi các đích đã chọn."
else
  echo "Cài đặt hoàn tất! Hãy khởi động lại Antigravity / Claude Code (hoặc mở chat mới)"
  echo "và thử lệnh: \"Dùng dvideo-agent phân tích video mẫu / tạo video ngắn về ...\""
fi
