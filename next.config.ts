import type { NextConfig } from "next";

const nextConfig: NextConfig = {
	/* config options here */
	turbopack: {
		// 프로젝트 루트를 명확히 지정해 상위 폴더의 lockfile로 루트가 잘못 추론되는 문제 방지
		root: __dirname
	},
	images: {
		remotePatterns: [
			{
				protocol: "https",
				hostname: "images.unsplash.com",
				pathname: "/**"
			},
			{
				protocol: "https",
				hostname: "blog.rocketpunch.com",
				pathname: "/**"
			},
			{
				protocol: "https",
				hostname: "jungle.co.kr",
				pathname: "/**"
			},
			{
				protocol: "https",
				hostname: "www.jungle.co.kr",
				pathname: "/**"
			}
		]
	}
};

export default nextConfig;
