import { Suspense, lazy } from "react"
import LoadingPage from "../pages/LoadingPage.jsx"

// Loadable wrapper for lazy loading
const Loadable = (Component) => (props) => (
  <Suspense fallback={<LoadingPage />}>
    <Component {...props} />
  </Suspense>
)

// Lazy loaded pages
export const HomePage = Loadable(lazy(() => import("../pages/Home.jsx")));
export const AboutPage = Loadable(lazy(() => import("../pages/About.jsx")));
export const ServicesPage = Loadable(lazy(() => import("../pages/Services.jsx")));
export const ContactPage = Loadable(lazy(() => import("../pages/Contact.jsx")));
export const ReferancePage = Loadable(lazy(() => import("../pages/Reference.jsx")));
export const SssPage = Loadable(lazy(() => import("../pages/Sss.jsx")));
export const BlogPage = Loadable(lazy(() => import("../pages/Blog.jsx")));
export const BlogDetailPage = Loadable(lazy(() => import("../pages/BlogDetail.jsx")));
export const ErrorPage = Loadable(lazy(() => import("../pages/Error.jsx")));
export const KVKKPage = Loadable(lazy(() => import("../pages/Kvkk.jsx")));
export const SecretPolicyPage = Loadable(lazy(() => import("../pages/SecretPolicy.jsx")));
export const EmailRecivedPage = Loadable(lazy(() => import("../pages/EmailRecived.jsx")));
// export const LoadPage = Loadable(lazy(() => import("../pages/LoadingPage.jsx")));

export const LaluviaReportPage = Loadable(lazy(() => import("../pages/LaluviaReport.jsx")));
export const MervellionReportPage = Loadable(lazy(() => import("../pages/MervellionReport.jsx")));
export const MervellionReport1824Page = Loadable(lazy(() => import("../pages/MervellionReport1824.jsx")));
export const TugbacanReportPage = Loadable(lazy(() => import("../pages/TugbacanReport.jsx")));
export const SinemkivancReportPage = Loadable(lazy(() => import("../pages/SinemkivancReport.jsx")));
