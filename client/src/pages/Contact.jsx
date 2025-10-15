export default function Contact() {
  return (
    <div className="text-center space-y-3">
      <h2 className="text-2xl font-bold">📞 Contact Us</h2>
      <p>Order directly via WhatsApp or scan the QR below 👇</p>
      <img
        src="/gpay-qr.png"
        alt="Payment QR"
        className="w-40 h-40 mx-auto rounded-lg shadow-md"
      />
      <p className="text-gray-500">UPI ID: vismitaboutique@upi</p>
    </div>
  );
}
