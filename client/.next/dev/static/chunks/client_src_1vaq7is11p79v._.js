(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/client/src/components/auth/AuthPromptModal.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AuthPromptModal",
    ()=>AuthPromptModal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/heart.mjs [app-client] (ecmascript) <export default as Heart>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$in$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogIn$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/log-in.mjs [app-client] (ecmascript) <export default as LogIn>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserPlus$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/user-plus.mjs [app-client] (ecmascript) <export default as UserPlus>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/components/ui/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Modal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/routes.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$store$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/store.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/slices/ui.slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$ui$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/selectors/ui.selectors.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function AuthPromptModal() {
    _s();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const activeModal = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$ui$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectActiveModal"]);
    const open = activeModal === __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$store$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORE_CONSTANTS"].MODAL_IDS.AUTH_REQUIRED;
    const handleClose = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthPromptModal.useCallback[handleClose]": ()=>{
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["closeModal"])());
        }
    }["AuthPromptModal.useCallback[handleClose]"], [
        dispatch
    ]);
    const buildNextQuery = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthPromptModal.useCallback[buildNextQuery]": ()=>{
            const qs = searchParams.toString();
            const currentPath = qs ? `${pathname}?${qs}` : pathname || "/";
            return `?next=${encodeURIComponent(currentPath)}`;
        }
    }["AuthPromptModal.useCallback[buildNextQuery]"], [
        pathname,
        searchParams
    ]);
    const handleSignIn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthPromptModal.useCallback[handleSignIn]": ()=>{
            const nextQuery = buildNextQuery();
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["closeModal"])());
            router.push(`${__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROUTES"].LOGIN}${nextQuery}`);
        }
    }["AuthPromptModal.useCallback[handleSignIn]"], [
        buildNextQuery,
        dispatch,
        router
    ]);
    const handleRegister = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "AuthPromptModal.useCallback[handleRegister]": ()=>{
            const nextQuery = buildNextQuery();
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["closeModal"])());
            router.push(`${__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROUTES"].REGISTER}${nextQuery}`);
        }
    }["AuthPromptModal.useCallback[handleRegister]"], [
        buildNextQuery,
        dispatch,
        router
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Modal"], {
        open: open,
        onClose: handleClose,
        title: "Sign in to save items",
        description: "Create a free account or sign in to add products to your wishlist and access them on any device.",
        footer: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    variant: "outline",
                    onClick: handleRegister,
                    leftIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$user$2d$plus$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__UserPlus$3e$__["UserPlus"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/auth/AuthPromptModal.tsx",
                        lineNumber: 54,
                        columnNumber: 23
                    }, this),
                    children: "Create account"
                }, void 0, false, {
                    fileName: "[project]/client/src/components/auth/AuthPromptModal.tsx",
                    lineNumber: 51,
                    columnNumber: 11
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                    variant: "primary",
                    onClick: handleSignIn,
                    leftIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$log$2d$in$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__LogIn$3e$__["LogIn"], {
                        className: "h-4 w-4"
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/auth/AuthPromptModal.tsx",
                        lineNumber: 61,
                        columnNumber: 23
                    }, this),
                    children: "Sign in"
                }, void 0, false, {
                    fileName: "[project]/client/src/components/auth/AuthPromptModal.tsx",
                    lineNumber: 58,
                    columnNumber: 11
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/components/auth/AuthPromptModal.tsx",
            lineNumber: 50,
            columnNumber: 9
        }, this),
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "flex items-center gap-3 rounded-2xl border border-primary/20 bg-primary/[0.06] p-4",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                    className: "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$heart$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Heart$3e$__["Heart"], {
                        className: "h-5 w-5 fill-primary/25"
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/auth/AuthPromptModal.tsx",
                        lineNumber: 70,
                        columnNumber: 11
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/client/src/components/auth/AuthPromptModal.tsx",
                    lineNumber: 69,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-sm text-ink/80 leading-relaxed",
                    children: "Your wishlist stays synced securely with your Mintory account."
                }, void 0, false, {
                    fileName: "[project]/client/src/components/auth/AuthPromptModal.tsx",
                    lineNumber: 72,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/client/src/components/auth/AuthPromptModal.tsx",
            lineNumber: 68,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/client/src/components/auth/AuthPromptModal.tsx",
        lineNumber: 44,
        columnNumber: 5
    }, this);
}
_s(AuthPromptModal, "QgsRlK669lnQwHezBzrHBHbeB/M=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"]
    ];
});
_c = AuthPromptModal;
var _c;
__turbopack_context__.k.register(_c, "AuthPromptModal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/components/ui/Alert.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Alert",
    ()=>Alert
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.mjs [app-client] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/cn.ts [app-client] (ecmascript)");
;
;
;
const STYLES = {
    primary: {
        container: "border-primary/25 bg-primary/[0.08] text-ink",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
            className: "h-4 w-4 text-primary shrink-0 mt-0.5"
        }, void 0, false, {
            fileName: "[project]/client/src/components/ui/Alert.tsx",
            lineNumber: 15,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0))
    },
    info: {
        container: "border-ink/15 bg-ink/[0.04] text-ink",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
            className: "h-4 w-4 text-ink/70 shrink-0 mt-0.5"
        }, void 0, false, {
            fileName: "[project]/client/src/components/ui/Alert.tsx",
            lineNumber: 19,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0))
    },
    emphasis: {
        container: "border-ink/35 bg-ink/[0.07] text-ink",
        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
            className: "h-4 w-4 text-ink shrink-0 mt-0.5"
        }, void 0, false, {
            fileName: "[project]/client/src/components/ui/Alert.tsx",
            lineNumber: 23,
            columnNumber: 11
        }, ("TURBOPACK compile-time value", void 0))
    }
};
function Alert({ variant = "info", title, children, className }) {
    const style = STYLES[variant];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: variant === "emphasis" ? "alert" : "status",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-sm leading-relaxed", style.container, className),
        children: [
            style.icon,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: [
                    title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "font-semibold text-ink mb-0.5",
                        children: title
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Alert.tsx",
                        lineNumber: 46,
                        columnNumber: 19
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "text-ink/80",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Alert.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/components/ui/Alert.tsx",
                lineNumber: 45,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/client/src/components/ui/Alert.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
_c = Alert;
var _c;
__turbopack_context__.k.register(_c, "Alert");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/components/ui/BackButton.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "BackButton",
    ()=>BackButton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-left.mjs [app-client] (ecmascript) <export default as ArrowLeft>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/cn.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const BackButton = /*#__PURE__*/ _s(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(_c = _s(function BackButton({ fallbackHref = "/", label = "Back", className }) {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const handleBack = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "BackButton.BackButton.useCallback[handleBack]": ()=>{
            if (("TURBOPACK compile-time value", "object") !== "undefined" && window.history.length > 1) {
                router.back();
                return;
            }
            router.push(fallbackHref);
        }
    }["BackButton.BackButton.useCallback[handleBack]"], [
        router,
        fallbackHref
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: "button",
        onClick: handleBack,
        "aria-label": label,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-center gap-2 rounded-xl border border-ink/15 bg-surface px-3.5 py-2 text-sm font-semibold text-ink/80 hover:border-primary/40 hover:bg-primary/[0.04] hover:text-primary active:scale-[0.98] transition-all duration-200 ease-in-out cursor-pointer shrink-0", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$left$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowLeft$3e$__["ArrowLeft"], {
                className: "h-4 w-4 shrink-0",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/client/src/components/ui/BackButton.tsx",
                lineNumber: 39,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: label
            }, void 0, false, {
                fileName: "[project]/client/src/components/ui/BackButton.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/client/src/components/ui/BackButton.tsx",
        lineNumber: 30,
        columnNumber: 5
    }, this);
}, "VrsUDoHmmZkFvXzEOPyUHivy9dI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
})), "VrsUDoHmmZkFvXzEOPyUHivy9dI=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"]
    ];
});
_c1 = BackButton;
var _c, _c1;
__turbopack_context__.k.register(_c, "BackButton$React.memo");
__turbopack_context__.k.register(_c1, "BackButton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/components/ui/Badge.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Badge",
    ()=>Badge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/cn.ts [app-client] (ecmascript)");
;
;
const BADGE_CLASSES = {
    primary: "bg-primary/12 text-primary border border-primary/20",
    solid: "bg-primary text-surface border border-primary",
    outline: "bg-surface text-ink/75 border border-ink/20",
    neutral: "bg-ink/8 text-ink/80 border border-ink/10"
};
function Badge({ variant = "neutral", className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-tight whitespace-nowrap", BADGE_CLASSES[variant], className),
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/client/src/components/ui/Badge.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}
_c = Badge;
var _c;
__turbopack_context__.k.register(_c, "Badge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/components/ui/Button.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Button",
    ()=>Button
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/loader-circle.mjs [app-client] (ecmascript) <export default as Loader2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/cn.ts [app-client] (ecmascript)");
"use client";
;
;
;
;
const VARIANT_CLASSES = {
    primary: "bg-primary text-surface hover:bg-primary/90 active:bg-primary/85 shadow-sm shadow-primary/20",
    ink: "bg-ink text-surface hover:bg-ink/90 active:bg-ink/85 shadow-sm shadow-ink/15",
    surface: "bg-surface text-ink hover:bg-surface/90 active:bg-surface/85 shadow-md shadow-ink/15",
    secondary: "bg-primary/10 text-primary hover:bg-primary/15 active:bg-primary/20",
    outline: "border border-ink/20 bg-surface text-ink hover:bg-ink/5 active:bg-ink/10",
    ghost: "bg-transparent text-ink/75 hover:bg-ink/5 hover:text-ink active:bg-ink/10",
    ghostLight: "border border-surface/35 bg-transparent text-surface hover:bg-surface/15 active:bg-surface/20"
};
const SIZE_CLASSES = {
    sm: "min-h-[38px] px-3.5 text-sm rounded-lg gap-1.5",
    md: "min-h-[46px] px-5 text-sm sm:text-[15px] rounded-xl gap-2",
    lg: "min-h-[50px] px-6 text-[15px] rounded-xl gap-2.5"
};
const Button = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(_c = function Button({ variant = "primary", size = "md", isLoading = false, fullWidth = false, leftIcon, rightIcon, className, disabled, children, type = "button", ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
        type: type,
        disabled: disabled || isLoading,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-150 cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-55", VARIANT_CLASSES[variant], SIZE_CLASSES[size], fullWidth && "w-full", className),
        ...props,
        children: [
            isLoading ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$loader$2d$circle$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Loader2$3e$__["Loader2"], {
                className: "h-4 w-4 animate-spin shrink-0",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/client/src/components/ui/Button.tsx",
                lineNumber: 75,
                columnNumber: 9
            }, this) : leftIcon,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: children
            }, void 0, false, {
                fileName: "[project]/client/src/components/ui/Button.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this),
            !isLoading && rightIcon
        ]
    }, void 0, true, {
        fileName: "[project]/client/src/components/ui/Button.tsx",
        lineNumber: 62,
        columnNumber: 5
    }, this);
});
_c1 = Button;
var _c, _c1;
__turbopack_context__.k.register(_c, "Button$React.memo");
__turbopack_context__.k.register(_c1, "Button");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/components/ui/Card.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Card",
    ()=>Card
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/cn.ts [app-client] (ecmascript)");
;
;
const PADDING_MAP = {
    none: "",
    sm: "p-4",
    md: "p-5 sm:p-6",
    lg: "p-6 sm:p-8"
};
function Card({ padding = "md", subtle = false, className, children, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("rounded-2xl border transition-colors", subtle ? "border-ink/10 bg-ink/[0.025]" : "border-ink/12 bg-surface shadow-sm shadow-ink/[0.03]", PADDING_MAP[padding], className),
        ...props,
        children: children
    }, void 0, false, {
        fileName: "[project]/client/src/components/ui/Card.tsx",
        lineNumber: 24,
        columnNumber: 5
    }, this);
}
_c = Card;
var _c;
__turbopack_context__.k.register(_c, "Card");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/components/ui/Checkbox.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Checkbox",
    ()=>Checkbox
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/check.mjs [app-client] (ecmascript) <export default as Check>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/cn.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const Checkbox = /*#__PURE__*/ _s(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(_c = _s(function Checkbox({ label, className, checked, id, ...props }) {
    _s();
    const generatedId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const checkboxId = id ?? generatedId;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        htmlFor: checkboxId,
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("inline-flex items-center gap-2.5 text-sm text-ink/80 cursor-pointer select-none", className),
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "relative flex h-[18px] w-[18px] shrink-0 items-center justify-center",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        id: checkboxId,
                        type: "checkbox",
                        checked: checked,
                        className: "peer sr-only",
                        ...props
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Checkbox.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "h-[18px] w-[18px] rounded-md border border-ink/25 bg-surface transition-colors peer-checked:border-primary peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-primary/40"
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Checkbox.tsx",
                        lineNumber: 37,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Check$3e$__["Check"], {
                        className: "pointer-events-none absolute h-3 w-3 text-surface opacity-0 transition-opacity peer-checked:opacity-100",
                        strokeWidth: 3,
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Checkbox.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/components/ui/Checkbox.tsx",
                lineNumber: 29,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: label
            }, void 0, false, {
                fileName: "[project]/client/src/components/ui/Checkbox.tsx",
                lineNumber: 44,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/client/src/components/ui/Checkbox.tsx",
        lineNumber: 22,
        columnNumber: 5
    }, this);
}, "P3bvVUypbBAHy0F8g4TFKgtieUM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
})), "P3bvVUypbBAHy0F8g4TFKgtieUM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c1 = Checkbox;
var _c, _c1;
__turbopack_context__.k.register(_c, "Checkbox$React.memo");
__turbopack_context__.k.register(_c1, "Checkbox");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/components/ui/Input.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Input",
    ()=>Input
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/cn.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
const Input = /*#__PURE__*/ _s(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(/*#__PURE__*/ _c1 = _s(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].forwardRef(_c = _s(function Input({ label, error, hint, leftIcon, rightSlot, className, id, ...props }, ref) {
    _s();
    const generatedId = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"])();
    const inputId = id ?? generatedId;
    const errorId = `${inputId}-error`;
    const hintId = `${inputId}-hint`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "flex flex-col gap-1.5 w-full",
        children: [
            label && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
                htmlFor: inputId,
                className: "text-sm font-medium text-ink/85 select-none",
                children: label
            }, void 0, false, {
                fileName: "[project]/client/src/components/ui/Input.tsx",
                lineNumber: 27,
                columnNumber: 11
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative flex items-center",
                children: [
                    leftIcon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "pointer-events-none absolute left-3.5 flex items-center text-ink/45",
                        "aria-hidden": "true",
                        children: leftIcon
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Input.tsx",
                        lineNumber: 37,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                        ref: ref,
                        id: inputId,
                        "aria-invalid": Boolean(error),
                        "aria-describedby": error ? errorId : hint ? hintId : undefined,
                        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("w-full min-h-[48px] rounded-xl border bg-surface px-4 text-base sm:text-[15px] text-ink placeholder:text-ink/40 transition-colors duration-150", leftIcon ? "pl-11" : undefined, rightSlot ? "pr-12" : undefined, error ? "border-ink bg-ink/[0.03] focus:border-ink" : "border-ink/15 hover:border-ink/30 focus:border-primary", "disabled:cursor-not-allowed disabled:opacity-60", className),
                        ...props
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Input.tsx",
                        lineNumber: 45,
                        columnNumber: 11
                    }, this),
                    rightSlot && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute right-2 flex items-center",
                        children: rightSlot
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Input.tsx",
                        lineNumber: 64,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/components/ui/Input.tsx",
                lineNumber: 35,
                columnNumber: 9
            }, this),
            error ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                id: errorId,
                role: "alert",
                className: "text-xs font-medium text-ink/85 flex items-center gap-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-block h-1.5 w-1.5 rounded-full bg-ink shrink-0",
                        "aria-hidden": "true"
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Input.tsx",
                        lineNumber: 70,
                        columnNumber: 13
                    }, this),
                    error
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/components/ui/Input.tsx",
                lineNumber: 69,
                columnNumber: 11
            }, this) : hint ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                id: hintId,
                className: "text-xs text-ink/55",
                children: hint
            }, void 0, false, {
                fileName: "[project]/client/src/components/ui/Input.tsx",
                lineNumber: 74,
                columnNumber: 11
            }, this) : null
        ]
    }, void 0, true, {
        fileName: "[project]/client/src/components/ui/Input.tsx",
        lineNumber: 25,
        columnNumber: 7
    }, this);
}, "P3bvVUypbBAHy0F8g4TFKgtieUM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
})), "P3bvVUypbBAHy0F8g4TFKgtieUM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
})), "P3bvVUypbBAHy0F8g4TFKgtieUM=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useId"]
    ];
});
_c2 = Input;
var _c, _c1, _c2;
__turbopack_context__.k.register(_c, "Input$React.memo$React.forwardRef");
__turbopack_context__.k.register(_c1, "Input$React.memo");
__turbopack_context__.k.register(_c2, "Input");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/components/ui/Modal.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Modal",
    ()=>Modal
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/cn.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function Modal({ open, onClose, title, description, children, footer }) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "Modal.useEffect": ()=>{
            if (!open) return;
            const handleKeyDown = {
                "Modal.useEffect.handleKeyDown": (event)=>{
                    if (event.key === "Escape") onClose();
                }
            }["Modal.useEffect.handleKeyDown"];
            window.addEventListener("keydown", handleKeyDown);
            return ({
                "Modal.useEffect": ()=>window.removeEventListener("keydown", handleKeyDown)
            })["Modal.useEffect"];
        }
    }["Modal.useEffect"], [
        open,
        onClose
    ]);
    if (!open) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "modal-title",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-ink/45 backdrop-blur-[2px] transition-opacity",
                onClick: onClose,
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/client/src/components/ui/Modal.tsx",
                lineNumber: 42,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("relative z-10 w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl border border-ink/12 bg-surface p-6 shadow-2xl shadow-ink/20 safe-pb"),
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "flex items-start justify-between gap-4",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        id: "modal-title",
                                        className: "text-lg font-bold tracking-tight text-ink",
                                        children: title
                                    }, void 0, false, {
                                        fileName: "[project]/client/src/components/ui/Modal.tsx",
                                        lineNumber: 54,
                                        columnNumber: 13
                                    }, this),
                                    description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "mt-1 text-sm text-ink/65",
                                        children: description
                                    }, void 0, false, {
                                        fileName: "[project]/client/src/components/ui/Modal.tsx",
                                        lineNumber: 58,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/client/src/components/ui/Modal.tsx",
                                lineNumber: 53,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                type: "button",
                                onClick: onClose,
                                "aria-label": "Close dialog",
                                className: "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink/50 hover:bg-ink/5 hover:text-ink transition-colors cursor-pointer",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                    className: "h-4 w-4"
                                }, void 0, false, {
                                    fileName: "[project]/client/src/components/ui/Modal.tsx",
                                    lineNumber: 67,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/client/src/components/ui/Modal.tsx",
                                lineNumber: 61,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/client/src/components/ui/Modal.tsx",
                        lineNumber: 52,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-4",
                        children: children
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Modal.tsx",
                        lineNumber: 71,
                        columnNumber: 9
                    }, this),
                    footer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5",
                        children: footer
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Modal.tsx",
                        lineNumber: 74,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/components/ui/Modal.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/client/src/components/ui/Modal.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}
_s(Modal, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = Modal;
var _c;
__turbopack_context__.k.register(_c, "Modal");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/components/ui/PasswordInput.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "PasswordInput",
    ()=>PasswordInput
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye.mjs [app-client] (ecmascript) <export default as Eye>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/eye-off.mjs [app-client] (ecmascript) <export default as EyeOff>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/lock.mjs [app-client] (ecmascript) <export default as Lock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Input.tsx [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const PasswordInput = /*#__PURE__*/ _s(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(_c = _s(function PasswordInput({ showLeadingIcon = true, onKeyUp, hint, ...props }) {
    _s();
    const [visible, setVisible] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const [capsLockOn, setCapsLockOn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const toggleVisibility = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PasswordInput.PasswordInput.useCallback[toggleVisibility]": ()=>{
            setVisible({
                "PasswordInput.PasswordInput.useCallback[toggleVisibility]": (prev)=>!prev
            }["PasswordInput.PasswordInput.useCallback[toggleVisibility]"]);
        }
    }["PasswordInput.PasswordInput.useCallback[toggleVisibility]"], []);
    const handleKeyUp = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "PasswordInput.PasswordInput.useCallback[handleKeyUp]": (event)=>{
            if (typeof event.getModifierState === "function") {
                setCapsLockOn(event.getModifierState("CapsLock"));
            }
            onKeyUp?.(event);
        }
    }["PasswordInput.PasswordInput.useCallback[handleKeyUp]"], [
        onKeyUp
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
        ...props,
        type: visible ? "text" : "password",
        onKeyUp: handleKeyUp,
        hint: capsLockOn ? "Caps Lock is currently turned on." : hint,
        leftIcon: showLeadingIcon ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$lock$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Lock$3e$__["Lock"], {
            className: "h-4 w-4"
        }, void 0, false, {
            fileName: "[project]/client/src/components/ui/PasswordInput.tsx",
            lineNumber: 40,
            columnNumber: 35
        }, this) : undefined,
        rightSlot: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
            type: "button",
            onClick: toggleVisibility,
            "aria-label": visible ? "Hide password" : "Show password",
            className: "flex h-9 w-9 items-center justify-center rounded-lg text-ink/50 hover:bg-ink/5 hover:text-ink transition-colors cursor-pointer",
            children: visible ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2d$off$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__EyeOff$3e$__["EyeOff"], {
                className: "h-4 w-4"
            }, void 0, false, {
                fileName: "[project]/client/src/components/ui/PasswordInput.tsx",
                lineNumber: 48,
                columnNumber: 22
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$eye$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Eye$3e$__["Eye"], {
                className: "h-4 w-4"
            }, void 0, false, {
                fileName: "[project]/client/src/components/ui/PasswordInput.tsx",
                lineNumber: 48,
                columnNumber: 55
            }, this)
        }, void 0, false, {
            fileName: "[project]/client/src/components/ui/PasswordInput.tsx",
            lineNumber: 42,
            columnNumber: 9
        }, this)
    }, void 0, false, {
        fileName: "[project]/client/src/components/ui/PasswordInput.tsx",
        lineNumber: 35,
        columnNumber: 5
    }, this);
}, "KhO1y+6vGwgVbWJHwjBLDbqS2wY=")), "KhO1y+6vGwgVbWJHwjBLDbqS2wY=");
_c1 = PasswordInput;
var _c, _c1;
__turbopack_context__.k.register(_c, "PasswordInput$React.memo");
__turbopack_context__.k.register(_c1, "PasswordInput");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/components/ui/Skeleton.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Skeleton",
    ()=>Skeleton
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/cn.ts [app-client] (ecmascript)");
;
;
function Skeleton({ className, ...props }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-hidden": "true",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("skeleton-shimmer rounded-xl", className),
        ...props
    }, void 0, false, {
        fileName: "[project]/client/src/components/ui/Skeleton.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
_c = Skeleton;
var _c;
__turbopack_context__.k.register(_c, "Skeleton");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/components/ui/Toast.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ToastHost",
    ()=>ToastHost
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-check.mjs [app-client] (ecmascript) <export default as CheckCircle2>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/info.mjs [app-client] (ecmascript) <export default as Info>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/x.mjs [app-client] (ecmascript) <export default as X>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/circle-exclamation-point.mjs [app-client] (ecmascript) <export default as AlertCircle>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$store$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/store.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/slices/ui.slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$ui$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/selectors/ui.selectors.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/cn.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
const ToastRow = /*#__PURE__*/ __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].memo(_s(function ToastRow({ toast, onDismiss }) {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ToastRow.ToastRow.useEffect": ()=>{
            const timer = window.setTimeout({
                "ToastRow.ToastRow.useEffect.timer": ()=>{
                    onDismiss(toast.id);
                }
            }["ToastRow.ToastRow.useEffect.timer"], __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$store$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORE_CONSTANTS"].TOAST_DURATION_MS);
            return ({
                "ToastRow.ToastRow.useEffect": ()=>window.clearTimeout(timer)
            })["ToastRow.ToastRow.useEffect"];
        }
    }["ToastRow.ToastRow.useEffect"], [
        toast.id,
        onDismiss
    ]);
    const icon = toast.variant === "primary" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$check$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__CheckCircle2$3e$__["CheckCircle2"], {
        className: "h-4 w-4 text-primary shrink-0 mt-0.5"
    }, void 0, false, {
        fileName: "[project]/client/src/components/ui/Toast.tsx",
        lineNumber: 28,
        columnNumber: 7
    }, this) : toast.variant === "emphasis" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$circle$2d$exclamation$2d$point$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__AlertCircle$3e$__["AlertCircle"], {
        className: "h-4 w-4 text-ink shrink-0 mt-0.5"
    }, void 0, false, {
        fileName: "[project]/client/src/components/ui/Toast.tsx",
        lineNumber: 30,
        columnNumber: 7
    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$info$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Info$3e$__["Info"], {
        className: "h-4 w-4 text-ink/65 shrink-0 mt-0.5"
    }, void 0, false, {
        fileName: "[project]/client/src/components/ui/Toast.tsx",
        lineNumber: 32,
        columnNumber: 7
    }, this);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        role: "status",
        "aria-live": "polite",
        className: (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$cn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cn"])("pointer-events-auto flex items-start gap-3 rounded-2xl border bg-surface px-4 py-3 shadow-lg shadow-ink/10 transition-all", toast.variant === "primary" && "border-primary/30", toast.variant === "emphasis" && "border-ink/35", toast.variant === "neutral" && "border-ink/15"),
        children: [
            icon,
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "min-w-0 flex-1",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm font-semibold text-ink leading-snug",
                        children: toast.title
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Toast.tsx",
                        lineNumber: 48,
                        columnNumber: 9
                    }, this),
                    toast.description && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mt-0.5 text-xs text-ink/65 leading-relaxed",
                        children: toast.description
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/ui/Toast.tsx",
                        lineNumber: 50,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/components/ui/Toast.tsx",
                lineNumber: 47,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                onClick: ()=>onDismiss(toast.id),
                "aria-label": "Dismiss notification",
                className: "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-ink/45 hover:bg-ink/5 hover:text-ink transition-colors cursor-pointer",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                    className: "h-3.5 w-3.5"
                }, void 0, false, {
                    fileName: "[project]/client/src/components/ui/Toast.tsx",
                    lineNumber: 61,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/client/src/components/ui/Toast.tsx",
                lineNumber: 55,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/client/src/components/ui/Toast.tsx",
        lineNumber: 36,
        columnNumber: 5
    }, this);
}, "OD7bBpZva5O2jO+Puf00hKivP7c="));
_c = ToastRow;
function ToastHost() {
    _s1();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const toasts = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$ui$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectToasts"]);
    const handleDismiss = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].useCallback({
        "ToastHost.useCallback[handleDismiss]": (id)=>{
            dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["dismissToast"])(id));
        }
    }["ToastHost.useCallback[handleDismiss]"], [
        dispatch
    ]);
    if (toasts.length === 0) return null;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        "aria-label": "Notifications",
        className: "pointer-events-none fixed inset-x-4 bottom-20 sm:inset-x-auto sm:bottom-5 sm:right-5 z-50 flex flex-col gap-2.5 sm:w-[360px]",
        children: toasts.map((toast)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(ToastRow, {
                toast: toast,
                onDismiss: handleDismiss
            }, toast.id, false, {
                fileName: "[project]/client/src/components/ui/Toast.tsx",
                lineNumber: 86,
                columnNumber: 9
            }, this))
    }, void 0, false, {
        fileName: "[project]/client/src/components/ui/Toast.tsx",
        lineNumber: 81,
        columnNumber: 5
    }, this);
}
_s1(ToastHost, "84+OHq24O5ZU7Y6Lo3cC4ALHOBY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"]
    ];
});
_c1 = ToastHost;
var _c, _c1;
__turbopack_context__.k.register(_c, "ToastRow");
__turbopack_context__.k.register(_c1, "ToastHost");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/components/ui/index.ts [app-client] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$PasswordInput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/PasswordInput.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Checkbox.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Badge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Badge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Alert$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Alert.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Modal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Modal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Skeleton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Skeleton.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Toast.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$BackButton$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/BackButton.tsx [app-client] (ecmascript)");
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
;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/constants/api.constants.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "API_CONFIG",
    ()=>API_CONFIG,
    "API_ENDPOINTS",
    ()=>API_ENDPOINTS
]);
const API_CONFIG = {
    BASE_URL: ("TURBOPACK compile-time value", "http://localhost:5000/api/v1") || "http://localhost:5000/api/v1",
    TIMEOUT_MS: 15_000
};
const API_ENDPOINTS = {
    HEALTH: "/health",
    AUTH: {
        REGISTER: "/auth/register",
        LOGIN: "/auth/login",
        REFRESH: "/auth/refresh",
        LOGOUT: "/auth/logout",
        LOGOUT_ALL: "/auth/logout-all",
        ME: "/auth/me"
    },
    SESSIONS: {
        LIST: "/sessions",
        REVOKE: (id)=>`/sessions/${id}`
    },
    USERS: {
        LIST: "/users",
        UPDATE_PROFILE: "/users/me",
        CHANGE_PASSWORD: "/users/me/password",
        WISHLIST: "/users/me/wishlist",
        WISHLIST_ITEM: (productId)=>`/users/me/wishlist/${encodeURIComponent(productId)}`,
        UPDATE_ROLE: (id)=>`/users/${id}/role`
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/constants/auth.constants.ts [app-client] (ecmascript)",((__turbopack_context__) => {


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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/constants/colors.constants.ts [app-client] (ecmascript)",((__turbopack_context__) => {


/**
 * Mintory Strict 3-Color Design System
 * Every visual token in the app derives from ONLY these 3 base colors
 * using alpha/opacity steps — zero ad-hoc hex colors elsewhere.
 */ __turbopack_context__.s([
    "BASE_COLORS",
    ()=>BASE_COLORS,
    "COLOR_VARS",
    ()=>COLOR_VARS
]);
const BASE_COLORS = {
    PRIMARY: "#0F766E",
    SURFACE: "#F8FAFC",
    INK: "#0F172A"
};
const COLOR_VARS = {
    PRIMARY: "var(--color-primary)",
    SURFACE: "var(--color-surface)",
    INK: "var(--color-ink)"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/constants/fonts.constants.ts [app-client] (ecmascript)",((__turbopack_context__) => {


/**
 * Mintory Strict 2-Font Typography System
 * Loaded once via next/font/google in src/app/layout.tsx.
 */ __turbopack_context__.s([
    "FONT_FAMILIES",
    ()=>FONT_FAMILIES,
    "FONT_VARS",
    ()=>FONT_VARS
]);
const FONT_FAMILIES = {
    PRIMARY: "Plus Jakarta Sans",
    MONO: "JetBrains Mono"
};
const FONT_VARS = {
    SANS: "--font-primary",
    MONO: "--font-mono"
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>",((__turbopack_context__) => {


__turbopack_context__.s([]);
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$colors$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/colors.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$fonts$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/fonts.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/routes.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$api$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/api.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/auth.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$queryKeys$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/queryKeys.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$store$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/store.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/messages.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/validation.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$storefront$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/storefront.constants.ts [app-client] (ecmascript)");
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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/constants/messages.constants.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "UI_MESSAGES",
    ()=>UI_MESSAGES
]);
const UI_MESSAGES = {
    APP_NAME: "Mintory",
    APP_TAGLINE: "Inventory Management System",
    LOGIN: {
        TITLE: "Welcome back",
        SUBTITLE: "Sign in to manage your stock, warehouses, and team.",
        SUBMIT: "Sign in",
        SUBMITTING: "Signing in...",
        NO_ACCOUNT: "New to Mintory?",
        REGISTER_LINK: "Create an account",
        FORGOT_LINK: "Forgot password?"
    },
    REGISTER: {
        TITLE: "Create your account",
        SUBTITLE: "Set up secure access to your inventory workspace.",
        SUBMIT: "Create account",
        SUBMITTING: "Creating account...",
        HAVE_ACCOUNT: "Already have an account?",
        LOGIN_LINK: "Sign in",
        FIRST_USER_HINT: "The first account registered in a fresh database receives Admin access."
    },
    FORGOT: {
        TITLE: "Reset your password",
        SUBTITLE: "Enter your account email and we will send recovery guidance.",
        SUBMIT: "Send reset instructions",
        SUCCESS: "If an account matches that email, password reset instructions have been queued.",
        BACK_TO_LOGIN: "Back to sign in"
    },
    SESSION_EXPIRY: {
        REFRESH_EXPIRED: "Your 15-day session expired. Please sign in again.",
        TOKEN_REUSED: "We signed you out to protect your account after unusual session activity.",
        PASSWORD_CHANGED: "Your password was updated. Please sign in with your new password."
    },
    ERRORS: {
        GENERIC: "Something went wrong. Please try again.",
        NETWORK: "Cannot reach the Mintory API server. Make sure the backend is running.",
        OFFLINE_HINT: "Check that the backend is listening on port 5000."
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/constants/queryKeys.constants.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QUERY_KEYS",
    ()=>QUERY_KEYS
]);
const QUERY_KEYS = {
    AUTH: {
        ALL: [
            "auth"
        ],
        ME: ()=>[
                ...QUERY_KEYS.AUTH.ALL,
                "me"
            ]
    },
    SESSIONS: {
        ALL: [
            "sessions"
        ],
        LIST: ()=>[
                ...QUERY_KEYS.SESSIONS.ALL,
                "list"
            ]
    },
    USERS: {
        ALL: [
            "users"
        ],
        LIST: ()=>[
                ...QUERY_KEYS.USERS.ALL,
                "list"
            ],
        WISHLIST: ()=>[
                ...QUERY_KEYS.USERS.ALL,
                "wishlist"
            ]
    },
    STOREFRONT: {
        ALL: [
            "storefront"
        ],
        OFFERS: ()=>[
                ...QUERY_KEYS.STOREFRONT.ALL,
                "offers"
            ],
        CATEGORIES: ()=>[
                ...QUERY_KEYS.STOREFRONT.ALL,
                "categories"
            ],
        PRODUCTS: ()=>[
                ...QUERY_KEYS.STOREFRONT.ALL,
                "products"
            ]
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/constants/routes.constants.ts [app-client] (ecmascript)",((__turbopack_context__) => {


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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/constants/store.constants.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "STORE_CONSTANTS",
    ()=>STORE_CONSTANTS
]);
const STORE_CONSTANTS = {
    SLICE_NAMES: {
        AUTH: "auth",
        UI: "ui",
        CART: "cart"
    },
    TOAST_DURATION_MS: 4200,
    MAX_TOASTS: 4,
    MODAL_IDS: {
        LOGOUT_ALL: "logout_all",
        REVOKE_SESSION: "revoke_session",
        AUTH_REQUIRED: "auth_required"
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/constants/storefront.constants.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "STOREFRONT_CONSTANTS",
    ()=>STOREFRONT_CONSTANTS
]);
const STOREFRONT_CONSTANTS = {
    HERO_AUTOPLAY_MS: 5200,
    ANNOUNCEMENT_BAR: {
        TEXT: "Free express delivery on orders above ₹999 · Offers apply automatically on every product page"
    },
    FREE_SHIPPING_THRESHOLD: 999,
    FLAT_SHIPPING_FEE: 79,
    CURRENCY_SYMBOL: "₹",
    NAV_LINKS: [
        {
            label: "Home",
            href: "/"
        },
        {
            label: "Products",
            href: "/products"
        },
        {
            label: "Offers",
            href: "/#offers"
        },
        {
            label: "New Arrivals",
            href: "/#new-arrivals"
        }
    ],
    PRODUCT_TABS: [
        {
            key: "all",
            label: "All Products"
        },
        {
            key: "bestseller",
            label: "Bestsellers"
        },
        {
            key: "new",
            label: "New Arrivals"
        },
        {
            key: "top-rated",
            label: "Top Rated"
        }
    ],
    SORT_OPTIONS: [
        {
            key: "featured",
            label: "Featured"
        },
        {
            key: "price-asc",
            label: "Price: Low to High"
        },
        {
            key: "price-desc",
            label: "Price: High to Low"
        },
        {
            key: "rating-desc",
            label: "Top Rated"
        },
        {
            key: "discount-desc",
            label: "Biggest Discount"
        },
        {
            key: "newest",
            label: "Newest First"
        }
    ],
    PRICE_RANGES: [
        {
            key: "all",
            label: "Any Price",
            min: 0,
            max: Number.POSITIVE_INFINITY
        },
        {
            key: "under-1000",
            label: "Under ₹1,000",
            min: 0,
            max: 1000
        },
        {
            key: "1000-2500",
            label: "₹1,000 – ₹2,500",
            min: 1000,
            max: 2500
        },
        {
            key: "2500-plus",
            label: "₹2,500 & Above",
            min: 2500,
            max: Number.POSITIVE_INFINITY
        }
    ],
    RATING_OPTIONS: [
        {
            value: 0,
            label: "All Ratings"
        },
        {
            value: 4.5,
            label: "4.5★ & up"
        },
        {
            value: 4.7,
            label: "4.7★ & up"
        },
        {
            value: 4.8,
            label: "4.8★ & up"
        }
    ],
    FOOTER_COLUMNS: [
        {
            title: "Shop",
            links: [
                {
                    label: "All Products",
                    href: "/products"
                },
                {
                    label: "New Arrivals",
                    href: "/products?sort=newest"
                },
                {
                    label: "Special Offers",
                    href: "/products?deals=1"
                },
                {
                    label: "Top Rated",
                    href: "/products?sort=rating-desc"
                }
            ]
        },
        {
            title: "Categories",
            links: [
                {
                    label: "Workspace Gear",
                    href: "/products?category=workspace"
                },
                {
                    label: "Smart Audio",
                    href: "/products?category=audio"
                },
                {
                    label: "Drinkware",
                    href: "/products?category=drinkware"
                },
                {
                    label: "Desk Lighting",
                    href: "/products?category=lighting"
                }
            ]
        },
        {
            title: "Support",
            links: [
                {
                    label: "Shipping & Delivery",
                    href: "/#trust"
                },
                {
                    label: "Easy 30-Day Returns",
                    href: "/#trust"
                },
                {
                    label: "Live Offer Showcase",
                    href: "/#offers"
                },
                {
                    label: "Help Center",
                    href: "/#trust"
                }
            ]
        },
        {
            title: "Account",
            links: [
                {
                    label: "Dashboard",
                    href: "/dashboard"
                },
                {
                    label: "Active Sessions",
                    href: "/sessions"
                },
                {
                    label: "Account Settings",
                    href: "/settings"
                },
                {
                    label: "Sign In",
                    href: "/login"
                }
            ]
        }
    ]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/constants/validation.constants.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "VALIDATION_RULES",
    ()=>VALIDATION_RULES
]);
const VALIDATION_RULES = {
    NAME_MIN: 2,
    NAME_MAX: 80,
    PASSWORD_MIN: 8,
    PASSWORD_MAX: 72,
    PASSWORD_STRENGTH_LABELS: [
        "Weak",
        "Fair",
        "Good",
        "Strong"
    ]
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/providers/AppProviders.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AppProviders",
    ()=>AppProviders
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$auth$2f$AuthPromptModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/auth/AuthPromptModal.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/components/ui/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Toast.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$providers$2f$AuthBootstrap$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/providers/AuthBootstrap.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$providers$2f$QueryProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/providers/QueryProvider.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/providers/StoreProvider.tsx [app-client] (ecmascript)");
"use client";
;
;
;
;
;
;
;
function AppProviders({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$providers$2f$StoreProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["StoreProvider"], {
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$providers$2f$QueryProvider$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryProvider"], {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$providers$2f$AuthBootstrap$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthBootstrap"], {
                children: [
                    children,
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Suspense"], {
                        fallback: null,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$auth$2f$AuthPromptModal$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AuthPromptModal"], {}, void 0, false, {
                            fileName: "[project]/client/src/providers/AppProviders.tsx",
                            lineNumber: 17,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/client/src/providers/AppProviders.tsx",
                        lineNumber: 16,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Toast$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ToastHost"], {}, void 0, false, {
                        fileName: "[project]/client/src/providers/AppProviders.tsx",
                        lineNumber: 19,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/providers/AppProviders.tsx",
                lineNumber: 14,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/client/src/providers/AppProviders.tsx",
            lineNumber: 13,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/client/src/providers/AppProviders.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_c = AppProviders;
var _c;
__turbopack_context__.k.register(_c, "AppProviders");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/providers/AuthBootstrap.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AuthBootstrap",
    ()=>AuthBootstrap
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/auth.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$queryKeys$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/queryKeys.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/services/apiClient.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/slices/auth.slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$cart$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/slices/cart.slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/selectors/auth.selectors.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function hasSessionHintCookie() {
    if (typeof document === "undefined") return false;
    return document.cookie.split(";").some((part)=>part.trim().startsWith(`${__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUTH_CLIENT_CONSTANTS"].SESSION_HINT_COOKIE}=1`));
}
function AuthBootstrap({ children }) {
    _s();
    const store = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppStore"])();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"])();
    const currentUser = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectCurrentUser"]);
    const accessTokenExpiresAt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectTokenExpiresAt"]);
    const bootstrappedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(false);
    // Keep Redux wishlist in sync with the authenticated user profile
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthBootstrap.useEffect": ()=>{
            if (currentUser) {
                if (Array.isArray(currentUser.wishlist)) {
                    store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$cart$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setWishlistIds"])(currentUser.wishlist));
                }
            } else {
                store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$cart$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setWishlistIds"])([]));
            }
        }
    }["AuthBootstrap.useEffect"], [
        currentUser?.id,
        store
    ]); // eslint-disable-line react-hooks/exhaustive-deps
    // 1. Register apiClient <-> Redux bridge once
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthBootstrap.useEffect": ()=>{
            (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["configureApiAuthBridge"])({
                getAccessToken: {
                    "AuthBootstrap.useEffect": ()=>store.getState().auth.accessToken
                }["AuthBootstrap.useEffect"],
                onRefreshed: {
                    "AuthBootstrap.useEffect": (data)=>{
                        store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setCredentials"])(data));
                        store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$cart$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setWishlistIds"])(data.user.wishlist ?? []));
                        queryClient.setQueryData(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$queryKeys$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QUERY_KEYS"].AUTH.ME(), data.user);
                    }
                }["AuthBootstrap.useEffect"],
                onRefreshFailed: {
                    "AuthBootstrap.useEffect": (reason)=>{
                        store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearAuth"])({
                            reason: reason ?? null
                        }));
                        store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$cart$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setWishlistIds"])([]));
                        queryClient.clear();
                    }
                }["AuthBootstrap.useEffect"]
            });
        }
    }["AuthBootstrap.useEffect"], [
        store,
        queryClient
    ]);
    // 2. Hydrate session on initial load using the 15-day HttpOnly refresh cookie
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthBootstrap.useEffect": ()=>{
            if (bootstrappedRef.current) return;
            bootstrappedRef.current = true;
            if (!hasSessionHintCookie()) {
                store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearAuth"])());
                return;
            }
            store.dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setBootstrapping"])());
            void (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["performSilentRefresh"])();
        }
    }["AuthBootstrap.useEffect"], [
        store
    ]);
    // 3. Proactive background refresh 60s before the 15m access token expires
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "AuthBootstrap.useEffect": ()=>{
            if (!accessTokenExpiresAt) return;
            const refreshAt = accessTokenExpiresAt - __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUTH_CLIENT_CONSTANTS"].PROACTIVE_REFRESH_BUFFER_MS;
            const delay = Math.max(1000, refreshAt - Date.now());
            const timer = window.setTimeout({
                "AuthBootstrap.useEffect.timer": ()=>{
                    void (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["performSilentRefresh"])();
                }
            }["AuthBootstrap.useEffect.timer"], delay);
            const handleVisibilityChange = {
                "AuthBootstrap.useEffect.handleVisibilityChange": ()=>{
                    if (document.visibilityState === "visible") {
                        const currentExpiry = store.getState().auth.accessTokenExpiresAt;
                        if (currentExpiry && currentExpiry - __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUTH_CLIENT_CONSTANTS"].PROACTIVE_REFRESH_BUFFER_MS <= Date.now()) {
                            void (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["performSilentRefresh"])();
                        }
                    }
                }
            }["AuthBootstrap.useEffect.handleVisibilityChange"];
            document.addEventListener("visibilitychange", handleVisibilityChange);
            return ({
                "AuthBootstrap.useEffect": ()=>{
                    window.clearTimeout(timer);
                    document.removeEventListener("visibilitychange", handleVisibilityChange);
                }
            })["AuthBootstrap.useEffect"];
        }
    }["AuthBootstrap.useEffect"], [
        accessTokenExpiresAt,
        store
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: children
    }, void 0, false, {
        fileName: "[project]/client/src/providers/AuthBootstrap.tsx",
        lineNumber: 117,
        columnNumber: 10
    }, this);
}
_s(AuthBootstrap, "4BPRlzc4XVCf0qaJz+BWiqoavbY=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppStore"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"]
    ];
});
_c = AuthBootstrap;
var _c;
__turbopack_context__.k.register(_c, "AuthBootstrap");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/providers/QueryProvider.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "QueryProvider",
    ()=>QueryProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2d$devtools$2f$build$2f$modern$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query-devtools/build/modern/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$queries$2f$queryClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/queries/queryClient.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
function QueryProvider({ children }) {
    _s();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "QueryProvider.useMemo[queryClient]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$queries$2f$queryClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createQueryClient"])()
    }["QueryProvider.useMemo[queryClient]"], []);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryClientProvider"], {
        client: queryClient,
        children: [
            children,
            ("TURBOPACK compile-time value", "development") === "development" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2d$devtools$2f$build$2f$modern$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ReactQueryDevtools"], {
                initialIsOpen: false,
                buttonPosition: "bottom-left"
            }, void 0, false, {
                fileName: "[project]/client/src/providers/QueryProvider.tsx",
                lineNumber: 15,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/client/src/providers/QueryProvider.tsx",
        lineNumber: 12,
        columnNumber: 5
    }, this);
}
_s(QueryProvider, "zrvdoGfdEL4xQ2X6q2pwq9Tfz78=");
_c = QueryProvider;
var _c;
__turbopack_context__.k.register(_c, "QueryProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/providers/StoreProvider.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "StoreProvider",
    ()=>StoreProvider
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/index.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function StoreProvider({ children }) {
    _s();
    const [store] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({
        "StoreProvider.useState": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["makeStore"])()
    }["StoreProvider.useState"]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Provider"], {
        store: store,
        children: children
    }, void 0, false, {
        fileName: "[project]/client/src/providers/StoreProvider.tsx",
        lineNumber: 10,
        columnNumber: 10
    }, this);
}
_s(StoreProvider, "SNkyxVnBE4rW8NYiIVnrKEekqc4=");
_c = StoreProvider;
var _c;
__turbopack_context__.k.register(_c, "StoreProvider");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/queries/queryClient.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createQueryClient",
    ()=>createQueryClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/query-core/build/modern/queryClient.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$types$2f$api$2e$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/types/api.types.ts [app-client] (ecmascript)");
;
;
function createQueryClient() {
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$query$2d$core$2f$build$2f$modern$2f$queryClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QueryClient"]({
        defaultOptions: {
            queries: {
                staleTime: 60 * 1000,
                gcTime: 5 * 60 * 1000,
                refetchOnWindowFocus: false,
                retry: (failureCount, error)=>{
                    if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$types$2f$api$2e$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ApiRequestError"]) {
                        if ([
                            401,
                            403,
                            404,
                            400,
                            429
                        ].includes(error.status)) {
                            return false;
                        }
                    }
                    return failureCount < 1;
                }
            },
            mutations: {
                retry: false
            }
        }
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/services/apiClient.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "apiRequest",
    ()=>apiRequest,
    "configureApiAuthBridge",
    ()=>configureApiAuthBridge,
    "performSilentRefresh",
    ()=>performSilentRefresh
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$api$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/api.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/auth.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/messages.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$types$2f$api$2e$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/types/api.types.ts [app-client] (ecmascript)");
;
;
let bridge = null;
let refreshPromise = null;
function configureApiAuthBridge(nextBridge) {
    bridge = nextBridge;
}
function getExpiryMessage(code) {
    if (code === __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUTH_CLIENT_CONSTANTS"].ERROR_CODES.TOKEN_REUSED) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].SESSION_EXPIRY.TOKEN_REUSED;
    }
    if (code === __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUTH_CLIENT_CONSTANTS"].ERROR_CODES.PASSWORD_CHANGED) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].SESSION_EXPIRY.PASSWORD_CHANGED;
    }
    if (code === __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUTH_CLIENT_CONSTANTS"].ERROR_CODES.REFRESH_EXPIRED || code === __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUTH_CLIENT_CONSTANTS"].ERROR_CODES.REFRESH_INVALID) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].SESSION_EXPIRY.REFRESH_EXPIRED;
    }
    return undefined;
}
async function rawFetch(path, options = {}) {
    const { skipAuth = false, headers, ...rest } = options;
    const controller = new AbortController();
    const timeout = window.setTimeout(()=>controller.abort(), __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$api$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_CONFIG"].TIMEOUT_MS);
    const mergedHeaders = new Headers(headers);
    if (rest.body && !mergedHeaders.has("Content-Type")) {
        mergedHeaders.set("Content-Type", "application/json");
    }
    if (!skipAuth && bridge) {
        const token = bridge.getAccessToken();
        if (token) {
            mergedHeaders.set("Authorization", `Bearer ${token}`);
        }
    }
    try {
        const response = await fetch(`${__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$api$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_CONFIG"].BASE_URL}${path}`, {
            ...rest,
            headers: mergedHeaders,
            credentials: "include",
            signal: controller.signal
        });
        const json = await response.json().catch(()=>null);
        if (!response.ok || !json || !json.success) {
            const errBody = json;
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$types$2f$api$2e$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ApiRequestError"](errBody?.message || __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].ERRORS.GENERIC, response.status, errBody?.code || "HTTP_ERROR", errBody?.details);
        }
        return json;
    } catch (error) {
        if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$types$2f$api$2e$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ApiRequestError"]) throw error;
        if (error instanceof DOMException && error.name === "AbortError") {
            throw new __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$types$2f$api$2e$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ApiRequestError"]("Request timed out. Please try again.", 408, "TIMEOUT");
        }
        throw new __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$types$2f$api$2e$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ApiRequestError"](__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].ERRORS.NETWORK, 0, "NETWORK_ERROR");
    } finally{
        window.clearTimeout(timeout);
    }
}
async function performSilentRefresh() {
    if (refreshPromise) return refreshPromise;
    refreshPromise = (async ()=>{
        try {
            const res = await rawFetch(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$api$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].AUTH.REFRESH, {
                method: "POST",
                skipAuth: true
            });
            bridge?.onRefreshed(res.data);
            return res.data;
        } catch (error) {
            if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$types$2f$api$2e$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ApiRequestError"] && error.status === 401) {
                bridge?.onRefreshFailed(getExpiryMessage(error.code));
            } else {
                bridge?.onRefreshFailed(undefined);
            }
            return null;
        } finally{
            refreshPromise = null;
        }
    })();
    return refreshPromise;
}
async function apiRequest(path, options = {}) {
    try {
        return await rawFetch(path, options);
    } catch (error) {
        const canRetry = error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$types$2f$api$2e$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ApiRequestError"] && error.status === 401 && !options.skipAuth && !options._retried && path !== __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$api$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].AUTH.REFRESH && (error.code === __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUTH_CLIENT_CONSTANTS"].ERROR_CODES.TOKEN_EXPIRED || error.code === __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$auth$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["AUTH_CLIENT_CONSTANTS"].ERROR_CODES.TOKEN_MISSING);
        if (!canRetry) throw error;
        const refreshed = await performSilentRefresh();
        if (!refreshed) throw error;
        return apiRequest(path, {
            ...options,
            _retried: true
        });
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/store/hooks.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useAppDispatch",
    ()=>useAppDispatch,
    "useAppSelector",
    ()=>useAppSelector,
    "useAppStore",
    ()=>useAppStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/react-redux/dist/react-redux.mjs [app-client] (ecmascript)");
;
const useAppDispatch = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useDispatch"].withTypes();
const useAppSelector = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSelector"].withTypes();
const useAppStore = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$react$2d$redux$2f$dist$2f$react$2d$redux$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useStore"].withTypes();
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/store/index.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "makeStore",
    ()=>makeStore
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/slices/auth.slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$cart$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/slices/cart.slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/slices/ui.slice.ts [app-client] (ecmascript)");
;
;
;
;
function makeStore() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["configureStore"])({
        reducer: {
            auth: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authReducer"],
            ui: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["uiReducer"],
            cart: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$cart$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["cartReducer"]
        },
        devTools: ("TURBOPACK compile-time value", "development") !== "production"
    });
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/store/selectors/auth.selectors.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "selectAccessToken",
    ()=>selectAccessToken,
    "selectAuthState",
    ()=>selectAuthState,
    "selectAuthStatus",
    ()=>selectAuthStatus,
    "selectCurrentUser",
    ()=>selectCurrentUser,
    "selectExpiryReason",
    ()=>selectExpiryReason,
    "selectIsAuthenticated",
    ()=>selectIsAuthenticated,
    "selectTokenExpiresAt",
    ()=>selectTokenExpiresAt,
    "selectUserInitials",
    ()=>selectUserInitials,
    "selectUserPermissions",
    ()=>selectUserPermissions,
    "selectUserRole",
    ()=>selectUserRole
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$reselect$2f$dist$2f$reselect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/reselect/dist/reselect.mjs [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/format.ts [app-client] (ecmascript)");
;
;
const selectAuthState = (state)=>state.auth;
const selectCurrentUser = (state)=>state.auth.user;
const selectAccessToken = (state)=>state.auth.accessToken;
const selectTokenExpiresAt = (state)=>state.auth.accessTokenExpiresAt;
const selectAuthStatus = (state)=>state.auth.status;
const selectExpiryReason = (state)=>state.auth.expiryReason;
const selectIsAuthenticated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$reselect$2f$dist$2f$reselect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSelector"])([
    selectAuthStatus,
    selectAccessToken
], (status, token)=>status === "authenticated" && Boolean(token));
const selectUserRole = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$reselect$2f$dist$2f$reselect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSelector"])([
    selectCurrentUser
], (user)=>user?.role ?? null);
const selectUserPermissions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$reselect$2f$dist$2f$reselect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSelector"])([
    selectCurrentUser
], (user)=>user?.permissions ?? []);
const selectUserInitials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$reselect$2f$dist$2f$reselect$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createSelector"])([
    selectCurrentUser
], (user)=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$format$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["getUserInitials"])(user?.name));
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/store/selectors/ui.selectors.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "selectActiveModal",
    ()=>selectActiveModal,
    "selectMobileDrawerOpen",
    ()=>selectMobileDrawerOpen,
    "selectSidebarCollapsed",
    ()=>selectSidebarCollapsed,
    "selectToasts",
    ()=>selectToasts
]);
const selectToasts = (state)=>state.ui.toasts;
const selectSidebarCollapsed = (state)=>state.ui.sidebarCollapsed;
const selectMobileDrawerOpen = (state)=>state.ui.mobileDrawerOpen;
const selectActiveModal = (state)=>state.ui.activeModal;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/store/slices/auth.slice.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "authReducer",
    ()=>authReducer,
    "clearAuth",
    ()=>clearAuth,
    "clearExpiryReason",
    ()=>clearExpiryReason,
    "setBootstrapping",
    ()=>setBootstrapping,
    "setCredentials",
    ()=>setCredentials,
    "setUser",
    ()=>setUser
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$store$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/store.constants.ts [app-client] (ecmascript)");
;
;
const initialState = {
    accessToken: null,
    accessTokenExpiresAt: null,
    user: null,
    status: "idle",
    expiryReason: null
};
const authSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$store$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORE_CONSTANTS"].SLICE_NAMES.AUTH,
    initialState,
    reducers: {
        setBootstrapping (state) {
            state.status = "bootstrapping";
        },
        setCredentials (state, action) {
            state.accessToken = action.payload.accessToken;
            state.accessTokenExpiresAt = action.payload.accessTokenExpiresAt;
            state.user = {
                ...action.payload.user,
                permissions: [
                    ...action.payload.user.permissions
                ]
            };
            state.status = "authenticated";
            state.expiryReason = null;
        },
        setUser (state, action) {
            state.user = {
                ...action.payload,
                permissions: [
                    ...action.payload.permissions
                ]
            };
        },
        clearAuth (state, action) {
            state.accessToken = null;
            state.accessTokenExpiresAt = null;
            state.user = null;
            state.status = "unauthenticated";
            state.expiryReason = action.payload?.reason ?? null;
        },
        clearExpiryReason (state) {
            state.expiryReason = null;
        }
    }
});
const { setBootstrapping, setCredentials, setUser, clearAuth, clearExpiryReason } = authSlice.actions;
const authReducer = authSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/store/slices/cart.slice.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "addToCart",
    ()=>addToCart,
    "cartReducer",
    ()=>cartReducer,
    "clearCart",
    ()=>clearCart,
    "dismissAnnouncement",
    ()=>dismissAnnouncement,
    "removeFromCart",
    ()=>removeFromCart,
    "setCartDrawerOpen",
    ()=>setCartDrawerOpen,
    "setNewsletterSubscribed",
    ()=>setNewsletterSubscribed,
    "setSearchQuery",
    ()=>setSearchQuery,
    "setSelectedCategory",
    ()=>setSelectedCategory,
    "setWishlistIds",
    ()=>setWishlistIds,
    "toggleWishlist",
    ()=>toggleWishlist,
    "updateCartQuantity",
    ()=>updateCartQuantity
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$store$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/store.constants.ts [app-client] (ecmascript)");
;
;
const initialState = {
    items: [],
    wishlistIds: [],
    searchQuery: "",
    selectedCategory: "all",
    cartDrawerOpen: false,
    announcementDismissed: false,
    newsletterEmail: null
};
const cartSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$store$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORE_CONSTANTS"].SLICE_NAMES.CART,
    initialState,
    reducers: {
        addToCart (state, action) {
            const qty = action.payload.quantity ?? 1;
            const offer = action.payload.appliedOffer;
            const product = action.payload.product;
            const unitPrice = offer ? offer.finalPrice : product.price;
            const originalUnitPrice = offer ? offer.originalPrice : product.originalPrice && product.originalPrice > product.price ? product.originalPrice : product.price;
            const existing = state.items.find((item)=>item.product.id === product.id);
            if (existing) {
                existing.quantity = Math.min(product.stock, existing.quantity + qty);
                // Always keep the lowest unit price (best auto-applied offer)
                if (unitPrice < existing.unitPrice) {
                    existing.unitPrice = unitPrice;
                    existing.originalUnitPrice = originalUnitPrice;
                    existing.appliedOfferLabel = offer?.label;
                    existing.appliedDiscountPercent = offer?.discountPercent;
                }
            } else {
                state.items.push({
                    product,
                    quantity: Math.min(product.stock, qty),
                    unitPrice,
                    originalUnitPrice,
                    appliedOfferLabel: offer?.label,
                    appliedDiscountPercent: offer?.discountPercent
                });
            }
        },
        removeFromCart (state, action) {
            state.items = state.items.filter((item)=>item.product.id !== action.payload);
        },
        updateCartQuantity (state, action) {
            const item = state.items.find((entry)=>entry.product.id === action.payload.productId);
            if (!item) return;
            if (action.payload.quantity <= 0) {
                state.items = state.items.filter((entry)=>entry.product.id !== action.payload.productId);
            } else {
                item.quantity = Math.min(item.product.stock, action.payload.quantity);
            }
        },
        clearCart (state) {
            state.items = [];
        },
        toggleWishlist (state, action) {
            const id = action.payload;
            if (state.wishlistIds.includes(id)) {
                state.wishlistIds = state.wishlistIds.filter((item)=>item !== id);
            } else {
                state.wishlistIds.push(id);
            }
        },
        setWishlistIds (state, action) {
            state.wishlistIds = Array.from(new Set(action.payload));
        },
        setSearchQuery (state, action) {
            state.searchQuery = action.payload;
        },
        setSelectedCategory (state, action) {
            state.selectedCategory = action.payload;
        },
        setCartDrawerOpen (state, action) {
            state.cartDrawerOpen = action.payload;
        },
        dismissAnnouncement (state) {
            state.announcementDismissed = true;
        },
        setNewsletterSubscribed (state, action) {
            state.newsletterEmail = action.payload;
        }
    }
});
const { addToCart, removeFromCart, updateCartQuantity, clearCart, toggleWishlist, setWishlistIds, setSearchQuery, setSelectedCategory, setCartDrawerOpen, dismissAnnouncement, setNewsletterSubscribed } = cartSlice.actions;
const cartReducer = cartSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/store/slices/ui.slice.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "addToast",
    ()=>addToast,
    "closeModal",
    ()=>closeModal,
    "dismissToast",
    ()=>dismissToast,
    "openModal",
    ()=>openModal,
    "setMobileDrawerOpen",
    ()=>setMobileDrawerOpen,
    "toggleSidebar",
    ()=>toggleSidebar,
    "uiReducer",
    ()=>uiReducer
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/@reduxjs/toolkit/dist/redux-toolkit.modern.mjs [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$store$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/store.constants.ts [app-client] (ecmascript)");
;
;
const initialState = {
    sidebarCollapsed: false,
    mobileDrawerOpen: false,
    activeModal: null,
    toasts: []
};
const uiSlice = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$reduxjs$2f$toolkit$2f$dist$2f$redux$2d$toolkit$2e$modern$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__["createSlice"])({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$store$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORE_CONSTANTS"].SLICE_NAMES.UI,
    initialState,
    reducers: {
        toggleSidebar (state) {
            state.sidebarCollapsed = !state.sidebarCollapsed;
        },
        setMobileDrawerOpen (state, action) {
            state.mobileDrawerOpen = action.payload;
        },
        openModal (state, action) {
            state.activeModal = action.payload;
        },
        closeModal (state) {
            state.activeModal = null;
        },
        addToast (state, action) {
            const id = action.payload.id ?? `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
            state.toasts = [
                ...state.toasts.slice(-(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$store$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["STORE_CONSTANTS"].MAX_TOASTS - 1)),
                {
                    ...action.payload,
                    id
                }
            ];
        },
        dismissToast (state, action) {
            state.toasts = state.toasts.filter((t)=>t.id !== action.payload);
        }
    }
});
const { toggleSidebar, setMobileDrawerOpen, openModal, closeModal, addToast, dismissToast } = uiSlice.actions;
const uiReducer = uiSlice.reducer;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/types/api.types.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ApiRequestError",
    ()=>ApiRequestError
]);
class ApiRequestError extends Error {
    status;
    code;
    details;
    constructor(message, status, code = "UNKNOWN_ERROR", details){
        super(message);
        this.status = status;
        this.code = code;
        this.details = details;
        Object.setPrototypeOf(this, ApiRequestError.prototype);
    }
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/utils/cn.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "cn",
    ()=>cn
]);
function cn(...classes) {
    return classes.filter(Boolean).join(" ");
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/utils/format.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "formatCountdown",
    ()=>formatCountdown,
    "formatRelativeTime",
    ()=>formatRelativeTime,
    "getUserInitials",
    ()=>getUserInitials
]);
function formatRelativeTime(isoDate) {
    if (!isoDate) return "Never";
    const timestamp = new Date(isoDate).getTime();
    if (Number.isNaN(timestamp)) return "Unknown";
    const diffSeconds = Math.floor((Date.now() - timestamp) / 1000);
    if (diffSeconds < 10) return "Just now";
    if (diffSeconds < 60) return `${diffSeconds}s ago`;
    const diffMinutes = Math.floor(diffSeconds / 60);
    if (diffMinutes < 60) return `${diffMinutes}m ago`;
    const diffHours = Math.floor(diffMinutes / 60);
    if (diffHours < 24) return `${diffHours}h ago`;
    const diffDays = Math.floor(diffHours / 24);
    if (diffDays < 30) return `${diffDays}d ago`;
    return new Date(isoDate).toLocaleDateString(undefined, {
        month: "short",
        day: "numeric",
        year: "numeric"
    });
}
function formatCountdown(expiresAtMs) {
    if (!expiresAtMs) return "--:--";
    const remainingSec = Math.max(0, Math.floor((expiresAtMs - Date.now()) / 1000));
    const mins = Math.floor(remainingSec / 60);
    const secs = remainingSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}
function getUserInitials(name) {
    if (!name) return "M";
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=client_src_1vaq7is11p79v._.js.map