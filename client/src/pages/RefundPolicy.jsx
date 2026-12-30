export default function RefundPolicy() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="text-2xl font-bold">Refund and Cancellation Policy</h1>
      <h2 className="mt-6 mb-3 text-xl font-semibold">Cancellation Policy</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>SaaS subscriptions may be cancelled before the next billing cycle to stop future renewals.</li>
        <li>Development projects may be cancelled only through mutual written agreement. Charges for completed work remain payable.</li>
        <li>Educational institution fee payments cannot be cancelled through Novarix Technologies after successful processing. Users must contact the respective institution.</li>
      </ul>
      <h2 className="mt-6 mb-3 text-xl font-semibold">Refund Policy</h2>
      <ul className="list-disc space-y-2 pl-6">
        <li>Software subscriptions are generally non-refundable after activation.</li>
        <li>Custom software development payments are non-refundable once work has commenced.</li>
        <li>Institution fee payments collected through our platform are subject to the refund policy of the respective school, college or organization.</li>
        <li>Verified duplicate or erroneous transactions will be refunded within 7–10 business days to the original payment method.</li>
        <li>Failed transactions are normally auto-reversed by the bank. Contact support if reversal does not occur.</li>
      </ul>
    </div>
  );
}
