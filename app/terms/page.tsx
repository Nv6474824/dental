export default function TermsPage() {
  return (
    <div className="bg-white min-h-screen py-24">
      <div className="max-w-3xl mx-auto px-4">
        <h1 className="text-4xl lg:text-5xl font-playfair font-bold text-slate-900 mb-8">Terms & Conditions</h1>
        <div className="prose prose-slate max-w-none text-slate-600">
          <p className="lead text-xl">Last updated: {new Date().toLocaleDateString()}</p>
          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">1. Agreement to Terms</h2>
          <p>These Terms and Conditions constitute a legally binding agreement made between you, whether personally or on behalf of an entity (“you”) and Himanshu Dental Care (“we,” “us” or “our”), concerning your access to and use of our website as well as any other media form, media channel, mobile website or mobile application related, linked, or otherwise connected thereto.</p>
          
          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">2. Medical Disclaimer</h2>
          <p>The information provided on this website is for general informational purposes only and is not a substitute for professional medical or dental advice, diagnosis, or treatment. Always seek the advice of your dentist or other qualified health provider with any questions you may have regarding a medical condition.</p>

          <h2 className="text-2xl font-semibold text-slate-900 mt-8 mb-4">3. Appointments and Cancellations</h2>
          <p>When you book an appointment, we reserve that time specifically for you. If you need to cancel or reschedule, we require at least 24 hours notice. Failure to provide sufficient notice may result in a cancellation fee.</p>
        </div>
      </div>
    </div>
  );
}
