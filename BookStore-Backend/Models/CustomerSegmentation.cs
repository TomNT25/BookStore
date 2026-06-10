using System;
using System.Collections.Generic;

namespace BookStore_Backend.Models
{
    public class RFMPoint
    {
        public string CustomerId { get; set; } = null!;
        public string CustomerName { get; set; } = null!;
        public double Recency { get; set; }    // Số ngày kể từ lần mua cuối
        public double Frequency { get; set; }  // Tần suất đơn hàng
        public double Monetary { get; set; }   // Tổng chi tiêu
        public int Cluster { get; set; }       // ID Cụm (0, 1, 2)
    }

    public class CustomerSegmentationResult
    {
        public string CustomerId { get; set; } = null!;
        public string ClusterName { get; set; } = null!;
        public string ClusterColor { get; set; } = null!; // Hex or CSS Class
        public double Recency { get; set; }
        public double Frequency { get; set; }
        public double Monetary { get; set; }
    }
}
