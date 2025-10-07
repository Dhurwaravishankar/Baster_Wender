import jsPDF from "jspdf";

interface ReceiptData {
  bookingId: string;
  transactionId: string;
  fullName: string;
  email: string;
  phone: string;
  destination: string;
  startDate: string;
  endDate: string;
  numberOfTravelers: number;
  amount: number;
  paymentDate: string;
}

export const generateReceipt = (data: ReceiptData) => {
  const doc = new jsPDF();
  
  // Colors
  const primaryColor = [220, 38, 38]; // Red
  const textColor = [51, 51, 51];
  const lightGray = [150, 150, 150];
  
  // Header
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, 210, 40, 'F');
  
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(24);
  doc.setFont('helvetica', 'bold');
  doc.text('BASTAR TOURISM', 105, 20, { align: 'center' });
  
  doc.setFontSize(12);
  doc.setFont('helvetica', 'normal');
  doc.text('Payment Receipt', 105, 30, { align: 'center' });
  
  // Reset text color
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  
  // Receipt Details Box
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.5);
  doc.rect(15, 50, 180, 20);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Receipt Date:', 20, 58);
  doc.text('Transaction ID:', 20, 65);
  
  doc.setFont('helvetica', 'normal');
  doc.text(data.paymentDate, 60, 58);
  doc.text(data.transactionId, 60, 65);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Booking ID:', 120, 58);
  doc.setFont('helvetica', 'normal');
  doc.text(data.bookingId, 155, 58);
  
  // Customer Details
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Customer Details', 15, 85);
  
  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(1);
  doc.line(15, 87, 65, 87);
  
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  let yPos = 95;
  
  doc.setFont('helvetica', 'bold');
  doc.text('Name:', 20, yPos);
  doc.setFont('helvetica', 'normal');
  doc.text(data.fullName, 60, yPos);
  
  yPos += 7;
  doc.setFont('helvetica', 'bold');
  doc.text('Email:', 20, yPos);
  doc.setFont('helvetica', 'normal');
  doc.text(data.email, 60, yPos);
  
  yPos += 7;
  doc.setFont('helvetica', 'bold');
  doc.text('Phone:', 20, yPos);
  doc.setFont('helvetica', 'normal');
  doc.text(data.phone, 60, yPos);
  
  // Booking Details
  yPos += 15;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Booking Details', 15, yPos);
  
  doc.setDrawColor(220, 38, 38);
  doc.setLineWidth(1);
  doc.line(15, yPos + 2, 65, yPos + 2);
  
  yPos += 10;
  doc.setFontSize(10);
  
  doc.setFont('helvetica', 'bold');
  doc.text('Destination:', 20, yPos);
  doc.setFont('helvetica', 'normal');
  doc.text(data.destination, 60, yPos);
  
  yPos += 7;
  doc.setFont('helvetica', 'bold');
  doc.text('Travel Dates:', 20, yPos);
  doc.setFont('helvetica', 'normal');
  doc.text(`${data.startDate} to ${data.endDate}`, 60, yPos);
  
  yPos += 7;
  doc.setFont('helvetica', 'bold');
  doc.text('Travelers:', 20, yPos);
  doc.setFont('helvetica', 'normal');
  doc.text(data.numberOfTravelers.toString(), 60, yPos);
  
  // Payment Summary
  yPos += 15;
  doc.setFillColor(245, 245, 245);
  doc.rect(15, yPos, 180, 30, 'F');
  
  yPos += 10;
  doc.setFontSize(14);
  doc.setFont('helvetica', 'bold');
  doc.text('Payment Summary', 20, yPos);
  
  yPos += 10;
  doc.setFontSize(12);
  doc.text('Total Amount Paid:', 20, yPos);
  
  doc.setFontSize(18);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text(`₹${data.amount.toLocaleString()}`, 175, yPos, { align: 'right' });
  
  // Footer
  doc.setTextColor(lightGray[0], lightGray[1], lightGray[2]);
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.text('Thank you for choosing Bastar Tourism!', 105, 270, { align: 'center' });
  doc.text('For any queries, contact us at info@bastartourism.com', 105, 275, { align: 'center' });
  
  // Border
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.5);
  doc.rect(10, 10, 190, 277);
  
  // Save
  doc.save(`Receipt_${data.bookingId}.pdf`);
};
