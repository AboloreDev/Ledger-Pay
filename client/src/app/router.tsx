import { createBrowserRouter, Navigate } from "react-router-dom";
import { ADMIN_ROUTES } from "./routes";
import AdminLayout from "../components/code/layout/AdminLayout";
import AdminOverviewPage from "../features/dashboard/admin/pages/AdminOverviewPage";
import AdminMerchantsPage from "../features/dashboard/admin/pages/AdminMerchantsPage";
import TransactionsPage from "../features/dashboard/admin/pages/TransactionsPage";
import AdminAccountsPage from "../features/dashboard/admin/pages/AdminAccountsPage";
import AdminLedgerPage from "../features/dashboard/admin/pages/AdminLedgerPage";
import AdminReconciliationPage from "../features/dashboard/admin/pages/AdminReconciliationPage";
import WebhooksAuditPage from "../features/dashboard/admin/pages/WebhooksAuditPage";
import AdminOutboxEventPage from "../features/dashboard/admin/pages/AdminOutboxEventPage";
import MerchantLayout from "../components/code/layout/MerchantLayout";
import MerchantOverviewPage from "../features/dashboard/merchant/pages/MerchantOverviewPage";
import MerchantPayments from "../features/dashboard/merchant/pages/MerchantPayments";
import MerchantReconciliation from "../features/dashboard/merchant/pages/MerchantReconciliation";
import MerchantLedgers from "../features/dashboard/merchant/pages/MerchantLedgers";
import MerchantProfilePage from "../features/dashboard/merchant/pages/MerchantProfilePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to={ADMIN_ROUTES.overview} replace />,
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminOverviewPage /> },
      { path: "merchants", element: <AdminMerchantsPage /> },
      { path: "payments", element: <TransactionsPage /> },
      { path: "ledger/accounts", element: <AdminAccountsPage /> },
      { path: "ledger/journals", element: <AdminLedgerPage /> },
      { path: "reconciliation", element: <AdminReconciliationPage /> },
      { path: "outbox", element: <AdminOutboxEventPage /> },
      { path: "webhooks", element: <WebhooksAuditPage /> },
    ],
  },
  {
    path: "/merchant",
    element: <MerchantLayout />,
    children: [
      { index: true, element: <MerchantOverviewPage/> },
      { path: "payments", element: <MerchantPayments /> },
      { path: "reconciliation", element: <MerchantReconciliation /> },
      { path: "ledger", element: <MerchantLedgers /> },
      { path: "profile", element: <MerchantProfilePage/>}
    ],
  },
]);