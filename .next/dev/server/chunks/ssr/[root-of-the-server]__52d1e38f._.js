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
"[project]/lib/topupContract.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getTopupContract",
    ()=>getTopupContract
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/node_modules/ethers/lib.esm/ethers.js [app-ssr] (ecmascript) <export * as ethers>");
;
const CONTRACT_ADDRESS = ("TURBOPACK compile-time value", "0x3492edB67C4dBCCdE1D6520Cf4ed28b38CF5bC4e");
async function getTopupContract() {
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    if (!window.ethereum) {
        throw new Error("MetaMask not found");
    }
    const provider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].Contract(CONTRACT_ADDRESS, [
        {
            "inputs": [],
            "name": "topup",
            "outputs": [],
            "stateMutability": "payable",
            "type": "function"
        }
    ], signer);
}
}),
"[project]/lib/fttToken.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getFTTContract",
    ()=>getFTTContract
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/node_modules/ethers/lib.esm/ethers.js [app-ssr] (ecmascript) <export * as ethers>");
;
const ABI = [
    "function balanceOf(address) view returns (uint256)",
    "function burn(uint256 amount)"
];
async function getFTTContract() {
    const provider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].BrowserProvider(window.ethereum);
    const signer = await provider.getSigner();
    return new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].Contract(("TURBOPACK compile-time value", "0x11372B8B44FEc5c5DeDdf78e82516277Dd2De55b"), ABI, signer);
}
}),
"[project]/lib/abi/ftt.json (json)", ((__turbopack_context__) => {

__turbopack_context__.v([{"inputs":[{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"amount","type":"uint256"}],"name":"mintForFarm","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[{"internalType":"address","name":"account","type":"address"}],"name":"balanceOf","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},{"inputs":[{"internalType":"uint256","name":"amount","type":"uint256"}],"name":"burn","outputs":[],"stateMutability":"nonpayable","type":"function"},{"inputs":[],"name":"buyToken","outputs":[],"stateMutability":"payable","type":"function"}]);}),
"[project]/app/team/page.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>TeamPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__ = __turbopack_context__.i("[project]/node_modules/ethers/lib.esm/ethers.js [app-ssr] (ecmascript) <export * as ethers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$topupContract$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/topupContract.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$fttToken$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/fttToken.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$abi$2f$ftt$2e$json__$28$json$29$__ = __turbopack_context__.i("[project]/lib/abi/ftt.json (json)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/sweetalert2/dist/sweetalert2.esm.all.js [app-ssr] (ecmascript)");
"use client";
;
;
;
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
// 4-3-3 formation mapping 11 ตำแหน่ง
// index ใน array team[0..10]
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
    const [claimableReward, setClaimableReward] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [playerCards, setPlayerCards] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    const [team, setTeam] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(new Array(11).fill(null));
    const [totalCoin, setTotalCoin] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const [loading, setLoading] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [saving, setSaving] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [draggingCardId, setDraggingCardId] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [buyFTTAmount, setBuyFTTAmount] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1); // จำนวน FTT ที่จะซื้อ
    const COIN_PER_FTT = 500; // เรท 500 Coin = 1 FTT
    // pagination ของการ์ด
    const [page, setPage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(1);
    const CARDS_PER_PAGE = 10;
    const [fttBalance, setFttBalance] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    async function loadFTTBalance(addr) {
        if (!window.ethereum || !addr) return;
        try {
            const provider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].BrowserProvider(window.ethereum);
            const contract = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].Contract(("TURBOPACK compile-time value", "0x11372B8B44FEc5c5DeDdf78e82516277Dd2De55b"), __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$abi$2f$ftt$2e$json__$28$json$29$__["default"], provider);
            const balance = await contract.balanceOf(addr);
            const formatted = Number(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].formatEther(balance));
            setFttBalance(formatted);
        } catch (err) {
            console.error("loadFTTBalance error:", err);
            setFttBalance(0);
        }
    }
    // ---------- server helpers ----------
    async function loadPlayerFromServer(addr) {
        if (!addr) return;
        try {
            setLoading(true);
            const res = await fetch(`/api/player?wallet=${addr}`);
            const contentType = res.headers.get("content-type") || "";
            if (!contentType.includes("application/json")) {
                const text = await res.text();
                console.warn("PLAYER API returned non-JSON:", text);
                return;
            }
            const data = await res.json();
            if (!res.ok) {
                console.error("GET /api/player failed", data);
                return;
            }
            setTotalCoin(data.totalCoin ?? 0);
            setClaimableReward(data.claimableReward ?? 0);
            setPlayerCards(Array.isArray(data.playerCards) ? data.playerCards : []);
            setTeam(Array.isArray(data.team) && data.team.length === 11 ? data.team : new Array(11).fill(null));
        } catch (err) {
            console.error("loadPlayerFromServer error", err);
        } finally{
            setLoading(false);
        }
    }
    async function savePlayer(overrides = {}) {
        if (!walletAddress) return;
        try {
            setSaving(true);
            await fetch("/api/player", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    wallet: walletAddress,
                    claimableReward: overrides.claimableReward ?? claimableReward,
                    playerCards: overrides.playerCards ?? playerCards,
                    team: overrides.team ?? team
                })
            });
        } catch (err) {
            console.error("savePlayer error", err);
        } finally{
            setSaving(false);
        }
    }
    // ---------- wallet ----------
    async function connectWallet() {
        if ("TURBOPACK compile-time truthy", 1) {
            alert("กรุณาติดตั้ง MetaMask ก่อน");
            return;
        }
        //TURBOPACK unreachable
        ;
    }
    function logout() {
        setWalletAddress("");
        setClaimableReward(0);
        setPlayerCards([]);
        setTeam(new Array(11).fill(null));
        setFttBalance(0);
    }
    async function addFTTToMetaMask() {
        if (!window.ethereum) return alert("ต้องติดตั้ง Metamask");
        await window.ethereum.request({
            method: "wallet_watchAsset",
            params: {
                type: "ERC20",
                options: {
                    address: ("TURBOPACK compile-time value", "0x11372B8B44FEc5c5DeDdf78e82516277Dd2De55b"),
                    symbol: "FTT",
                    decimals: 18,
                    image: "/ftt.png"
                }
            }
        });
    }
    // auto connect ถ้าเคยเชื่อมไว้
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if ("TURBOPACK compile-time truthy", 1) return;
        //TURBOPACK unreachable
        ;
    }, []);
    // ---------- team logic ----------
    const addToTeam = async (cardId)=>{
        if (team.includes(cardId)) {
            alert("การ์ดนี้อยู่ในทีมแล้ว");
            return;
        }
        const emptyIndex = team.findIndex((x)=>x == null);
        if (emptyIndex === -1) {
            alert("ทีมเต็มแล้ว (11 คน)");
            return;
        }
        const nextTeam = [
            ...team
        ];
        nextTeam[emptyIndex] = cardId;
        setTeam(nextTeam);
        await savePlayer({
            team: nextTeam
        });
    };
    const removeFromTeam = async (cardId)=>{
        const nextTeam = team.map((x)=>x === cardId ? null : x);
        setTeam(nextTeam);
        await savePlayer({
            team: nextTeam
        });
    };
    const handleSlotClick = async (slotIndex)=>{
        const cardId = team[slotIndex];
        if (!cardId) return;
        await removeFromTeam(cardId);
    };
    //  ADD: DRAG & DROP
    const onDragStartCard = (cardId)=>{
        setDraggingCardId(cardId);
    };
    const onDropToSlot = async (slotIndex)=>{
        if (!draggingCardId) return;
        if (team.includes(draggingCardId)) {
            alert("การ์ดนี้อยู่ในทีมแล้ว");
            return;
        }
        if (team[slotIndex] !== null) {
            alert("ช่องนี้มีนักเตะอยู่แล้ว");
            return;
        }
        const nextTeam = [
            ...team
        ];
        nextTeam[slotIndex] = draggingCardId;
        setTeam(nextTeam);
        await savePlayer({
            team: nextTeam
        });
        setDraggingCardId(null);
    };
    const onDragOverSlot = (e)=>{
        e.preventDefault();
    };
    // ---------- farm logic ----------
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const hasPlayer = team.some((id)=>id != null);
        if (!hasPlayer) return;
        const interval = setInterval(()=>{
            const activeIds = new Set(team.filter((id)=>id != null));
            setPlayerCards((prevCards)=>{
                let earned = 0;
                const updated = prevCards.map((card)=>{
                    if (!activeIds.has(card.id) || card.stamina <= 0) return card;
                    const gain = getEarningForCard(card);
                    const drain = getStaminaDrain(card);
                    earned += gain;
                    return {
                        ...card,
                        stamina: Math.max(0, card.stamina - drain)
                    };
                });
                if (earned > 0) {
                    setClaimableReward((prev)=>prev + earned);
                }
                return updated;
            });
        }, 5000);
        return ()=>clearInterval(interval);
    }, [
        team
    ]);
    //  TOP UP WITH SEPOLIA
    const buyCoinsWithSepolia = async (ethAmount)=>{
        if (!walletAddress) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "warning",
                title: "ยังไม่ได้เชื่อมต่อ Wallet",
                text: "กรุณาเชื่อมต่อ Wallet ก่อน"
            });
            return;
        }
        try {
            const contract = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$topupContract$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["getTopupContract"])();
            const tx = await contract.topup({
                value: __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].parseEther(ethAmount.toString())
            });
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "กำลังเติม Coin...",
                text: "กรุณารอการยืนยันจาก Blockchain",
                allowOutsideClick: false,
                didOpen: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].showLoading()
            });
            const receipt = await tx.wait();
            const res = await fetch("/api/topup", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    wallet: walletAddress,
                    txHash: receipt.hash,
                    ethAmount
                })
            });
            const data = await res.json();
            if (!res.ok || !data.success) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                    icon: "error",
                    title: "เติม Coin ไม่สำเร็จ",
                    text: data?.error || "Server error"
                });
                return;
            }
            setTotalCoin((prev)=>typeof data.totalCoin === "number" ? data.totalCoin : prev + data.addedCoins);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "success",
                title: "เติม Coin สำเร็จ!",
                text: `ได้รับ +${data.addedCoins} Coins 🪙`,
                background: "#111",
                color: "#fff"
            });
        } catch (err) {
            if (err?.message?.includes("insufficient funds")) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                    icon: "error",
                    title: "ETH ไม่พอ!",
                    text: "กรุณาเติม SepoliaETH ก่อน"
                });
                return;
            }
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "error",
                title: "เติม Coin ไม่สำเร็จ",
                text: "เกิดข้อผิดพลาดจาก Blockchain"
            });
            console.log("buyCoinsWithSepolia error:", err);
        }
    };
    const claimReward = async ()=>{
        if (!walletAddress) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "warning",
                title: "ยังไม่ได้เชื่อมต่อ Wallet",
                text: "กรุณาเชื่อมต่อ Wallet ก่อน",
                background: "#111",
                color: "#fff"
            });
            return;
        }
        if (claimableReward <= 0) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "info",
                title: "ยังไม่มี FTT ให้เคลม",
                text: "ระบบยังไม่พบ FTT ที่รอ Mint",
                background: "#111",
                color: "#fff"
            });
            return;
        }
        try {
            // ✅ Loading ตอนกำลัง Mint
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "กำลัง Mint FTT...",
                text: "กรุณารอการยืนยันจาก Blockchain",
                allowOutsideClick: false,
                didOpen: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].showLoading(),
                background: "#111",
                color: "#fff"
            });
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
            const contentType = res.headers.get("content-type") || "";
            if (!contentType.includes("application/json")) {
                const text = await res.text();
                console.error("Server ส่ง HTML:", text);
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                    icon: "error",
                    title: "Server Error",
                    text: "API ตอบกลับไม่ถูกต้อง",
                    background: "#111",
                    color: "#fff"
                });
                return;
            }
            const data = await res.json();
            if (!res.ok || !data.success) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                    icon: "error",
                    title: "Mint ไม่สำเร็จ",
                    text: data?.error || "เกิดข้อผิดพลาดจาก Server",
                    background: "#111",
                    color: "#fff"
                });
                return;
            }
            // ✅ สำเร็จ
            setClaimableReward(0);
            await loadFTTBalance(walletAddress);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "success",
                title: "Mint สำเร็จ!",
                html: `
        <div style="font-size:14px">
          ได้รับ <b style="color:#3cff73">${data.amount || claimableReward}</b> FTT ✅<br/>
          ตรวจสอบได้ในกระเป๋าเลย
        </div>
      `,
                background: "#111",
                color: "#fff"
            });
        } catch (err) {
            console.error("claimReward error:", err);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "error",
                title: "เกิดข้อผิดพลาด",
                text: "ไม่สามารถ Mint Token ได้ในขณะนี้",
                background: "#111",
                color: "#fff"
            });
        }
    };
    async function buyFTTWithCoin(fttAmount) {
        if (!walletAddress) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "warning",
                title: "ยังไม่ได้เชื่อมต่อ Wallet",
                text: "กรุณาเชื่อมต่อ Wallet ก่อน",
                background: "#111",
                color: "#fff"
            });
            return;
        }
        // ✅ แปลง FTT → Coin
        const ftt = Number(fttAmount);
        const needCoin = ftt * COIN_PER_FTT;
        const currentCoin = Number(totalCoin || 0);
        if (ftt <= 0) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "error",
                title: "จำนวน FTT ไม่ถูกต้อง",
                background: "#111",
                color: "#fff"
            });
            return;
        }
        // ✅ เช็ก coin ฝั่งหน้าเว็บก่อน
        if (currentCoin < needCoin) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "error",
                title: "Coin ไม่พอ!",
                text: `ต้องใช้ ${needCoin} Coin (คุณมี ${currentCoin})`,
                background: "#111",
                color: "#fff"
            });
            return;
        }
        try {
            // ✅ Loading สวย ๆ
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "กำลังแลก FTT...",
                text: "กรุณารอสักครู่",
                allowOutsideClick: false,
                didOpen: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].showLoading(),
                background: "#111",
                color: "#fff"
            });
            const res = await fetch("/api/token/buy-with-coin", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    wallet: walletAddress,
                    coinAmount: needCoin
                })
            });
            const contentType = res.headers.get("content-type") || "";
            if (!contentType.includes("application/json")) {
                const text = await res.text();
                console.error("API buy-with-coin ส่ง HTML:", text);
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                    icon: "error",
                    title: "Server Error",
                    text: "API ตอบกลับไม่ถูกต้อง",
                    background: "#111",
                    color: "#fff"
                });
                return;
            }
            const data = await res.json();
            if (!res.ok || !data.success) {
                __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                    icon: "error",
                    title: "ซื้อ FTT ไม่สำเร็จ",
                    text: data?.error || "เกิดข้อผิดพลาดจาก Server",
                    background: "#111",
                    color: "#fff"
                });
                return;
            }
            // ✅ อัปเดต Coin + FTT หลังซื้อสำเร็จ
            setTotalCoin(Number(data.coinLeft || 0));
            await loadFTTBalance(walletAddress);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "success",
                title: "ซื้อ FTT สำเร็จ!",
                html: `
        ได้รับ <b style="color:#3cff73">${data.fttMinted}</b> FTT ✅<br/>
        Coin คงเหลือ: <b>${data.coinLeft}</b>
      `,
                background: "#111",
                color: "#fff"
            });
        } catch (err) {
            console.error("buyFTTWithCoin error:", err);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "error",
                title: "ระบบขัดข้อง",
                text: "ไม่สามารถซื้อ FTT ได้ตอนนี้",
                background: "#111",
                color: "#fff"
            });
        }
    }
    async function buyEnergy(cardId) {
        const card = playerCards.find((c)=>c.id === cardId);
        if (!card) return;
        // ✅ ถ้า stamina เต็มแล้ว
        if (card.stamina >= card.max) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "info",
                title: "พลังงานเต็มแล้ว!",
                text: "นักเตะคนนี้มีพลังงานเต็มอยู่แล้ว ⚡",
                background: "#111",
                color: "#fff"
            });
            return;
        }
        // ✅ ถ้า FTT ไม่พอ
        if (fttBalance < ENERGY_COST) {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "error",
                title: "FTT ไม่พอ!",
                text: `ต้องใช้ ${ENERGY_COST} FTT`,
                background: "#111",
                color: "#fff"
            });
            return;
        }
        try {
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                title: "กำลังซื้อพลังงาน...",
                text: "กรุณารอการยืนยันจาก Blockchain",
                allowOutsideClick: false,
                didOpen: ()=>__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].showLoading(),
                background: "#111",
                color: "#fff"
            });
            const provider = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].BrowserProvider(window.ethereum);
            const signer = await provider.getSigner();
            const contract = new __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].Contract(("TURBOPACK compile-time value", "0x11372B8B44FEc5c5DeDdf78e82516277Dd2De55b"), __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$abi$2f$ftt$2e$json__$28$json$29$__["default"], signer);
            const tx = await contract.burn(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$ethers$2f$lib$2e$esm$2f$ethers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__$2a$__as__ethers$3e$__["ethers"].parseEther(ENERGY_COST.toString()));
            await tx.wait();
            // ✅ เติม stamina ให้เต็ม
            const updated = playerCards.map((c)=>c.id === cardId ? {
                    ...c,
                    stamina: c.max
                } : c);
            setPlayerCards(updated);
            await loadFTTBalance(walletAddress);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "success",
                title: "เติมพลังสำเร็จ!",
                text: "Stamina เต็มแล้ว 💪⚡",
                background: "#111",
                color: "#fff"
            });
        } catch (err) {
            console.error("buyEnergy error:", err);
            __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$sweetalert2$2f$dist$2f$sweetalert2$2e$esm$2e$all$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"].fire({
                icon: "error",
                title: "ทำรายการไม่สำเร็จ",
                text: "เกิดข้อผิดพลาดจาก Blockchain",
                background: "#111",
                color: "#fff"
            });
        }
    }
    // ---------- pagination ----------
    const totalPages = Math.max(1, Math.ceil(playerCards.length / CARDS_PER_PAGE));
    const startIndex = (page - 1) * CARDS_PER_PAGE;
    const pagedCards = playerCards.slice(startIndex, startIndex + CARDS_PER_PAGE);
    // helper หา card จาก team slot
    const getCardInSlot = (slotIndex)=>{
        const id = team[slotIndex];
        if (!id) return null;
        return playerCards.find((c)=>c.id === id) || null;
    };
    // ---------- UI ----------
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "navbar",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                        className: "logo",
                        children: "⚽ NFT Football"
                    }, void 0, false, {
                        fileName: "[project]/app/team/page.js",
                        lineNumber: 714,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "nav-links",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "/",
                                children: "Home"
                            }, void 0, false, {
                                fileName: "[project]/app/team/page.js",
                                lineNumber: 717,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "/team",
                                children: "Team"
                            }, void 0, false, {
                                fileName: "[project]/app/team/page.js",
                                lineNumber: 718,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("a", {
                                href: "/marketplace",
                                children: "Marketplace"
                            }, void 0, false, {
                                fileName: "[project]/app/team/page.js",
                                lineNumber: 719,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/team/page.js",
                        lineNumber: 716,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "coin-box",
                        children: [
                            "FTT: ",
                            fttBalance.toFixed(4),
                            " 🪙",
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                fileName: "[project]/app/team/page.js",
                                lineNumber: 724,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontSize: 11
                                },
                                children: [
                                    "Reward: ",
                                    Math.floor(claimableReward)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/team/page.js",
                                lineNumber: 725,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/team/page.js",
                        lineNumber: 722,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            display: "flex",
                            gap: 8,
                            alignItems: "center"
                        },
                        children: [
                            saving && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                style: {
                                    fontSize: 11,
                                    opacity: 0.7
                                },
                                children: "Saving..."
                            }, void 0, false, {
                                fileName: "[project]/app/team/page.js",
                                lineNumber: 732,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "coin-box",
                                children: [
                                    "Coins: ",
                                    Math.floor(totalCoin),
                                    " 💰",
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                                        fileName: "[project]/app/team/page.js",
                                        lineNumber: 736,
                                        columnNumber: 11
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        style: {
                                            fontSize: 11
                                        },
                                        children: [
                                            "Reward: ",
                                            Math.floor(claimableReward)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/app/team/page.js",
                                        lineNumber: 737,
                                        columnNumber: 11
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/app/team/page.js",
                                lineNumber: 734,
                                columnNumber: 11
                            }, this),
                            walletAddress ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "wallet-pill",
                                        children: shortenAddress(walletAddress)
                                    }, void 0, false, {
                                        fileName: "[project]/app/team/page.js",
                                        lineNumber: 744,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        className: "btn small",
                                        onClick: logout,
                                        children: "Logout"
                                    }, void 0, false, {
                                        fileName: "[project]/app/team/page.js",
                                        lineNumber: 747,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                className: "btn",
                                onClick: connectWallet,
                                children: "Connect Wallet"
                            }, void 0, false, {
                                fileName: "[project]/app/team/page.js",
                                lineNumber: 752,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/team/page.js",
                        lineNumber: 730,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/app/team/page.js",
                lineNumber: 713,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "container",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                            children: "Your Player Cards"
                        }, void 0, false, {
                            fileName: "[project]/app/team/page.js",
                            lineNumber: 762,
                            columnNumber: 11
                        }, this),
                        loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            children: "Loading..."
                        }, void 0, false, {
                            fileName: "[project]/app/team/page.js",
                            lineNumber: 763,
                            columnNumber: 23
                        }, this),
                        playerCards.length === 0 && !loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            style: {
                                opacity: 0.7
                            },
                            children: "ยังไม่มีการ์ด ลองไปเปิด Pack ที่หน้า Home"
                        }, void 0, false, {
                            fileName: "[project]/app/team/page.js",
                            lineNumber: 765,
                            columnNumber: 13
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            style: {
                                display: "flex",
                                gap: 24
                            },
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        flex: 1
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "card-grid",
                                            children: pagedCards.map((c, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "card-item",
                                                    draggable: true,
                                                    onDragStart: ()=>onDragStartCard(c.id),
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("img", {
                                                            src: `/players/${c.id}.png`,
                                                            alt: c.name,
                                                            style: {
                                                                width: "100%",
                                                                height: 140,
                                                                objectFit: "cover",
                                                                borderRadius: 10,
                                                                marginBottom: 10
                                                            },
                                                            onError: (e)=>{
                                                                e.target.src = "/players/1.png"; // กันกรณีรูปหาย
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/team/page.js",
                                                            lineNumber: 788,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: [
                                                                "Grade: ",
                                                                c.grade
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/team/page.js",
                                                            lineNumber: 803,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            children: [
                                                                "Stamina: ",
                                                                c.stamina,
                                                                "/",
                                                                c.max
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/team/page.js",
                                                            lineNumber: 804,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            style: {
                                                                display: "flex",
                                                                flexDirection: "column",
                                                                gap: 6,
                                                                marginTop: 8
                                                            },
                                                            children: [
                                                                team.includes(c.id) ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    className: "btn small",
                                                                    onClick: ()=>removeFromTeam(c.id),
                                                                    children: "Remove"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/team/page.js",
                                                                    lineNumber: 817,
                                                                    columnNumber: 25
                                                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    className: "btn small",
                                                                    onClick: ()=>addToTeam(c.id),
                                                                    children: "Add"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/app/team/page.js",
                                                                    lineNumber: 824,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                    className: "btn small glow",
                                                                    onClick: ()=>buyEnergy(c.id),
                                                                    children: [
                                                                        "Energy (",
                                                                        ENERGY_COST,
                                                                        ")"
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/app/team/page.js",
                                                                    lineNumber: 832,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/team/page.js",
                                                            lineNumber: 808,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, `${c.id}-${startIndex + i}`, true, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 780,
                                                    columnNumber: 3
                                                }, this))
                                        }, void 0, false, {
                                            fileName: "[project]/app/team/page.js",
                                            lineNumber: 778,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                marginTop: 12,
                                                display: "flex",
                                                justifyContent: "center",
                                                alignItems: "center",
                                                gap: 12,
                                                fontSize: 12
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "btn small",
                                                    disabled: page <= 1,
                                                    onClick: ()=>setPage((p)=>Math.max(1, p - 1)),
                                                    children: "Prev"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 854,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                    children: [
                                                        "Page ",
                                                        page,
                                                        " / ",
                                                        totalPages
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 861,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "btn small",
                                                    disabled: page >= totalPages,
                                                    onClick: ()=>setPage((p)=>Math.min(totalPages, p + 1)),
                                                    children: "Next"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 864,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/team/page.js",
                                            lineNumber: 844,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/team/page.js",
                                    lineNumber: 777,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    style: {
                                        flex: 1.3
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                            children: "Your Team (4-3-3)"
                                        }, void 0, false, {
                                            fileName: "[project]/app/team/page.js",
                                            lineNumber: 878,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "pitch",
                                            style: {
                                                borderRadius: 16,
                                                padding: 16,
                                                background: "linear-gradient(180deg, #0b5f1a 0%, #0a4414 50%, #0b5f1a 100%)",
                                                border: "2px solid #3cff73",
                                                marginTop: 12
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: "flex",
                                                        justifyContent: "center",
                                                        marginBottom: 18
                                                    },
                                                    children: (()=>{
                                                        const pos = FORMATION_433[0]; // GK
                                                        const card = getCardInSlot(pos.index);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TeamSlot, {
                                                            pos: pos,
                                                            card: card,
                                                            onClick: ()=>handleSlotClick(pos.index),
                                                            onDrop: ()=>onDropToSlot(pos.index),
                                                            onDragOver: onDragOverSlot
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/team/page.js",
                                                            lineNumber: 903,
                                                            columnNumber: 23
                                                        }, this);
                                                    })()
                                                }, void 0, false, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 892,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: "flex",
                                                        justifyContent: "space-between",
                                                        marginBottom: 18
                                                    },
                                                    children: FORMATION_433.slice(1, 5).map((pos)=>{
                                                        const card = getCardInSlot(pos.index);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TeamSlot, {
                                                            pos: pos,
                                                            card: card,
                                                            onClick: ()=>handleSlotClick(pos.index),
                                                            onDrop: ()=>onDropToSlot(pos.index),
                                                            onDragOver: onDragOverSlot
                                                        }, pos.index, false, {
                                                            fileName: "[project]/app/team/page.js",
                                                            lineNumber: 927,
                                                            columnNumber: 5
                                                        }, this);
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 916,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: "flex",
                                                        justifyContent: "center",
                                                        marginBottom: 18
                                                    },
                                                    children: (()=>{
                                                        const pos = FORMATION_433[5]; // DM
                                                        const card = getCardInSlot(pos.index);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TeamSlot, {
                                                            pos: pos,
                                                            card: card,
                                                            onClick: ()=>handleSlotClick(pos.index),
                                                            onDrop: ()=>onDropToSlot(pos.index),
                                                            onDragOver: onDragOverSlot
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/team/page.js",
                                                            lineNumber: 953,
                                                            columnNumber: 23
                                                        }, this);
                                                    })()
                                                }, void 0, false, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 942,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: "flex",
                                                        justifyContent: "space-around",
                                                        marginBottom: 18
                                                    },
                                                    children: FORMATION_433.slice(6, 8).map((pos)=>{
                                                        const card = getCardInSlot(pos.index);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TeamSlot, {
                                                            pos: pos,
                                                            card: card,
                                                            onClick: ()=>handleSlotClick(pos.index),
                                                            onDrop: ()=>onDropToSlot(pos.index),
                                                            onDragOver: onDragOverSlot
                                                        }, pos.index, false, {
                                                            fileName: "[project]/app/team/page.js",
                                                            lineNumber: 977,
                                                            columnNumber: 5
                                                        }, this);
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 966,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        display: "flex",
                                                        justifyContent: "space-around"
                                                    },
                                                    children: FORMATION_433.slice(8, 11).map((pos)=>{
                                                        const card = getCardInSlot(pos.index);
                                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(TeamSlot, {
                                                            pos: pos,
                                                            card: card,
                                                            onClick: ()=>handleSlotClick(pos.index),
                                                            onDrop: ()=>onDropToSlot(pos.index),
                                                            onDragOver: onDragOverSlot
                                                        }, pos.index, false, {
                                                            fileName: "[project]/app/team/page.js",
                                                            lineNumber: 1001,
                                                            columnNumber: 3
                                                        }, this);
                                                    })
                                                }, void 0, false, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 991,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/team/page.js",
                                            lineNumber: 880,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            style: {
                                                marginTop: 24
                                            },
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                    children: "Farm Rewards"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 1017,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "reward-box",
                                                    children: Math.floor(claimableReward)
                                                }, void 0, false, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 1019,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "btn glow",
                                                    onClick: claimReward,
                                                    children: "Claim Reward"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 1023,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                    className: "btn glow",
                                                    style: {
                                                        marginTop: 10
                                                    },
                                                    onClick: ()=>buyCoinsWithSepolia(0.0001),
                                                    children: "ซื้อ 100000 Coins (0.0001 SepoliaETH)"
                                                }, void 0, false, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 1028,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    style: {
                                                        marginTop: 12
                                                    },
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                            type: "number",
                                                            min: "1",
                                                            value: buyFTTAmount,
                                                            onChange: (e)=>setBuyFTTAmount(e.target.value),
                                                            style: {
                                                                padding: 8,
                                                                borderRadius: 6,
                                                                border: "1px solid #3cff73",
                                                                marginRight: 8,
                                                                width: 120,
                                                                background: "#000",
                                                                color: "#3cff73"
                                                            }
                                                        }, void 0, false, {
                                                            fileName: "[project]/app/team/page.js",
                                                            lineNumber: 1036,
                                                            columnNumber: 3
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                            className: "btn glow",
                                                            onClick: ()=>buyFTTWithCoin(buyFTTAmount),
                                                            children: [
                                                                "ซื้อ ",
                                                                buyFTTAmount * COIN_PER_FTT,
                                                                " Coin → ",
                                                                buyFTTAmount,
                                                                " FTT"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/app/team/page.js",
                                                            lineNumber: 1052,
                                                            columnNumber: 3
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/app/team/page.js",
                                                    lineNumber: 1035,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/app/team/page.js",
                                            lineNumber: 1016,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/app/team/page.js",
                                    lineNumber: 877,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/app/team/page.js",
                            lineNumber: 770,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/app/team/page.js",
                    lineNumber: 761,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/app/team/page.js",
                lineNumber: 759,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true);
}
// ===== small sub-component ช่องในสนาม =====
function TeamSlot({ pos, card, onClick, onDrop, onDragOver }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        onClick: onClick,
        onDrop: onDrop,
        onDragOver: onDragOver,
        style: {
            width: 80,
            height: 100,
            borderRadius: 10,
            border: "2px dashed #eee",
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            alignItems: "center",
            color: "#fff",
            cursor: card ? "pointer" : "default",
            background: card ? "rgba(0,0,0,0.35)" : "rgba(0,0,0,0.15)",
            fontSize: 12,
            textAlign: "center"
        },
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    fontSize: 11,
                    opacity: 0.7
                },
                children: pos.label
            }, void 0, false, {
                fileName: "[project]/app/team/page.js",
                lineNumber: 1095,
                columnNumber: 7
            }, this),
            card ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            fontWeight: "bold",
                            marginTop: 4
                        },
                        children: card.name
                    }, void 0, false, {
                        fileName: "[project]/app/team/page.js",
                        lineNumber: 1098,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        style: {
                            fontSize: 11
                        },
                        children: [
                            "G",
                            card.grade,
                            " | ",
                            card.stamina,
                            "/",
                            card.max
                        ]
                    }, void 0, true, {
                        fileName: "[project]/app/team/page.js",
                        lineNumber: 1101,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                style: {
                    fontSize: 22,
                    marginTop: 4
                },
                children: "+"
            }, void 0, false, {
                fileName: "[project]/app/team/page.js",
                lineNumber: 1106,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/app/team/page.js",
        lineNumber: 1074,
        columnNumber: 5
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__52d1e38f._.js.map