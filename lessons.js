/* =========================================================
   TYPECODE — 60 TA DARSLIK BAZA VA C++ KURSI (lessons.js)
   40 ta chuqurlashtirilgan baza + 20 ta C++ amaliy darsi
   ========================================================= */

const LESSON_SECTIONS = [
  // 1-MODUL: CHUQURLASHTIRILGAN KODLASH BAZASI (40 TA DARS)
  {
    id: "base-1",
    module: "base",
    title: "1-bo'lim: Asosiy qator (a s d f g h j k l ; + Space)",
    badge: "01–10 darslar"
  },
  {
    id: "base-2",
    module: "base",
    title: "2-bo'lim: Yuqori qator (q w e r t y u i o p)",
    badge: "11–20 darslar"
  },
  {
    id: "base-3",
    module: "base",
    title: "3-bo'lim: Pastki qator (z x c v b n m , . /)",
    badge: "21–30 darslar"
  },
  {
    id: "base-4",
    module: "base",
    title: "4-bo'lim: Katta harflar (Shift) va Raqamlar (0–9)",
    badge: "31–40 darslar"
  },

  // 2-MODUL: C++ MAXSUS BELGILAR VA REAL KOD (20 TA DARS)
  {
    id: "cpp-1",
    module: "cpp",
    title: "5-bo'lim: C++ qavslar, operatorlar va maxsus belgilar",
    badge: "41–50 darslar"
  },
  {
    id: "cpp-2",
    module: "cpp",
    title: "6-bo'lim: Real C++ sintaksisi va algoritmlar",
    badge: "51–60 darslar"
  }
];

const LESSONS = [
  // ==================== 1-BO'LIM: ASOSIY QATOR (01–10) ====================
  {
    id: 1, sectionId: "base-1", module: "base", type: "video",
    title: "Kirish va qo'l pozitsiyasi", keys: ["▶"],
    text: ""
  },
  {
    id: 2, sectionId: "base-1", module: "base", type: "intro",
    title: "f va j tugmalari", keys: ["f", "j"], introKeys: ["f", "j"],
    text: "fff jjj ff jj fj jf ffjj jjff fjfj jfjf fff jjj fjf jfj"
  },
  {
    id: 3, sectionId: "base-1", module: "base", type: "intro",
    title: "Space (bo'shliq)", keys: ["Space"], introKeys: [" "],
    text: "f j f j ff jj fj jf fff jjj fj jf f j ff jj fjf jfj"
  },
  {
    id: 4, sectionId: "base-1", module: "base", type: "intro",
    title: "d va k tugmalari", keys: ["d", "k"], introKeys: ["d", "k"],
    text: "ddd kkk dd kk dk kd df jk fd kj dkf jkd ddd kkk dfjk kjfd"
  },
  {
    id: 5, sectionId: "base-1", module: "base", type: "typing",
    title: "Mustahkamlash: f j d k", keys: ["f", "d", "k"],
    text: "df jk fk dj fd kj kf jd dfjk kjfd dff jkk fkd jdf dfjk fdkj"
  },
  {
    id: 6, sectionId: "base-1", module: "base", type: "intro",
    title: "s va l tugmalari", keys: ["s", "l"], introKeys: ["s", "l"],
    text: "sss lll ss ll sl ls sd kl fs jl sldk klsd sss lll sdlk jfls"
  },
  {
    id: 7, sectionId: "base-1", module: "base", type: "intro",
    title: "a va ; tugmalari", keys: ["a", ";"], introKeys: ["a", ";"],
    text: "aaa ;;; aa ;; a; ;a as l; ad k; af j; add; all; ask; sad; fall;"
  },
  {
    id: 8, sectionId: "base-1", module: "base", type: "typing",
    title: "Mustahkamlash: 8 ta tugma", keys: ["a-l", ";"],
    text: "add; all; ask; fall; sad; dad; flask; salad; asdf; jkl; fall; ask;"
  },
  {
    id: 9, sectionId: "base-1", module: "base", type: "intro",
    title: "g va h tugmalari", keys: ["g", "h"], introKeys: ["g", "h"],
    text: "ggg hhh fg jh gh hg flag; hash; half; flash; dash; glass; shall;"
  },
  {
    id: 10, sectionId: "base-1", module: "base", type: "typing",
    title: "Asosiy qator imtihoni", keys: ["🏆"],
    text: "flag; hash; half; add; all; ask; flash; dash; fall; glass; shall; glad; lag;"
  },

  // ==================== 2-BO'LIM: YUQORI QATOR (11–20) ====================
  {
    id: 11, sectionId: "base-2", module: "base", type: "intro",
    title: "r va u tugmalari", keys: ["r", "u"], introKeys: ["r", "u"],
    text: "rrr uuu fr ju ru ur arg; fur; rug; full; hard; guard; fraud; rush;"
  },
  {
    id: 12, sectionId: "base-2", module: "base", type: "intro",
    title: "e va i tugmalari", keys: ["e", "i"], introKeys: ["e", "i"],
    text: "eee iii de ki ei ie if; else; file; dir; id; free; read; field; side;"
  },
  {
    id: 13, sectionId: "base-2", module: "base", type: "typing",
    title: "Mustahkamlash: r u e i", keys: ["r", "u", "e"],
    text: "if else file dir id read free user ref rule head slide field ridge;"
  },
  {
    id: 14, sectionId: "base-2", module: "base", type: "intro",
    title: "w va o tugmalari", keys: ["w", "o"], introKeys: ["w", "o"],
    text: "www ooo sw lo wo ow for; word; row; low; or; flow; load; show; work;"
  },
  {
    id: 15, sectionId: "base-2", module: "base", type: "intro",
    title: "q va p tugmalari", keys: ["q", "p"], introKeys: ["q", "p"],
    text: "qqq ppp aq ;p qp pq push; pop; loop; swap; eq; pair; pass; parse; sql;"
  },
  {
    id: 16, sectionId: "base-2", module: "base", type: "typing",
    title: "Mustahkamlash: w o q p", keys: ["w", "o", "p"],
    text: "while pow pass queue pair loop swap push pop word row flow parse equal;"
  },
  {
    id: 17, sectionId: "base-2", module: "base", type: "intro",
    title: "t va y tugmalari", keys: ["t", "y"], introKeys: ["t", "y"],
    text: "ttt yyy ft jy ty yt true; type; try; array; key; byte; style; retry;"
  },
  {
    id: 18, sectionId: "base-2", module: "base", type: "typing",
    title: "Mustahkamlash: yuqori qator", keys: ["q-p"],
    text: "return struct typedef float true false type array key query write output;"
  },
  {
    id: 19, sectionId: "base-2", module: "base", type: "typing",
    title: "1- va 2-qator tezlik mashqi", keys: ["⚡"],
    text: "if else for while return true float struct typedef array push pop swap queue;"
  },
  {
    id: 20, sectionId: "base-2", module: "base", type: "typing",
    title: "Yuqori qator imtihoni", keys: ["🏆"],
    text: "while true try read file; if flag return key; push pair swap loop; float array;"
  },

  // ==================== 3-BO'LIM: PASTKI QATOR (21–30) ====================
  {
    id: 21, sectionId: "base-3", module: "base", type: "intro",
    title: "v va m tugmalari", keys: ["v", "m"], introKeys: ["v", "m"],
    text: "vvv mmm fv jm vm mv void; main; sum; val; move; map; mem; dev; save;"
  },
  {
    id: 22, sectionId: "base-3", module: "base", type: "intro",
    title: "c va , tugmalari", keys: ["c", ","], introKeys: ["c", ","],
    text: "ccc ,,, dc k, c, ,c char, case, class, code, call, a, b, c, sum, val;"
  },
  {
    id: 23, sectionId: "base-3", module: "base", type: "typing",
    title: "Mustahkamlash: v m c ,", keys: ["v", "m", "c"],
    text: "void main, char case, class code, call vec, sum, val, move, map, save;"
  },
  {
    id: 24, sectionId: "base-3", module: "base", type: "intro",
    title: "b va n tugmalari", keys: ["b", "n"], introKeys: ["b", "n"],
    text: "bbb nnn fb jn bn nb int; bool; cin; node; break; begin; end; bin; new;"
  },
  {
    id: 25, sectionId: "base-3", module: "base", type: "typing",
    title: "Mustahkamlash: C++ yadrosi", keys: ["int", "cin"],
    text: "int main, bool flag, const char, return cin, cout, include namespace std;"
  },
  {
    id: 26, sectionId: "base-3", module: "base", type: "intro",
    title: "x va . tugmalari", keys: ["x", "."], introKeys: ["x", "."],
    text: "xxx ... sx l. x. .x max, idx, hex, next, v.size, a.begin, a.end, obj.val;"
  },
  {
    id: 27, sectionId: "base-3", module: "base", type: "intro",
    title: "z va / tugmalari", keys: ["z", "/"], introKeys: ["z", "/"],
    text: "zzz /// az ;/ z/ /z size, zero, zip, zone, a / b, // code, // main, // end"
  },
  {
    id: 28, sectionId: "base-3", module: "base", type: "typing",
    title: "Mustahkamlash: pastki qator", keys: ["z-/"],
    text: "vector, matrix, next, min, max, size, zero, index, box.val, // fast code"
  },
  {
    id: 29, sectionId: "base-3", module: "base", type: "typing",
    title: "Barcha kichik harflar (a-z)", keys: ["a-z"],
    text: "using namespace std; int main, vector, string, queue, stack, map, pair, bool;"
  },
  {
    id: 30, sectionId: "base-3", module: "base", type: "typing",
    title: "To'liq alifbo imtihoni", keys: ["🏆"],
    text: "int main; const bool valid; vector idx; max, min, size, zero; // return val;"
  },

  // ==================== 4-BO'LIM: SHIFT VA RAQAMLAR (31–40) ====================
  {
    id: 31, sectionId: "base-4", module: "base", type: "intro",
    title: "Chap Shift (O'ng qo'l)", keys: ["Shift", "I-P"], introKeys: ["J", "K", "L"],
    text: "Int Key Loop Map Node Out Pair Queue Index Join Kill List Main Next Open;"
  },
  {
    id: 32, sectionId: "base-4", module: "base", type: "intro",
    title: "O'ng Shift (Chap qo'l)", keys: ["Shift", "A-G"], introKeys: ["A", "S", "D"],
    text: "Array Bool Char Data Edge File Graph String Vector Tree Void Class Stack;"
  },
  {
    id: 33, sectionId: "base-4", module: "base", type: "typing",
    title: "camelCase va PascalCase", keys: ["Aa"],
    text: "getMax isValid findNode calcSum readInput MyClass NodePtr FastScanner;"
  },
  {
    id: 34, sectionId: "base-4", module: "base", type: "typing",
    title: "UPPER_CASE konstantalar", keys: ["MAX"],
    text: "MAX MIN INF NULL TRUE FALSE SIZE LIMIT MOD PI DEBUG ERROR OK DONE;"
  },
  {
    id: 35, sectionId: "base-4", module: "base", type: "typing",
    title: "Mustahkamlash: Katta-kichik", keys: ["Shift"],
    text: "class GraphNode; int getMaxVal; bool isPrime; const int MAXN; void RunTest;"
  },
  {
    id: 36, sectionId: "base-4", module: "base", type: "intro",
    title: "Chap qo'l raqamlari (1-5)", keys: ["1-5"], introKeys: ["1", "2", "3", "4", "5"],
    text: "11 22 33 44 55 12 23 34 45 51 123 234 345 15 24 35 10 25 42 54 12345"
  },
  {
    id: 37, sectionId: "base-4", module: "base", type: "intro",
    title: "O'ng qo'l raqamlari (6-0)", keys: ["6-0"], introKeys: ["6", "7", "8", "9", "0"],
    text: "66 77 88 99 00 67 78 89 90 60 678 789 890 69 70 80 96 67890 100 200"
  },
  {
    id: 38, sectionId: "base-4", module: "base", type: "typing",
    title: "Mustahkamlash: Raqamlar", keys: ["0-9"],
    text: "10 20 32 64 128 256 512 1024 2048 4096 2026 998244353 1000000007 3.14159"
  },
  {
    id: 39, sectionId: "base-4", module: "base", type: "typing",
    title: "Aralash o'zgaruvchilar", keys: ["x1", "v2"],
    text: "x1 y2 arr0 dp10 maxVal2 cnt9 node42 step100 port8080 ipv4 bit64 utf8;"
  },
  {
    id: 40, sectionId: "base-4", module: "base", type: "typing",
    title: "Baza yakuniy imtihoni", keys: ["👑"],
    text: "int maxVal1, minVal2; const int MOD 1000000007; NodePtr head0; // TYPECODE 2026"
  },

  // ==================== 5-BO'LIM: C++ MAXSUS BELGILAR (41–50) ====================
  {
    id: 41, sectionId: "cpp-1", module: "cpp", type: "intro",
    title: "Oddiy qavslar ( )", keys: ["(", ")"], introKeys: ["(", ")"],
    text: "() () (a) (b) (x, y) main() sort(a, b) max(x, y) min(a, b) sum(n)"
  },
  {
    id: 42, sectionId: "cpp-1", module: "cpp", type: "intro",
    title: "Jingalak qavslar { }", keys: ["{", "}"], introKeys: ["{", "}"],
    text: "{} { } { a; } { return 0; } int main() { return 0; } if (ok) { cnt; }"
  },
  {
    id: 43, sectionId: "cpp-1", module: "cpp", type: "intro",
    title: "Kvadrat qavslar [ ]", keys: ["[", "]"], introKeys: ["[", "]"],
    text: "[] [0] [i] a[0] a[i] dp[i][j] arr[100] vec[idx] mat[r][c] grid[0][1]"
  },
  {
    id: 44, sectionId: "cpp-1", module: "cpp", type: "intro",
    title: "Burchak qavslar < >", keys: ["<", ">"], introKeys: ["<", ">"],
    text: "<> <int> vector<int> pair<int, int> map<string, int> a < b x > y cout << x"
  },
  {
    id: 45, sectionId: "cpp-1", module: "cpp", type: "intro",
    title: "Tenglik va arifmetika = + -", keys: ["=", "+", "-"], introKeys: ["=", "+", "-"],
    text: "a = 1; b = 2; c = a + b; d = b - a; i++; n--; sum += x; x = y + 10;"
  },
  {
    id: 46, sectionId: "cpp-1", module: "cpp", type: "intro",
    title: "Ko'paytirish va qoldiq * % /", keys: ["*", "%"], introKeys: ["*", "%"],
    text: "a * b; n % 2 == 0; int* ptr; ans = (a * b) % mod; mid = (l + r) / 2;"
  },
  {
    id: 47, sectionId: "cpp-1", module: "cpp", type: "intro",
    title: "Mantiqiy belgilar ! & |", keys: ["!", "&", "|"], introKeys: ["!", "&", "|"],
    text: "a != b; !ok; a && b; x || y; int& ref; (a > 0 && b > 0) || !flag;"
  },
  {
    id: 48, sectionId: "cpp-1", module: "cpp", type: "intro",
    title: "Tagchiziq va qo'shtirnoq _ \" '", keys: ["_", "\""], introKeys: ["_", "\""],
    text: "max_val min_idx push_back 'a' '0' \"hello\" \"YES\" \"NO\" string s = \"typecode\";"
  },
  {
    id: 49, sectionId: "cpp-1", module: "cpp", type: "intro",
    title: "Preprotsessor va ikki nuqta # :", keys: ["#", ":"], introKeys: ["#", ":"],
    text: "#include <iostream> std::cout std::cin std::vector<int> a ? b : c;"
  },
  {
    id: 50, sectionId: "cpp-1", module: "cpp", type: "typing",
    title: "Maxsus belgilar imtihoni", keys: ["🏆"],
    text: "#include <vector> std::vector<int> a(n); if (a[i] != 0 && ok) ans += a[i];"
  },

  // ==================== 6-BO'LIM: REAL C++ KODI (51–60) ====================
  {
    id: 51, sectionId: "cpp-2", module: "cpp", type: "typing",
    title: "C++ bazaviy shablon", keys: ["#inc"],
    text: "#include <iostream> using namespace std; int main() { return 0; }"
  },
  {
    id: 52, sectionId: "cpp-2", module: "cpp", type: "typing",
    title: "Kiritish va chiqarish (cin/cout)", keys: ["<<", ">>"],
    text: "int a, b; cin >> a >> b; cout << a + b << endl;"
  },
  {
    id: 53, sectionId: "cpp-2", module: "cpp", type: "typing",
    title: "Shart operatori (if / else)", keys: ["if"],
    text: "if (n % 2 == 0) { cout << \"Even\"; } else { cout << \"Odd\"; }"
  },
  {
    id: 54, sectionId: "cpp-2", module: "cpp", type: "typing",
    title: "For sikli", keys: ["for"],
    text: "for (int i = 0; i < n; i++) { sum += a[i]; }"
  },
  {
    id: 55, sectionId: "cpp-2", module: "cpp", type: "typing",
    title: "While sikli va bo'lish", keys: ["while"],
    text: "while (n > 0) { ans += n % 10; n /= 10; }"
  },
  {
    id: 56, sectionId: "cpp-2", module: "cpp", type: "typing",
    title: "Vector va push_back", keys: ["vec"],
    text: "vector<int> v; for (int i = 0; i < n; i++) { v.push_back(i * 2); }"
  },
  {
    id: 57, sectionId: "cpp-2", module: "cpp", type: "typing",
    title: "Funksiya yozish (gcd)", keys: ["fn()"],
    text: "int gcd(int a, int b) { return b == 0 ? a : gcd(b, a % b); }"
  },
  {
    id: 58, sectionId: "cpp-2", module: "cpp", type: "typing",
    title: "Struct va obyektlar", keys: ["struct"],
    text: "struct Point { int x, y; }; Point p = {10, 20}; cout << p.x + p.y;"
  },
  {
    id: 59, sectionId: "cpp-2", module: "cpp", type: "typing",
    title: "Binary Search bo'lagi", keys: ["O(log)"],
    text: "int l = 0, r = n - 1; while (l <= r) { int m = (l + r) / 2; if (a[m] < x) l = m + 1; else r = m - 1; }"
  },
  {
    id: 60, sectionId: "cpp-2", module: "cpp", type: "typing",
    title: "C++ yakuniy imtihoni", keys: ["👑"],
    text: "#include <bits/stdc++.h> using namespace std; int main() { int n; cin >> n; vector<int> a(n); for (int &x : a) cin >> x; sort(a.begin(), a.end()); cout << a[0] << endl; return 0; }"
  }
];

// Darajani aniqlash testi matni
const PLACEMENT_LESSON = {
  id: 0,
  module: "placement",
  type: "typing",
  title: "Darajani aniqlash testi",
  text: "int main() { vector<int> arr; for (int i = 0; i < 10; i++) { arr.push_back(i); } return 0; }"
};

// Tezlik testi (30s / 60s) uchun dasturlash so'zlari bazasi
const SPEEDTEST_WORDS = [
  "int", "void", "main", "return", "for", "while", "if", "else", "const", "bool",
  "char", "double", "float", "string", "vector", "pair", "queue", "stack", "map", "set",
  "struct", "class", "public", "private", "using", "namespace", "std", "include", "cin", "cout",
  "endl", "true", "false", "break", "continue", "switch", "case", "auto", "long", "size",
  "push", "pop", "sort", "begin", "end", "max", "min", "sum", "node", "edge",
  "graph", "tree", "array", "index", "value", "key", "hash", "flag", "code", "type"
];

// Yutuqlar ro'yxati
const ACHIEVEMENTS = [
  {
    id: "first_step",
    icon: "🚀",
    title: "Birinchi qadam",
    desc: "Ilk darsni muvaffaqiyatli yakunlang.",
    check: (st) => Object.keys(st.completed).length >= 1
  },
  {
    id: "home_row",
    icon: "⌨️",
    title: "Asosiy qator ustasi",
    desc: "1-bo'lim (10-dars) imtihonidan o'ting.",
    check: (st) => Boolean(st.completed[10])
  },
  {
    id: "speed_30",
    icon: "⚡",
    title: "Tezkor barmoqlar (30+ WPM)",
    desc: "Istalgan darsda 30 WPM dan yuqori tezlik qayd eting.",
    check: (st) => st.bestWpm >= 30
  },
  {
    id: "speed_60",
    icon: "🔥",
    title: "Pro Dasturchi (60+ WPM)",
    desc: "Istalgan darsda 60 WPM dan yuqori tezlikka erishing.",
    check: (st) => st.bestWpm >= 60
  },
  {
    id: "accuracy_100",
    icon: "🎯",
    title: "Xatosiz snayper",
    desc: "Birorta darsni 100% aniqlik bilan tugating.",
    check: (st) => st.history.some((h) => h.acc === 100)
  },
  {
    id: "cpp_hero",
    icon: "👑",
    title: "C++ Chempioni",
    desc: "60-dars (C++ yakuniy imtihoni) ni yakunlang.",
    check: (st) => Boolean(st.completed[60])
  }
];