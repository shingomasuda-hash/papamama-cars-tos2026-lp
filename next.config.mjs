/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // 画像は通常の<img>で配信し、Figmaデザインの文字輪郭を劣化させない
  // (next/imageの再エンコードを避ける)。WebPは事前生成済み。
};

export default nextConfig;
