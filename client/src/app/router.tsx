import { createBrowserRouter, Navigate } from "react-router-dom";
import AdminOverviewPage from "../features/dashboard/admin/pages/AdminOverviewPage";
import AdminMerchantsPage from "../features/dashboard/admin/pages/AdminMerchantsPage";
import TransactionsPage from "../features/dashboard/admin/pages/TransactionsPage";
import AdminAccountsPage from "../features/dashboard/admin/pages/AdminAccountsPage";
import AdminLedgerPage from "../features/dashboard/admin/pages/AdminLedgerPage";
import AdminReconciliationPage from "../features/dashboard/admin/pages/AdminReconciliationPage";
import WebhooksAuditPage from "../features/dashboard/admin/pages/WebhooksAuditPage";
import AdminOutboxEventPage from "../features/dashboard/admin/pages/AdminOutboxEventPage";
import MerchantLayout from "../components/code/layout/MerchantLayout";
import MerchantProfilePage from "../features/dashboard/merchant/pages/MerchantProfilePage";
import ProtectedRoute from "../protectedRoutes";
import AdminLayout from "../components/code/layout/AdminLayout";
import LoginPage from "../features/(auth)/pages/LoginPage";
import RegisterPage from "../features/(auth)/pages/RegisterPage";
import { UnauthenticatedPage } from "../features/(extras)/unAuthenticated";
import AuthLayout from "../components/code/layout/AuthLayout";
import MerchantOverviewPage from "../features/dashboard/merchant/pages/overview/MerchantOverviewPage";
import MerchantPayments from "../features/dashboard/merchant/pages/payments/MerchantPayments";
import MerchantLedgers from "../features/dashboard/merchant/pages/journals/MerchantLedgers";
import { MerchantReconciliation } from "../features/dashboard/merchant/pages/reconciliation/MerchantReconciliation";

export const router = createBrowserRouter([
 {
  element: <AuthLayout />,
  children: [
    { path: "/login", element: <LoginPage /> },
    {
  path: "/",
  element: <Navigate to="/login" replace />,
},
    { path: "/register", element: <RegisterPage /> },
  ],
  
},

  {
    path: "/unauthorized",
    element: <UnauthenticatedPage/>,
  },

  {
  element: <ProtectedRoute allowedRoles={["ADMIN"]} />,
    children: [ {
      path: "/admin",
        element: <AdminLayout/>,
        children: [
          { index: true, element: <AdminOverviewPage /> },
          { path: "merchants", element: <AdminMerchantsPage /> },
          { path: "payments", element: <TransactionsPage /> },
          { path: "ledger/accounts", element: <AdminAccountsPage /> },
          { path: "ledger/journals", element: <AdminLedgerPage /> },
          { path: "reconciliation", element: <AdminReconciliationPage /> },
          { path: "outbox", element: <AdminOutboxEventPage /> },
          { path: "webhooks", element: <WebhooksAuditPage /> },
       ]
      }
    ],
  },


  {
  element: <ProtectedRoute allowedRoles={["MERCHANT"]} />,
    children: [ {
       path: "/merchant",
        element: <MerchantLayout />,
        children: [
          { index: true, element: <MerchantOverviewPage/> },
          { path: "payments", element: <MerchantPayments /> },
          { path: "reconciliation", element: <MerchantReconciliation /> },
          { path: "ledger", element: <MerchantLedgers /> },
          { path: "profile", element: <MerchantProfilePage/>}
        ]
      },   
    ],
  },
]);