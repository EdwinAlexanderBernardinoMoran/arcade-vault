#!/usr/bin/env bash
# Hook PostToolUse: pasa ESLint (sin líneas en blanco) y Prettier por cada archivo creado o editado.
file=$(jq -r '.tool_input.file_path // empty')
root=${CLAUDE_PROJECT_DIR:?}

# Solo archivos que existen y están dentro de este proyecto.
[[ -f $file ]] || exit 0
file=$(realpath "$file")
[[ $file == "$root"/* ]] || exit 0
cd "$root" || exit 0

# ESLint aplica sus correcciones y quita todas las líneas en blanco (respeta los template literals).
lint_failed=0
case $file in
  *.js | *.jsx | *.ts | *.tsx | *.mjs | *.cjs | *.mts | *.cts)
    lint_out=$(node_modules/.bin/eslint --fix --no-warn-ignored \
      --rule 'no-multiple-empty-lines: [error, {max: 0, maxBOF: 0, maxEOF: 0}]' \
      "$file" 2>&1) || lint_failed=1
    ;;
esac

# Prettier va al final para que el archivo quede con su formato.
# Omite los tipos que no reconoce y lo listado en .gitignore/.prettierignore.
if ! out=$(node_modules/.bin/prettier --write --ignore-unknown "$file" 2>&1); then
  printf 'Prettier falló en %s:\n%s\n' "$file" "$out" >&2
  exit 2
fi

if ((lint_failed)); then
  printf 'ESLint encontró errores en %s:\n%s\n' "$file" "$lint_out" >&2
  exit 2
fi
