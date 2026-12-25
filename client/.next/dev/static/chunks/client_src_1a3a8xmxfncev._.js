(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/client/src/components/auth/LoginForm.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LoginForm",
    ()=>LoginForm
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/arrow-right.mjs [app-client] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__ = __turbopack_context__.i("[project]/node_modules/lucide-react/dist/esm/icons/mail.mjs [app-client] (ecmascript) <export default as Mail>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/components/ui/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Alert$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Alert.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Button.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Card.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Checkbox.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/Input.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$PasswordInput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/components/ui/PasswordInput.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/routes.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/messages.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/hooks/useAuth.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/slices/auth.slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$validators$2f$auth$2e$validator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/validators/auth.validator.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$error$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/error.ts [app-client] (ecmascript)");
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
;
;
;
function LoginForm() {
    _s();
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"])();
    const searchParams = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"])();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const { login, isLoggingIn, expiryReason } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"])();
    const [email, setEmail] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [password, setPassword] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])("");
    const [rememberDevice, setRememberDevice] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(true);
    const [fieldErrors, setFieldErrors] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])({});
    const [formError, setFormError] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(null);
    const handleEmailChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LoginForm.useCallback[handleEmailChange]": (event)=>{
            setEmail(event.target.value);
            setFieldErrors({
                "LoginForm.useCallback[handleEmailChange]": (prev)=>({
                        ...prev,
                        email: undefined
                    })
            }["LoginForm.useCallback[handleEmailChange]"]);
            setFormError(null);
        }
    }["LoginForm.useCallback[handleEmailChange]"], []);
    const handlePasswordChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LoginForm.useCallback[handlePasswordChange]": (event)=>{
            setPassword(event.target.value);
            setFieldErrors({
                "LoginForm.useCallback[handlePasswordChange]": (prev)=>({
                        ...prev,
                        password: undefined
                    })
            }["LoginForm.useCallback[handlePasswordChange]"]);
            setFormError(null);
        }
    }["LoginForm.useCallback[handlePasswordChange]"], []);
    const handleRememberChange = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LoginForm.useCallback[handleRememberChange]": (event)=>{
            setRememberDevice(event.target.checked);
        }
    }["LoginForm.useCallback[handleRememberChange]"], []);
    const handleSubmit = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "LoginForm.useCallback[handleSubmit]": async (event)=>{
            event.preventDefault();
            setFormError(null);
            if (expiryReason) dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearExpiryReason"])());
            const parsed = __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$validators$2f$auth$2e$validator$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["loginFormSchema"].safeParse({
                email,
                password
            });
            if (!parsed.success) {
                const nextErrors = {};
                for (const issue of parsed.error.issues){
                    const key = issue.path[0];
                    if (!nextErrors[key]) nextErrors[key] = issue.message;
                }
                setFieldErrors(nextErrors);
                return;
            }
            try {
                await login(parsed.data);
                const nextRoute = searchParams.get("next");
                const safeTarget = nextRoute && nextRoute.startsWith("/") ? nextRoute : __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROUTES"].HOME;
                router.replace(safeTarget);
            } catch (error) {
                setFormError((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$error$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractErrorMessage"])(error));
            }
        }
    }["LoginForm.useCallback[handleSubmit]"], [
        email,
        password,
        login,
        router,
        searchParams,
        expiryReason,
        dispatch
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "space-y-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "space-y-2",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "text-2xl sm:text-3xl font-bold tracking-tight text-ink",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].LOGIN.TITLE
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                        lineNumber: 85,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "text-sm sm:text-[15px] text-ink/65",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].LOGIN.SUBTITLE
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                        lineNumber: 88,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                lineNumber: 84,
                columnNumber: 7
            }, this),
            expiryReason && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Alert$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Alert"], {
                variant: "info",
                title: "Session notice",
                children: expiryReason
            }, void 0, false, {
                fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                lineNumber: 94,
                columnNumber: 9
            }, this),
            formError && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Alert$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Alert"], {
                variant: "emphasis",
                children: formError
            }, void 0, false, {
                fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                lineNumber: 99,
                columnNumber: 21
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Card$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Card"], {
                padding: "lg",
                className: "shadow-md shadow-ink/[0.04]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                    onSubmit: handleSubmit,
                    className: "space-y-5",
                    noValidate: true,
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Input$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Input"], {
                            label: "Work email",
                            name: "email",
                            type: "email",
                            autoComplete: "email",
                            placeholder: "you@company.com",
                            value: email,
                            onChange: handleEmailChange,
                            error: fieldErrors.email,
                            leftIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$mail$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__Mail$3e$__["Mail"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                                lineNumber: 112,
                                columnNumber: 23
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                            lineNumber: 103,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "space-y-1.5",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$PasswordInput$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["PasswordInput"], {
                                    label: "Password",
                                    name: "password",
                                    autoComplete: "current-password",
                                    placeholder: "Enter your password",
                                    value: password,
                                    onChange: handlePasswordChange,
                                    error: fieldErrors.password
                                }, void 0, false, {
                                    fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                                    lineNumber: 116,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex items-center justify-between pt-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Checkbox$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Checkbox"], {
                                            label: "Keep me signed in (15d)",
                                            checked: rememberDevice,
                                            onChange: handleRememberChange
                                        }, void 0, false, {
                                            fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                                            lineNumber: 126,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                                            href: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROUTES"].FORGOT_PASSWORD,
                                            className: "text-xs sm:text-sm font-semibold text-primary hover:text-primary/80 transition-colors",
                                            children: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].LOGIN.FORGOT_LINK
                                        }, void 0, false, {
                                            fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                                            lineNumber: 131,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                                    lineNumber: 125,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                            lineNumber: 115,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$components$2f$ui$2f$Button$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Button"], {
                            type: "submit",
                            fullWidth: true,
                            size: "lg",
                            isLoading: isLoggingIn,
                            rightIcon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$mjs__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                className: "h-4 w-4"
                            }, void 0, false, {
                                fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                                lineNumber: 145,
                                columnNumber: 24
                            }, this),
                            children: isLoggingIn ? __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].LOGIN.SUBMITTING : __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].LOGIN.SUBMIT
                        }, void 0, false, {
                            fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                            lineNumber: 140,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                    lineNumber: 102,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                lineNumber: 101,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                className: "text-center text-sm text-ink/65",
                children: [
                    __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].LOGIN.NO_ACCOUNT,
                    " ",
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$routes$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ROUTES"].REGISTER,
                        className: "font-semibold text-primary hover:text-primary/80 transition-colors",
                        children: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].LOGIN.REGISTER_LINK
                    }, void 0, false, {
                        fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                        lineNumber: 154,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/client/src/components/auth/LoginForm.tsx",
                lineNumber: 152,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/client/src/components/auth/LoginForm.tsx",
        lineNumber: 83,
        columnNumber: 5
    }, this);
}
_s(LoginForm, "trboPa+6XtqZxnvAERPOPceJFZg=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRouter"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSearchParams"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$hooks$2f$useAuth$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAuth"]
    ];
});
_c = LoginForm;
var _c;
__turbopack_context__.k.register(_c, "LoginForm");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/hooks/useAuth.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useAuth",
    ()=>useAuth
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$queries$2f$auth$2e$queries$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/queries/auth.queries.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/services/apiClient.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/selectors/auth.selectors.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
function useAuth() {
    _s();
    const user = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectCurrentUser"]);
    const accessToken = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectAccessToken"]);
    const accessTokenExpiresAt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectTokenExpiresAt"]);
    const status = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectAuthStatus"]);
    const isAuthenticated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectIsAuthenticated"]);
    const expiryReason = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectExpiryReason"]);
    const initials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectUserInitials"]);
    const loginMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$queries$2f$auth$2e$queries$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLoginMutation"])();
    const registerMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$queries$2f$auth$2e$queries$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRegisterMutation"])();
    const logoutMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$queries$2f$auth$2e$queries$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLogoutMutation"])();
    const logoutAllMutation = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$queries$2f$auth$2e$queries$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLogoutAllMutation"])();
    const login = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAuth.useCallback[login]": (payload)=>loginMutation.mutateAsync(payload)
    }["useAuth.useCallback[login]"], [
        loginMutation
    ]);
    const register = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAuth.useCallback[register]": (payload)=>registerMutation.mutateAsync(payload)
    }["useAuth.useCallback[register]"], [
        registerMutation
    ]);
    const logout = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAuth.useCallback[logout]": ()=>logoutMutation.mutateAsync()
    }["useAuth.useCallback[logout]"], [
        logoutMutation
    ]);
    const logoutAll = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAuth.useCallback[logoutAll]": ()=>logoutAllMutation.mutateAsync()
    }["useAuth.useCallback[logoutAll]"], [
        logoutAllMutation
    ]);
    const refreshTokenNow = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCallback"])({
        "useAuth.useCallback[refreshTokenNow]": ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["performSilentRefresh"])()
    }["useAuth.useCallback[refreshTokenNow]"], []);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMemo"])({
        "useAuth.useMemo": ()=>({
                user,
                accessToken,
                accessTokenExpiresAt,
                status,
                isAuthenticated,
                isBootstrapping: status === "idle" || status === "bootstrapping",
                expiryReason,
                initials,
                login,
                register,
                logout,
                logoutAll,
                refreshTokenNow,
                isLoggingIn: loginMutation.isPending,
                isRegistering: registerMutation.isPending,
                isLoggingOut: logoutMutation.isPending,
                isLoggingOutAll: logoutAllMutation.isPending
            })
    }["useAuth.useMemo"], [
        user,
        accessToken,
        accessTokenExpiresAt,
        status,
        isAuthenticated,
        expiryReason,
        initials,
        login,
        register,
        logout,
        logoutAll,
        refreshTokenNow,
        loginMutation.isPending,
        registerMutation.isPending,
        logoutMutation.isPending,
        logoutAllMutation.isPending
    ]);
}
_s(useAuth, "T48NcqIYXlNnHLvqTvnrzissO7k=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$queries$2f$auth$2e$queries$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLoginMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$queries$2f$auth$2e$queries$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRegisterMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$queries$2f$auth$2e$queries$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLogoutMutation"],
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$queries$2f$auth$2e$queries$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useLogoutAllMutation"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/queries/auth.queries.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useCurrentUserQuery",
    ()=>useCurrentUserQuery,
    "useLoginMutation",
    ()=>useLoginMutation,
    "useLogoutAllMutation",
    ()=>useLogoutAllMutation,
    "useLogoutMutation",
    ()=>useLogoutMutation,
    "useRegisterMutation",
    ()=>useRegisterMutation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useMutation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/useQuery.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@tanstack/react-query/build/modern/QueryClientProvider.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$queryKeys$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/queryKeys.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/services/auth.service.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/hooks.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/slices/auth.slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/slices/ui.slice.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/store/selectors/auth.selectors.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$error$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/utils/error.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature(), _s1 = __turbopack_context__.k.signature(), _s2 = __turbopack_context__.k.signature(), _s3 = __turbopack_context__.k.signature(), _s4 = __turbopack_context__.k.signature();
"use client";
;
;
;
;
;
;
;
;
function useCurrentUserQuery() {
    _s();
    const isAuthenticated = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$selectors$2f$auth$2e$selectors$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["selectIsAuthenticated"]);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"])({
        queryKey: __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$queryKeys$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QUERY_KEYS"].AUTH.ME(),
        queryFn: {
            "useCurrentUserQuery.useQuery": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authService"].getMe()
        }["useCurrentUserQuery.useQuery"],
        enabled: isAuthenticated,
        staleTime: 2 * 60 * 1000
    });
}
_s(useCurrentUserQuery, "KdqSlvfwCfRdnLRBPEFe4LYPd7Q=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppSelector"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useQuery$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQuery"]
    ];
});
function useLoginMutation() {
    _s1();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: {
            "useLoginMutation.useMutation": (payload)=>__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authService"].login(payload)
        }["useLoginMutation.useMutation"],
        onSuccess: {
            "useLoginMutation.useMutation": (data)=>{
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setCredentials"])(data));
                queryClient.setQueryData(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$queryKeys$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QUERY_KEYS"].AUTH.ME(), data.user);
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addToast"])({
                    title: `Welcome back, ${data.user.name.split(" ")[0]}`,
                    description: "Your 15-minute access token and 15-day session are active.",
                    variant: "primary"
                }));
            }
        }["useLoginMutation.useMutation"]
    });
}
_s1(useLoginMutation, "NR5pcqUdFc3tQgqAEqhJ3fV8MQc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"]
    ];
});
function useRegisterMutation() {
    _s2();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: {
            "useRegisterMutation.useMutation": (payload)=>__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authService"].register(payload)
        }["useRegisterMutation.useMutation"],
        onSuccess: {
            "useRegisterMutation.useMutation": (data)=>{
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["setCredentials"])(data));
                queryClient.setQueryData(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$queryKeys$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["QUERY_KEYS"].AUTH.ME(), data.user);
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addToast"])({
                    title: "Account created",
                    description: "Welcome to Mintory Inventory Management.",
                    variant: "primary"
                }));
            }
        }["useRegisterMutation.useMutation"]
    });
}
_s2(useRegisterMutation, "NR5pcqUdFc3tQgqAEqhJ3fV8MQc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"]
    ];
});
function useLogoutMutation() {
    _s3();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: {
            "useLogoutMutation.useMutation": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authService"].logout()
        }["useLogoutMutation.useMutation"],
        // Optimistically clear client state immediately for zero-lag sign out
        onMutate: {
            "useLogoutMutation.useMutation": async ()=>{
                await queryClient.cancelQueries();
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearAuth"])());
                queryClient.clear();
            }
        }["useLogoutMutation.useMutation"],
        onSuccess: {
            "useLogoutMutation.useMutation": ()=>{
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addToast"])({
                    title: "Signed out",
                    description: "Your session has been revoked safely.",
                    variant: "neutral"
                }));
            }
        }["useLogoutMutation.useMutation"],
        onError: {
            "useLogoutMutation.useMutation": (error)=>{
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addToast"])({
                    title: "Signed out locally",
                    description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$error$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractErrorMessage"])(error),
                    variant: "neutral"
                }));
            }
        }["useLogoutMutation.useMutation"]
    });
}
_s3(useLogoutMutation, "NR5pcqUdFc3tQgqAEqhJ3fV8MQc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"]
    ];
});
function useLogoutAllMutation() {
    _s4();
    const dispatch = (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"])();
    const queryClient = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"])();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"])({
        mutationFn: {
            "useLogoutAllMutation.useMutation": ()=>__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$auth$2e$service$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["authService"].logoutAll()
        }["useLogoutAllMutation.useMutation"],
        onSuccess: {
            "useLogoutAllMutation.useMutation": ()=>{
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$auth$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["clearAuth"])());
                queryClient.clear();
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addToast"])({
                    title: "All devices signed out",
                    description: "Every active refresh token has been revoked.",
                    variant: "primary"
                }));
            }
        }["useLogoutAllMutation.useMutation"],
        onError: {
            "useLogoutAllMutation.useMutation": (error)=>{
                dispatch((0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$slices$2f$ui$2e$slice$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["addToast"])({
                    title: "Could not sign out all devices",
                    description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$utils$2f$error$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["extractErrorMessage"])(error),
                    variant: "emphasis"
                }));
            }
        }["useLogoutAllMutation.useMutation"]
    });
}
_s4(useLogoutAllMutation, "NR5pcqUdFc3tQgqAEqhJ3fV8MQc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$store$2f$hooks$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useAppDispatch"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$QueryClientProvider$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useQueryClient"],
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$tanstack$2f$react$2d$query$2f$build$2f$modern$2f$useMutation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useMutation"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/services/auth.service.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "authService",
    ()=>authService
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$api$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/api.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/services/apiClient.ts [app-client] (ecmascript)");
;
;
const authService = {
    async register (payload) {
        const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$api$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].AUTH.REGISTER, {
            method: "POST",
            body: JSON.stringify(payload),
            skipAuth: true
        });
        return res.data;
    },
    async login (payload) {
        const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$api$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].AUTH.LOGIN, {
            method: "POST",
            body: JSON.stringify(payload),
            skipAuth: true
        });
        return res.data;
    },
    refresh () {
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["performSilentRefresh"])();
    },
    async logout () {
        const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$api$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].AUTH.LOGOUT, {
            method: "POST",
            skipAuth: true
        });
        return res;
    },
    async logoutAll () {
        const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$api$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].AUTH.LOGOUT_ALL, {
            method: "POST"
        });
        return res;
    },
    async getMe () {
        const res = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$services$2f$apiClient$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["apiRequest"])(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$api$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["API_ENDPOINTS"].AUTH.ME, {
            method: "GET"
        });
        return res.data.user;
    }
};
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/utils/error.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "extractErrorMessage",
    ()=>extractErrorMessage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/messages.constants.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$types$2f$api$2e$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/types/api.types.ts [app-client] (ecmascript)");
;
;
function extractErrorMessage(error) {
    if (error instanceof __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$types$2f$api$2e$types$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["ApiRequestError"]) {
        if (error.details) {
            const firstField = Object.values(error.details)[0];
            if (firstField && firstField[0]) return firstField[0];
        }
        return error.message || __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].ERRORS.GENERIC;
    }
    if (error instanceof TypeError && error.message.toLowerCase().includes("fetch")) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].ERRORS.NETWORK;
    }
    if (error instanceof Error && error.message) {
        return error.message;
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$messages$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["UI_MESSAGES"].ERRORS.GENERIC;
}
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/client/src/validators/auth.validator.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "changePasswordSchema",
    ()=>changePasswordSchema,
    "forgotPasswordSchema",
    ()=>forgotPasswordSchema,
    "loginFormSchema",
    ()=>loginFormSchema,
    "registerFormSchema",
    ()=>registerFormSchema,
    "updateProfileSchema",
    ()=>updateProfileSchema
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z .object>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__ = __turbopack_context__.i("[project]/node_modules/zod/v4/classic/external.js [app-client] (ecmascript) <export * as z .string>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/client/src/constants/index.ts [app-client] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/client/src/constants/validation.constants.ts [app-client] (ecmascript)");
;
;
const loginFormSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email("Enter a valid email address"),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1, "Password is required")
});
const registerFormSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].NAME_MIN, `Name must be at least ${__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].NAME_MIN} characters`).max(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].NAME_MAX, `Name must be under ${__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].NAME_MAX} characters`),
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email("Enter a valid email address"),
    password: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].PASSWORD_MIN, `Use at least ${__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].PASSWORD_MIN} characters`).max(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].PASSWORD_MAX).regex(/[A-Z]/, "Add at least one uppercase letter").regex(/[a-z]/, "Add at least one lowercase letter").regex(/[0-9]/, "Add at least one number"),
    confirmPassword: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1, "Please confirm your password")
}).refine((data)=>data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: [
        "confirmPassword"
    ]
});
const forgotPasswordSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    email: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().email("Enter a valid email address")
});
const updateProfileSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    name: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().trim().min(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].NAME_MIN, `Name must be at least ${__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].NAME_MIN} characters`).max(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].NAME_MAX)
});
const changePasswordSchema = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$object$3e$__["z"].object({
    currentPassword: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1, "Current password is required"),
    newPassword: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].PASSWORD_MIN, `Use at least ${__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].PASSWORD_MIN} characters`).max(__TURBOPACK__imported__module__$5b$project$5d2f$client$2f$src$2f$constants$2f$validation$2e$constants$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["VALIDATION_RULES"].PASSWORD_MAX).regex(/[A-Z]/, "Add at least one uppercase letter").regex(/[a-z]/, "Add at least one lowercase letter").regex(/[0-9]/, "Add at least one number"),
    confirmPassword: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$zod$2f$v4$2f$classic$2f$external$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__z__$2e$string$3e$__["z"].string().min(1, "Confirm your new password")
}).refine((data)=>data.newPassword === data.confirmPassword, {
    message: "New passwords do not match",
    path: [
        "confirmPassword"
    ]
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]);})()

//# sourceMappingURL=client_src_1a3a8xmxfncev._.js.map