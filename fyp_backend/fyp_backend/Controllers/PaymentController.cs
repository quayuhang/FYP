using Braintree;
using Microsoft.AspNetCore.Mvc;
using System;

namespace fyp_backend.Controllers
{
    [ApiController]
    public class PaymentsController : ControllerBase
    {
        private readonly IBraintreeConfiguration _config;

        public PaymentsController(IBraintreeConfiguration config)
        {
            _config = config;
        }

        public static readonly TransactionStatus[] transactionSuccessStatuses = {
                                                                                    TransactionStatus.AUTHORIZED,
                                                                                    TransactionStatus.AUTHORIZING,
                                                                                    TransactionStatus.SETTLED,
                                                                                    TransactionStatus.SETTLING,
                                                                                    TransactionStatus.SETTLEMENT_CONFIRMED,
                                                                                    TransactionStatus.SETTLEMENT_PENDING,
                                                                                    TransactionStatus.SUBMITTED_FOR_SETTLEMENT
                                                                                };
        [HttpGet("New")]
        public IActionResult New()
        {
            var gateway = _config.GetGateway();
            var clientToken = gateway.ClientToken.Generate();
            return Ok(new { ClientToken = clientToken });
        }

        [HttpPost("Create")]
        public IActionResult Create(decimal amount, string payment_method_nonce)
        {
            var gateway = _config.GetGateway();
            var request = new TransactionRequest
            {
                Amount = amount,
                PaymentMethodNonce = payment_method_nonce,
                Options = new TransactionOptionsRequest
                {
                    SubmitForSettlement = true
                }
            };

            Result<Transaction> result = gateway.Transaction.Sale(request);
            if (result.IsSuccess())
            {
                Transaction transaction = result.Target;
                return Ok("Show " + new { id = transaction.Id });
            }
            else if (result.Transaction != null)
            {
                return Ok("Show " + new { id = result.Transaction.Id });
            }
            else
            {
                string errorMessages = result.Message;
                return BadRequest(errorMessages);
            }
        }

        [HttpGet("Show/{id}")]
        public IActionResult Show(string id)
        {
            var gateway = _config.GetGateway();
            Transaction transaction = gateway.Transaction.Find(id);

            return Ok(transaction);
        }

        private class messagefortransaction
        {
            public string header { get; set; }
            public string message { get; set; }
            public string icon { get; set; }
        }
        
[HttpPost("AggregateTransactions")]
        public IActionResult AggregateTransactions(string status, DateTime startDate, DateTime endDate)
        {
            try
            {
                var gateway = _config.GetGateway();

                // Fetch all transactions (note: in a production scenario, consider pagination for large datasets)
                var allTransactions = gateway.Transaction
                    .Search(new TransactionSearchRequest())
                    .Ids
                    .Select(id => gateway.Transaction.Find(id))
                    .Where(transaction => transaction.CreatedAt >= startDate && transaction.CreatedAt <= endDate)
                    .ToList();

                // Filter transactions by status and aggregate the total amount
                decimal totalAmount = allTransactions
                    .Where(transaction => transaction.Status.ToString() == status)
                    .Sum(transaction => transaction.Amount ?? 0m);

                return Ok(new { TotalAmount = totalAmount });
            }
            catch (Exception ex)
            {
                return BadRequest($"Error: {ex.Message}");
            }
        }
    }
}
