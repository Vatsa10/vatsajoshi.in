/** @type {import('next').NextConfig} */
const nextConfig = {
  // the cloned reference repos in skills/ and kage/ are not part of the site
  eslint: { dirs: ["app", "components", "lib"] },
};

export default nextConfig;
