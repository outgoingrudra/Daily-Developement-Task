# React vs Next
1 . library vs Framework
2. frontend vs frontend + backend 
3.  CSR     vs  SSR
4. lower SEO vs higher SEO


React -> frontend recives blank html -> render and build page 
Next js -> server side render html -> then complete html page 

# Next js initialization 
 - npx create-next-app@latest 

Ok to proceed? (y) y
√ What is your project named? ... next-js-practice
√ Would you like to use the recommended Next.js defaults? » No, customize settings
√ Would you like to use TypeScript? ... No
√ Which linter would you like to use? » ESLint
√ Would you like to use React Compiler? ... No 
√ Would you like to use Tailwind CSS? ... No / Yes
√ Would you like your code inside a `src/` directory? ... Yes
√ Would you like to use Cache Components? ...  Yes
√ Would you like to customize the import alias (`@/*` by default)? ... No 
√ Would you like to include AGENTS.md to guide coding agents to write up-to-date Next.js code? ... No 
√ Would you like to help improve Next.js by letting agents prepare anonymized feedback for your review as you code? (Disable anytime with `experimental.agentFeedback: false`.) ...  Yes


# start next js -> npm run dev


# why next js is called React framework ?
   - it uses internally react for frontend 


# what is next js ?
- Next js is a full stack framework which is based on React . It is used for building websites . it provides server side Rendering 
- Next js is built by Vercel 
- React is built by Facebook

# how to create component ?
- in src create a folder components there u can create Components


- all my pages will be inside src/app folder 


in react -> react-router-dom -> used for routing 
like 
 /
 /about
 /contact 
 /products

 but Next js provided file based routing 




 whatever route u need u will go and create a folder in src/app folder of that name and add a file page.jsx





 useRouter from next/navigation

 router.push(path) -> navigate to that path
 router.replace(path) -> navigate to that path without adding to history
 