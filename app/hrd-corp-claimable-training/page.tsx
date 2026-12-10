import type { Metadata } from 'next'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import FloatingWhatsApp from '@/components/FloatingWhatsApp'
import WhatsAppLink from '@/components/WhatsAppLink'

// Made public on 10 Dec 2026 at the owner's request, with the course fee they gave:
// ISO 9001, 1 day / 4 training hours, RM1,500 per participant.
// The training provider is MedTech Advisory PLT (202604002526), AA Alive's HRD Corp
// registered training provider. Consultancy stays with AA Alive Sdn Bhd.
// Keep the wording free of net-cost, approval-time and outcome promises
// (Google Ads misleading-content rules): every claim is "subject to HRD Corp approval".
// Only list a course here once it has been submitted to HRD Corp.
const PAGE_URL = 'https://isoconsultantmalaysia.com/hrd-corp-claimable-training'
const FEE_PER_PARTICIPANT = 'RM1,500'

export const metadata: Metadata = {
  title: { absolute: 'HRD Corp Claimable ISO 9001 Training Malaysia | RM1,500' },
  description:
    'ISO 9001 training for Malaysian companies, 1 day (4 training hours), RM1,500 per participant. Delivered by MedTech Advisory PLT, an HRD Corp registered training provider; claimable against your HRD Corp levy, subject to HRD Corp approval.',
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: 'HRD Corp Claimable ISO 9001 Training Malaysia | RM1,500',
    description:
      'ISO 9001 training, 1 day (4 training hours), RM1,500 per participant. Claimable against your HRD Corp levy, subject to HRD Corp approval.',
    url: PAGE_URL,
    type: 'website',
  },
}

export default function HrdCorpTrainingPage() {
  return (
    <>
      <Header />
      <main className="pt-24 pb-16 px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
            HRD Corp Claimable ISO 9001 Training in Malaysia
          </h1>
          <p className="text-lg text-gray-700 mb-4">
            Your company already pays the HRD Corp levy: 1% of monthly wages for employers with 10
            or more Malaysian staff. Our ISO 9001 training is delivered by{' '}
            <strong>MedTech Advisory PLT</strong>, our HRD Corp registered training provider, so the
            course fee can be claimed against your levy balance, subject to HRD Corp approval.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">Course and fee</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-gray-700 border border-gray-200">
              <thead className="bg-gray-50 text-gray-900">
                <tr>
                  <th className="p-3 border-b border-gray-200">Course</th>
                  <th className="p-3 border-b border-gray-200">Length</th>
                  <th className="p-3 border-b border-gray-200">Fee per participant</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3">ISO 9001 training</td>
                  <td className="p-3">1 day (4 training hours)</td>
                  <td className="p-3 font-semibold text-gray-900">{FEE_PER_PARTICIPANT}</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-gray-600 mt-3">
            Run at your site or online. Your quotation shows the amount you can claim from HRD Corp
            before you apply.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">How claiming works</h2>
          <ol className="list-decimal pl-6 space-y-2 text-gray-700">
            <li>WhatsApp us the number of participants and your dates. We send a quotation.</li>
            <li>
              You apply for the grant in HRD Corp e-TRiS at least one day before the course. Your
              levy account must have no arrears.
            </li>
            <li>HRD Corp reviews and approves the grant.</li>
            <li>We run the training. Participants sign the daily attendance form.</li>
            <li>We invoice HRD Corp, which pays the approved course fee from your levy balance.</li>
          </ol>

          <h2 className="text-2xl font-semibold text-gray-900 mt-8 mb-4">
            Training and implementation are separate
          </h2>
          <p className="text-gray-700 mb-4">
            HRD Corp funds training. It does not fund consultancy or the certification body&rsquo;s
            audit. If you also want us to build your ISO 9001 system, that is a separate consultancy
            project, invoiced by AA Alive Sdn Bhd: see{' '}
            <a href="/iso-9001-cost-malaysia" className="text-primary-700 underline">
              ISO 9001 cost in Malaysia
            </a>
            .
          </p>
          <p className="text-gray-700 mb-4">
            Medical device company? Our ISO 13485, GDPMD, MDA registration and CSDT courses are on{' '}
            <a
              href="https://www.medicaldeviceconsultant.my/hrd-corp-claimable-training"
              className="text-primary-700 underline"
            >
              medicaldeviceconsultant.my
            </a>
            .
          </p>

          <div className="mt-10 bg-primary-50 border border-primary-200 rounded-xl p-6">
            <p className="text-gray-800 font-medium mb-4">
              Send us the number of participants and your preferred month. We reply with dates and a
              quotation.
            </p>
            <WhatsAppLink className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-3 rounded-lg">
              WhatsApp Us About HRD Corp Training
            </WhatsAppLink>
          </div>
        </div>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
