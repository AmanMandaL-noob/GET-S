import React from 'react';
import { Link } from 'react-router-dom';

const policies = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    content: [
      {
        heading: 'Introduction',
        body: [
          'This Privacy Policy describes how 6909736211 and its affiliates collect, use, share, protect, or otherwise process your information through our website and app experience.',
          'Please note that you may be able to browse certain sections of the Platform without registering with us. We do not offer any product or service under this Platform outside India, and your personal data will primarily be stored and processed in India.',
          'By visiting this Platform, providing your information, or using our services, you expressly agree to be bound by the terms and conditions of this Privacy Policy and the applicable service terms.'
        ]
      },
      {
        heading: 'Collection of Information',
        body: [
          'We collect personal data when you use our Platform, services, or otherwise interact with us during the course of our relationship and related information provided from time to time.',
          'Some of the information we may collect includes your name, date of birth, address, telephone number, email ID, and proof of identity or address.',
          'We may also collect sensitive data, such as payment information, with your consent and in accordance with applicable law.'
        ]
      },
      {
        heading: 'Use of Information',
        body: [
          'We use your personal data to provide the services you request, enhance your experience, resolve disputes, troubleshoot issues, detect fraud, enforce terms, and communicate relevant updates.',
          'You understand that access to certain products or services may be limited if permission to collect or use your information is not provided.'
        ]
      },
      {
        heading: 'Sharing of Information',
        body: [
          'We may share your personal data internally with affiliates and group entities to provide you with services and improve our offerings.',
          'We may also disclose personal data to logistics partners, payment processors, and other service providers to fulfill transactions or comply with legal obligations.'
        ]
      },
      {
        heading: 'Security',
        body: [
          'We adopt reasonable security practices and procedures to protect your information from unauthorized access or disclosure. However, no method of transmission over the internet is completely secure.',
          'Users are responsible for protecting login credentials and account information.'
        ]
      },
      {
        heading: 'Your Rights',
        body: [
          'You may access, rectify, and update your personal data directly through the features available on the Platform. You may also request the deletion of your account by contacting us.',
          'We will retain your data only for as long as necessary for the purpose collected or as required by law.'
        ]
      }
    ]
  },
  {
    slug: 'shipping-policy',
    title: 'Shipping Policy',
    content: [
      {
        heading: 'Overview',
        body: [
          'Orders are shipped through registered domestic courier companies and/or postal services only.',
          'Orders are typically shipped within 1 business day from the date of order confirmation or payment, subject to courier and postal norms.'
        ]
      },
      {
        heading: 'Delivery Address',
        body: [
          'Delivery of all orders is made to the address provided by the buyer at the time of purchase. Service confirmations are sent to the email address provided at registration.'
        ]
      },
      {
        heading: 'Delivery Delays',
        body: [
          'We are not liable for delays caused by courier companies, postal authorities, weather, or other circumstances beyond our control. Delivery timelines are estimates only.'
        ]
      },
      {
        heading: 'Shipping Costs',
        body: [
          'Any shipping cost levied by the seller or platform owner is not refundable unless otherwise stated.'
        ]
      },
      {
        heading: 'Tracking',
        body: [
          'You will receive tracking information via email once your order is dispatched. You can use this information to monitor the shipment.'
        ]
      },
      {
        heading: 'Lost or Damaged Shipments',
        body: [
          'If a shipment is lost or damaged in transit, please report it immediately with proof. We will work with the courier company to resolve the matter.'
        ]
      }
    ]
  },
  {
    slug: 'return-policy',
    title: 'Return Policy',
    content: [
      {
        heading: 'Return Window',
        body: [
          'We offer returns or exchanges within the first 5 days from the date of purchase. If 5 days have passed, a return or exchange will not be accepted.'
        ]
      },
      {
        heading: 'Eligibility',
        body: [
          'To be eligible for a return or exchange, the item must be unused, in the same condition received, and packaged with original materials where applicable.',
          'Items purchased on sale may not be eligible for return or exchange.'
        ]
      },
      {
        heading: 'Exchange and Replacement',
        body: [
          'Items are replaced only if they are found to be defective or damaged upon inspection.'
        ]
      },
      {
        heading: 'Processing Returns',
        body: [
          'Once a returned product is received and inspected, we will notify you by email. If approved, the return or exchange request will be processed in accordance with our policy.'
        ]
      }
    ]
  },
  {
    slug: 'refund-cancellation-policy',
    title: 'Refund and Cancellation Policy',
    content: [
      {
        heading: 'Cancellation Window',
        body: [
          'Cancellations are considered only if the request is made within 2 days of placing the order. Requests may not be entertained once the seller has initiated shipping or the item is out for delivery.'
        ]
      },
      {
        heading: 'Damage and Defect Claims',
        body: [
          'If you receive a damaged or defective item, please report it to our support team within 2 days of receipt.'
        ]
      },
      {
        heading: 'Product Quality Complaints',
        body: [
          'If the product received is not as shown on the site or not as expected, notify our support team within 2 days of receipt.'
        ]
      },
      {
        heading: 'Refund Processing',
        body: [
          'If a refund is approved, it will typically be processed within 3 business days.'
        ]
      },
      {
        heading: 'Important Note',
        body: [
          'Please never share your debit or credit card PIN, net-banking password, or mobile banking password with anyone claiming to be from Get-S.'
        ]
      }
    ]
  }
];

export default function PolicyPages({ slug }) {
  const policy = policies.find((item) => item.slug === slug) || policies[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <div className="max-w-5xl mx-auto px-6 py-16 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-primary transition-colors">
          ← Back to home
        </Link>

        <div className="mt-8 rounded-[28px] border border-slate-200 bg-white/80 p-8 shadow-[0_20px_80px_rgba(15,23,42,0.08)] backdrop-blur xl:p-12">
          <div className="flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
              Legal
            </span>
            <span className="text-sm text-slate-500">Updated regularly</span>
          </div>

          <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
            {policy.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            These terms explain how Get-S handles your orders, privacy, delivery, and support experience in a clear and transparent way.
          </p>

          <div className="mt-10 space-y-8">
            {policy.content.map((section, index) => (
              <section key={index} className="rounded-[24px] border border-slate-200 bg-slate-50/80 p-6 sm:p-8">
                <h2 className="text-xl font-semibold text-slate-900">{section.heading}</h2>
                <div className="mt-4 space-y-3 text-base leading-8 text-slate-600">
                  {section.body.map((paragraph, paragraphIndex) => (
                    <p key={paragraphIndex}>{paragraph}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
