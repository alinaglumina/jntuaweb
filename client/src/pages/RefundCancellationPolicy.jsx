export default function RefundCancellationPolicy() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-navy-700">
          Jawaharlal Nehru Technological University Anantapur (JNTUA)
        </p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">
          Refund and Cancellation Policy
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Effective for online fee payments made through the official JNTUA portal and State Bank of India (SBI) Payment Gateway.
        </p>

        <div className="mt-8 space-y-6 text-sm leading-7 text-slate-700">
          <section>
            <h2 className="text-lg font-semibold text-slate-900">1. Overview</h2>
            <p className="mt-2">
              This Refund and Cancellation Policy governs all online payments made to{' '}
              <strong>Jawaharlal Nehru Technological University Anantapur (JNTUA)</strong>, Ananthapuramu – 515002,
              Andhra Pradesh, India, including examination fees, application/registration fees, certificate/transcript
              fees, affiliation fees, and other academic or administrative charges processed via the SBI Payment Gateway.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900">2. Cancellation Policy</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                Once an online fee payment is initiated and successfully completed, <strong>cancellation of the transaction is not permitted</strong>.
              </li>
              <li>
                Applicants, students, and affiliated institutions are advised to verify all details (Hall Ticket Number,
                Course/Programme, Fee Category, and Amount) before confirming payment.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900">3. Refund Policy</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                Fees once paid are <strong>non-refundable</strong> and <strong>non-transferable</strong> under normal circumstances.
              </li>
              <li>
                Refunds are considered <strong>only</strong> in the following exceptional cases:
                <ul className="mt-1 list-disc space-y-1 pl-5">
                  <li>
                    <strong>Duplicate / Multiple Payment:</strong> If the payer has been charged more than once for the exact same application, examination, or service due to a technical error.
                  </li>
                  <li>
                    <strong>Failed Transaction with Account Debit:</strong> If the amount was debited from the payer&apos;s bank account, card, or UPI, but the transaction failed or did not generate a valid payment confirmation/receipt at JNTUA.
                  </li>
                </ul>
              </li>
              <li>
                Any convenience fee, payment gateway charge, or bank transaction fee levied by the bank/payment aggregator
                may not be refundable unless required by banking regulations.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900">4. Refund Timeline &amp; Mode</h2>
            <ul className="mt-2 list-disc space-y-1.5 pl-5">
              <li>
                Failed transactions where funds were not settled to JNTUA are typically auto-reversed by the respective
                issuing bank/payment gateway as per RBI and SBI settlement timelines.
              </li>
              <li>
                For verified duplicate or eligible refund claims settled to JNTUA, the approved refund amount will be
                credited back to the <strong>original payment source</strong> (bank account / debit card / credit card / UPI)
                within <strong>7 to 15 working days</strong> from the date of verification and approval.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-slate-900">5. How to Request a Refund</h2>
            <p className="mt-2">
              To report a duplicate or failed payment, please submit a written request within <strong>7 working days</strong>{' '}
              of the transaction date with the following details:
            </p>
            <ul className="mt-2 list-disc space-y-1 pl-5">
              <li>Applicant / Student Name and Hall Ticket / Application Number</li>
              <li>SBI Payment Gateway / Bank Transaction Reference Number (UTR / Merchant Ref No.)</li>
              <li>Date, Time, and Amount of Transaction</li>
              <li>Copy of Bank Statement / Payment Receipt showing the debit</li>
            </ul>
          </section>

          <section className="rounded-lg border border-slate-200 bg-slate-50 p-4">
            <h2 className="text-base font-semibold text-slate-900">6. Contact for Payment &amp; Refund Queries</h2>
            <p className="mt-1.5">
              <strong>The Registrar / Finance &amp; Accounts Wing</strong>
              <br />
              Jawaharlal Nehru Technological University Anantapur (JNTUA)
              <br />
              Ananthapuramu – 515002, Andhra Pradesh, India
              <br />
              Official Website: <a href="https://jntua.ac.in" className="text-navy-700 underline">https://jntua.ac.in</a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
