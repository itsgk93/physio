"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";

export default function PaymentPage() {
  const searchParams = useSearchParams();
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  // Get form data from URL params
  const name = searchParams.get("name") || "";
  const email = searchParams.get("email") || "";
  const phone = searchParams.get("phone") || "";
  const consultationType = searchParams.get("consultation_type") || "";
  const condition = searchParams.get("condition") || "";
  const preferredTime = searchParams.get("preferred_time") || "";

  const getPrice = (type: string) => {
    switch (type) {
      case "in-person":
        return 500;
      case "online":
        return 300;
      case "home-visit":
        return 800;
      default:
        return 500;
    }
  };

  const getTypeName = (type: string) => {
    switch (type) {
      case "in-person":
        return "In-Person Consultation";
      case "online":
        return "Online Consultation";
      case "home-visit":
        return "Home Visit Service";
      default:
        return "Consultation";
    }
  };

  const handlePayment = async () => {
    setIsProcessing(true);

    // Simulate payment processing
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Send email notification
    try {
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          consultationType: getTypeName(consultationType),
          condition,
          preferredTime,
          amount: getPrice(consultationType),
        }),
      });

      if (response.ok) {
        setPaymentSuccess(true);
      } else {
        console.error("Failed to send email");
      }
    } catch (error) {
      console.error("Error sending email:", error);
    }

    setIsProcessing(false);
  };

  if (paymentSuccess) {
    return (
      <div className="min-h-screen bg-slate-100 dark:bg-slate-900 flex items-center justify-center">
        <div className="bg-white dark:bg-slate-800 p-8 rounded-lg shadow-lg max-w-md w-full mx-4">
          <div className="text-center">
            <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg
                className="w-8 h-8 text-green-600 dark:text-green-400"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
              Payment Successful!
            </h1>
            <p className="text-slate-600 dark:text-slate-300 mb-6">
              Your consultation has been booked successfully. Dr. Manjit Kumar
              will contact you soon to confirm the appointment details.
            </p>
            <Link
              href="/"
              className="bg-sky-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-sky-500 transition-colors"
            >
              Return to Home
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-900 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="bg-white dark:bg-slate-800 rounded-lg shadow-lg overflow-hidden">
          <div className="p-6 border-b border-slate-200 dark:border-slate-700">
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
              Payment Details
            </h1>
            <p className="text-slate-600 dark:text-slate-300">
              Complete your consultation booking
            </p>
          </div>

          <div className="p-6">
            <div className="grid lg:grid-cols-2 gap-8">
              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Booking Summary
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-300">
                      Name:
                    </span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {name}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-300">
                      Email:
                    </span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {email}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-300">
                      Phone:
                    </span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {phone}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-300">
                      Consultation Type:
                    </span>
                    <span className="font-medium text-slate-900 dark:text-white">
                      {getTypeName(consultationType)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-300">
                      Amount:
                    </span>
                    <span className="font-bold text-sky-600 text-lg">
                      ₹{getPrice(consultationType)}
                    </span>
                  </div>
                </div>

                {condition && (
                  <div className="mt-6">
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                      Condition Description:
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700 p-3 rounded">
                      {condition}
                    </p>
                  </div>
                )}

                {preferredTime && (
                  <div className="mt-4">
                    <h3 className="font-semibold text-slate-900 dark:text-white mb-2">
                      Preferred Time:
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-700 p-3 rounded">
                      {preferredTime}
                    </p>
                  </div>
                )}
              </div>

              <div>
                <h2 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">
                  Payment Information
                </h2>
                <div className="bg-slate-50 dark:bg-slate-700 p-4 rounded-lg mb-6">
                  <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">
                    This is a demo payment system. In a real implementation, you
                    would integrate with payment gateways like Razorpay, Stripe,
                    or PayU.
                  </p>
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    For now, clicking "Pay Now" will simulate a successful
                    payment and send an email notification to Dr. Manjit Kumar.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex justify-between items-center p-4 bg-slate-50 dark:bg-slate-700 rounded-lg">
                    <span className="font-medium text-slate-900 dark:text-white">
                      Total Amount
                    </span>
                    <span className="text-2xl font-bold text-sky-600">
                      ₹{getPrice(consultationType)}
                    </span>
                  </div>

                  <button
                    onClick={handlePayment}
                    disabled={isProcessing}
                    className="w-full bg-sky-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-sky-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isProcessing ? (
                      <div className="flex items-center justify-center">
                        <svg
                          className="animate-spin -ml-1 mr-3 h-5 w-5 text-white"
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                        >
                          <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                          ></circle>
                          <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                          ></path>
                        </svg>
                        Processing...
                      </div>
                    ) : (
                      "Pay Now"
                    )}
                  </button>

                  <Link
                    href="/"
                    className="block text-center text-slate-600 dark:text-slate-300 hover:text-sky-600 transition-colors"
                  >
                    Cancel and return to home
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
