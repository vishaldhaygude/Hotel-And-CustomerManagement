import { Injectable } from '@angular/core';
import { OrderResponse } from 'src/app/Model/OrderResponse';

@Injectable({
  providedIn: 'root'
})
export class PrintServiceService {

  constructor() { }
  printBill(order: OrderResponse) {
    const billHtml = `
      <html>
        <head>
          <title>Invoice #${order.id}</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
            .invoice-box { max-width: 800px; margin: auto; padding: 30px; border: 1px solid #eee; box-shadow: 0 0 10px rgba(0, 0, 0, 0.15); font-size: 16px; line-height: 24px; color: #555; }
            .invoice-box table { width: 100%; line-height: inherit; text-align: left; border-collapse: collapse; }
            .invoice-box table td { padding: 5px; vertical-align: top; }
            .invoice-box table tr.top table td { padding-bottom: 20px; }
            .invoice-box table tr.top table td.title { font-size: 50px; line-height: 50px; color: #333; }
            .invoice-box table tr.information table td { padding-bottom: 40px; }
            .invoice-box table tr.heading td { background: #eee; border-bottom: 1px solid #ddd; font-weight: bold; }
            .invoice-box table tr.details td { padding-bottom: 20px; }
            .invoice-box table tr.item td { border-bottom: 1px solid #eee; }
            .invoice-box table tr.item.last td { border-bottom: none; }
            .invoice-box table tr.total td:nth-child(2) { border-top: 2px solid #eee; font-weight: bold; text-align: right; }
            .text-right { text-align: right; }
          </style>
        </head>
        <body>
          <div class="invoice-box">
            <table>
              <tr class="top">
                <td colspan="4">
                  <table>
                    <tr>
                      <td class="title"><i>QuickBite</i></td>
                      <td class="text-right">
                        Invoice #: ${order.id}<br>
                        Created: ${order.createdAt}<br>
                        Status: ${order.status}
                      </td>
                    </tr>
                    <hr>
                  </table>
                  <hr>
                </td>
              </tr>
              <tr class="heading">
                <td>Item</td>
                <td class="text-right">Price</td>
                <td class="text-right">Quantity</td>
                <td class="text-right">Total</td>
              </tr>
              ${order.orderItems?.map(item => `
                <tr class="item">
                  <td>${item.menuItem.name}</td>
                  <td class="text-right">₹${item.menuItem.price?.toFixed(2)}</td>
                  <td class="text-right">${item.quantity}</td>
                  <td class="text-right">₹${((item.menuItem.price ?? 0 )* item.quantity).toFixed(2)}</td>
                </tr>
              `).join('')}
              <tr class="total">
                <td colspan="3"></td>
                <td><strong>Grand Total: ₹${order.totalPrice?.toFixed(2)}</strong></td>
              </tr>
            </table>
          </div>
        </body>
      </html>
    `;
    const printWindow = window.open('', '_blank');
    if (printWindow) {
      printWindow.document.write(billHtml);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
    } 
  }
}
