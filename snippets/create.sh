pnpm create vite my-app --template vanilla-ts --no-interactive
cd my-app
pnpm add effect tailwind-merge \
  @effect/ui@https://pkg.pr.new/Effect-TS/ui/@effect/ui@9a74c827 \
  @effect/ui-kit@https://pkg.pr.new/Effect-TS/ui/@effect/ui-kit@9a74c827
pnpm add -D tailwindcss @tailwindcss/vite
