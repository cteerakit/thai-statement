import { index, route, type RouteConfig } from "@react-router/dev/routes";
export default [index("index.tsx"), route(":locale/:section?", "localized.tsx")] satisfies RouteConfig;
