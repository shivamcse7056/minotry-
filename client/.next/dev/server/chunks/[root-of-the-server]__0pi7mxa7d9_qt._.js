module.exports=[(()=>{"use strict";return["[project]/client/src/constants/auth.constants.ts [middleware] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ALL_ROLES",
    ()=>ALL_ROLES,
    "AUTH_CLIENT_CONSTANTS",
    ()=>AUTH_CLIENT_CONSTANTS,
    "PERMISSIONS",
    ()=>PERMISSIONS,
    "ROLES",
    ()=>ROLES,
    "ROLE_DESCRIPTIONS",
    ()=>ROLE_DESCRIPTIONS,
    "ROLE_LABELS",
    ()=>ROLE_LABELS
]);
const ROLES = {
    ADMIN: "admin",
    MANAGER: "manager",
    STAFF: "staff",
    VIEWER: "viewer"
};
const ALL_ROLES = [
    ROLES.ADMIN,
    ROLES.MANAGER,
    ROLES.STAFF,
    ROLES.VIEWER
];
const ROLE_LABELS = {
    [ROLES.ADMIN]: "Admin",
    [ROLES.MANAGER]: "Manager",
    [ROLES.STAFF]: "Staff",
    [ROLES.VIEWER]: "Viewer"
};
const ROLE_DESCRIPTIONS = {
    [ROLES.ADMIN]: "Full access including user & role management",
    [ROLES.MANAGER]: "Manage inventory, stock levels, and reports",
    [ROLES.STAFF]: "View inventory and update stock quantities",
    [ROLES.VIEWER]: "Read-only access to inventory and reports"
};
const PERMISSIONS = {
    INVENTORY_READ: "inventory:read",
    INVENTORY_WRITE: "inventory:write",
    INVENTORY_DELETE: "inventory:delete",
    REPORTS_READ: "reports:read",
    USERS_MANAGE: "users:manage",
    SESSIONS_MANAGE: "sessions:manage"
};
const AUTH_CLIENT_CONSTANTS = {
    SESSION_HINT_COOKIE: "mintory_logged_in",
    ACCESS_TOKEN_TTL_LABEL: "15 min",
    REFRESH_TOKEN_TTL_LABEL: "15 days",
    // Proactively refresh 60 seconds before the 15m access token expires
    PROACTIVE_REFRESH_BUFFER_MS: 60 * 1000,
    ERROR_CODES: {
        TOKEN_EXPIRED: "TOKEN_EXPIRED",
        TOKEN_MISSING: "TOKEN_MISSING",
        TOKEN_INVALID: "TOKEN_INVALID",
        REFRESH_EXPIRED: "REFRESH_EXPIRED",
        REFRESH_MISSING: "REFRESH_MISSING",
        REFRESH_INVALID: "REFRESH_INVALID",
        TOKEN_REUSED: "TOKEN_REUSED",
        PASSWORD_CHANGED: "PASSWORD_CHANGED"
    }
};
}),"[project]/client/src/constants/index.ts [middleware] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([]);
;
;
;
;
;
;
;
;
;
;
}),"[project]/client/src/constants/routes.constants.ts [middleware] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AUTH_ROUTES",
    ()=>AUTH_ROUTES,
    "PROTECTED_ROUTES",
    ()=>PROTECTED_ROUTES,
    "ROUTES",
    ()=>ROUTES
]);
const ROUTES = {
    HOME: "/",
    LOGIN: "/login",
    REGISTER: "/register",
    FORGOT_PASSWORD: "/forgot-password",
    DASHBOARD: "/dashboard",
    SESSIONS: "/sessions",
    SETTINGS: "/settings",
    ADMIN_USERS: "/admin/users"
};
const AUTH_ROUTES = [
    ROUTES.LOGIN,
    ROUTES.REGISTER,
    ROUTES.FORGOT_PASSWORD
];
const PROTECTED_ROUTES = [
    ROUTES.DASHBOARD,
    ROUTES.SESSIONS,
    ROUTES.SETTINGS,
    ROUTES.ADMIN_USERS
];
}),"[project]/client/src/proxy.ts [middleware] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "config",
    ()=>config,
    "proxy",
    ()=>proxy
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [middleware] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/auth.constants.ts [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/routes.constants.ts [middleware] (ecmascript)");
;
;
function proxy(request) {
    const { pathname } = request.nextUrl;
    const hasHint = request.cookies.get(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["AUTH_CLIENT_CONSTANTS"].SESSION_HINT_COOKIE)?.value === "1";
    const isProtected = __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["PROTECTED_ROUTES"].some((route)=>pathname === route || pathname.startsWith(`${route}/`));
    const isAuthPage = __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["AUTH_ROUTES"].some((route)=>pathname === route || pathname.startsWith(`${route}/`));
    if (isProtected && !hasHint) {
        const loginUrl = new URL(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["ROUTES"].LOGIN, request.url);
        loginUrl.searchParams.set("next", pathname);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].redirect(loginUrl);
    }
    if (isAuthPage && hasHint) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].redirect(new URL(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["ROUTES"].HOME, request.url));
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next();
}
const config = {
    matcher: [
        "/((?!api|_next/static|_next/image|favicon.ico|images/).*)"
    ]
};
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/build/adapter/setup-node-env.external.js [external] (next/dist/build/adapter/setup-node-env.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/build/adapter/setup-node-env.external.js", () => require("next/dist/build/adapter/setup-node-env.external.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/lib/incremental-cache/memory-cache.external.js [external] (next/dist/server/lib/incremental-cache/memory-cache.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/memory-cache.external.js", () => require("next/dist/server/lib/incremental-cache/memory-cache.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/lib/incremental-cache/shared-cache-controls.external.js [external] (next/dist/server/lib/incremental-cache/shared-cache-controls.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/shared-cache-controls.external.js", () => require("next/dist/server/lib/incremental-cache/shared-cache-controls.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/lib/incremental-cache/tags-manifest.external.js [external] (next/dist/server/lib/incremental-cache/tags-manifest.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/tags-manifest.external.js", () => require("next/dist/server/lib/incremental-cache/tags-manifest.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/lib/router-utils/instrumentation-globals.external.js [external] (next/dist/server/lib/router-utils/instrumentation-globals.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/router-utils/instrumentation-globals.external.js", () => require("next/dist/server/lib/router-utils/instrumentation-globals.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/node:async_hooks [external] (node:async_hooks, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),"[externals]/node:path [external] (node:path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0pi7mxa7d9_qt._.js.map