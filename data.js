// =================================================================
//  60 BÀI TẬP (MỖI BÀI 5 TEST LỘ + 2 TEST ẨN)
// =================================================================

const exercises = {
    // ==========================================
    // CHỦ ĐỀ 1: CẤU TRÚC ĐIỀU KIỆN (10 BÀI)
    // ==========================================
    if_1: { category: "1. Cấu trúc điều kiện", title: "Bài 1: Chẵn hay Lẻ", desc: "Hàm checkEvenOdd(int n). In ra CHAN hoặc LE.", 
        initCode: "void checkEvenOdd(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) checkEvenOdd(n); return 0; }",
        initCodeCpp: "void checkEvenOdd(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin >> n) checkEvenOdd(n); return 0; }",
        tests: [{input:"4",expected:"CHAN"}, {input:"-5",expected:"LE"}, {input:"2",expected:"CHAN"}, {input:"-3",expected:"LE"}, {input:"10",expected:"CHAN"}], 
        hiddenTests: [{input:"0",expected:"CHAN"}, {input:"1001",expected:"LE"}] },
    
    if_2: { category: "1. Cấu trúc điều kiện", title: "Bài 2: Max 2 số", desc: "Hàm findMax(int a, int b). TRẢ VỀ số lớn nhất.", 
        initCode: "int findMax(int a, int b) {\n    \n}", hiddenMain: "int main() { int a, b; if(scanf(\"%d %d\", &a, &b)==2) printf(\"%d\", findMax(a,b)); return 0; }",
        initCodeCpp: "int findMax(int a, int b) {\n    \n}", hiddenMainCpp: "int main() { int a, b; if(cin >> a >> b) cout << findMax(a,b); return 0; }",
        tests: [{input:"5 9",expected:"9"}, {input:"10 -5",expected:"10"}, {input:"3 3",expected:"3"}, {input:"-1 -2",expected:"-1"}, {input:"0 5",expected:"5"}], 
        hiddenTests: [{input:"0 0",expected:"0"}, {input:"-99 -100",expected:"-99"}] },
    
    if_3: { category: "1. Cấu trúc điều kiện", title: "Bài 3: Âm, Dương, 0", desc: "Hàm checkSign(int n). In ra AM, DUONG hoặc KHONG.", 
        initCode: "void checkSign(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) checkSign(n); return 0; }",
        initCodeCpp: "void checkSign(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin >> n) checkSign(n); return 0; }",
        tests: [{input:"-5",expected:"AM"}, {input:"0",expected:"KHONG"}, {input:"10",expected:"DUONG"}, {input:"-1",expected:"AM"}, {input:"99",expected:"DUONG"}], 
        hiddenTests: [{input:"999",expected:"DUONG"}, {input:"-999",expected:"AM"}] },
    
    if_4: { category: "1. Cấu trúc điều kiện", title: "Bài 4: Năm nhuận", desc: "Hàm isLeapYear(int y). TRẢ VỀ 1 (Năm nhuận) hoặc 0.", 
        initCode: "int isLeapYear(int y) {\n    \n}", hiddenMain: "int main() { int y; if(scanf(\"%d\", &y)==1) printf(\"%d\", isLeapYear(y)); return 0; }",
        initCodeCpp: "int isLeapYear(int y) {\n    \n}", hiddenMainCpp: "int main() { int y; if(cin >> y) cout << isLeapYear(y); return 0; }",
        tests: [{input:"2024",expected:"1"}, {input:"2023",expected:"0"}, {input:"2000",expected:"1"}, {input:"1900",expected:"0"}, {input:"2020",expected:"1"}], 
        hiddenTests: [{input:"2400",expected:"1"}, {input:"2025",expected:"0"}] },
    
    if_5: { category: "1. Cấu trúc điều kiện", title: "Bài 5: Max Min 3 số", desc: "In ra Max và Min của a,b,c (cách nhau 1 dấu cách).", 
        initCode: "void printMaxMin(int a, int b, int c) {\n    \n}", hiddenMain: "int main() { int a,b,c; if(scanf(\"%d %d %d\", &a,&b,&c)==3) printMaxMin(a,b,c); return 0; }",
        initCodeCpp: "void printMaxMin(int a, int b, int c) {\n    \n}", hiddenMainCpp: "int main() { int a,b,c; if(cin>>a>>b>>c) printMaxMin(a,b,c); return 0; }",
        tests: [{input:"4 1 9",expected:"9 1"}, {input:"5 5 5",expected:"5 5"}, {input:"1 2 3",expected:"3 1"}, {input:"-1 -5 -3",expected:"-1 -5"}, {input:"10 0 10",expected:"10 0"}], 
        hiddenTests: [{input:"9 8 7",expected:"9 7"}, {input:"0 -1 2",expected:"2 -1"}] },
    
    if_6: { category: "1. Cấu trúc điều kiện", title: "Bài 6: PT bậc nhất", desc: "Giải ax+b=0. In nghiệm (làm tròn 2 số) hoặc VONGHIEM / VOSONGHIEM.", 
        initCode: "void solveLinear(int a, int b) {\n    \n}", hiddenMain: "int main() { int a,b; if(scanf(\"%d %d\", &a,&b)==2) solveLinear(a,b); return 0; }",
        initCodeCpp: "void solveLinear(int a, int b) {\n    \n}", hiddenMainCpp: "int main() { int a,b; if(cin>>a>>b) solveLinear(a,b); return 0; }",
        tests: [{input:"2 -4",expected:"2.00"}, {input:"0 0",expected:"VOSONGHIEM"}, {input:"0 5",expected:"VONGHIEM"}, {input:"-2 4",expected:"2.00"}, {input:"4 8",expected:"-2.00"}], 
        hiddenTests: [{input:"5 10",expected:"-2.00"}, {input:"3 -2",expected:"0.67"}] },
    
    if_7: { category: "1. Cấu trúc điều kiện", title: "Bài 7: Xếp loại học lực", desc: "Nhận điểm float. In GIOI(>=8), KHA(6.5-7.9), TB(5-6.4), YEU(<5).", 
        initCode: "void rankStudent(float score) {\n    \n}", hiddenMain: "int main() { float s; if(scanf(\"%f\", &s)==1) rankStudent(s); return 0; }",
        initCodeCpp: "void rankStudent(float score) {\n    \n}", hiddenMainCpp: "int main() { float s; if(cin>>s) rankStudent(s); return 0; }",
        tests: [{input:"8.5",expected:"GIOI"}, {input:"7.0",expected:"KHA"}, {input:"6.0",expected:"TB"}, {input:"4.0",expected:"YEU"}, {input:"9.0",expected:"GIOI"}], 
        hiddenTests: [{input:"9.9",expected:"GIOI"}, {input:"4.9",expected:"YEU"}] },
    
    if_8: { category: "1. Cấu trúc điều kiện", title: "Bài 8: PT bậc hai", desc: "Giải ax^2+bx+c=0. In 2 nghiệm (làm tròn 2 số, lớn trước nhỏ sau) hoặc NGHIEMKEP x / VONGHIEM.", 
        initCode: "void solveQuadratic(int a, int b, int c) {\n    \n}", hiddenMain: "int main() { int a,b,c; if(scanf(\"%d %d %d\", &a,&b,&c)==3) solveQuadratic(a,b,c); return 0; }",
        initCodeCpp: "void solveQuadratic(int a, int b, int c) {\n    \n}", hiddenMainCpp: "int main() { int a,b,c; if(cin>>a>>b>>c) solveQuadratic(a,b,c); return 0; }",
        tests: [{input:"1 -3 2",expected:"2.00 1.00"}, {input:"1 -4 4",expected:"NGHIEMKEP 2.00"}, {input:"1 2 5",expected:"VONGHIEM"}, {input:"1 0 -4",expected:"2.00 -2.00"}, {input:"2 5 2",expected:"-0.50 -2.00"}], 
        hiddenTests: [{input:"1 -5 6",expected:"3.00 2.00"}, {input:"0 2 -4",expected:"2.00"}] },
    
    if_9: { category: "1. Cấu trúc điều kiện", title: "Bài 9: Tam giác", desc: "In ra DEU, VUONGCAN, VUONG, CAN, THUONG, hoặc KHONG.", 
        initCode: "void checkTriangle(int a, int b, int c) {\n    \n}", hiddenMain: "int main() { int a,b,c; if(scanf(\"%d %d %d\", &a,&b,&c)==3) checkTriangle(a,b,c); return 0; }",
        initCodeCpp: "void checkTriangle(int a, int b, int c) {\n    \n}", hiddenMainCpp: "int main() { int a,b,c; if(cin>>a>>b>>c) checkTriangle(a,b,c); return 0; }",
        tests: [{input:"3 4 5",expected:"VUONG"}, {input:"3 3 3",expected:"DEU"}, {input:"3 3 4",expected:"CAN"}, {input:"1 2 3",expected:"KHONG"}, {input:"5 12 13",expected:"VUONG"}], 
        hiddenTests: [{input:"5 5 7",expected:"CAN"}, {input:"6 8 10",expected:"VUONG"}] },
    
    if_10: { category: "1. Cấu trúc điều kiện", title: "Bài 10: Cước Taxi", desc: "1km: 15k, 2-10km: 13.5k, >10km: 11k. >120km giảm 10%. TRẢ VỀ số tiền.", 
        initCode: "int calcTaxi(float km) {\n    \n}", hiddenMain: "int main() { float k; if(scanf(\"%f\", &k)==1) printf(\"%d\", calcTaxi(k)); return 0; }",
        initCodeCpp: "int calcTaxi(float km) {\n    \n}", hiddenMainCpp: "int main() { float k; if(cin>>k) cout<<calcTaxi(k); return 0; }",
        tests: [{input:"1",expected:"15000"}, {input:"5",expected:"69000"}, {input:"10",expected:"136500"}, {input:"15",expected:"191500"}, {input:"2",expected:"28500"}], 
        hiddenTests: [{input:"3.5",expected:"48750"}, {input:"130",expected:"1310850"}] },

    // ==========================================
    // CHỦ ĐỀ 2: VÒNG LẶP (10 BÀI)
    // ==========================================
    loop_1: { category: "2. Vòng lặp", title: "Bài 1: In 1 đến N", desc: "In từ 1 đến N, cách nhau 1 khoảng trắng.", 
        initCode: "void print1ToN(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) print1ToN(n); return 0; }",
        initCodeCpp: "void print1ToN(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin>>n) print1ToN(n); return 0; }",
        tests: [{input:"5",expected:"1 2 3 4 5"}, {input:"1",expected:"1"}, {input:"3",expected:"1 2 3"}, {input:"4",expected:"1 2 3 4"}, {input:"6",expected:"1 2 3 4 5 6"}], 
        hiddenTests: [{input:"10",expected:"1 2 3 4 5 6 7 8 9 10"}, {input:"2",expected:"1 2"}] },
    
    loop_2: { category: "2. Vòng lặp", title: "Bài 2: Tổng 1 đến N", desc: "TRẢ VỀ tổng các số từ 1 đến N.", 
        initCode: "int sumToN(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printf(\"%d\", sumToN(n)); return 0; }",
        initCodeCpp: "int sumToN(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin>>n) cout<<sumToN(n); return 0; }",
        tests: [{input:"5",expected:"15"}, {input:"1",expected:"1"}, {input:"3",expected:"6"}, {input:"4",expected:"10"}, {input:"6",expected:"21"}], 
        hiddenTests: [{input:"10",expected:"55"}, {input:"100",expected:"5050"}] },
    
    loop_3: { category: "2. Vòng lặp", title: "Bài 3: Bảng cửu chương", desc: "In bảng cửu chương của N (N*1 đến N*10).", 
        initCode: "void printTable(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printTable(n); return 0; }",
        initCodeCpp: "void printTable(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin>>n) printTable(n); return 0; }",
        tests: [{input:"2",expected:"2 4 6 8 10 12 14 16 18 20"}, {input:"5",expected:"5 10 15 20 25 30 35 40 45 50"}, {input:"1",expected:"1 2 3 4 5 6 7 8 9 10"}, {input:"10",expected:"10 20 30 40 50 60 70 80 90 100"}, {input:"3",expected:"3 6 9 12 15 18 21 24 27 30"}], 
        hiddenTests: [{input:"7",expected:"7 14 21 28 35 42 49 56 63 70"}, {input:"9",expected:"9 18 27 36 45 54 63 72 81 90"}] },
    
    loop_4: { category: "2. Vòng lặp", title: "Bài 4: Đếm chữ số", desc: "TRẢ VỀ số lượng chữ số của N.", 
        initCode: "int countDigits(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printf(\"%d\", countDigits(n)); return 0; }",
        initCodeCpp: "int countDigits(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin>>n) cout<<countDigits(n); return 0; }",
        tests: [{input:"12345",expected:"5"}, {input:"0",expected:"1"}, {input:"9",expected:"1"}, {input:"9876",expected:"4"}, {input:"100",expected:"3"}], 
        hiddenTests: [{input:"100000",expected:"6"}, {input:"12",expected:"2"}] },
    
    loop_5: { category: "2. Vòng lặp", title: "Bài 5: Giai thừa N!", desc: "TRẢ VỀ giai thừa của N (long long).", 
        initCode: "long long factorial(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printf(\"%lld\", factorial(n)); return 0; }",
        initCodeCpp: "long long factorial(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin>>n) cout<<factorial(n); return 0; }",
        tests: [{input:"5",expected:"120"}, {input:"0",expected:"1"}, {input:"1",expected:"1"}, {input:"3",expected:"6"}, {input:"4",expected:"24"}], 
        hiddenTests: [{input:"6",expected:"720"}, {input:"10",expected:"3628800"}] },
    
    loop_6: { category: "2. Vòng lặp", title: "Bài 6: Dãy Fibonacci", desc: "In N số Fibo đầu tiên. F(1)=0, F(2)=1.", 
        initCode: "void printFibo(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printFibo(n); return 0; }",
        initCodeCpp: "void printFibo(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin>>n) printFibo(n); return 0; }",
        tests: [{input:"5",expected:"0 1 1 2 3"}, {input:"1",expected:"0"}, {input:"2",expected:"0 1"}, {input:"3",expected:"0 1 1"}, {input:"4",expected:"0 1 1 2"}], 
        hiddenTests: [{input:"7",expected:"0 1 1 2 3 5 8"}, {input:"10",expected:"0 1 1 2 3 5 8 13 21 34"}] },
    
    loop_7: { category: "2. Vòng lặp", title: "Bài 7: Số nguyên tố", desc: "TRẢ VỀ 1 nếu N là SNT, 0 nếu không.", 
        initCode: "int isPrime(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printf(\"%d\", isPrime(n)); return 0; }",
        initCodeCpp: "int isPrime(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin>>n) cout<<isPrime(n); return 0; }",
        tests: [{input:"7",expected:"1"}, {input:"10",expected:"0"}, {input:"2",expected:"1"}, {input:"1",expected:"0"}, {input:"4",expected:"0"}], 
        hiddenTests: [{input:"97",expected:"1"}, {input:"100",expected:"0"}] },
    
    loop_8: { category: "2. Vòng lặp", title: "Bài 8: UCLN và BCNN", desc: "In ra UCLN và BCNN của a và b.", 
        initCode: "void printGcdLcm(int a, int b) {\n    \n}", hiddenMain: "int main() { int a,b; if(scanf(\"%d %d\", &a,&b)==2) printGcdLcm(a,b); return 0; }",
        initCodeCpp: "void printGcdLcm(int a, int b) {\n    \n}", hiddenMainCpp: "int main() { int a,b; if(cin>>a>>b) printGcdLcm(a,b); return 0; }",
        tests: [{input:"12 18",expected:"6 36"}, {input:"5 7",expected:"1 35"}, {input:"10 10",expected:"10 10"}, {input:"15 20",expected:"5 60"}, {input:"3 9",expected:"3 9"}], 
        hiddenTests: [{input:"28 14",expected:"14 28"}, {input:"1 10",expected:"1 10"}] },
    
    loop_9: { category: "2. Vòng lặp", title: "Bài 9: Số hoàn thiện", desc: "TRẢ VỀ 1 nếu N là số hoàn thiện, 0 nếu không.", 
        initCode: "int isPerfect(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printf(\"%d\", isPerfect(n)); return 0; }",
        initCodeCpp: "int isPerfect(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin>>n) cout<<isPerfect(n); return 0; }",
        tests: [{input:"6",expected:"1"}, {input:"28",expected:"1"}, {input:"10",expected:"0"}, {input:"12",expected:"0"}, {input:"496",expected:"1"}], 
        hiddenTests: [{input:"8128",expected:"1"}, {input:"100",expected:"0"}] },
    
    loop_10: { category: "2. Vòng lặp", title: "Bài 10: Liệt kê SNT", desc: "In ra các số nguyên tố nhỏ hơn N.", 
        initCode: "void printPrimes(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printPrimes(n); return 0; }",
        initCodeCpp: "void printPrimes(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin>>n) printPrimes(n); return 0; }",
        tests: [{input:"10",expected:"2 3 5 7"}, {input:"3",expected:"2"}, {input:"2",expected:""}, {input:"15",expected:"2 3 5 7 11 13"}, {input:"5",expected:"2 3"}], 
        hiddenTests: [{input:"20",expected:"2 3 5 7 11 13 17 19"}, {input:"30",expected:"2 3 5 7 11 13 17 19 23 29"}] },

    // ==========================================
    // CHỦ ĐỀ 3: MẢNG 1 CHIỀU (10 BÀI)
    // ==========================================
    arr_1: { category: "3. Mảng 1 chiều", title: "Bài 1: In mảng", desc: "Hệ thống tự nạp mảng vào tham số. Bạn hãy in nó ra.", 
        initCode: "void printArray(int arr[], int n) {\n    \n}", hiddenMain: "int main(){ int n; if(scanf(\"%d\",&n)==1){ int a[100]; for(int i=0;i<n;i++) scanf(\"%d\",&a[i]); printArray(a,n); } return 0; }",
        initCodeCpp: "void printArray(vector<int>& arr) {\n    \n}", hiddenMainCpp: "int main(){ int n; if(cin>>n){ vector<int> a(n); for(int i=0;i<n;i++) cin>>a[i]; printArray(a); } return 0; }",
        tests: [{input:"3\n1 2 3",expected:"1 2 3"}, {input:"1\n5",expected:"5"}, {input:"2\n-1 -2",expected:"-1 -2"}, {input:"4\n0 0 0 0",expected:"0 0 0 0"}, {input:"5\n1 2 3 4 5",expected:"1 2 3 4 5"}], 
        hiddenTests: [{input:"2\n99 100",expected:"99 100"}, {input:"3\n7 8 9",expected:"7 8 9"}] },
    
    arr_2: { category: "3. Mảng 1 chiều", title: "Bài 2: Tổng mảng", desc: "TRẢ VỀ tổng các phần tử trong mảng.", 
        initCode: "int sumArray(int arr[], int n) {\n    \n}", hiddenMain: "int main(){ int n; if(scanf(\"%d\",&n)==1){ int a[100]; for(int i=0;i<n;i++) scanf(\"%d\",&a[i]); printf(\"%d\", sumArray(a,n)); } return 0; }",
        initCodeCpp: "int sumArray(vector<int>& arr) {\n    \n}", hiddenMainCpp: "int main(){ int n; if(cin>>n){ vector<int> a(n); for(int i=0;i<n;i++) cin>>a[i]; cout<<sumArray(a); } return 0; }",
        tests: [{input:"3\n1 2 3",expected:"6"}, {input:"4\n-1 1 -2 2",expected:"0"}, {input:"1\n5",expected:"5"}, {input:"2\n10 20",expected:"30"}, {input:"3\n0 0 0",expected:"0"}], 
        hiddenTests: [{input:"5\n1 1 1 1 1",expected:"5"}, {input:"3\n100 200 300",expected:"600"}] },
    
    arr_3: { category: "3. Mảng 1 chiều", title: "Bài 3: Đếm Chẵn Lẻ", desc: "In ra số lượng phần tử chẵn và lẻ.", 
        initCode: "void countEvenOdd(int arr[], int n) {\n    \n}", hiddenMain: "int main(){ int n; if(scanf(\"%d\",&n)==1){ int a[100]; for(int i=0;i<n;i++) scanf(\"%d\",&a[i]); countEvenOdd(a,n); } return 0; }",
        initCodeCpp: "void countEvenOdd(vector<int>& arr) {\n    \n}", hiddenMainCpp: "int main(){ int n; if(cin>>n){ vector<int> a(n); for(int i=0;i<n;i++) cin>>a[i]; countEvenOdd(a); } return 0; }",
        tests: [{input:"5\n1 2 3 4 5",expected:"2 3"}, {input:"3\n2 4 6",expected:"3 0"}, {input:"3\n1 3 5",expected:"0 3"}, {input:"1\n0",expected:"1 0"}, {input:"4\n-2 -4 1 3",expected:"2 2"}], 
        hiddenTests: [{input:"2\n0 1",expected:"1 1"}, {input:"4\n1 1 1 1",expected:"0 4"}] },
    
    arr_4: { category: "3. Mảng 1 chiều", title: "Bài 4: Max Min", desc: "In ra giá trị Max và Min của mảng.", 
        initCode: "void printMaxMinArr(int arr[], int n) {\n    \n}", hiddenMain: "int main(){ int n; if(scanf(\"%d\",&n)==1){ int a[100]; for(int i=0;i<n;i++) scanf(\"%d\",&a[i]); printMaxMinArr(a,n); } return 0; }",
        initCodeCpp: "void printMaxMinArr(vector<int>& arr) {\n    \n}", hiddenMainCpp: "int main(){ int n; if(cin>>n){ vector<int> a(n); for(int i=0;i<n;i++) cin>>a[i]; printMaxMinArr(a); } return 0; }",
        tests: [{input:"4\n1 9 2 8",expected:"9 1"}, {input:"3\n5 5 5",expected:"5 5"}, {input:"2\n-1 -5",expected:"-1 -5"}, {input:"1\n10",expected:"10 10"}, {input:"3\n1 2 3",expected:"3 1"}], 
        hiddenTests: [{input:"5\n10 20 30 40 50",expected:"50 10"}, {input:"3\n0 0 0",expected:"0 0"}] },
    
    arr_5: { category: "3. Mảng 1 chiều", title: "Bài 5: Tìm kiếm X", desc: "TRẢ VỀ vị trí đầu tiên của X. Không có trả về -1.", 
        initCode: "int findX(int arr[], int n, int x) {\n    \n}", hiddenMain: "int main(){ int n,x; if(scanf(\"%d %d\",&n,&x)==2){ int a[100]; for(int i=0;i<n;i++) scanf(\"%d\",&a[i]); printf(\"%d\", findX(a,n,x)); } return 0; }",
        initCodeCpp: "int findX(vector<int>& arr, int x) {\n    \n}", hiddenMainCpp: "int main(){ int n,x; if(cin>>n>>x){ vector<int> a(n); for(int i=0;i<n;i++) cin>>a[i]; cout<<findX(a,x); } return 0; }",
        tests: [{input:"5 3\n1 2 3 4 5",expected:"2"}, {input:"4 10\n1 2 3 4",expected:"-1"}, {input:"3 5\n5 5 5",expected:"0"}, {input:"1 0\n0",expected:"0"}, {input:"5 9\n1 3 5 7 9",expected:"4"}], 
        hiddenTests: [{input:"2 1\n2 3",expected:"-1"}, {input:"4 2\n2 2 2 2",expected:"0"}] },
    
    arr_6: { category: "3. Mảng 1 chiều", title: "Bài 6: Đảo ngược", desc: "Đảo ngược trực tiếp mảng. Hệ thống tự in.", 
        initCode: "void reverseArray(int arr[], int n) {\n    \n}", hiddenMain: "int main(){ int n; if(scanf(\"%d\",&n)==1){ int a[100]; for(int i=0;i<n;i++) scanf(\"%d\",&a[i]); reverseArray(a,n); for(int i=0;i<n;i++){printf(\"%d\",a[i]); if(i<n-1) printf(\" \");} } return 0; }",
        initCodeCpp: "void reverseArray(vector<int>& arr) {\n    \n}", hiddenMainCpp: "int main(){ int n; if(cin>>n){ vector<int> a(n); for(int i=0;i<n;i++) cin>>a[i]; reverseArray(a); for(int i=0;i<n;i++){cout<<a[i]; if(i<n-1) cout<<\" \";} } return 0; }",
        tests: [{input:"3\n1 2 3",expected:"3 2 1"}, {input:"1\n5",expected:"5"}, {input:"4\n1 2 2 1",expected:"1 2 2 1"}, {input:"2\n-1 0",expected:"0 -1"}, {input:"5\n10 20 30 40 50",expected:"50 40 30 20 10"}], 
        hiddenTests: [{input:"3\n0 1 0",expected:"0 1 0"}, {input:"4\n4 3 2 1",expected:"1 2 3 4"}] },
    
    arr_7: { category: "3. Mảng 1 chiều", title: "Bài 7: Tổng SNT trong mảng", desc: "TRẢ VỀ tổng các số nguyên tố trong mảng.", 
        initCode: "int sumPrimesInArray(int arr[], int n) {\n    \n}", hiddenMain: "int main(){ int n; if(scanf(\"%d\",&n)==1){ int a[100]; for(int i=0;i<n;i++) scanf(\"%d\",&a[i]); printf(\"%d\", sumPrimesInArray(a,n)); } return 0; }",
        initCodeCpp: "int sumPrimesInArray(vector<int>& arr) {\n    \n}", hiddenMainCpp: "int main(){ int n; if(cin>>n){ vector<int> a(n); for(int i=0;i<n;i++) cin>>a[i]; cout<<sumPrimesInArray(a); } return 0; }",
        tests: [{input:"4\n1 2 3 4",expected:"5"}, {input:"3\n4 6 8",expected:"0"}, {input:"3\n2 3 5",expected:"10"}, {input:"1\n7",expected:"7"}, {input:"5\n10 11 12 13 14",expected:"24"}], 
        hiddenTests: [{input:"4\n1 0 -5 4",expected:"0"}, {input:"3\n2 2 2",expected:"6"}] },
    
    arr_8: { category: "3. Mảng 1 chiều", title: "Bài 8: Sắp xếp tăng", desc: "Sắp xếp mảng tăng dần. Hệ thống tự in.", 
        initCode: "void sortArray(int arr[], int n) {\n    \n}", hiddenMain: "int main(){ int n; if(scanf(\"%d\",&n)==1){ int a[100]; for(int i=0;i<n;i++) scanf(\"%d\",&a[i]); sortArray(a,n); for(int i=0;i<n;i++){printf(\"%d\",a[i]); if(i<n-1) printf(\" \");} } return 0; }",
        initCodeCpp: "void sortArray(vector<int>& arr) {\n    \n}", hiddenMainCpp: "int main(){ int n; if(cin>>n){ vector<int> a(n); for(int i=0;i<n;i++) cin>>a[i]; sortArray(a); for(int i=0;i<n;i++){cout<<a[i]; if(i<n-1) cout<<\" \";} } return 0; }",
        tests: [{input:"5\n5 1 4 2 8",expected:"1 2 4 5 8"}, {input:"3\n3 3 3",expected:"3 3 3"}, {input:"4\n4 3 2 1",expected:"1 2 3 4"}, {input:"2\n-1 -5",expected:"-5 -1"}, {input:"5\n10 0 5 8 2",expected:"0 2 5 8 10"}], 
        hiddenTests: [{input:"1\n9",expected:"9"}, {input:"4\n2 2 1 1",expected:"1 1 2 2"}] },
    
    arr_9: { category: "3. Mảng 1 chiều", title: "Bài 9: Xóa phần tử", desc: "TRẢ VỀ mảng/kích thước mới sau khi xóa ở vị trí K (0-based).", 
        initCode: "int deleteAt(int arr[], int n, int k) {\n    return n;\n}", hiddenMain: "int main(){ int n,k; if(scanf(\"%d %d\",&n,&k)==2){ int a[100]; for(int i=0;i<n;i++) scanf(\"%d\",&a[i]); int newN = deleteAt(a,n,k); for(int i=0;i<newN;i++){printf(\"%d\",a[i]); if(i<newN-1) printf(\" \");} } return 0; }",
        initCodeCpp: "vector<int> deleteAt(vector<int> arr, int k) {\n    return arr;\n}", hiddenMainCpp: "int main(){ int n,k; if(cin>>n>>k){ vector<int> a(n); for(int i=0;i<n;i++) cin>>a[i]; vector<int> res = deleteAt(a,k); for(int i=0;i<res.size();i++){cout<<res[i]; if(i<res.size()-1) cout<<\" \";} } return 0; }",
        tests: [{input:"5 2\n1 2 3 4 5",expected:"1 2 4 5"}, {input:"3 0\n1 2 3",expected:"2 3"}, {input:"4 3\n1 2 3 4",expected:"1 2 3"}, {input:"2 1\n10 20",expected:"10"}, {input:"5 4\n1 1 1 1 2",expected:"1 1 1 1"}], 
        hiddenTests: [{input:"3 1\n5 10 15",expected:"5 15"}, {input:"2 0\n1 2",expected:"2"}] },
    
    arr_10: { category: "3. Mảng 1 chiều", title: "Bài 10: Chèn X vào mảng tăng", desc: "Mảng đang tăng dần, chèn X sao cho vẫn tăng.", 
        initCode: "int insertSorted(int arr[], int n, int x) {\n    return n;\n}", hiddenMain: "int main(){ int n,x; if(scanf(\"%d %d\",&n,&x)==2){ int a[100]; for(int i=0;i<n;i++) scanf(\"%d\",&a[i]); int newN = insertSorted(a,n,x); for(int i=0;i<newN;i++){printf(\"%d\",a[i]); if(i<newN-1) printf(\" \");} } return 0; }",
        initCodeCpp: "vector<int> insertSorted(vector<int> arr, int x) {\n    return arr;\n}", hiddenMainCpp: "int main(){ int n,x; if(cin>>n>>x){ vector<int> a(n); for(int i=0;i<n;i++) cin>>a[i]; vector<int> res = insertSorted(a,x); for(int i=0;i<res.size();i++){cout<<res[i]; if(i<res.size()-1) cout<<\" \";} } return 0; }",
        tests: [{input:"4 3\n1 2 4 5",expected:"1 2 3 4 5"}, {input:"3 0\n1 2 3",expected:"0 1 2 3"}, {input:"3 10\n1 2 3",expected:"1 2 3 10"}, {input:"1 5\n10",expected:"5 10"}, {input:"5 5\n1 3 5 7 9",expected:"1 3 5 5 7 9"}], 
        hiddenTests: [{input:"2 -1\n0 1",expected:"-1 0 1"}, {input:"3 2\n2 2 2",expected:"2 2 2 2"}] },

    // ==========================================
    // CHỦ ĐỀ 4: MẢNG 2 CHIỀU (10 BÀI)
    // ==========================================
    mat_1: { category: "4. Mảng 2 chiều (Ma trận)", title: "Bài 1: In Ma trận", desc: "In ma trận M dòng N cột ra màn hình.", 
        initCode: "void printMatrix(int m, int n, int mat[100][100]) {\n    \n}", hiddenMain: "int main(){ int m,n; if(scanf(\"%d %d\",&m,&n)==2){ int mat[100][100]; for(int i=0;i<m;i++) for(int j=0;j<n;j++) scanf(\"%d\",&mat[i][j]); printMatrix(m,n,mat); } return 0; }",
        initCodeCpp: "void printMatrix(vector<vector<int>>& mat) {\n    \n}", hiddenMainCpp: "int main(){ int m,n; if(cin>>m>>n){ vector<vector<int>> mat(m, vector<int>(n)); for(int i=0;i<m;i++) for(int j=0;j<n;j++) cin>>mat[i][j]; printMatrix(mat); } return 0; }",
        tests: [{input:"2 2\n1 2\n3 4",expected:"1 2\n3 4"}, {input:"1 3\n1 2 3",expected:"1 2 3"}, {input:"2 1\n5\n6",expected:"5\n6"}, {input:"1 1\n0",expected:"0"}, {input:"2 3\n1 1 1\n2 2 2",expected:"1 1 1\n2 2 2"}], 
        hiddenTests: [{input:"3 2\n1 2\n3 4\n5 6",expected:"1 2\n3 4\n5 6"}, {input:"2 2\n0 0\n0 0",expected:"0 0\n0 0"}] },
    
    mat_2: { category: "4. Mảng 2 chiều (Ma trận)", title: "Bài 2: Tổng Ma trận", desc: "TRẢ VỀ tổng các phần tử của ma trận.", 
        initCode: "int sumMatrix(int m, int n, int mat[100][100]) {\n    \n}", hiddenMain: "int main(){ int m,n; if(scanf(\"%d %d\",&m,&n)==2){ int mat[100][100]; for(int i=0;i<m;i++) for(int j=0;j<n;j++) scanf(\"%d\",&mat[i][j]); printf(\"%d\", sumMatrix(m,n,mat)); } return 0; }",
        initCodeCpp: "int sumMatrix(vector<vector<int>>& mat) {\n    \n}", hiddenMainCpp: "int main(){ int m,n; if(cin>>m>>n){ vector<vector<int>> mat(m, vector<int>(n)); for(int i=0;i<m;i++) for(int j=0;j<n;j++) cin>>mat[i][j]; cout<<sumMatrix(mat); } return 0; }",
        tests: [{input:"2 2\n1 2\n3 4",expected:"10"}, {input:"1 3\n1 1 1",expected:"3"}, {input:"2 2\n-1 1\n-2 2",expected:"0"}, {input:"1 1\n5",expected:"5"}, {input:"3 3\n1 2 3 4 5 6 7 8 9",expected:"45"}], 
        hiddenTests: [{input:"2 2\n0 0\n0 0",expected:"0"}, {input:"2 3\n10 10 10\n10 10 10",expected:"60"}] },
    
    mat_3: { category: "4. Mảng 2 chiều (Ma trận)", title: "Bài 3: Đếm số dương", desc: "TRẢ VỀ số lượng phần tử > 0.", 
        initCode: "int countPositives(int m, int n, int mat[100][100]) {\n    \n}", hiddenMain: "int main(){ int m,n; if(scanf(\"%d %d\",&m,&n)==2){ int mat[100][100]; for(int i=0;i<m;i++) for(int j=0;j<n;j++) scanf(\"%d\",&mat[i][j]); printf(\"%d\", countPositives(m,n,mat)); } return 0; }",
        initCodeCpp: "int countPositives(vector<vector<int>>& mat) {\n    \n}", hiddenMainCpp: "int main(){ int m,n; if(cin>>m>>n){ vector<vector<int>> mat(m, vector<int>(n)); for(int i=0;i<m;i++) for(int j=0;j<n;j++) cin>>mat[i][j]; cout<<countPositives(mat); } return 0; }",
        tests: [{input:"2 2\n-1 2\n3 -4",expected:"2"}, {input:"2 2\n0 0\n0 0",expected:"0"}, {input:"1 3\n1 2 3",expected:"3"}, {input:"2 1\n-5\n-6",expected:"0"}, {input:"3 3\n1 -1 1 -1 1 -1 1 -1 1",expected:"5"}], 
        hiddenTests: [{input:"1 1\n10",expected:"1"}, {input:"1 3\n-1 -2 -3",expected:"0"}] },
    
    mat_4: { category: "4. Mảng 2 chiều (Ma trận)", title: "Bài 4: Tổng đường chéo", desc: "Ma trận vuông n x n. In ra tổng chéo chính và chéo phụ.", 
        initCode: "void sumDiagonals(int n, int mat[100][100]) {\n    \n}", hiddenMain: "int main(){ int n; if(scanf(\"%d\",&n)==1){ int mat[100][100]; for(int i=0;i<n;i++) for(int j=0;j<n;j++) scanf(\"%d\",&mat[i][j]); sumDiagonals(n, mat); } return 0; }",
        initCodeCpp: "void sumDiagonals(vector<vector<int>>& mat) {\n    \n}", hiddenMainCpp: "int main(){ int n; if(cin>>n){ vector<vector<int>> mat(n, vector<int>(n)); for(int i=0;i<n;i++) for(int j=0;j<n;j++) cin>>mat[i][j]; sumDiagonals(mat); } return 0; }",
        tests: [{input:"2\n1 2\n3 4",expected:"5 5"}, {input:"3\n1 2 3\n4 5 6\n7 8 9",expected:"15 15"}, {input:"1\n5",expected:"5 5"}, {input:"2\n0 0\n0 0",expected:"0 0"}, {input:"3\n1 0 1\n0 1 0\n1 0 1",expected:"3 3"}], 
        hiddenTests: [{input:"2\n10 20\n30 40",expected:"50 50"}, {input:"3\n0 1 0\n1 0 1\n0 1 0",expected:"0 0"}] },
    
    mat_5: { category: "4. Mảng 2 chiều (Ma trận)", title: "Bài 5: Max từng dòng", desc: "Mỗi dòng in ra số lớn nhất của dòng đó.", 
        initCode: "void maxPerRow(int m, int n, int mat[100][100]) {\n    \n}", hiddenMain: "int main(){ int m,n; if(scanf(\"%d %d\",&m,&n)==2){ int mat[100][100]; for(int i=0;i<m;i++) for(int j=0;j<n;j++) scanf(\"%d\",&mat[i][j]); maxPerRow(m,n,mat); } return 0; }",
        initCodeCpp: "void maxPerRow(vector<vector<int>>& mat) {\n    \n}", hiddenMainCpp: "int main(){ int m,n; if(cin>>m>>n){ vector<vector<int>> mat(m, vector<int>(n)); for(int i=0;i<m;i++) for(int j=0;j<n;j++) cin>>mat[i][j]; maxPerRow(mat); } return 0; }",
        tests: [{input:"2 3\n1 5 2\n8 3 9",expected:"5\n9"}, {input:"2 2\n1 1\n2 2",expected:"1\n2"}, {input:"1 4\n-1 -5 -2 -3",expected:"-1"}, {input:"3 1\n1\n2\n3",expected:"1\n2\n3"}, {input:"2 2\n100 0\n0 100",expected:"100\n100"}], 
        hiddenTests: [{input:"3 3\n1 2 3\n6 5 4\n7 8 9",expected:"3\n6\n9"}, {input:"2 2\n0 0\n0 0",expected:"0\n0"}] },
    
    mat_6: { category: "4. Mảng 2 chiều (Ma trận)", title: "Bài 6: Cộng ma trận", desc: "Nhận 2 ma trận A, B. In ra ma trận tổng.", 
        initCode: "void addMatrices(int m, int n, int a[100][100], int b[100][100]) {\n    \n}", hiddenMain: "int main(){ int m,n; if(scanf(\"%d %d\",&m,&n)==2){ int a[100][100], b[100][100]; for(int i=0;i<m;i++) for(int j=0;j<n;j++) scanf(\"%d\",&a[i][j]); for(int i=0;i<m;i++) for(int j=0;j<n;j++) scanf(\"%d\",&b[i][j]); addMatrices(m,n,a,b); } return 0; }",
        initCodeCpp: "void addMatrices(vector<vector<int>>& a, vector<vector<int>>& b) {\n    \n}", hiddenMainCpp: "int main(){ int m,n; if(cin>>m>>n){ vector<vector<int>> a(m, vector<int>(n)), b(m, vector<int>(n)); for(int i=0;i<m;i++) for(int j=0;j<n;j++) cin>>a[i][j]; for(int i=0;i<m;i++) for(int j=0;j<n;j++) cin>>b[i][j]; addMatrices(a,b); } return 0; }",
        tests: [{input:"2 2\n1 2\n3 4\n1 1\n1 1",expected:"2 3\n4 5"}, {input:"1 2\n1 2\n3 4",expected:"4 6"}, {input:"2 1\n1\n2\n-1\n-2",expected:"0\n0"}, {input:"1 1\n5\n10",expected:"15"}, {input:"2 2\n0 0\n0 0\n1 2\n3 4",expected:"1 2\n3 4"}], 
        hiddenTests: [{input:"2 2\n10 20\n30 40\n-10 -20\n-30 -40",expected:"0 0\n0 0"}, {input:"1 1\n0\n0",expected:"0"}] },
    
    mat_7: { category: "4. Mảng 2 chiều (Ma trận)", title: "Bài 7: Chuyển vị", desc: "Đổi dòng thành cột và in ra.", 
        initCode: "void transpose(int m, int n, int mat[100][100]) {\n    \n}", hiddenMain: "int main(){ int m,n; if(scanf(\"%d %d\",&m,&n)==2){ int mat[100][100]; for(int i=0;i<m;i++) for(int j=0;j<n;j++) scanf(\"%d\",&mat[i][j]); transpose(m,n,mat); } return 0; }",
        initCodeCpp: "void transpose(vector<vector<int>>& mat) {\n    \n}", hiddenMainCpp: "int main(){ int m,n; if(cin>>m>>n){ vector<vector<int>> mat(m, vector<int>(n)); for(int i=0;i<m;i++) for(int j=0;j<n;j++) cin>>mat[i][j]; transpose(mat); } return 0; }",
        tests: [{input:"2 3\n1 2 3\n4 5 6",expected:"1 4\n2 5\n3 6"}, {input:"2 2\n1 2\n3 4",expected:"1 3\n2 4"}, {input:"1 3\n1 2 3",expected:"1\n2\n3"}, {input:"3 1\n1\n2\n3",expected:"1 2 3"}, {input:"3 3\n1 2 3\n4 5 6\n7 8 9",expected:"1 4 7\n2 5 8\n3 6 9"}], 
        hiddenTests: [{input:"1 1\n5",expected:"5"}, {input:"2 2\n0 0\n0 0",expected:"0 0\n0 0"}] },
    
    mat_8: { category: "4. Mảng 2 chiều (Ma trận)", title: "Bài 8: Nhân ma trận", desc: "Nhân A (M x K) với B (K x N). In ma trận tích.", 
        initCode: "void multiplyMatrices(int m, int k, int n, int a[100][100], int b[100][100]) {\n    \n}", hiddenMain: "int main(){ int m,k,n; if(scanf(\"%d %d %d\",&m,&k,&n)==3){ int a[100][100], b[100][100]; for(int i=0;i<m;i++) for(int j=0;j<k;j++) scanf(\"%d\",&a[i][j]); for(int i=0;i<k;i++) for(int j=0;j<n;j++) scanf(\"%d\",&b[i][j]); multiplyMatrices(m,k,n,a,b); } return 0; }",
        initCodeCpp: "void multiplyMatrices(vector<vector<int>>& a, vector<vector<int>>& b) {\n    \n}", hiddenMainCpp: "int main(){ int m,k,n; if(cin>>m>>k>>n){ vector<vector<int>> a(m, vector<int>(k)), b(k, vector<int>(n)); for(int i=0;i<m;i++) for(int j=0;j<k;j++) cin>>a[i][j]; for(int i=0;i<k;i++) for(int j=0;j<n;j++) cin>>b[i][j]; multiplyMatrices(a,b); } return 0; }",
        tests: [{input:"2 2 2\n1 2\n3 4\n2 0\n1 2",expected:"4 4\n10 8"}, {input:"1 2 1\n1 2\n3\n4",expected:"11"}, {input:"2 1 2\n1\n2\n3 4",expected:"3 4\n6 8"}, {input:"2 2 2\n1 0\n0 1\n5 6\n7 8",expected:"5 6\n7 8"}, {input:"1 3 1\n1 1 1\n2\n2\n2",expected:"6"}], 
        hiddenTests: [{input:"2 3 2\n1 2 3\n4 5 6\n1 2\n3 4\n5 6",expected:"22 28\n49 64"}, {input:"1 1 1\n5\n5",expected:"25"}] },
    
    mat_9: { category: "4. Mảng 2 chiều (Ma trận)", title: "Bài 9: Ma trận đơn vị", desc: "TRẢ VỀ 1 nếu là ma trận đơn vị, 0 nếu không.", 
        initCode: "int isIdentity(int n, int mat[100][100]) {\n    \n}", hiddenMain: "int main(){ int n; if(scanf(\"%d\",&n)==1){ int mat[100][100]; for(int i=0;i<n;i++) for(int j=0;j<n;j++) scanf(\"%d\",&mat[i][j]); printf(\"%d\", isIdentity(n, mat)); } return 0; }",
        initCodeCpp: "int isIdentity(vector<vector<int>>& mat) {\n    \n}", hiddenMainCpp: "int main(){ int n; if(cin>>n){ vector<vector<int>> mat(n, vector<int>(n)); for(int i=0;i<n;i++) for(int j=0;j<n;j++) cin>>mat[i][j]; cout<<isIdentity(mat); } return 0; }",
        tests: [{input:"2\n1 0\n0 1",expected:"1"}, {input:"2\n1 1\n0 1",expected:"0"}, {input:"3\n1 0 0\n0 1 0\n0 0 1",expected:"1"}, {input:"1\n1",expected:"1"}, {input:"3\n1 0 0\n0 1 0\n0 0 0",expected:"0"}], 
        hiddenTests: [{input:"2\n0 1\n1 0",expected:"0"}, {input:"3\n0 0 1\n0 1 0\n1 0 0",expected:"0"}] },
    
    mat_10: { category: "4. Mảng 2 chiều (Ma trận)", title: "Bài 10: Ma trận toàn 0", desc: "TRẢ VỀ 1 nếu mọi phần tử đều = 0, ngược lại 0.", 
        initCode: "int isZeroMatrix(int m, int n, int mat[100][100]) {\n    \n}", hiddenMain: "int main(){ int m,n; if(scanf(\"%d %d\",&m,&n)==2){ int mat[100][100]; for(int i=0;i<m;i++) for(int j=0;j<n;j++) scanf(\"%d\",&mat[i][j]); printf(\"%d\", isZeroMatrix(m,n,mat)); } return 0; }",
        initCodeCpp: "int isZeroMatrix(vector<vector<int>>& mat) {\n    \n}", hiddenMainCpp: "int main(){ int m,n; if(cin>>m>>n){ vector<vector<int>> mat(m, vector<int>(n)); for(int i=0;i<m;i++) for(int j=0;j<n;j++) cin>>mat[i][j]; cout<<isZeroMatrix(mat); } return 0; }",
        tests: [{input:"2 2\n0 0\n0 0",expected:"1"}, {input:"2 2\n0 1\n0 0",expected:"0"}, {input:"1 3\n0 0 0",expected:"1"}, {input:"3 1\n0\n0\n1",expected:"0"}, {input:"2 3\n0 0 0\n0 0 0",expected:"1"}], 
        hiddenTests: [{input:"1 1\n0",expected:"1"}, {input:"2 2\n1 0\n0 1",expected:"0"}] },

    // ==========================================
    // CHỦ ĐỀ 5: TẠO HÀM (CÁC BÀI THUẬT TOÁN)
    // ==========================================
    func_1: { category: "5. Tạo hàm (Functions)", title: "Bài 1: Tính tổng 2 số", desc: "Hàm sum2(int a, int b) TRẢ VỀ tổng a + b.", 
        initCode: "int sum2(int a, int b) {\n    \n}", hiddenMain: "int main() { int a, b; if(scanf(\"%d %d\", &a, &b)==2) printf(\"%d\", sum2(a,b)); return 0; }",
        initCodeCpp: "int sum2(int a, int b) {\n    \n}", hiddenMainCpp: "int main() { int a, b; if(cin >> a >> b) cout << sum2(a,b); return 0; }",
        tests: [{input:"5 7",expected:"12"}, {input:"-1 1",expected:"0"}, {input:"0 0",expected:"0"}, {input:"10 20",expected:"30"}, {input:"100 200",expected:"300"}], 
        hiddenTests: [{input:"-5 -10",expected:"-15"}, {input:"99 1",expected:"100"}] },
    
    func_2: { category: "5. Tạo hàm (Functions)", title: "Bài 2: Tính bình phương", desc: "Hàm square(double n) TRẢ VỀ n^2 (Hệ thống in 2 số thập phân).", 
        initCode: "double square(double n) {\n    \n}", hiddenMain: "int main() { double n; if(scanf(\"%lf\", &n)==1) printf(\"%.2lf\", square(n)); return 0; }",
        initCodeCpp: "double square(double n) {\n    \n}", hiddenMainCpp: "int main() { double n; if(cin >> n) printf(\"%.2lf\", square(n)); return 0; }",
        tests: [{input:"3",expected:"9.00"}, {input:"0",expected:"0.00"}, {input:"-2",expected:"4.00"}, {input:"1.5",expected:"2.25"}, {input:"10",expected:"100.00"}], 
        hiddenTests: [{input:"2.5",expected:"6.25"}, {input:"-1.1",expected:"1.21"}] },
    
    func_3: { category: "5. Tạo hàm (Functions)", title: "Bài 3: C to F", desc: "TRẢ VỀ độ F từ độ C. F = (C * 9/5) + 32.", 
        initCode: "double cToF(double c) {\n    \n}", hiddenMain: "int main() { double n; if(scanf(\"%lf\", &n)==1) printf(\"%.2lf\", cToF(n)); return 0; }",
        initCodeCpp: "double cToF(double c) {\n    \n}", hiddenMainCpp: "int main() { double n; if(cin >> n) printf(\"%.2lf\", cToF(n)); return 0; }",
        tests: [{input:"0",expected:"32.00"}, {input:"100",expected:"212.00"}, {input:"37",expected:"98.60"}, {input:"-40",expected:"-40.00"}, {input:"25",expected:"77.00"}], 
        hiddenTests: [{input:"10",expected:"50.00"}, {input:"-10",expected:"14.00"}] },
    
    func_4: { category: "5. Tạo hàm (Functions)", title: "Bài 4: Đếm nguyên âm", desc: "Chuỗi ký tự. TRẢ VỀ số nguyên âm a, e, i, o, u.", 
        initCode: "int countVowels(char* s) {\n    \n}", hiddenMain: "int main() { char s[1000]; if(scanf(\"%s\", s)==1) printf(\"%d\", countVowels(s)); return 0; }",
        initCodeCpp: "int countVowels(string s) {\n    \n}", hiddenMainCpp: "int main() { string s; if(cin >> s) cout << countVowels(s); return 0; }",
        tests: [{input:"hello",expected:"2"}, {input:"apple",expected:"2"}, {input:"sky",expected:"0"}, {input:"bcd",expected:"0"}, {input:"education",expected:"5"}], 
        hiddenTests: [{input:"aeiou",expected:"5"}, {input:"HELLO",expected:"0"}] }, // Assume lowercase count based on prompt, but you can adjust logic.
    
    func_5: { category: "5. Tạo hàm (Functions)", title: "Bài 5: Rút gọn phân số", desc: "In ra Tử/Mẫu sau khi rút gọn.", 
        initCode: "void simplifyFrac(int tu, int mau) {\n    \n}", hiddenMain: "int main() { int a, b; if(scanf(\"%d %d\", &a, &b)==2) simplifyFrac(a,b); return 0; }",
        initCodeCpp: "void simplifyFrac(int tu, int mau) {\n    \n}", hiddenMainCpp: "int main() { int a, b; if(cin >> a >> b) simplifyFrac(a,b); return 0; }",
        tests: [{input:"10 15",expected:"2/3"}, {input:"4 8",expected:"1/2"}, {input:"7 3",expected:"7/3"}, {input:"100 10",expected:"10/1"}, {input:"2 4",expected:"1/2"}], 
        hiddenTests: [{input:"9 12",expected:"3/4"}, {input:"5 5",expected:"1/1"}] },
    
    func_6: { category: "5. Tạo hàm (Functions)", title: "Bài 6: Hoán vị (Con trỏ)", desc: "Trong C: void swap(int* a, int* b). Trong C++: void swap(int& a, int& b). Hệ thống tự in.", 
        initCode: "void swapVal(int* a, int* b) {\n    \n}", hiddenMain: "int main() { int a, b; if(scanf(\"%d %d\", &a, &b)==2) { swapVal(&a, &b); printf(\"%d %d\", a, b); } return 0; }",
        initCodeCpp: "void swapVal(int& a, int& b) {\n    \n}", hiddenMainCpp: "int main() { int a, b; if(cin >> a >> b) { swapVal(a, b); cout << a << \" \" << b; } return 0; }",
        tests: [{input:"5 9",expected:"9 5"}, {input:"1 1",expected:"1 1"}, {input:"-2 3",expected:"3 -2"}, {input:"0 10",expected:"10 0"}, {input:"99 100",expected:"100 99"}], 
        hiddenTests: [{input:"7 -7",expected:"-7 7"}, {input:"10 20",expected:"20 10"}] },
    
    func_7: { category: "5. Tạo hàm (Functions)", title: "Bài 7: Kiểm tra chữ Hoa", desc: "TRẢ VỀ 1 nếu ký tự đầu chuỗi là in hoa, ngược lại 0.", 
        initCode: "int isUpper(char* s) {\n    \n}", hiddenMain: "int main() { char s[1000]; if(scanf(\"%s\", s)==1) printf(\"%d\", isUpper(s)); return 0; }",
        initCodeCpp: "int isUpper(string s) {\n    \n}", hiddenMainCpp: "int main() { string s; if(cin >> s) cout << isUpper(s); return 0; }",
        tests: [{input:"Apple",expected:"1"}, {input:"banana",expected:"0"}, {input:"Code",expected:"1"}, {input:"cOde",expected:"0"}, {input:"HELLO",expected:"1"}], 
        hiddenTests: [{input:"z",expected:"0"}, {input:"Zebra",expected:"1"}] },
    
    func_8: { category: "5. Tạo hàm (Functions)", title: "Bài 8: Độ dài chuỗi", desc: "TRẢ VỀ chiều dài chuỗi s (Không dùng strlen/length).", 
        initCode: "int myStrLen(char* s) {\n    \n}", hiddenMain: "int main() { char s[1000]; if(scanf(\"%s\", s)==1) printf(\"%d\", myStrLen(s)); return 0; }",
        initCodeCpp: "int myStrLen(string s) {\n    \n}", hiddenMainCpp: "int main() { string s; if(cin >> s) cout << myStrLen(s); return 0; }",
        tests: [{input:"Code",expected:"4"}, {input:"C",expected:"1"}, {input:"Apple",expected:"5"}, {input:"Programming",expected:"11"}, {input:"a",expected:"1"}], 
        hiddenTests: [{input:"hello",expected:"5"}, {input:"WORLD",expected:"5"}] },
    
    func_9: { category: "5. Tạo hàm (Functions)", title: "Bài 9: Chuỗi đối xứng", desc: "TRẢ VỀ 1 nếu đối xứng, 0 nếu không.", 
        initCode: "int isPalindrome(char* s) {\n    \n}", hiddenMain: "int main() { char s[1000]; if(scanf(\"%s\", s)==1) printf(\"%d\", isPalindrome(s)); return 0; }",
        initCodeCpp: "int isPalindrome(string s) {\n    \n}", hiddenMainCpp: "int main() { string s; if(cin >> s) cout << isPalindrome(s); return 0; }",
        tests: [{input:"madam",expected:"1"}, {input:"hello",expected:"0"}, {input:"a",expected:"1"}, {input:"abcba",expected:"1"}, {input:"algorithm",expected:"0"}], 
        hiddenTests: [{input:"abba",expected:"1"}, {input:"noon",expected:"1"}] },
    
    func_10: { category: "5. Tạo hàm (Functions)", title: "Bài 10: Máy tính (+ - * /)", desc: "Char op, int a, int b. In kết quả. / chia lấy phần nguyên.", 
        initCode: "void calculator(char op, int a, int b) {\n    \n}", hiddenMain: "int main() { char op; int a, b; if(scanf(\" %c %d %d\", &op, &a, &b)==3) calculator(op, a, b); return 0; }",
        initCodeCpp: "void calculator(char op, int a, int b) {\n    \n}", hiddenMainCpp: "int main() { char op; int a, b; if(cin >> op >> a >> b) calculator(op, a, b); return 0; }",
        tests: [{input:"+ 5 7",expected:"12"}, {input:"- 10 3",expected:"7"}, {input:"* 4 5",expected:"20"}, {input:"/ 10 2",expected:"5"}, {input:"/ 10 3",expected:"3"}], 
        hiddenTests: [{input:"+ 100 200",expected:"300"}, {input:"- 5 10",expected:"-5"}] },

    // ==========================================
    // CHỦ ĐỀ 6: KỸ THUẬT ĐỆ QUY (10 BÀI)
    // ==========================================
    rec_1: { category: "6. Kỹ thuật đệ quy (Recursion)", title: "Bài 1: Tổng 1 đến N (Đệ quy)", desc: "Dùng đệ quy tính tổng 1 đến N. TRẢ VỀ kết quả.", 
        initCode: "int sumRec(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printf(\"%d\", sumRec(n)); return 0; }",
        initCodeCpp: "int sumRec(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin >> n) cout << sumRec(n); return 0; }",
        tests: [{input:"5",expected:"15"}, {input:"1",expected:"1"}, {input:"3",expected:"6"}, {input:"10",expected:"55"}, {input:"100",expected:"5050"}], 
        hiddenTests: [{input:"20",expected:"210"}, {input:"4",expected:"10"}] },
    
    rec_2: { category: "6. Kỹ thuật đệ quy (Recursion)", title: "Bài 2: Giai thừa (Đệ quy)", desc: "Dùng đệ quy tính N! (long long).", 
        initCode: "long long factRec(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printf(\"%lld\", factRec(n)); return 0; }",
        initCodeCpp: "long long factRec(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin >> n) cout << factRec(n); return 0; }",
        tests: [{input:"5",expected:"120"}, {input:"0",expected:"1"}, {input:"3",expected:"6"}, {input:"6",expected:"720"}, {input:"1",expected:"1"}], 
        hiddenTests: [{input:"10",expected:"3628800"}, {input:"4",expected:"24"}] },
    
    rec_3: { category: "6. Kỹ thuật đệ quy (Recursion)", title: "Bài 3: Đếm chữ số (Đệ quy)", desc: "Dùng đệ quy đếm chữ số.", 
        initCode: "int countDigRec(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printf(\"%d\", countDigRec(n)); return 0; }",
        initCodeCpp: "int countDigRec(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin >> n) cout << countDigRec(n); return 0; }",
        tests: [{input:"1234",expected:"4"}, {input:"5",expected:"1"}, {input:"9999",expected:"4"}, {input:"100000",expected:"6"}, {input:"12345678",expected:"8"}], 
        hiddenTests: [{input:"0",expected:"1"}, {input:"10",expected:"2"}] },
    
    rec_4: { category: "6. Kỹ thuật đệ quy (Recursion)", title: "Bài 4: Fibo thứ N (Đệ quy)", desc: "TRẢ VỀ số Fibonacci thứ N. F(1)=0, F(2)=1.", 
        initCode: "int fiboRec(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printf(\"%d\", fiboRec(n)); return 0; }",
        initCodeCpp: "int fiboRec(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin >> n) cout << fiboRec(n); return 0; }",
        tests: [{input:"5",expected:"3"}, {input:"1",expected:"0"}, {input:"2",expected:"1"}, {input:"6",expected:"5"}, {input:"10",expected:"34"}], 
        hiddenTests: [{input:"7",expected:"8"}, {input:"3",expected:"1"}] },
    
    rec_5: { category: "6. Kỹ thuật đệ quy (Recursion)", title: "Bài 5: Pow x^y (Đệ quy)", desc: "Tính x lũy thừa y bằng đệ quy.", 
        initCode: "long long powRec(int x, int y) {\n    \n}", hiddenMain: "int main() { int x, y; if(scanf(\"%d %d\", &x, &y)==2) printf(\"%lld\", powRec(x,y)); return 0; }",
        initCodeCpp: "long long powRec(int x, int y) {\n    \n}", hiddenMainCpp: "int main() { int x, y; if(cin >> x >> y) cout << powRec(x,y); return 0; }",
        tests: [{input:"2 3",expected:"8"}, {input:"5 0",expected:"1"}, {input:"3 2",expected:"9"}, {input:"10 3",expected:"1000"}, {input:"2 10",expected:"1024"}], 
        hiddenTests: [{input:"7 2",expected:"49"}, {input:"1 100",expected:"1"}] },
    
    rec_6: { category: "6. Kỹ thuật đệ quy (Recursion)", title: "Bài 6: UCLN Euclid", desc: "Tìm UCLN của a và b bằng đệ quy Euclid.", 
        initCode: "int gcdRec(int a, int b) {\n    \n}", hiddenMain: "int main() { int a, b; if(scanf(\"%d %d\", &a, &b)==2) printf(\"%d\", gcdRec(a,b)); return 0; }",
        initCodeCpp: "int gcdRec(int a, int b) {\n    \n}", hiddenMainCpp: "int main() { int a, b; if(cin >> a >> b) cout << gcdRec(a,b); return 0; }",
        tests: [{input:"12 18",expected:"6"}, {input:"5 7",expected:"1"}, {input:"100 10",expected:"10"}, {input:"14 28",expected:"14"}, {input:"20 15",expected:"5"}], 
        hiddenTests: [{input:"9 3",expected:"3"}, {input:"10 10",expected:"10"}] },
    
    rec_7: { category: "6. Kỹ thuật đệ quy (Recursion)", title: "Bài 7: Tổng chữ số", desc: "Tổng các chữ số. VD 123 -> 6.", 
        initCode: "int sumDigitsRec(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1) printf(\"%d\", sumDigitsRec(n)); return 0; }",
        initCodeCpp: "int sumDigitsRec(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin >> n) cout << sumDigitsRec(n); return 0; }",
        tests: [{input:"123",expected:"6"}, {input:"0",expected:"0"}, {input:"99",expected:"18"}, {input:"1001",expected:"2"}, {input:"555",expected:"15"}], 
        hiddenTests: [{input:"12345",expected:"15"}, {input:"9",expected:"9"}] },
    
    rec_8: { category: "6. Kỹ thuật đệ quy (Recursion)", title: "Bài 8: Hệ 10 sang 2", desc: "In ra số nhị phân của N bằng đệ quy.", 
        initCode: "void decToBinRec(int n) {\n    \n}", hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1){ if(n==0) printf(\"0\"); else decToBinRec(n); } return 0; }",
        initCodeCpp: "void decToBinRec(int n) {\n    \n}", hiddenMainCpp: "int main() { int n; if(cin >> n){ if(n==0) cout<<\"0\"; else decToBinRec(n); } return 0; }",
        tests: [{input:"13",expected:"1101"}, {input:"2",expected:"10"}, {input:"0",expected:"0"}, {input:"255",expected:"11111111"}, {input:"8",expected:"1000"}], 
        hiddenTests: [{input:"10",expected:"1010"}, {input:"5",expected:"101"}] },
    
    rec_9: { category: "6. Kỹ thuật đệ quy (Recursion)", title: "Bài 9: In mảng đệ quy", desc: "In mảng bằng đệ quy (không dùng for/while).", 
        initCode: "void printArrRec(int arr[], int n, int index) {\n    \n}", hiddenMain: "int main(){ int n; if(scanf(\"%d\",&n)==1){ int a[100]; for(int i=0;i<n;i++) scanf(\"%d\",&a[i]); printArrRec(a,n,0); } return 0; }",
        initCodeCpp: "void printArrRec(vector<int>& arr, int index) {\n    \n}", hiddenMainCpp: "int main(){ int n; if(cin>>n){ vector<int> a(n); for(int i=0;i<n;i++) cin>>a[i]; printArrRec(a,0); } return 0; }",
        tests: [{input:"3\n1 2 3",expected:"1 2 3"}, {input:"1\n5",expected:"5"}, {input:"4\n1 2 3 4",expected:"1 2 3 4"}, {input:"2\n9 9",expected:"9 9"}, {input:"5\n1 1 1 1 1",expected:"1 1 1 1 1"}], 
        hiddenTests: [{input:"3\n0 0 0",expected:"0 0 0"}, {input:"2\n10 20",expected:"10 20"}] },
    
    rec_10: { 
        category: "6. Kỹ thuật đệ quy (Recursion)", 
        title: "Bài 10: Tháp Hà Nội (Tower of Hanoi)", 
        desc: `[GIẢI THÍCH BÀI TOÁN]
Bạn có 3 cọc A, B, C và N chiếc đĩa có kích thước khác nhau. Ban đầu đĩa nằm hết ở cọc A.
Mục tiêu: Chuyển toàn bộ đĩa sang cọc C.
Luật chơi:
1. Mỗi lần chỉ chuyển 1 đĩa trên cùng.
2. Đĩa lớn KHÔNG ĐƯỢC nằm trên đĩa nhỏ.
3. Cọc B dùng làm cọc trung gian.


[YÊU CẦU]
Hoàn thành hàm hanoi(n, a, b, c).
In ra các bước chuyển theo định dạng: "A->C", "A->B", ... mỗi bước 1 dòng.`, 

        initCode: "void hanoi(int n, char a, char b, char c) {\n    // n: số đĩa\n    // a: cọc nguồn, b: cọc trung gian, c: cọc đích\n    \n}", 
        hiddenMain: "int main() { int n; if(scanf(\"%d\", &n)==1 && n>0) hanoi(n, 'A', 'B', 'C'); return 0; }",
        
        initCodeCpp: "void hanoi(int n, char a, char b, char c) {\n    // Gợi ý: Nếu n == 1, in ra a << \"->\" << c << endl;\n    \n}", 
        hiddenMainCpp: "int main() { int n; if(cin >> n && n>0) hanoi(n, 'A', 'B', 'C'); return 0; }",
        
        tests: [
            {input:"1", expected:"A->C"}, 
            {input:"2", expected:"A->B\nA->C\nB->C"}, 
            {input:"3", expected:"A->C\nA->B\nC->B\nA->C\nB->A\nB->C\nA->C"},
            {input:"0", expected:""},
            {input:"1", expected:"A->C"} // Thêm test case cho đủ 5
        ], 
        hiddenTests: [
            {input:"2", expected:"A->B\nA->C\nB->C"}, 
            {input:"3", expected:"A->C\nA->B\nC->B\nA->C\nB->A\nB->C\nA->C"}
        ] 
    }
};