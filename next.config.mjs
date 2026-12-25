/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 关闭开发环境的悬浮调试角标，避免遮挡页面截图
  devIndicators: false,
  // 只有部署构建（DEPLOY_BUNDLE=1）才输出 standalone 单进程产物，开发/本地启动不受影响
  ...(process.env.DEPLOY_BUNDLE === "1" ? { output: "standalone" } : {}),
};

export default nextConfig;
