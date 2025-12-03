module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/net [external] (net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("net", () => require("net"));

module.exports = mod;
}),
"[externals]/tls [external] (tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("tls", () => require("tls"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[project]/lib/fgtToken.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([]);
}),
"[project]/app/team/page.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TeamPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/node_modules/ethers/lib.esm/ethers.js [app-ssr] (ecmascript) <export * as ethers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fgtToken$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/fgtToken.js [app-ssr] (ecmascript)");
"use client";
;
;
;
;
const ENERGY_COST = 20;
// ===== utils =====
function getEarningForCard(card) {
    if (!card || card.stamina <= 0) return 0;
    if (card.grade === 1) return 0.5;
    if (card.grade === 2) return 1;
    if (card.grade === 3) return 2;
    return 0;
}
function getStaminaDrain(card) {
    if (card.grade === 1) return 1;
    if (card.grade === 2) return 2;
    if (card.grade === 3) return 4;
    return 1;
}
function shortenAddress(addr) {
    if (!addr) return "";
    return addr.slice(0, 6) + "..." + addr.slice(-4);
}
// 4-3-3 formation
const FORMATION_433 = [
    {
        index: 0,
        label: "GK"
    },
    {
        index: 1,
        label: "LB"
    },
    {
        index: 2,
        label: "CB"
    },
    {
        index: 3,
        label: "CB"
    },
    {
        index: 4,
        label: "RB"
    },
    {
        index: 5,
        label: "DM"
    },
    {
        index: 6,
        label: "CM"
    },
    {
        index: 7,
        label: "CM"
    },
    {
        index: 8,
        label: "LF"
    },
    {
        index: 9,
        label: "CF"
    },
    {
        index: 10,
        label: "RF"
    }
];
function TeamPage() {
    const [walletAddress, setWalletAddress] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [tokenBalance, setTokenBalance] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [claimableReward, setClaimableReward] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [playerCards, setPlayerCards] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [team, setTeam] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Array(11).fill(null));
    const [draggingCardId, setDraggingCardId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    // ---------- LOAD TOKEN ----------
    async function loadTokenBalance(addr) {
        const token = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fgtToken$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFGTContract"])();
        const bal = await token.balanceOf(addr);
        setTokenBalance(Number(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].formatEther(bal)));
    }
    // ---------- LOAD PLAYER ----------
    async function loadPlayerFromServer(addr) {
        try {
            setLoading(true);
            const res = await fetch(`/api/player?wallet=${addr}`);
            const data = await res.json();
            setPlayerCards(data.playerCards || []);
            setTeam(data.team || new Array(11).fill(null));
        } finally{
            setLoading(false);
        }
    }
    // ---------- WALLET ----------
    async function connectWallet() {
        if ("TURBOPACK compile-time truthy", 1) {
            alert("กรุณาติดตั้ง MetaMask");
            return;
        }
        //TURBOPACK unreachable
        ;
        const accounts = undefined;
        const addr = undefined;
    }
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!window.ethereum) return;
        window.ethereum.request({
            method: "eth_accounts"
        }).then((acc)=>{
            if (acc.length > 0) {
                setWalletAddress(acc[0]);
                loadPlayerFromServer(acc[0]);
                loadTokenBalance(acc[0]);
            }
        });
    }, []);
    // ---------- TEAM ----------
    const addToTeam = (cardId)=>{
        if (team.includes(cardId)) return;
        const idx = team.findIndex((x)=>x == null);
        if (idx === -1) return;
        const next = [
            ...team
        ];
        next[idx] = cardId;
        setTeam(next);
    };
    const removeFromTeam = (cardId)=>{
        setTeam(team.map((x)=>x === cardId ? null : x));
    };
    const onDragStartCard = (cardId)=>setDraggingCardId(cardId);
    const onDragOverSlot = (e)=>e.preventDefault();
    const onDropToSlot = (slotIndex)=>{
        if (!draggingCardId) return;
        if (team.includes(draggingCardId)) return;
        if (team[slotIndex] !== null) return;
        const nextTeam = [
            ...team
        ];
        nextTeam[slotIndex] = draggingCardId;
        setTeam(nextTeam);
        setDraggingCardId(null);
    };
    // ---------- FARM ----------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const interval = setInterval(()=>{
            const activeIds = new Set(team.filter(Boolean));
            let earned = 0;
            setPlayerCards((prev)=>prev.map((card)=>{
                    if (!activeIds.has(card.id) || card.stamina <= 0) return card;
                    const gain = getEarningForCard(card);
                    const drain = getStaminaDrain(card);
                    earned += gain;
                    return {
                        ...card,
                        stamina: Math.max(0, card.stamina - drain)
                    };
                }));
            if (earned > 0) setClaimableReward((p)=>p + earned);
        }, 5000);
        return ()=>clearInterval(interval);
    }, [
        team
    ]);
    // ---------- MINT TOKEN ----------
    const claimReward = async ()=>{
        if (claimableReward <= 0) {
            alert("ยังไม่มี Token ให้ Mint");
            return;
        }
        if (!walletAddress) {
            alert("กรุณาเชื่อมต่อ Wallet ก่อน");
            return;
        }
        const res = await fetch("/api/token/mint", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                wallet: walletAddress,
                amount: claimableReward
            })
        });
        const data = await res.json();
        if (!data.success) return alert("Mint Failed");
        setClaimableReward(0);
        loadTokenBalance(walletAddress);
        alert("✅ Mint Token สำเร็จ");
    };
    // ---------- BURN TOKEN ----------
    const buyEnergy = async (cardId)=>{
        if (tokenBalance < ENERGY_COST) {
            alert("Token ไม่พอ");
            return;
        }
        const token = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fgtToken$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getFGTContract"])();
        const tx = await token.burn(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].parseEther(ENERGY_COST.toString()));
        await tx.wait();
        setPlayerCards((prev)=>prev.map((c)=>c.id === cardId ? {
                    ...c,
                    stamina: c.max
                } : c));
        loadTokenBalance(walletAddress);
    };
    // ---------- UI ----------
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "navbar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        children: "⚽ NFT Football"
                    }, void 0, false, {
                        fileName: "[project]/app/team/page.js",
                        lineNumber: 205,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: [
                            "FGT: ",
                            tokenBalance.toFixed(4),
                            " 🪙 ",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/app/team/page.js",
                                lineNumber: 207,
                                columnNumber: 45
                            }, this),
                            "Farm: ",
                            claimableReward.toFixed(2)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/team/page.js",
                        lineNumber: 206,
                        columnNumber: 9
                    }, this),
                    walletAddress ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        children: shortenAddress(walletAddress)
                    }, void 0, false, {
                        fileName: "[project]/app/team/page.js",
                        lineNumber: 212,
                        columnNumber: 11
                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: connectWallet,
                        children: "Connect Wallet"
                    }, void 0, false, {
                        fileName: "[project]/app/team/page.js",
                        lineNumber: 214,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/team/page.js",
                lineNumber: 204,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                children: "Farm Rewards"
            }, void 0, false, {
                fileName: "[project]/app/team/page.js",
                lineNumber: 218,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "reward-box",
                children: claimableReward.toFixed(2)
            }, void 0, false, {
                fileName: "[project]/app/team/page.js",
                lineNumber: 219,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                onClick: claimReward,
                children: "Claim Token"
            }, void 0, false, {
                fileName: "[project]/app/team/page.js",
                lineNumber: 220,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__65727413._.js.map