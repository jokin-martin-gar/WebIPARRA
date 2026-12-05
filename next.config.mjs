/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sin `output: "export"`: la web necesita una ruta de servidor (app/api/contact) para el formulario.
  // Las páginas siguen generándose estáticas en el build; Vercel las sirve igual que antes.
  trailingSlash: true,
  images: { unoptimized: true },
  poweredByHeader: false,
  reactStrictMode: true,
};

export default nextConfig;
