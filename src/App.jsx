import { Route, Routes } from "react-router-dom";
import styles from "./style";
import { Navbar, Business, Footer, Blog } from "./components";
import { BlogPost } from "./components/Blog";
import { heroImage2, secondHero } from "./assets";

const HomePage = () => (
  <div className="bg-ngrokDark w-full overflow-hidden">
    <div className={`${styles.paddingX} ${styles.flexCenter}`}>
      <div className={`${styles.boxWidth}`}>
        <Navbar />
      </div>
    </div>

      <div className={`bg-ngrokDark ${styles.flexStart} relative w-full overflow-hidden`}>
      <div className="absolute z-[0] w-[60%] h-[60%] rounded-full bg-ngrokBlue opacity-20 blur-[120px] -top-20 -left-20" />
      <div className="relative z-[1] w-full">
        <div className="w-full relative">
          <img
            src={heroImage2}
            alt="Sendperplane dashboard on a laptop"
            className="relative z-[5] block h-auto w-full shadow-2xl"
          />
          <a
            href="https://spplane.app/register"
            target="_blank"
            rel="noreferrer"
            className="absolute z-[10] left-[4%] sm:left-[6%] top-[72%] xs:top-[74%] px-5 sm:px-8 py-2.5 sm:py-4 rounded-lg bg-ngrokBlue font-poppins font-medium text-white text-[13px] sm:text-[18px] hover:opacity-90 transition-opacity shadow-lg"
          >
            Get Started
          </a>
        </div>
      </div>
    </div>

    <div className={`bg-primary ${styles.paddingX} ${styles.flexCenter}`}>
      <div className={`${styles.boxWidth}`}>
        <Business />
        <div className="relative left-1/2 w-screen max-w-none -translate-x-1/2" id="product">
          <img
            src={secondHero}
            alt="Build your content, express your product"
            className="relative z-[5] block h-auto w-full shadow-2xl"
          />
          <a
            href="https://spplane.app/register"
            target="_blank"
            rel="noreferrer"
            className="absolute z-[10] right-[3%] sm:right-[4%] top-[68%] xs:top-[70%] px-5 sm:px-8 py-2.5 sm:py-4 rounded-lg bg-ngrokBlue font-poppins font-medium text-white text-[13px] sm:text-[18px] hover:opacity-90 transition-opacity shadow-lg"
          >
            Try it out
          </a>
        </div>
        <Footer />
      </div>
    </div>
  </div>
);

const BlogPage = () => (
  <div className="bg-primary min-h-screen w-full">
    <div className={`${styles.paddingX} ${styles.flexCenter}`}>
      <div className={`${styles.boxWidth}`}>
        <Navbar />
      </div>
    </div>
    <Blog />
    <div className={`${styles.paddingX} ${styles.flexCenter}`}>
      <div className={`${styles.boxWidth}`}>
        <Footer />
      </div>
    </div>
  </div>
);

const PrivacyPolicyPage = () => (
  <div className="bg-primary min-h-screen w-full text-white">
    <div className={`${styles.paddingX} ${styles.flexCenter}`}>
      <div className={`${styles.boxWidth}`}>
        <Navbar />
      </div>
    </div>

    <main className={`${styles.paddingX} ${styles.flexCenter} py-12 w-full`}>
      <div className={`${styles.boxWidth} max-w-4xl mx-auto`}>
        <article className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-10 shadow-xl">
          <h1 className="mb-4 font-poppins text-3xl font-semibold sm:text-4xl">
            Privacy Policy for Sendperplane
          </h1>
          <p className="mb-8 text-base text-dimWhite">Last updated: October 24, 2026</p>

          <section className="space-y-6">
            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">1. Introduction</h2>
              <p className="text-dimWhite leading-7">
                Welcome to Sendperplane. We provide an SMS messaging platform that enables businesses to manage customer contact lists, create and send SMS messages, schedule campaigns, and analyze campaign performance.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                This Privacy Policy explains how Sendperplane collects, uses, stores, and protects personal information when you use our website, application, and services.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                By using Sendperplane, you acknowledge that your information will be handled as described in this Privacy Policy.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">2. Information We Collect</h2>
              <p className="text-dimWhite leading-7">
                Depending on how you use our services, we may collect the following categories of information.
              </p>

              <div className="mt-4">
                <h3 className="mb-2 font-poppins text-xl font-medium">Account Information</h3>
                <p className="text-dimWhite leading-7">When you create an account, we may collect:</p>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-dimWhite leading-7">
                  <li>Name and email address.</li>
                  <li>Business name and business-related information.</li>
                  <li>Login credentials and authentication information.</li>
                  <li>Subscription, billing, and payment-related information.</li>
                  <li>Account settings and preferences.</li>
                </ul>
              </div>

              <div className="mt-6">
                <h3 className="mb-2 font-poppins text-xl font-medium">Customer Contact Information</h3>
                <p className="text-dimWhite leading-7">When you use Sendperplane to manage customer lists and send SMS messages, you may upload, import, enter, or otherwise provide:</p>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-dimWhite leading-7">
                  <li>Customer phone numbers.</li>
                  <li>Customer names and other contact details you choose to store.</li>
                  <li>Contact list membership and segmentation information.</li>
                  <li>SMS subscription and consent records.</li>
                  <li>Unsubscribe and opt-out records.</li>
                </ul>
                <p className="mt-4 text-dimWhite leading-7">
                  You are responsible for ensuring that you have an appropriate legal basis and any required permissions to collect and use customer information through Sendperplane.
                </p>
              </div>

              <div className="mt-6">
                <h3 className="mb-2 font-poppins text-xl font-medium">SMS Messages and Campaign Information</h3>
                <p className="text-dimWhite leading-7">We may store and process:</p>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-dimWhite leading-7">
                  <li>SMS message content and message templates.</li>
                  <li>Scheduled and previously sent campaigns.</li>
                  <li>Campaign recipients and sending records.</li>
                  <li>Delivery statuses and related messaging information.</li>
                  <li>Links included in messages and associated landing-page information.</li>
                  <li>Campaign performance metrics, such as delivery rates and link clicks.</li>
                </ul>
              </div>

              <div className="mt-6">
                <h3 className="mb-2 font-poppins text-xl font-medium">Technical and Usage Information</h3>
                <p className="text-dimWhite leading-7">We may collect technical information necessary to operate, secure, and improve our services, including:</p>
                <ul className="mt-3 list-disc space-y-2 pl-6 text-dimWhite leading-7">
                  <li>IP address and device or browser information.</li>
                  <li>Log data and application activity.</li>
                  <li>Service performance and error information.</li>
                  <li>Usage statistics and interactions with platform features.</li>
                </ul>
              </div>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">3. How We Use Information</h2>
              <p className="text-dimWhite leading-7">We use information for the following purposes:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6 text-dimWhite leading-7">
                <li>To create and manage user accounts.</li>
                <li>To store and organize customer contact lists.</li>
                <li>To create, schedule, and send SMS messages on behalf of our business customers.</li>
                <li>To process message delivery statuses and manage opt-out requests.</li>
                <li>To provide campaign analytics, including delivery and link-click statistics.</li>
                <li>To provide customer support and respond to inquiries.</li>
                <li>To manage subscriptions, payments, and billing.</li>
                <li>To maintain platform security, prevent abuse, and troubleshoot technical issues.</li>
                <li>To comply with applicable laws and regulatory requirements.</li>
                <li>To improve the reliability and functionality of Sendperplane.</li>
              </ul>
              <p className="mt-4 text-dimWhite leading-7">
                We do not use customer contact lists or SMS content for purposes unrelated to providing and operating our services unless permitted by applicable law or otherwise authorized.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">4. How We Share Information</h2>
              <p className="text-dimWhite leading-7">We may share information with trusted service providers when necessary to operate Sendperplane, including:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6 text-dimWhite leading-7">
                <li><strong className="text-white">SMS messaging providers:</strong> To transmit SMS messages and receive delivery information.</li>
                <li><strong className="text-white">Hosting and infrastructure providers:</strong> To store information and operate the application.</li>
                <li><strong className="text-white">Payment providers:</strong> To process subscription payments and related transactions.</li>
                <li><strong className="text-white">Analytics and technical service providers:</strong> Where used, to monitor performance and improve service reliability.</li>
                <li><strong className="text-white">Authorities and legal parties:</strong> When disclosure is required by law or necessary to protect our rights, users, or the public.</li>
              </ul>
              <p className="mt-4 text-dimWhite leading-7">
                Service providers may process information on our behalf under applicable contractual and legal safeguards.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                We do not sell personal information or customer contact lists to third parties.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">5. Customer Responsibilities and SMS Consent</h2>
              <p className="text-dimWhite leading-7">
                Businesses using Sendperplane are responsible for ensuring that their SMS campaigns comply with applicable privacy, consumer-protection, and electronic marketing laws.
              </p>
              <p className="mt-4 text-dimWhite leading-7">This includes, where required:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6 text-dimWhite leading-7">
                <li>Obtaining valid consent before sending marketing SMS messages.</li>
                <li>Keeping appropriate records of consent and its scope.</li>
                <li>Identifying the business sending the message.</li>
                <li>Providing a suitable method for recipients to unsubscribe.</li>
                <li>Honoring opt-out requests and maintaining suppression records.</li>
                <li>Ensuring that imported contact lists were collected and obtained lawfully.</li>
              </ul>
              <p className="mt-4 text-dimWhite leading-7">
                Sendperplane provides tools to help businesses manage messaging activities, but using the platform does not automatically make a campaign legally compliant.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">6. Data Retention</h2>
              <p className="text-dimWhite leading-7">
                We retain personal information for as long as reasonably necessary to provide our services, maintain accounts, support messaging operations, comply with legal obligations, resolve disputes, and enforce agreements.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                Customer contact information, SMS content, campaign records, and analytics may be retained while an account remains active or for a period afterward when necessary for legitimate operational or legal purposes.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                Unsubscribe and suppression records may need to be retained to ensure that individuals who have opted out are not contacted again.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                When information is no longer required, we will delete it or anonymize it where appropriate, subject to applicable legal obligations and technical limitations.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">7. Data Security</h2>
              <p className="text-dimWhite leading-7">
                We use reasonable technical and organizational measures designed to protect personal information against unauthorized access, alteration, disclosure, loss, or destruction.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                However, no online service or electronic storage system can be guaranteed to be completely secure. Users are responsible for maintaining the confidentiality of their account credentials and promptly reporting suspected unauthorized access.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">8. Your Privacy Rights</h2>
              <p className="text-dimWhite leading-7">
                Depending on your location and applicable law, you may have rights regarding your personal information, including the right to:
              </p>
              <ul className="mt-3 list-disc space-y-2 pl-6 text-dimWhite leading-7">
                <li>Request access to your personal information.</li>
                <li>Request correction of inaccurate information.</li>
                <li>Request deletion of personal information.</li>
                <li>Object to or request restriction of certain processing.</li>
                <li>Request a copy of information in a portable format, where applicable.</li>
                <li>Withdraw consent where processing is based on consent.</li>
                <li>Lodge a complaint with a relevant data protection authority.</li>
              </ul>
              <p className="mt-4 text-dimWhite leading-7">
                If you receive marketing SMS messages from a business using Sendperplane, you should generally contact that business to exercise rights concerning its use of your contact information. You may also contact Sendperplane if you have concerns about how our platform processes your information.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">9. GDPR and European Users</h2>
              <p className="text-dimWhite leading-7">
                Where the General Data Protection Regulation (GDPR) applies, Sendperplane processes personal information in accordance with applicable data protection requirements.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                Businesses using Sendperplane will generally determine why and how their customers' personal information is used for their marketing campaigns and may act as data controllers. Sendperplane may act as a data processor when handling that information on their behalf.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                For Sendperplane account information and other processing activities that we determine ourselves, Sendperplane may act as a data controller.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                Where required, we use appropriate contractual arrangements and safeguards for personal data processing and international transfers.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">10. International Data Transfers</h2>
              <p className="text-dimWhite leading-7">
                Your information may be processed in countries other than the country in which you reside, depending on the locations of our infrastructure and service providers.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                Where applicable law requires safeguards for international transfers of personal information, we will take appropriate measures to support those transfers.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">11. Third-Party Services</h2>
              <p className="text-dimWhite leading-7">
                Sendperplane may rely on third-party services to provide hosting, messaging, payment processing, authentication, and other functionality.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                These providers may process personal information according to their own privacy policies and applicable agreements. We encourage users to review the privacy policies of relevant third-party services where appropriate.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">12. Children&apos;s Privacy</h2>
              <p className="text-dimWhite leading-7">
                Sendperplane is a business-oriented service and is not intended for children to use as an independent service. We do not knowingly collect children&apos;s personal information for our own purposes where such collection is prohibited by applicable law.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                Businesses using Sendperplane are responsible for ensuring that their contact lists and marketing activities comply with applicable laws concerning children&apos;s information.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">13. Changes to This Privacy Policy</h2>
              <p className="text-dimWhite leading-7">
                We may update this Privacy Policy from time to time to reflect changes to our services, business practices, legal requirements, or data protection obligations.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                The updated version will be published on our website with a revised “Last updated” date. Where required by law, we will provide additional notice of material changes.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">14. Contact Us</h2>
              <p className="text-dimWhite leading-7">If you have questions about this Privacy Policy or how personal information is handled through Sendperplane, please contact us:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6 text-dimWhite leading-7">
                <li><strong className="text-white">Service:</strong> Sendperplane</li>
                <li><strong className="text-white">Website:</strong> sendperplane.com</li>
                <li><strong className="text-white">Privacy contact:</strong> support@sendperplane.com</li>
              </ul>
              <p className="mt-4 text-dimWhite leading-7">
                If you are located in the European Economic Area and believe your personal information has been processed unlawfully, you may also lodge a complaint with your local data protection authority.
              </p>
            </div>
          </section>
        </article>
      </div>
    </main>

    <div className={`${styles.paddingX} ${styles.flexCenter}`}>
      <div className={`${styles.boxWidth}`}>
        <Footer />
      </div>
    </div>
  </div>
);

const TermsOfUsePage = () => (
  <div className="bg-primary min-h-screen w-full text-white">
    <div className={`${styles.paddingX} ${styles.flexCenter}`}>
      <div className={`${styles.boxWidth}`}>
        <Navbar />
      </div>
    </div>

    <main className={`${styles.paddingX} ${styles.flexCenter} py-12 w-full`}>
      <div className={`${styles.boxWidth} max-w-4xl mx-auto`}>
        <article className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-10 shadow-xl">
          <h1 className="mb-4 font-poppins text-3xl font-semibold sm:text-4xl">
            Terms of Use – Sendperplane
          </h1>
          <p className="mb-8 text-base text-dimWhite">Last updated: October 24, 2026</p>

          <section className="space-y-6">
            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">1. Introduction</h2>
              <p className="text-dimWhite leading-7">
                Welcome to Sendperplane. By accessing or using our website, application, or services, you agree to these Terms of Use. If you do not agree with these terms, please do not use our services.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">2. Our Services</h2>
              <p className="text-dimWhite leading-7">
                Sendperplane provides tools that allow businesses to manage customer contact lists, create and schedule SMS campaigns, send text messages, and monitor campaign performance.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                We may update, modify, or discontinue parts of our services at any time.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">3. User Accounts</h2>
              <p className="text-dimWhite leading-7">
                You are responsible for maintaining the security of your account and keeping your account information accurate.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                You must not share your account in an unauthorized manner or use our services for unlawful purposes. We reserve the right to suspend or terminate accounts that violate these terms.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">4. Acceptable Use</h2>
              <p className="text-dimWhite leading-7">You agree to use Sendperplane lawfully and responsibly. You must not:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6 text-dimWhite leading-7">
                <li>Send unsolicited or unlawful marketing messages.</li>
                <li>Send fraudulent, misleading, threatening, or harmful content.</li>
                <li>Upload or use contact information without the necessary legal basis or permissions.</li>
                <li>Attempt to disrupt, misuse, or gain unauthorized access to our services.</li>
                <li>Use Sendperplane in violation of applicable laws or third-party rights.</li>
              </ul>
              <p className="mt-4 text-dimWhite leading-7">
                You are responsible for ensuring that your SMS campaigns comply with applicable laws, including consent requirements and rules governing marketing messages.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">5. SMS Messages and Delivery</h2>
              <p className="text-dimWhite leading-7">
                Sendperplane uses third-party messaging providers to deliver SMS messages. Delivery depends on external networks, providers, and recipient devices.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                We do not guarantee that every message will be delivered successfully or immediately. Additional messaging fees or usage limits may apply according to your subscription and plan.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">6. Payments and Subscriptions</h2>
              <p className="text-dimWhite leading-7">
                Certain features require a paid subscription or the purchase of SMS credits. Prices, usage limits, and plan details will be presented where applicable.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                You are responsible for charges incurred through your account. We reserve the right to update our pricing or subscription plans, with notice where required by law.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">7. Customer Data</h2>
              <p className="text-dimWhite leading-7">
                You retain responsibility for the customer information and message content you upload or create using Sendperplane.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                You must ensure that you have the necessary rights and permissions to use this information. We process data as described in our Privacy Policy.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">8. Suspension and Termination</h2>
              <p className="text-dimWhite leading-7">
                We may suspend or terminate access to Sendperplane if you violate these terms, misuse our services, fail to meet applicable payment obligations, or create legal or security risks.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                You may stop using the service and close your account in accordance with the available account procedures.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">9. Limitation of Liability</h2>
              <p className="text-dimWhite leading-7">
                To the extent permitted by applicable law, Sendperplane is not responsible for indirect or consequential losses, failed message delivery, or disruptions caused by third-party services or telecommunications networks.
              </p>
              <p className="mt-4 text-dimWhite leading-7">
                Nothing in these terms excludes or limits liability where doing so would be unlawful.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">10. Changes to These Terms</h2>
              <p className="text-dimWhite leading-7">
                We may update these Terms of Use from time to time. Updated terms will be published on our website with a revised date. Continued use of the service after changes take effect constitutes acceptance where permitted by law.
              </p>
            </div>

            <div>
              <h2 className="mb-3 font-poppins text-2xl font-semibold">11. Contact</h2>
              <p className="text-dimWhite leading-7">If you have questions about these Terms of Use, please contact us:</p>
              <ul className="mt-3 list-disc space-y-2 pl-6 text-dimWhite leading-7">
                <li><strong className="text-white">Service:</strong> Sendperplane</li>
                <li><strong className="text-white">Website:</strong> sendperplane.com</li>
                <li><strong className="text-white">Email:</strong> support@sendperplane.com</li>
              </ul>
            </div>
          </section>
        </article>
      </div>
    </main>

    <div className={`${styles.paddingX} ${styles.flexCenter}`}>
      <div className={`${styles.boxWidth}`}>
        <Footer />
      </div>
    </div>
  </div>
);

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
      <Route path="/terms-of-use" element={<TermsOfUsePage />} />
      <Route path="/blog" element={<BlogPage />} />
      <Route path="/blogs" element={<BlogPage />} />
      <Route path="/blog/:slug" element={<BlogPageDetail />} />
      <Route path="/blogs/:slug" element={<BlogPageDetail />} />
    </Routes>
  );
};

const BlogPageDetail = () => (
  <div className="bg-primary min-h-screen w-full">
    <div className={`${styles.paddingX} ${styles.flexCenter}`}>
      <div className={`${styles.boxWidth}`}>
        <Navbar />
      </div>
    </div>
    <BlogPost />
    <div className={`${styles.paddingX} ${styles.flexCenter}`}>
      <div className={`${styles.boxWidth}`}>
        <Footer />
      </div>
    </div>
  </div>
);

export default App;
