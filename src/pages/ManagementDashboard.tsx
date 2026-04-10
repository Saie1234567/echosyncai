import { useState, useRef } from "react";
import DashboardLayout from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BarChart3, Upload, FileText, IndianRupee, ScanLine, Search, Download, Calendar } from "lucide-react";
import { useLang } from "@/contexts/LangContext";

interface LedgerEntry {
  id: number;
  vendor: string;
  amount: string;
  amountNum: number;
  gst: string;
  gstNum: number;
  date: string;
  category: string;
}

const mockLedger: LedgerEntry[] = [
  { id: 1, vendor: "Karnataka Stationery Co.", amount: "₹12,500", amountNum: 12500, gst: "₹2,250", gstNum: 2250, date: "2026-04-08", category: "Stationery" },
  { id: 2, vendor: "Bengaluru Lab Supplies", amount: "₹45,000", amountNum: 45000, gst: "₹8,100", gstNum: 8100, date: "2026-04-06", category: "Lab Equipment" },
  { id: 3, vendor: "National Books Pvt Ltd", amount: "₹8,200", amountNum: 8200, gst: "₹1,476", gstNum: 1476, date: "2026-04-03", category: "Books" },
  { id: 4, vendor: "Hubli Electricals", amount: "₹23,750", amountNum: 23750, gst: "₹4,275", gstNum: 4275, date: "2026-03-28", category: "Maintenance" },
  { id: 5, vendor: "Dharwad Furniture House", amount: "₹1,15,000", amountNum: 115000, gst: "₹20,700", gstNum: 20700, date: "2026-03-15", category: "Furniture" },
  { id: 6, vendor: "Haliyal Print Shop", amount: "₹6,800", amountNum: 6800, gst: "₹1,224", gstNum: 1224, date: "2026-03-10", category: "Printing" },
  { id: 7, vendor: "KLE Canteen Supplies", amount: "₹32,000", amountNum: 32000, gst: "₹5,760", gstNum: 5760, date: "2026-02-20", category: "Canteen" },
  { id: 8, vendor: "Belgaum IT Solutions", amount: "₹78,500", amountNum: 78500, gst: "₹14,130", gstNum: 14130, date: "2026-02-05", category: "IT Equipment" },
];

const ManagementDashboard = () => {
  const { t } = useLang();
  const [ledger, setLedger] = useState<LedgerEntry[]>(mockLedger);
  const [scanning, setScanning] = useState(false);
  const [scannedResult, setScannedResult] = useState<{ vendor: string; amount: string; amountNum: number; gst: string; gstNum: number } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMonth, setSelectedMonth] = useState("2026-04");
  const [showGSTR, setShowGSTR] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const navItems = [
    { label: "Dashboard", href: "/management", icon: <BarChart3 className="w-4 h-4" /> },
    { label: "FINFLOW Hub", href: "/management", icon: <ScanLine className="w-4 h-4" /> },
    { label: "Digital Ledger", href: "/management", icon: <FileText className="w-4 h-4" /> },
  ];

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploadedFileName(file.name);
      setScanning(true);
      // Simulate OCR processing
      setTimeout(() => {
        setScannedResult({
          vendor: "Hubli Electronics Traders",
          amount: "₹23,750",
          amountNum: 23750,
          gst: "₹4,275",
          gstNum: 4275,
        });
        setScanning(false);
      }, 2500);
    }
  };

  const addToLedger = () => {
    if (!scannedResult) return;
    setLedger(prev => [
      {
        id: prev.length + 1,
        vendor: scannedResult.vendor,
        amount: scannedResult.amount,
        amountNum: scannedResult.amountNum,
        gst: scannedResult.gst,
        gstNum: scannedResult.gstNum,
        date: new Date().toISOString().split("T")[0],
        category: "General",
      },
      ...prev,
    ]);
    setScannedResult(null);
    setUploadedFileName(null);
  };

  // Filter ledger
  const filteredLedger = ledger.filter(entry => {
    const matchesSearch = entry.vendor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesMonth = entry.date.startsWith(selectedMonth);
    return matchesSearch && (showGSTR ? matchesMonth : true);
  });

  // GSTR calculations
  const monthlyEntries = ledger.filter(e => e.date.startsWith(selectedMonth));
  const totalAmount = monthlyEntries.reduce((sum, e) => sum + e.amountNum, 0);
  const totalGST = monthlyEntries.reduce((sum, e) => sum + e.gstNum, 0);
  const totalWithGST = totalAmount + totalGST;

  const allTimeGST = ledger.reduce((sum, e) => sum + e.gstNum, 0);
  const allTimeAmount = ledger.reduce((sum, e) => sum + e.amountNum, 0);

  return (
    <DashboardLayout title={`${t("Management")} – ${t("FINFLOW Hub")}`} navItems={navItems}>
      <div className="grid md:grid-cols-4 gap-4 mb-6">
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg eco-gradient flex items-center justify-center">
                <ScanLine className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Bills Scanned</p>
                <p className="text-2xl font-heading font-700 text-foreground">{ledger.length}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-accent flex items-center justify-center">
                <IndianRupee className="w-5 h-5 text-accent-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total Expenditure</p>
                <p className="text-2xl font-heading font-700 text-foreground">₹{(allTimeAmount / 100000).toFixed(1)}L</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <IndianRupee className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Total GST Paid</p>
                <p className="text-2xl font-heading font-700 text-foreground">₹{(allTimeGST / 1000).toFixed(1)}K</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                <FileText className="w-5 h-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Paper Saved</p>
                <p className="text-lg font-heading font-600 text-primary">~{ledger.length * 3} sheets 🌱</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* OCR Upload Zone */}
      <Card className="shadow-card mb-6 border-2 border-primary/20">
        <CardHeader>
          <CardTitle className="font-heading flex items-center gap-2">
            <ScanLine className="w-5 h-5 text-primary" />
            {t("Scan Bill")} – FINFLOW OCR Engine
          </CardTitle>
        </CardHeader>
        <CardContent>
          <input
            ref={fileInputRef}
            type="file"
            accept=".jpg,.jpeg,.png,.pdf"
            className="hidden"
            onChange={handleFileUpload}
          />
          <div
            className="border-2 border-dashed border-border rounded-lg p-8 text-center cursor-pointer hover:border-primary/50 transition-colors mb-4"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="w-10 h-10 mx-auto mb-3 text-muted-foreground" />
            <p className="text-sm text-muted-foreground mb-3">
              Click to upload a scanned bill (JPG/PNG/PDF)
            </p>
            <Button variant="outline" size="sm" type="button" onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }} disabled={scanning}>
              {scanning ? "🔄 Processing OCR..." : "Choose & Scan"}
            </Button>
          </div>

          {uploadedFileName && !scanning && !scannedResult && (
            <p className="text-sm text-muted-foreground mb-2">📁 File: {uploadedFileName}</p>
          )}

          {scanning && (
            <div className="flex items-center gap-3 p-4 rounded-lg bg-secondary/50 border border-border animate-pulse">
              <div className="w-3 h-3 rounded-full eco-gradient animate-bounce" />
              <p className="text-sm text-muted-foreground">Tesseract OCR processing "{uploadedFileName}"... Extracting vendor, amount & GST...</p>
            </div>
          )}

          {scannedResult && (
            <div className="mt-4 p-4 rounded-lg bg-secondary border border-primary/20">
              <p className="font-heading font-600 text-foreground mb-3">📄 OCR Extracted Data from "{uploadedFileName}":</p>
              <div className="grid grid-cols-3 gap-4 text-sm mb-4">
                <div>
                  <p className="text-muted-foreground">Vendor</p>
                  <p className="font-medium text-foreground">{scannedResult.vendor}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Amount</p>
                  <p className="font-medium text-foreground">{scannedResult.amount}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">GST</p>
                  <p className="font-medium text-foreground">{scannedResult.gst}</p>
                </div>
              </div>
              <Button className="eco-gradient text-primary-foreground" size="sm" onClick={addToLedger}>
                ✅ Add to Digital Ledger
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* GSTR Report */}
      <Card className="shadow-card mb-6 border border-primary/10">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-heading flex items-center gap-2">
              <Calendar className="w-5 h-5 text-primary" />
              GSTR Monthly Report
            </CardTitle>
            <div className="flex items-center gap-2">
              <Input
                type="month"
                value={selectedMonth}
                onChange={e => setSelectedMonth(e.target.value)}
                className="w-44"
              />
              <Button
                variant={showGSTR ? "default" : "outline"}
                size="sm"
                onClick={() => setShowGSTR(!showGSTR)}
                className={showGSTR ? "eco-gradient text-primary-foreground" : ""}
              >
                {showGSTR ? "Hide GSTR" : "View GSTR"}
              </Button>
            </div>
          </div>
        </CardHeader>
        {showGSTR && (
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 mb-4">
              <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                <p className="text-sm text-muted-foreground">Taxable Amount</p>
                <p className="text-xl font-heading font-700 text-foreground">₹{totalAmount.toLocaleString("en-IN")}</p>
              </div>
              <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                <p className="text-sm text-muted-foreground">GST Collected/Paid</p>
                <p className="text-xl font-heading font-700 text-primary">₹{totalGST.toLocaleString("en-IN")}</p>
              </div>
              <div className="p-4 rounded-lg bg-secondary/50 border border-border">
                <p className="text-sm text-muted-foreground">Total (incl. GST)</p>
                <p className="text-xl font-heading font-700 text-foreground">₹{totalWithGST.toLocaleString("en-IN")}</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-primary/5 border border-primary/20">
              <div>
                <p className="text-sm font-medium text-foreground">GSTR-3B Summary – {selectedMonth}</p>
                <p className="text-xs text-muted-foreground">{monthlyEntries.length} transactions | Audit-ready</p>
              </div>
              <Button variant="outline" size="sm" className="gap-1">
                <Download className="w-4 h-4" /> Export PDF
              </Button>
            </div>
          </CardContent>
        )}
      </Card>

      {/* Digital Ledger with Search */}
      <Card className="shadow-card">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="font-heading">{t("Digital Ledger")}</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search vendor or category..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="pl-9 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 text-muted-foreground font-medium">#</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Vendor</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Category</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Amount</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">GST</th>
                  <th className="text-left py-2 text-muted-foreground font-medium">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredLedger.map(entry => (
                  <tr key={entry.id} className="border-b border-border/50">
                    <td className="py-2 text-foreground">{entry.id}</td>
                    <td className="py-2 text-foreground">{entry.vendor}</td>
                    <td className="py-2 text-muted-foreground">{entry.category}</td>
                    <td className="py-2 font-medium text-foreground">{entry.amount}</td>
                    <td className="py-2 text-muted-foreground">{entry.gst}</td>
                    <td className="py-2 text-muted-foreground">{entry.date}</td>
                  </tr>
                ))}
                {filteredLedger.length === 0 && (
                  <tr>
                    <td colSpan={6} className="py-4 text-center text-muted-foreground">No entries found</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  );
};

export default ManagementDashboard;
