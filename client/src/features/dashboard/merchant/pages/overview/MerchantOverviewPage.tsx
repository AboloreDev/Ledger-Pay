import { SiteHeader } from "../../../../../components/site-header"


import SummaryCards from "./components/cards/SummaryCards"
import RecentPayments from "./components/recents/RecentPayment"
import ReconciliationSummary from "./components/reconciliation/ReconciliationSummary"
import PaymentTrendsChart from "./components/trends/PaymentTrendsChart"

const MerchantOverviewPage = () => {
  return (
    <main>
      <SiteHeader title="Merchant Overview" subTitle="View your stats and recents here"/>

      <div className="space-y-6 p-4">
        <SummaryCards />

        <PaymentTrendsChart />


        <RecentPayments />

        <ReconciliationSummary />
   
    </div>
    </main>
  )
}

export default MerchantOverviewPage
