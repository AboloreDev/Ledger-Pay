import { useState } from "react";
import { SiteHeader } from "../../../../../components/site-header";
import { Button } from "../../../../../components/ui/button";
import { useAuth } from "../../../../../hooks/is_authenticated";
import { CreatePaymentDialog } from "./components/create/CreatePaymentDialog";
import { PaymentsPagination } from "./components/PaymentsPagination";
import { PaymentsTable } from "./components/PaymentsTable";
import { useMerchantPayments } from "./hooks/useMerchantPayment";
import { PaymentDetailsDialog } from "./components/PaymentDetailsDialog";



const MerchantPayments = () => {
  const {
    setPage,
    data,
    isLoading,
    isFetching,
    isError,
    refetch,
  } = useMerchantPayments();

  const {user} = useAuth();
  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(null
);
  return (
    <main className="space-y-6 p-2">
      <SiteHeader title="Payments" subTitle="Create and monitor your payments." />

      <div className="flex justify-end">
        <CreatePaymentDialog
        customerEmail={user?.email ?? ""}
          onPaymentCreated={refetch}
        />
      </div>

      <section className="space-y-5 rounded-xl bg-slate-100 border-0 p-5">
        <div>
          <h2 className="font-semibold">Payment history</h2>
          <p className="text-sm text-muted-foreground">
            View your payment transactions and their status.
          </p>
        </div>

        {/* <PaymentsToolbar
          search={search}
          status={status}
          onSearchChange={handleSearch}
          onStatusChange={handleStatusChange}
        /> */}

        {isLoading ? (
          <p className="py-10 text-center text-sm text-muted-foreground">
            Loading payments...
          </p>
        ) : isError ? (
          <div className="py-10 text-center">
            <p className="text-sm text-destructive">
              Unable to load payments.
            </p>
            <Button variant="link" onClick={refetch}>
              Try again
            </Button>
          </div>
        ) : !data?.content.length ? (
          <div className="py-10 text-center">
            <p className="font-medium">No payments found</p>
            <p className="text-sm text-muted-foreground">
              Your payment transactions will appear here.
            </p>
          </div>
        ) : (
          <>
          
            <PaymentsTable payments={data.content}  onPaymentClick={setSelectedPaymentId}/>

            {data.totalPages > 0 && (
              <PaymentsPagination
                page={data.page}
                totalPages={data.totalPages}
                totalElements={data.totalElements}
                first={data.first}
                last={data.last}
                isFetching={isFetching}
                onPageChange={setPage}
              />
            )}
          </>
        )}
      </section>

      <PaymentDetailsDialog
        paymentId={selectedPaymentId}
        open={!!selectedPaymentId}
        onOpenChange={(open) => {
          if (!open) setSelectedPaymentId(null);
        }}
      />
    </main>
  );
};

export default MerchantPayments;
