import Seo from "../utils/Seo";

const REPORT_URL = "/reports/mervellion-haftalik-rapor.html";

const MervellionReport = () => (
  <>
    <Seo
      title="Mervellion Haftalık Rapor"
      description="Mervellion 12 Aralık 2026 - 18 Aralık 2026 haftalık performans raporu."
    />
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <h1 className="text-2xl md:text-3xl font-bold text-black mb-6">
          Mervellion Haftalık Rapor
        </h1>
        <div className="w-full h-[85vh] min-h-[600px] rounded-xl overflow-hidden border border-zinc-200 bg-white">
          <iframe
            src={REPORT_URL}
            title="Mervellion Haftalık Rapor"
            className="w-full h-full"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </>
);

export default MervellionReport;
