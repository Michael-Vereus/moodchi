import react from '@vitejs/plugin-react';import tw from '@tailwindcss/vite';
export default {plugins:[react(),tw()],server:{host:true,proxy:{'/api':'http://localhost:3001'}}}
