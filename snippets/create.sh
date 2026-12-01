pnpm create vite my-app --template vanilla-ts --no-interactive
cd my-app
rm -r src
pnpm add effect@4.1.6 \
  @effect/ui@https://pkg.pr.new/Effect-TS/ui/@effect/ui@9a74c827 \
  @effect/ui-kit@https://pkg.pr.new/Effect-TS/ui/@effect/ui-kit@9a74c827
pnpm add -D tailwindcss @tailwindcss/vite
