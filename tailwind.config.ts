import type { Config } from "tailwindcss";
export default { content:["./app/**/*.{ts,tsx}","./components/**/*.{ts,tsx}"],
theme:{extend:{colors:{paper:"#F8F8F6",ink:"#111111",accent:"#C6F135",line:"#DADAD6"},
fontFamily:{head:["var(--font-head)","sans-serif"],body:["var(--font-body)","sans-serif"]}}},plugins:[]} satisfies Config;
